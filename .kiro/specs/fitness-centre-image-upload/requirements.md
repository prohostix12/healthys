# Requirements: Fitness Centre Image Upload

## Overview

Replace the free-text "Centre Image URL" input in the Admin Panel's Fitness Centre Management form with a clickable file-picker-based upload area. Admins browse local files, get instant client-side validation and preview via `FileReader`, and the resulting base64 data URL is stored as the `image` field in MongoDB with the rest of the form data. No external services, no API route changes, no new backend code.

---

## Requirements

### 1. File Picker Integration

#### 1.1 Clickable Upload Area Opens File Picker
**As an** admin managing fitness centres,
**I want** clicking the image upload area or an "Upload Image" button to open my device's native file picker,
**so that** I can select an image from any local folder without manually typing a URL.

**Acceptance Criteria:**
- Clicking the image placeholder area triggers `<input type="file">` click
- Clicking a clearly labelled "Upload Image" button also triggers the file picker
- The file picker opens with `accept=".jpg,.jpeg,.png,.webp"` so only accepted formats are shown by default
- The behaviour works on desktop browsers (Chrome, Firefox, Edge, Safari)

---

#### 1.2 Support for Required Image Formats
**As an** admin,
**I want** to be able to select JPG, JPEG, PNG, and WEBP images,
**so that** common fitness centre photo formats are all accepted.

**Acceptance Criteria:**
- Files with MIME type `image/jpeg` (covers `.jpg` and `.jpeg`), `image/png`, and `image/webp` are accepted
- Any other MIME type (e.g. `image/gif`, `application/pdf`) is rejected with an error message
- The rejection happens client-side immediately on file selection — no further processing occurs for rejected files

---

### 2. Client-Side Validation

#### 2.1 File Type Validation
**As an** admin,
**I want** the system to tell me immediately if I select an unsupported file type,
**so that** I get instant feedback without any delay.

**Acceptance Criteria:**
- On file selection, the MIME type (`file.type`) is checked against `['image/jpeg', 'image/png', 'image/webp']` before any FileReader operation begins
- If invalid, a toast error displays: "Only JPG, JPEG, PNG, and WEBP images are allowed"
- The file input is reset so the admin can immediately select another file
- `onChange` is not called for an invalid file type

---

#### 2.2 File Size Validation
**As an** admin,
**I want** the system to reject images larger than 5 MB,
**so that** the form submission remains fast and MongoDB document size stays reasonable.

**Acceptance Criteria:**
- Files with `size` ≤ 5,242,880 bytes (5 MB) pass the size check
- Files with `size` > 5,242,880 bytes are rejected with a toast error: "Image must be smaller than 5 MB"
- The file input is reset on rejection
- `onChange` is not called for an oversized file

---

### 3. Image Preview

#### 3.1 Instant Preview After Selection
**As an** admin,
**I want** to see a preview of the selected image immediately after choosing it,
**so that** I can confirm I selected the right photo before saving the form.

**Acceptance Criteria:**
- A preview of the selected image is displayed in the upload area as soon as a valid file is chosen
- The preview is generated using `FileReader.readAsDataURL` — it appears with no network round-trip
- The preview image fills the upload area with `object-fit: cover`
- The preview is the same base64 data URL that will be stored — there is no separate "uploading" phase

---

#### 3.2 Replace Image
**As an** admin,
**I want** to replace the selected image before saving,
**so that** I can correct a wrong selection without cancelling the whole form.

**Acceptance Criteria:**
- When a preview is showing, a "Replace" button is visible
- Clicking "Replace" opens the file picker again
- After a new file is selected, the preview and `formData.image` update to the new base64 data URL
- The previous data URL is discarded (no external resource to clean up)

---

#### 3.3 Remove Image
**As an** admin,
**I want** to remove the selected image before saving,
**so that** I can save a fitness centre without an image.

**Acceptance Criteria:**
- When a preview is showing, a "Remove" button is visible
- Clicking "Remove" clears the preview and calls `onChange("")`
- After removal, the upload placeholder is shown again
- The fitness centre can be saved without an image (the `image` field is optional in the schema)

---

### 4. Base64 Data URL Storage in MongoDB

#### 4.1 Image Stored as Base64 Data URL
**As a** system,
**I want** the base64 data URL produced by `FileReader` to be stored directly in the `FitnessCentre` MongoDB document's `image` field,
**so that** no separate upload infrastructure is required.

**Acceptance Criteria:**
- `formData.image` is set to the base64 data URL string returned by `FileReader.readAsDataURL`
- This value is submitted as part of the existing `POST /api/fitness-centre` JSON body — no route changes are needed
- The existing `POST /api/fitness-centre` route handler already accepts and persists whatever string is in the `image` field
- The existing `FitnessCentre` schema (`image: { type: String }`) stores the value without any modification
- No new API routes, no new environment variables, and no backend changes are required

---

#### 4.2 Pre-Population on Edit
**As an** admin,
**I want** the existing image to be shown as a preview when I edit a fitness centre that already has an image,
**so that** I know the current image and can choose to keep, replace, or remove it.

**Acceptance Criteria:**
- When `handleEdit` is called, `formData.image` is populated from the existing centre record
- `ImageUploadField` receives the existing value via its `value` prop and renders it as a preview (whether it is a base64 data URL or a legacy URL string)
- The admin can keep the existing image (submit without changing it), replace it, or remove it

---

### 5. Display Across All Surfaces

#### 5.1 Admin Panel Card Grid
**As an** admin,
**I want** uploaded images displayed on fitness centre cards in the Admin Panel,
**so that** I can visually identify centres at a glance.

**Acceptance Criteria:**
- The existing `<img src={centre.image}>` rendering in the Admin Panel card grid (`app/dashboard/admin/fitness-centres/page.tsx`) displays base64 data URLs correctly — no code changes needed
- A centre with no image (`image: ""`) continues to hide the `<img>` element (the existing `{centre.image && <img ...>}` guard handles this)

---

#### 5.2 Public Fitness Centres Page
**As a** website visitor,
**I want** fitness centre images shown on the public listing page,
**so that** I can visually browse available centres.

**Acceptance Criteria:**
- The `backgroundImage: url(${centre.image})` style in `app/fitness-centres/page.tsx` renders base64 data URLs correctly — no code changes needed
- The detail page (`app/fitness-centres/[id]/page.tsx`) renders correctly using the same pattern

---

#### 5.3 Fitness Panel Dashboard
**As a** fitness panel user,
**I want** centre images shown in the Fitness Panel dashboard,
**so that** the directory view is visually informative.

**Acceptance Criteria:**
- The `<img src={centre.image}>` thumbnail and `backgroundImage: url(${selectedCentre.image})` in `app/dashboard/fitness/page.tsx` render base64 data URLs correctly — no code changes needed

---

### 6. Reusable Upload Component

#### 6.1 `ImageUploadField` Component
**As a** developer,
**I want** the image upload logic encapsulated in a reusable component,
**so that** it can be dropped into other admin forms in the future.

**Acceptance Criteria:**
- A `components/ImageUploadField/ImageUploadField.tsx` component is created
- It accepts `value: string`, `onChange: (url: string) => void`, and optional `label?: string` props
- It is a controlled component — the parent owns the image value state
- The component handles all internal concerns: file picker trigger, client-side validation, `FileReader` preview, replace/remove controls, and error toasts
- The component is used in `FitnessCentresManagement` to replace the existing `<input type="url">` field
- The component has no dependency on any external upload service
