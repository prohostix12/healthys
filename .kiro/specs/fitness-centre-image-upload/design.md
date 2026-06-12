# Design Document: Fitness Centre Image Upload

## Overview

This feature replaces the current free-text "Centre Image URL" input in the Admin Panel's Fitness Centre Management form with a clickable file-picker-based upload area. When an admin clicks the upload area, the device's native file picker opens; the selected image is validated client-side (MIME type and size), then read via the `FileReader` API and converted to a base64 data URL. That data URL is stored directly as the `image` field in `formData` state, and submitted with the rest of the form to the existing `POST /api/fitness-centre` route — which already persists whatever string is in the `image` field to MongoDB. No API route changes, no server-side upload, no external services.

All three display surfaces (Admin card grid, public fitness-centres listing, Fitness Panel dashboard) already render `centre.image` via `<img src={centre.image}>` or `backgroundImage: url(${centre.image})` — base64 data URLs work identically with these patterns, so no display changes are needed.

---

## Architecture

```mermaid
graph TD
    A[Admin Panel\nFitnessCentresManagement] -->|picks file| B[ImageUploadField component]
    B -->|validates MIME type + size| C{valid?}
    C -->|no| D[show toast.error]
    C -->|yes| E[FileReader.readAsDataURL]
    E -->|base64 data URL| B
    B -->|onChange called with data URL| A
    A -->|formData.image = base64 data URL| F[POST /api/fitness-centre\nJSON body]
    F -->|image field persisted as-is| G[MongoDB FitnessCentre doc\nimage: String]
    G -->|centre.image| H[Admin card grid\n img src]
    G -->|centre.image| I[Public fitness-centres page\n backgroundImage]
    G -->|centre.image| J[Fitness Panel dashboard\n img src + backgroundImage]
```

---

## Sequence Diagrams

### Upload Flow

```mermaid
sequenceDiagram
    participant Admin as Admin Browser
    participant UI as ImageUploadField
    participant FR as FileReader API

    Admin->>UI: clicks upload area or "Upload Image" button
    UI->>Admin: opens native file picker (accept=".jpg,.jpeg,.png,.webp")
    Admin->>UI: selects file
    UI->>UI: validate file.type ∈ {image/jpeg, image/png, image/webp}
    UI->>UI: validate file.size ≤ 5 MB
    alt invalid
        UI->>Admin: toast.error (type or size message)
        UI->>UI: reset file input
    else valid
        UI->>FR: readAsDataURL(file)
        FR-->>UI: base64 data URL (instant, synchronous-ish)
        UI->>UI: setPreview(dataURL)
        UI->>UI: onChange(dataURL) → parent updates formData.image
    end
```

### Save / Replace / Remove Flow

```mermaid
sequenceDiagram
    participant Admin as Admin Browser
    participant UI as ImageUploadField
    participant FC as FitnessCentreForm

    Admin->>UI: clicks "Replace" → opens file picker again
    UI->>UI: runs same FileReader flow, overwrites preview + calls onChange
    Admin->>UI: clicks "Remove" button
    UI->>UI: clears preview, calls onChange("")
    Admin->>FC: submits form
    FC->>FC: POST /api/fitness-centre with { ...formData, image: dataURL | "" }
```

---

## Components and Interfaces

### Component: `ImageUploadField`

**Purpose**: Self-contained, reusable image upload widget used inside `FitnessCentresManagement`. It owns the hidden `<input type="file">`, the FileReader conversion, the preview, and the replace/remove controls. It makes no API calls.

**Location**: `components/ImageUploadField/ImageUploadField.tsx`

**Interface**:

```typescript
interface ImageUploadFieldProps {
  /** Current image value — base64 data URL or empty string. Controlled by parent. */
  value: string;
  /** Called with the new base64 data URL after a valid file is selected, or "" on remove. */
  onChange: (url: string) => void;
  /** Optional label shown above the upload area. Defaults to "Centre Image". */
  label?: string;
}
```

**Responsibilities**:
- Renders a clickable upload placeholder (icon + "Upload Image" text) when `value` is `""`
- Renders the image preview with "Replace" and "Remove" buttons when `value` is non-empty
- Manages the hidden `<input type="file">` with `accept=".jpg,.jpeg,.png,.webp"`
- Performs client-side MIME type and file size (≤ 5 MB) validation on selection
- Uses `FileReader.readAsDataURL` to produce an instant preview and the value passed to `onChange`
- Shows inline error messages via `react-hot-toast`
- Has no internal async state beyond the FileReader callback — no loading spinner needed (FileReader is near-instant for ≤ 5 MB files)

---

### Modified: `FitnessCentresManagement` page

**Location**: `app/dashboard/admin/fitness-centres/page.tsx`

**Changes**:
- Remove the `<input type="url">` "Centre Image URL" field from the 2-column form grid
- Import and render `<ImageUploadField value={formData.image} onChange={(url) => setFormData({...formData, image: url})} label="Centre Image" />` in its place
- `CentreFormData.image` remains `string`; `emptyFormData.image` is already `""`; `handleEdit` pre-populates `formData.image` from the existing record — no other changes needed

---

## Data Models

### `FitnessCentre` (existing — no schema change required)

```typescript
// models/FitnessCentre.ts — relevant field only
{
  image: { type: String }
  // Now stores a base64 data URL, e.g.:
  // "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAA..."
  // Previously stored a user-typed URL string.
  // The field type (String) is unchanged; no migration needed.
}
```

**Validation Rules**:
- `image` is optional; saving without an image is allowed (empty string or undefined)
- The value stored is a base64 data URL produced by `FileReader.readAsDataURL` — it is never a local file path

**Note on storage**: Base64-encoded images stored in MongoDB are larger than the original binary (roughly 33% overhead). For a 5 MB file the stored string is ~6.7 MB. This is acceptable for the current stage; a CDN-backed upload can be added later without any interface changes.

---

### Client-side validation constants

```typescript
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
// .jpg and .jpeg both resolve to MIME type "image/jpeg"
```

---

## Key Functions with Formal Specifications

### `validateImageFile(file: File): { valid: true } | { valid: false; reason: string }`

**Preconditions:**
- `file` is a non-null `File` object from an `<input type="file">` change event

**Postconditions:**
- Returns `{ valid: true }` if and only if `file.type` ∈ `ALLOWED_MIME_TYPES` AND `file.size` ≤ `MAX_FILE_SIZE_BYTES`
- Returns `{ valid: false, reason }` with a human-readable `reason` otherwise
- No side effects; pure function

---

### `readFileAsDataURL(file: File): Promise<string>`

**Preconditions:**
- `file` has already passed `validateImageFile`

**Postconditions:**
- Returns a `data:image/...;base64,...` string on success
- Rejects with an `Error` if the FileReader encounters an error
- No network requests made; entirely client-side

---

## Algorithmic Pseudocode

### Client-side file selection handler (inside `ImageUploadField`)

```pascal
PROCEDURE handleFileChange(event)
  INPUT: event (HTMLInputEvent from <input type="file">)
  OUTPUT: side effects (preview shown, onChange called, or toast error)

  BEGIN
    file ← event.target.files[0]
    IF file IS NULL THEN RETURN END IF

    // Client-side validation
    result ← validateImageFile(file)
    IF NOT result.valid THEN
      toast.error(result.reason)
      event.target.value ← ""   // reset so same file can be re-selected
      RETURN
    END IF

    // Convert to base64 data URL via FileReader
    reader ← new FileReader()
    reader.onload ← PROCEDURE(e)
      dataURL ← e.target.result   // "data:image/jpeg;base64,..."
      onChange(dataURL)            // tell parent — formData.image is now set
    END PROCEDURE
    reader.onerror ← PROCEDURE
      toast.error("Failed to read image file")
    END PROCEDURE
    reader.readAsDataURL(file)

    // Reset file input so same file can be selected again after Remove
    event.target.value ← ""
  END
END PROCEDURE
```

**Loop Invariants**: N/A (no loops)

---

### Remove handler

```pascal
PROCEDURE handleRemove()
  INPUT: none
  OUTPUT: side effects (preview cleared, onChange called with "")

  BEGIN
    onChange("")    // tell parent to clear formData.image
  END
END PROCEDURE
```

---

### Replace handler

```pascal
PROCEDURE handleReplace()
  INPUT: none
  OUTPUT: side effects (file picker re-opened)

  BEGIN
    fileInputRef.current.click()   // triggers handleFileChange when user picks a file
  END
END PROCEDURE
```

---

## Example Usage

```typescript
// Inside FitnessCentresManagement form:
<ImageUploadField
  label="Centre Image"
  value={formData.image}
  onChange={(dataURL) => setFormData({ ...formData, image: dataURL })}
/>

// The rest of handleSubmit is unchanged.
// formData.image now holds a base64 data URL (or "") instead of a typed URL:
const res = await fetch('/api/fitness-centre', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ ...formData, adminId }),
  // image: "data:image/jpeg;base64,/9j/4AAQ..." is sent as a plain string field
});
```

---

## Error Handling

### Error: Invalid file type selected

**Condition**: User selects a file whose `type` is not in `['image/jpeg', 'image/png', 'image/webp']`
**Response**: `toast.error("Only JPG, JPEG, PNG, and WEBP images are allowed")`; file input is reset
**Recovery**: User selects a valid file type

---

### Error: File exceeds size limit

**Condition**: `file.size > 5 * 1024 * 1024`
**Response**: `toast.error("Image must be smaller than 5 MB")`; file input is reset
**Recovery**: User selects a smaller file or compresses the image before selecting

---

### Error: FileReader read failure

**Condition**: `FileReader` fires its `onerror` event (rare; typically a browser permission or corrupted file issue)
**Response**: `toast.error("Failed to read image file")`; no state change
**Recovery**: User selects the file again or tries a different file

---

## Testing Strategy

### Unit Testing Approach

- Test `validateImageFile` with all combinations: each allowed MIME type, a disallowed MIME type, exactly-5MB file (pass), 5MB+1-byte file (fail), empty-MIME file (fail)
- Test that `ImageUploadField` renders the upload placeholder when `value` is `""`
- Test that `ImageUploadField` renders the preview `<img>` and "Replace"/"Remove" buttons when `value` is a non-empty string
- Test that clicking "Remove" calls `onChange("")`
- Test that `onChange` is called with the FileReader data URL on valid file selection (mock `FileReader`)

### Property-Based Testing Approach

**Property Test Library**: fast-check

- **Size boundary**: for any file with `size` ∈ `[0, MAX_FILE_SIZE_BYTES]` and valid MIME type → `validateImageFile` returns `{ valid: true }`
- **Type invariant**: for any MIME string not in `ALLOWED_MIME_TYPES` → `validateImageFile` returns `{ valid: false }`
- **Data URL passthrough**: `onChange` receives exactly the string produced by `FileReader.readAsDataURL` — no transformation is applied

### Integration Testing Approach

- Simulate file selection with a `File` stub (valid JPEG, valid size) and assert `onChange` is called with a `data:image/jpeg;base64,...` string
- Simulate file selection with an invalid MIME type and assert `onChange` is NOT called and a toast is triggered
- Simulate file selection with a file > 5 MB and assert `onChange` is NOT called and a toast is triggered

---

## Performance Considerations

- `FileReader.readAsDataURL` is non-blocking; the callback fires asynchronously but typically within milliseconds for ≤ 5 MB files — no loading spinner is needed
- Base64 data URLs are roughly 33% larger than the original binary; a 5 MB image becomes ~6.7 MB in the JSON body. This adds latency on form submit for large images but is acceptable for an admin-only flow at this stage
- Display surfaces use the stored string directly — no additional transformation is needed at render time

---

## Security Considerations

- **Client-side validation only**: MIME type and size are validated in the browser. This is appropriate here because the image string is just data stored in MongoDB — there is no server-side execution of the image payload
- **No credentials required**: the entire flow is client-side; there are no API keys, secrets, or environment variables involved in image handling
- **No server filesystem writes**: the image never touches the server filesystem; it travels as a JSON string field

---

## Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react-hot-toast` | `^2.6.0` (already installed) | Client-side error/success toasts |
| `lucide-react` | already installed | `Upload`, `X`, `Image` icons in the upload widget |

**No new packages required.** No environment variables required.
