# Tasks: Fitness Centre Image Upload

## Task List

- [x] 1. Create the `ImageUploadField` component
  - [x] 1.1 Create `components/ImageUploadField/ImageUploadField.tsx` accepting `{ value: string; onChange: (url: string) => void; label?: string }` props; add a `useRef` for the hidden `<input type="file" accept=".jpg,.jpeg,.png,.webp">` and wire it so clicking anywhere in the upload area (or an explicit "Upload Image" button) calls `fileInputRef.current.click()`
  - [x] 1.2 Implement `validateImageFile(file: File)`: check `file.type` against `['image/jpeg', 'image/png', 'image/webp']` and `file.size` against `5 * 1024 * 1024`; return `{ valid: true }` or `{ valid: false, reason: string }`
  - [x] 1.3 Implement the `onChange` handler for the file input: call `validateImageFile`; on failure call `toast.error(reason)` and reset `event.target.value`; on success use `FileReader.readAsDataURL` and in the `onload` callback call `props.onChange(e.target.result as string)` then reset the input value so the same file can be re-selected
  - [x] 1.4 Render the upload placeholder (lucide `ImageIcon` + "Upload Image" text) when `value` is `""`; render `<img src={value}>` preview with `object-fit: cover` when `value` is non-empty
  - [x] 1.5 Render "Replace" and "Remove" buttons when `value` is non-empty; "Replace" calls `fileInputRef.current.click()`; "Remove" calls `props.onChange("")`
  - [x] 1.6 Handle the `FileReader` `onerror` case: call `toast.error("Failed to read image file")`

- [x] 2. Integrate `ImageUploadField` into the Admin Fitness Centres page
  - [x] 2.1 In `app/dashboard/admin/fitness-centres/page.tsx`, remove the `<input type="url">` / `<label>` "Centre Image URL" block from the 2-column form grid
  - [x] 2.2 Import `ImageUploadField` from `@/components/ImageUploadField/ImageUploadField` and render `<ImageUploadField label="Centre Image" value={formData.image} onChange={(url) => setFormData({ ...formData, image: url })} />` in place of the removed input; place it spanning the full grid width (`gridColumn: '1 / -1'`) or in the existing single-column slot — match the visual rhythm of the surrounding fields
  - [x] 2.3 Confirm (no code change needed) that `emptyFormData.image` is already `""` and that `handleEdit` already sets `formData` from the centre record, so `formData.image` is pre-populated correctly when editing an existing centre

- [x] 3. Verify no backend changes are needed
  - [x] 3.1 Confirm `app/api/fitness-centre/route.ts` POST handler already reads and persists the `image` field from the JSON body — no changes required
  - [x] 3.2 Confirm `models/FitnessCentre.ts` has `image: { type: String }` — base64 data URLs are valid strings, no schema change required

- [x] 4. Verify display surfaces require no changes
  - [x] 4.1 Confirm `app/dashboard/admin/fitness-centres/page.tsx` card grid renders `centre.image` via `{centre.image && <img src={centre.image} ...>}` — base64 data URLs render correctly, no changes needed
  - [x] 4.2 Confirm `app/fitness-centres/page.tsx` uses `backgroundImage: \`url(${centre.image})\`` — base64 data URLs work identically, no changes needed
  - [x] 4.3 Confirm `app/dashboard/fitness/page.tsx` uses both `<img src={centre.image}>` (sidebar thumbnail) and `backgroundImage: \`url(${selectedCentre.image})\`` (detail panel hero) — both patterns work with base64 data URLs, no changes needed
