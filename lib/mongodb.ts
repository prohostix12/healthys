import { execFileSync } from "child_process";
import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __mongooseCache: MongooseCache | undefined;
}

const cached =
  globalThis.__mongooseCache ??
  (globalThis.__mongooseCache = {
    conn: null,
    promise: null,
  });

function resolveMongoUri(uri: string) {
  if (!uri.startsWith("mongodb+srv://")) {
    return uri;
  }

  try {
    const parsed = new URL(uri);
    const domain = parsed.host;

    if (process.platform !== "win32") {
      return uri;
    }

    const result = execFileSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-Command",
        `Resolve-DnsName _mongodb._tcp.${domain} -Type SRV | Where-Object Type -eq SRV | Select-Object -ExpandProperty NameTarget -Unique`,
      ],
      { encoding: "utf8", windowsHide: true }
    );

    const hosts = result
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 3);

    if (hosts.length === 0) {
      return uri;
    }

    const auth = parsed.username
      ? `${decodeURIComponent(parsed.username)}:${decodeURIComponent(parsed.password || "")}@`
      : "";
    const dbName = parsed.pathname.replace(/^\//, "") || "test";
    let query = parsed.search ? parsed.search : "";
    if (query) {
      if (!query.includes("ssl=")) {
        query += "&ssl=true";
      }
      if (!query.includes("authSource=")) {
        query += "&authSource=admin";
      }
    } else {
      query = "?ssl=true&authSource=admin";
    }

    return `mongodb://${auth}${hosts.map((host) => `${host}:27017`).join(",")}/${dbName}${query}`;
  } catch (error) {
    console.warn("SRV resolution fallback failed, using original Mongo URI:", error instanceof Error ? error.message : String(error));
    return uri;
  }
}

export async function connectDB() {
  const MONGODB_URI = process.env.MONGODB_URI as string;
  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }

  try {
    console.log("🚀 Attempting MongoDB connection...");
    const resolvedUri = resolveMongoUri(MONGODB_URI);
    console.log("MONGODB_URI =", MONGODB_URI);
    console.log("Resolved MONGODB_URI =", resolvedUri);
    
    if (cached.conn) {
      console.log("✅ MongoDB Already Connected");
      return cached.conn;
    }

    // Use the cached promise if already created; otherwise create it now
    if (!cached.promise) {
      cached.promise = mongoose.connect(resolvedUri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 30000,
        family: 4,
      });
    }

    cached.conn = await cached.promise;

    console.log("✅ MongoDB Connected Successfully");
    console.log("📌 Database:", mongoose.connection.name);
    console.log("📌 Host:", mongoose.connection.host);

    return cached.conn;
  } catch (error) {
    console.error(
      "❌ MongoDB Connection Failed:",
      error instanceof Error ? error.message : String(error)
    );

    cached.promise = null;
    cached.conn = null;

    throw error;
  }
}
