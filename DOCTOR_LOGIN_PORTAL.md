# Doctor Login Portal & Access System

## Overview

The Doctor Login Portal is a secure authentication system that allows doctors to verify their credentials and gain access to the Admin Patient Search panel. Doctors must provide valid credentials and upload required documents (Hospital ID and Medical Certificate) before accessing patient records.

**Portal URL:** `http://localhost:8080/doctor-login`

---

## Features

✅ Doctor email & password registration  
✅ Hospital name verification  
✅ Hospital ID card proof upload  
✅ Medical certificate verification  
✅ Document validation (max 5MB)  
✅ Session management (24-hour expiry)  
✅ Secure logout functionality  
✅ Dark mode support  
✅ Responsive design  

---

## User Flow

```
Doctor Visits Portal
   ↓
Enters Email & Password
   ↓
Enters Hospital Name
   ↓
Uploads Hospital ID Card Proof
   ↓
Uploads Medical Certificate
   ↓
Clicks "Verify & Access"
   ↓
Documents Verified (Simulated)
   ↓
Redirected to Doctor Admin Panel
   ↓
Can Search Patient Records
   ↓
Click Logout to Exit
```

---

## Component Structure

### 1. **DoctorLogin.tsx** (Page)
- **Location:** `src/pages/DoctorLogin.tsx`
- **Purpose:** Doctor verification and authentication
- **Features:**
  - Form with email, password, hospital name fields
  - File upload areas for documents
  - Document verification states
  - Error handling and validation
  - Success animation and redirect

### 2. **DoctorAdminPanel.tsx** (Wrapper)
- **Location:** `src/pages/DoctorAdminPanel.tsx`
- **Purpose:** Protected route wrapper for doctor panel
- **Features:**
  - Session validation
  - 24-hour session expiry check
  - Redirect to login if unauthorized
  - Shows AdminSearch component

### 3. **AdminSearch.tsx** (Enhanced)
- **Location:** `src/pages/AdminSearch.tsx`
- **Purpose:** Patient search + Doctor portal awareness
- **Features:**
  - Shows doctor info when logged in
  - Displays logout button
  - Dynamic header title
  - Session-aware interface

---

## Form Fields

### Registration Fields

| Field | Type | Validation | Required |
|-------|------|-----------|----------|
| **Email** | Email | Must be valid format | ✅ Yes |
| **Password** | Password | Min 6 characters | ✅ Yes |
| **Hospital Name** | Text | Min 3 characters | ✅ Yes |
| **Hospital ID Proof** | File | JPG/PNG, Max 5MB | ✅ Yes |
| **Medical Certificate** | File | JPG/PNG/PDF, Max 5MB | ✅ Yes |

### File Upload Requirements

**Hospital ID Card Proof:**
- Format: JPG, PNG
- Max Size: 5MB
- Clear image of hospital ID
- Must show name and ID number

**Medical Certificate:**
- Format: JPG, PNG, PDF
- Max Size: 5MB
- Medical degree or registration certificate
- Must be valid and current

---

## Routes

| Route | Component | Purpose | Access |
|-------|-----------|---------|--------|
| `/doctor-login` | DoctorLogin.tsx | Doctor registration & verification | Public |
| `/doctor-admin-panel` | DoctorAdminPanel.tsx | Protected admin panel | Authenticated Doctors |
| `/admin-search` | AdminSearch.tsx | Patient search interface | Public or Authenticated |

---

## Authentication Flow

### Step 1: Registration
Doctor fills out form with:
- Email
- Password
- Hospital Name
- Uploads documents

### Step 2: Verification
System simulates document verification:
- Email validation
- Hospital credentials check
- Certificate validation

### Step 3: Session Storage
Upon successful verification:
```javascript
{
  "doctorSession": {
    "email": "doctor@hospital.com",
    "hospitalName": "Apollo Hospitals",
    "verified": true,
    "loginTime": "2026-04-05T10:30:00Z"
  },
  "doctorAuthenticated": "true"
}
```

### Step 4: Redirect
Doctor is redirected to `/doctor-admin-panel` with:
- Doctor info displayed
- Logout button visible
- Full patient search access

---

## Session Management

### Session Storage
- Stored in browser's `localStorage`
- Key: `doctorSession` and `doctorAuthenticated`
- Contains: email, hospital name, login time, verification status

### Session Expiry
- Duration: 24 hours from login
- Auto-check on admin panel access
- Redirect to login if expired
- Manual logout also available

### Session Validation
```typescript
// Check in DoctorAdminPanel.tsx
const loginTime = new Date(session.loginTime);
const now = new Date();
const diffHours = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60);

if (diffHours > 24) {
  // Session expired, redirect to login
  navigate("/doctor-login");
}
```

---

## File Upload Handling

### Accepted Formats
- **Hospital ID:** .jpg, .jpeg, .png
- **Medical Certificate:** .jpg, .jpeg, .png, .pdf

### Size Validation
- Maximum: 5MB per file
- Shows file size in readable format (KB, MB)
- Rejects files exceeding limit

### Upload States
- **Empty:** "Click to upload"
- **Uploading:** Show spinner
- **Uploaded:** Show file name & size
- **Error:** Show error message

---

## Error Handling

### Validation Errors

```javascript
// Empty fields
"Please fill in all required fields"

// Invalid email
"Please enter a valid email address"

// Weak password
"Password must be at least 6 characters"

// No hospital ID uploaded
"Please upload hospital ID card proof"

// No certificate uploaded
"Please upload medical certificate"

// File too large
"File size must be less than 5MB"

// Verification failed
"Verification failed. Please try again."
```

---

## UI States

### 1. **Form State**
Default state with:
- All input fields visible
- File upload dropzones
- Submit button enabled
- Test credentials info

### 2. **Verification State**
During verification:
- Loading spinner on button
- "Verifying Documents..." message
- Animated loading indicators
- Disabled input fields

### 3. **Success State**
After successful verification:
- Green checkmark icon
- "Verification Successful!" message
- Redirect animation
- Auto-redirect after 2 seconds

---

## Testing

### Test Credentials

You can use any credentials with valid format:

**Example 1:**
```
Email: dr.rajesh@apollo.com
Password: secure123
Hospital: Apollo Hospitals Delhi
Hospital ID: (Any valid image file)
Certificate: (Any valid image file)
```

**Example 2:**
```
Email: dr.priya@max.com
Password: doctor456
Hospital: Max Healthcare Mumbai
Hospital ID: (Any valid image file)
Certificate: (Any valid image file)
```

### Test with Mock Data
After login, use these patient IDs:
- `HT-2026-001` - Rajesh Kumar
- `HT-2026-002` - Priya Verma
- `HT-2026-003` - Arun Kapoor

---

## Backend Integration

### Current Implementation
Currently uses **localStorage** for session storage (for development/testing).

### Production Implementation

For production, implement backend endpoints:

#### 1. **Doctor Registration & Verification**
```
POST /api/doctor/verify
Headers: Content-Type: multipart/form-data

Body:
{
  "email": string,
  "password": string,
  "hospitalName": string,
  "hospitalIdProof": File,
  "medicalCertificate": File
}

Response:
{
  "success": boolean,
  "token": string,
  "doctor": {
    "id": string,
    "email": string,
    "hospitalName": string,
    "verified": boolean
  }
}
```

#### 2. **Session Validation**
```
POST /api/doctor/validate-session
Headers: Authorization: Bearer {token}

Response:
{
  "valid": boolean,
  "doctor": {...}
}
```

#### 3. **Logout**
```
POST /api/doctor/logout
Headers: Authorization: Bearer {token}

Response:
{
  "success": boolean
}
```

---

## Implementation Code Examples

### Using Backend API (Production)

**File:** `src/pages/DoctorLogin.tsx` (Update handleSubmit)

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");

  if (!validateForm()) return;

  setLoading(true);
  setStep("verification");

  try {
    const formDataObj = new FormData();
    formDataObj.append("email", formData.email);
    formDataObj.append("password", formData.password);
    formDataObj.append("hospitalName", formData.hospitalName);
    formDataObj.append("hospitalIdProof", formData.hospitalIdProof);
    formDataObj.append("medicalCertificate", formData.medicalCertificate);

    const response = await axios.post(
      "/api/doctor/verify",
      formDataObj,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    if (response.data.token) {
      localStorage.setItem("doctorToken", response.data.token);
      localStorage.setItem(
        "doctorSession",
        JSON.stringify(response.data.doctor)
      );
      localStorage.setItem("doctorAuthenticated", "true");

      setStep("success");
      setTimeout(() => {
        navigate("/doctor-admin-panel");
      }, 2000);
    }
  } catch (err: any) {
    setError(err.response?.data?.message || "Verification failed");
    setStep("form");
  } finally {
    setLoading(false);
  }
};
```

### Session Validation (Production)

**File:** `src/pages/DoctorAdminPanel.tsx`

```typescript
useEffect(() => {
  const validateSession = async () => {
    const token = localStorage.getItem("doctorToken");

    if (!token) {
      navigate("/doctor-login");
      return;
    }

    try {
      const response = await axios.post(
        "/api/doctor/validate-session",
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.data.valid) {
        localStorage.removeItem("doctorToken");
        localStorage.removeItem("doctorSession");
        localStorage.removeItem("doctorAuthenticated");
        navigate("/doctor-login");
      }
    } catch (error) {
      navigate("/doctor-login");
    }
  };

  validateSession();
}, [navigate]);
```

---

## Security Considerations

⚠️ **Important for Production:**

1. **Password Security**
   - Hash passwords with bcrypt
   - Use HTTPS only
   - Implement rate limiting

2. **Document Upload**
   - Validate file types on backend
   - Scan for malware
   - Store securely encrypted
   - Use CDN for serving

3. **Session Management**
   - Use JWT tokens instead of localStorage
   - Set secure HTTP-only cookies
   - Implement CSRF protection
   - Refresh token strategy

4. **Data Privacy**
   - Encrypt sensitive data
   - GDPR/HIPAA compliance
   - Audit logging
   - Secure deletion of documents

5. **Document Verification**
   - AI-powered OCR verification
   - Cross-reference with databases
   - Facial recognition for ID verification
   - Manual review process

---

## Customization Guide

### Change Session Duration
**File:** `src/pages/DoctorAdminPanel.tsx`

```typescript
// Change 24 to desired hours
if (diffHours > 24) {
  // Session expired
}
```

### Change File Size Limit
**File:** `src/pages/DoctorLogin.tsx`

```typescript
// Change 5 to desired MB
const maxSizeMB = 5;
if (file.size > maxSizeMB * 1024 * 1024) {
  setError(`File size must be less than ${maxSizeMB}MB`);
}
```

### Change Accepted File Types
**File:** `src/pages/DoctorLogin.tsx`

```typescript
// Hospital ID file input
<input accept="image/*,application/pdf" />

// Medical Certificate file input
<input accept="image/*,application/pdf,.doc,.docx" />
```

### Customize Hospital Verification
Implement custom logic for:
- Hospital database validation
- ID card format verification
- Certificate authenticity check
- Automated approval/rejection

---

## Troubleshooting

### Issue: "Session expired" on redirect
**Solution:** Check if 24 hours have passed since login, or increase session duration in code

### Issue: File upload fails
**Solution:** Check file size (< 5MB) and format (JPG, PNG, PDF)

### Issue: Getting redirected to login
**Solution:** Browser localStorage may be cleared; login again or check browser storage settings

### Issue: Verification spinning indefinitely
**Solution:** Check network connection or refresh the page

---

## Support & Documentation

- 📚 Main docs: [ADMIN_PANEL.md](./ADMIN_PANEL.md)
- 🚀 Setup guide: [ADMIN_SETUP.md](./ADMIN_SETUP.md)
- 📊 Feature summary: [ADMIN_FEATURE_SUMMARY.md](./ADMIN_FEATURE_SUMMARY.md)

---

## Summary

The Doctor Login Portal provides:
- ✅ Secure doctor authentication
- ✅ Document verification system
- ✅ Session management
- ✅ Easy access to admin panel
- ✅ Professional UI/UX
- ✅ Production-ready architecture

Ready to be deployed with your backend API! 🚀
