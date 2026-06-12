'use client';

import { useRef } from 'react';
import { ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

// ─── Validation constants ────────────────────────────────────────────────────

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

// ─── Types ───────────────────────────────────────────────────────────────────

interface ImageUploadFieldProps {
  /** Current image value — base64 data URL or empty string. Controlled by parent. */
  value: string;
  /** Called with the new base64 data URL after a valid file is selected, or "" on remove. */
  onChange: (url: string) => void;
  /** Optional label shown above the upload area. Defaults to "Centre Image". */
  label?: string;
  /**
   * Visual theme.
   * - "dark"  (default) — for dark admin/dashboard backgrounds
   * - "light" — for white-background forms (fitness centre add/edit pages)
   */
  theme?: 'dark' | 'light';
}

type ValidationResult =
  | { valid: true }
  | { valid: false; reason: string };

// ─── Pure validation function ────────────────────────────────────────────────

export function validateImageFile(file: File): ValidationResult {
  if (!(ALLOWED_MIME_TYPES as readonly string[]).includes(file.type)) {
    return { valid: false, reason: 'Only JPG, JPEG, PNG, and WEBP images are allowed' };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, reason: 'Image must be smaller than 5 MB' };
  }
  return { valid: true };
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ImageUploadField({
  value,
  onChange,
  label = 'Centre Image',
  theme = 'dark',
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isLight = theme === 'light';

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const result = validateImageFile(file);
    if (!result.valid) {
      toast.error(result.reason);
      event.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      onChange(e.target?.result as string);
    };

    reader.onerror = () => {
      toast.error('Failed to read image file');
    };

    reader.readAsDataURL(file);
    // Reset so the same file can be re-selected after Remove
    event.target.value = '';
  };

  const handleReplace = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    onChange('');
  };

  // ── theme-aware style values ──────────────────────────────────────────────
  const labelColor  = isLight ? '#374151' : '#E2E8F0';
  const placeholderBg      = isLight ? '#fafafa'              : 'rgba(15, 23, 42, 0.6)';
  const placeholderBgHover = isLight ? 'rgba(124,58,237,0.04)': 'rgba(124, 58, 237, 0.08)';
  const placeholderBorder  = isLight ? 'rgba(124,58,237,0.25)': 'rgba(148, 163, 184, 0.24)';
  const placeholderBorderHover = 'rgba(124, 58, 237, 0.6)';
  const iconColor   = isLight ? '#9CA3AF' : '#94A3B8';
  const textColor   = isLight ? '#6B7280' : '#94A3B8';
  const subTextColor= isLight ? '#9CA3AF' : '#64748B';
  const previewBorder = isLight ? 'rgba(124,58,237,0.2)' : 'rgba(148, 163, 184, 0.24)';

  return (
    <div>
      {/* Label */}
      <label style={{ display: 'block', fontSize: isLight ? 13 : 12, fontWeight: 600, marginBottom: isLight ? 8 : 6, color: labelColor }}>
        {label}
      </label>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {value === '' ? (
        /* Upload placeholder */
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          style={{
            width: '100%',
            minHeight: 120,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            borderRadius: 12,
            border: `2px dashed ${placeholderBorder}`,
            background: placeholderBg,
            fontFamily: 'inherit',
            transition: 'border-color 0.2s, background 0.2s',
            padding: '24px 16px',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = placeholderBorderHover;
            (e.currentTarget as HTMLButtonElement).style.background = placeholderBgHover;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = placeholderBorder;
            (e.currentTarget as HTMLButtonElement).style.background = placeholderBg;
          }}
        >
          <ImageIcon size={32} color={iconColor} style={{ marginBottom: 8 }} />
          <span style={{ fontSize: 13, color: textColor, fontWeight: 600 }}>Click to upload image</span>
          <span style={{ fontSize: 11, color: subTextColor, marginTop: 4 }}>JPG, PNG or WEBP · max 5 MB</span>
        </button>
      ) : (
        /* Preview with Replace / Remove overlay */
        <div style={{
          position: 'relative',
          width: '100%',
          borderRadius: 12,
          overflow: 'hidden',
          border: `1px solid ${previewBorder}`,
        }}>
          <img
            src={value}
            alt="Centre preview"
            style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
          />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            display: 'flex',
            gap: 8,
            padding: '10px 12px',
            background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 100%)',
          }}>
            <button
              type="button"
              onClick={handleReplace}
              style={{
                padding: '7px 14px',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(15, 23, 42, 0.85)',
                color: 'white',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Replace
            </button>
            <button
              type="button"
              onClick={handleRemove}
              style={{
                padding: '7px 14px',
                borderRadius: 8,
                border: '1px solid rgba(239, 68, 68, 0.4)',
                background: 'rgba(239, 68, 68, 0.15)',
                color: '#FCA5A5',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
