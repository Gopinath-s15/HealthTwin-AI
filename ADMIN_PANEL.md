# Admin Panel Documentation

## Overview

The Admin Panel is a simple interface for admins to search for patient records using HealthTwin ID and view their complete medical history including prescriptions, reports, and documents.

**Access URL:** `http://localhost:5173/admin-search`

---

## Features

✅ Search patients by HealthTwin ID  
✅ Display comprehensive patient details  
✅ View all prescriptions with OCR extracted text  
✅ Browse medical reports (Scan, Lab, X-ray, MRI, Blood)  
✅ Access uploaded medical documents with download/preview  
✅ Responsive design optimized for desktop and mobile  
✅ Dark mode support  
✅ Smooth animations and transitions  

---

## Component Structure

### 1. **AdminSearch.tsx** (Main Page)
- **Location:** `src/pages/AdminSearch.tsx`
- **Purpose:** Main search interface and data aggregation
- **Features:**
  - HealthTwin ID input field
  - Search button with loading state
  - Error handling with user-friendly messages
  - API integration using axios

### 2. **PatientDetails.tsx** (Component)
- **Location:** `src/components/PatientDetails.tsx`
- **Purpose:** Display patient information in a card grid layout
- **Displays:**
  - Patient Name
  - Age
  - Gender
  - Blood Group
  - Phone Number
  - Address
  - Email (if available)

### 3. **PrescriptionSection.tsx** (Component)
- **Location:** `src/components/PrescriptionSection.tsx`
- **Purpose:** Display all prescriptions with medical details
- **Features:**
  - Prescription image preview
  - Doctor name and date
  - Medicine list/OCR extracted text
  - Grid layout for multiple prescriptions

### 4. **ReportsSection.tsx** (Component)
- **Location:** `src/components/ReportsSection.tsx`
- **Purpose:** Organized display of medical reports
- **Report Types:**
  - Scan Reports (Blue)
  - Lab Reports (Purple)
  - X-ray Reports (Orange)
  - MRI Reports (Green)
  - Blood Reports (Red)
- **Features:**
  - View button - opens file in new tab
  - Download button - downloads file
  - Upload date display
  - Report description
  - Category-based grouping

### 5. **DocumentsSection.tsx** (Component)
- **Location:** `src/components/DocumentsSection.tsx`
- **Purpose:** Manage uploaded medical documents
- **Features:**
  - Auto-categorization by file type
  - Medical Images (Cyan)
  - PDF Documents (Red)
  - Generic Documents (Gray)
  - View and Download functionality

---

## API Endpoint Requirements

### Search Patient

**Endpoint:** `GET /api/patient/{healthTwinId}`

**Response Format:**
```json
{
  "patient": {
    "id": "string",
    "healthTwinId": "string",
    "name": "string",
    "age": number,
    "gender": "string",
    "bloodGroup": "string",
    "phoneNumber": "string",
    "address": "string",
    "email": "string (optional)"
  },
  "prescriptions": [
    {
      "id": "string",
      "prescriptionImage": "string (url)",
      "ocrText": "string",
      "doctorName": "string",
      "date": "string (ISO 8601)",
      "medicines": ["string"] // optional array of medicine names
    }
  ],
  "reports": [
    {
      "id": "string",
      "type": "scan|lab|xray|mri|blood",
      "name": "string",
      "fileUrl": "string (url)",
      "uploadDate": "string (ISO 8601)",
      "description": "string (optional)"
    }
  ],
  "documents": [
    {
      "id": "string",
      "name": "string",
      "fileUrl": "string (url)",
      "type": "string (e.g., 'image/jpeg', 'application/pdf')",
      "uploadDate": "string (ISO 8601)"
    }
  ]
}
```

**Error Response (404):**
```json
{
  "message": "No patient found with this HealthTwin ID"
}
```

---

## Example API Implementation

### Using Supabase

```typescript
// src/integrations/supabase/patientApi.ts
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);

export async function getPatientByHealthTwinId(healthTwinId: string) {
  try {
    // Fetch patient details
    const { data: patient, error: patientError } = await supabase
      .from("patients")
      .select("*")
      .eq("healthTwinId", healthTwinId)
      .single();

    if (patientError) throw new Error(patientError.message);

    // Fetch prescriptions
    const { data: prescriptions } = await supabase
      .from("prescriptions")
      .select("*")
      .eq("patient_id", patient.id);

    // Fetch reports
    const { data: reports } = await supabase
      .from("reports")
      .select("*")
      .eq("patient_id", patient.id);

    // Fetch documents
    const { data: documents } = await supabase
      .from("documents")
      .select("*")
      .eq("patient_id", patient.id);

    return {
      patient,
      prescriptions: prescriptions || [],
      reports: reports || [],
      documents: documents || [],
    };
  } catch (error) {
    throw error;
  }
}
```

### Using Express.js Backend

```javascript
// backend/routes/patient.js
app.get("/api/patient/:healthTwinId", async (req, res) => {
  try {
    const { healthTwinId } = req.params;

    const patient = await Patient.findOne({ healthTwinId });
    if (!patient) {
      return res.status(404).json({
        message: "No patient found with this HealthTwin ID",
      });
    }

    const prescriptions = await Prescription.find({ patientId: patient._id });
    const reports = await Report.find({ patientId: patient._id });
    const documents = await Document.find({ patientId: patient._id });

    res.json({
      patient,
      prescriptions,
      reports,
      documents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
```

---

## Usage Guide

### 1. **Access the Admin Panel**
Navigate to: `http://localhost:5173/admin-search`

### 2. **Search for a Patient**
1. Enter a HealthTwin ID (e.g., `HT-2026-001`)
2. Click the "Search" button
3. Wait for data to load

### 3. **View Patient Details**
The patient information will appear in an organized grid with icons for quick identification.

### 4. **Review Prescriptions**
- See prescription images (if available)
- Read OCR extracted medicine information
- Check doctor name and prescription date

### 5. **Access Reports**
- Reports are grouped by type (Scan, Lab, X-ray, etc.)
- Click "View" to preview in a new tab
- Click "Download" to save the file locally

### 6. **Download Documents**
- Same view/download functionality as reports
- Documents are categorized by file type

---

## Error Handling

The Admin Panel includes comprehensive error handling:

- **Invalid HealthTwin ID:** Shows validation error
- **Patient Not Found:** Displays "No patient found" message
- **API Errors:** Shows user-friendly error messages
- **Network Issues:** Gracefully handles network failures

---

## Styling & UI

- **Framework:** Tailwind CSS
- **UI Components:** Shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Responsive:** Mobile-first design

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Future Enhancements

- [ ] Export patient data as PDF
- [ ] Print patient records
- [ ] Advanced search filters
- [ ] Patient comparison
- [ ] Medical history timeline
- [ ] AI-powered insights
- [ ] Audit logs for admin actions
- [ ] User role-based permissions

---

## Troubleshooting

### Patient data not loading
- Verify HealthTwin ID format
- Check API endpoint is running
- Confirm data exists in database
- Check browser console for errors

### Images not displaying
- Verify file URLs are accessible
- Check CORS configuration
- Ensure files haven't been deleted

### Download not working
- Verify file URLs are publicly accessible
- Check browser's download settings
- Try different file formats

---

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify API endpoint configuration
3. Review the component documentation above
4. Contact the development team

