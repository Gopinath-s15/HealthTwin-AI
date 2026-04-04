# Admin Panel Setup & Quick Start Guide

## Quick Access

**Admin Panel URL:** `http://localhost:5173/admin-search`

---

## Option 1: Using Mock Data (Testing)

### Step 1: Enable Mock API in AdminSearch.tsx

Replace the API call in your `AdminSearch.tsx` with the mock function:

```typescript
// src/pages/AdminSearch.tsx

// Add this import at the top
import { mockGetPatientData } from "@/services/mockPatientAPI";

// In the handleSearch function, replace the axios call:
try {
  // TESTING: Use this for mock data
  const response = await mockGetPatientData(healthTwinId);
  setPatientData(response);

  // PRODUCTION: Use this for real API
  // const response = await axios.get(`/api/patient/${healthTwinId}`);
  // setPatientData(response.data);
} catch (err: any) {
  // ... error handling
}
```

### Step 2: Available Test Patient IDs

Use any of these IDs to test the admin panel:

- **HT-2026-001** - Rajesh Kumar (45M) - Complete medical history
- **HT-2026-002** - Priya Verma (32F) - Pregnancy records
- **HT-2026-003** - Arun Kapoor (58M) - Cardiac records

### Step 3: Test the Admin Panel

1. Open `http://localhost:5173/admin-search`
2. Enter one of the test IDs above
3. Click Search
4. View the patient data, prescriptions, reports, and documents

---

## Option 2: Using Real API (Production)

### Step 1: Setup Backend API

Choose one of the implementation options:

#### A. Express.js + MongoDB

```bash
# Install backend dependencies
npm install express mongoose cors

# Create backend/server.js and use the template from:
# src/integrations/adminPanelAPI.template.ts
```

#### B. Python Flask

```bash
# Install Python dependencies
pip install flask pymongo python-dotenv requests flask-cors

# Create backend/app.py using the Flask template
```

#### C. Supabase

```bash
# Install Supabase client (already in your project)
npm install @supabase/supabase-js

# Create tables in Supabase dashboard:
# - patients
# - prescriptions
# - reports
# - documents
```

### Step 2: Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# For local backend API
VITE_API_BASE_URL=http://localhost:3000

# For Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

### Step 3: Update AdminSearch.tsx API Call

```typescript
// src/pages/AdminSearch.tsx

const response = await axios.get(`/api/patient/${healthTwinId}`, {
  baseURL: import.meta.env.VITE_API_BASE_URL || "",
});
setPatientData(response.data);
```

### Step 4: Insert Sample Data

**For MongoDB:**

```javascript
// Insert sample patient data
db.patients.insertOne({
  healthTwinId: "HT-2026-001",
  name: "Rajesh Kumar",
  age: 45,
  gender: "Male",
  bloodGroup: "O+",
  phoneNumber: "+91-9876543210",
  address: "123 Medical Park, Delhi, India",
  email: "rajesh.kumar@email.com",
});

// Insert prescriptions, reports, documents with matching patientId
```

**For Supabase SQL:**

```sql
INSERT INTO patients (health_twin_id, name, age, gender, blood_group, phone_number, address, email)
VALUES ('HT-2026-001', 'Rajesh Kumar', 45, 'Male', 'O+', '+91-9876543210', '123 Medical Park, Delhi, India', 'rajesh.kumar@email.com');

-- Add prescriptions, reports, documents similarly
```

---

## Component Features Summary

### 1. AdminSearch.tsx (Main Page)
- ✅ Search by HealthTwin ID
- ✅ Loading states with spinner
- ✅ Error handling with user-friendly messages
- ✅ Smooth animations
- ✅ Responsive design

### 2. PatientDetails.tsx
- ✅ Displays 7 key patient fields
- ✅ Icon-based visual indicators
- ✅ Grid layout (1 col on mobile, 2-3 cols on desktop)
- ✅ Individual animated cards

### 3. PrescriptionSection.tsx
- ✅ Shows prescription images
- ✅ Displays OCR extracted medicines
- ✅ Shows doctor name and date
- ✅ Grid layout for multiple prescriptions
- ✅ Medicine list formatting

### 4. ReportsSection.tsx
- ✅ Categorized by report type (5 types)
- ✅ Color-coded by type
- ✅ View and Download buttons
- ✅ Upload date display
- ✅ Report descriptions

### 5. DocumentsSection.tsx
- ✅ Auto-categorization by file type
- ✅ Support for images and PDFs
- ✅ View and Download functionality
- ✅ Upload date tracking

---

## Testing Workflow

### 1. Development Phase
```
Use Mock API → Test UI/UX → Verify Animations
```

### 2. Backend Integration Phase
```
Setup Backend → Configure API → Test with Real Data
```

### 3. Production Phase
```
Deploy Backend → Verify Endpoints → Go Live
```

---

## API Response Validation

The component expects this exact structure:

```json
{
  "patient": {
    "id": "string",
    "healthTwinId": "string",
    "name": "string",
    "age": "number",
    "gender": "string",
    "bloodGroup": "string",
    "phoneNumber": "string",
    "address": "string",
    "email": "string (optional)"
  },
  "prescriptions": [
    {
      "id": "string",
      "prescriptionImage": "string (URL)",
      "ocrText": "string",
      "doctorName": "string",
      "date": "string (ISO 8601)",
      "medicines": ["string"] // optional
    }
  ],
  "reports": [
    {
      "id": "string",
      "type": "scan|lab|xray|mri|blood",
      "name": "string",
      "fileUrl": "string (URL)",
      "uploadDate": "string (ISO 8601)",
      "description": "string (optional)"
    }
  ],
  "documents": [
    {
      "id": "string",
      "name": "string",
      "fileUrl": "string (URL)",
      "type": "string",
      "uploadDate": "string (ISO 8601)"
    }
  ]
}
```

---

## File Structure

```
HealthTwin-AI/
├── src/
│   ├── pages/
│   │   ├── AdminSearch.tsx          ⭐ Main page
│   ├── components/
│   │   ├── PatientDetails.tsx       ⭐ Patient info display
│   │   ├── PrescriptionSection.tsx  ⭐ Prescriptions
│   │   ├── ReportsSection.tsx       ⭐ Medical reports
│   │   └── DocumentsSection.tsx     ⭐ Medical documents
│   ├── services/
│   │   └── mockPatientAPI.ts        ⭐ Mock data for testing
│   └── integrations/
│       └── adminPanelAPI.template.ts ⭐ Backend templates
├── ADMIN_PANEL.md                   📖 Full documentation
├── ADMIN_SETUP.md                   📖 This file
└── App.tsx                          ✏️  Updated with routing
```

---

## Troubleshooting

### Issue: Patient data not loading
**Solution:**
1. Check HealthTwin ID format (should be like `HT-2026-001`)
2. Verify API endpoint is running
3. Open browser DevTools → Console for errors
4. Check network tab for API responses

### Issue: Images not displaying
**Solution:**
1. Verify image URLs are publicly accessible
2. Check CORS settings if using external API
3. Try with placeholder URLs first

### Issue: Animations stuttering
**Solution:**
1. Check browser performance
2. Disable other heavy browser extensions
3. Try in incognito/private mode

### Issue: TypeScript errors
**Solution:**
1. Ensure all imports are correct
2. Run `npm run lint` to check
3. Check the data types match expected format

---

## Performance Tips

- 🚀 Use CDN for file uploads
- 🚀 Optimize image sizes (< 2MB)
- 🚀 Implement pagination for large lists
- 🚀 Cache API responses with React Query
- 🚀 Use code splitting for lazy loading

---

## Security Considerations

⚠️ **Important for Production:**

1. **Authentication:** Add admin role verification
   ```typescript
   if (!user?.role?.includes('admin')) {
     return <Navigate to="/unauthorized" />;
   }
   ```

2. **Authorization:** Implement backend validation
   ```typescript
   // Backend should verify admin permissions
   const isAdmin = await checkAdminRole(req.user);
   if (!isAdmin) return res.status(403).json({ message: "Forbidden" });
   ```

3. **Data Privacy:** Encrypt sensitive data at rest and in transit

4. **Audit Logging:** Log all admin searches for compliance

---

## Next Steps

1. ✅ Choose your backend framework
2. ✅ Implement the API endpoint
3. ✅ Insert sample patient data
4. ✅ Test with mock data first
5. ✅ Integrate with real API
6. ✅ Add authentication & authorization
7. ✅ Deploy to production

---

**Questions?** Check [ADMIN_PANEL.md](./ADMIN_PANEL.md) for detailed documentation.

