/**
 * Mock Patient API Service
 * 
 * This service provides mock data for testing the Admin Panel
 * during development. Replace with real API calls when ready.
 * 
 * Usage in AdminSearch.tsx:
 * import { mockGetPatientData } from "@/services/mockPatientAPI";
 * 
 * const response = await mockGetPatientData(healthTwinId);
 */

interface PatientData {
  patient: {
    id: string;
    healthTwinId: string;
    name: string;
    age: number;
    gender: string;
    bloodGroup: string;
    phoneNumber: string;
    address: string;
    email?: string;
  };
  prescriptions: Array<{
    id: string;
    prescriptionImage?: string;
    ocrText: string;
    doctorName: string;
    date: string;
    medicines?: string[];
  }>;
  reports: Array<{
    id: string;
    type: string;
    name: string;
    fileUrl: string;
    uploadDate: string;
    description?: string;
  }>;
  documents: Array<{
    id: string;
    name: string;
    fileUrl: string;
    type: string;
    uploadDate: string;
  }>;
}

// Mock database of patients
const mockPatients: Record<string, PatientData> = {
  "HT-2026-001": {
    patient: {
      id: "pat-001",
      healthTwinId: "HT-2026-001",
      name: "Rajesh Kumar",
      age: 45,
      gender: "Male",
      bloodGroup: "O+",
      phoneNumber: "+91-9876543210",
      address: "123 Medical Park, New Delhi, India",
      email: "rajesh.kumar@email.com",
    },
    prescriptions: [
      {
        id: "presc-001",
        prescriptionImage:
          "https://images.unsplash.com/photo-1576091160550-112173f31c77?w=400&h=600&fit=crop",
        ocrText:
          "1. Aspirin 500mg - Once daily after food\n2. Metformin 500mg - Twice daily before meals\n3. Vitamin D 1000IU - Once daily",
        doctorName: "Dr. Priya Sharma",
        date: "2024-03-20T10:00:00Z",
        medicines: [
          "Aspirin 500mg - Once daily after meals",
          "Metformin 500mg - Twice daily before meals",
          "Vitamin D 1000IU - Once daily with breakfast",
        ],
      },
      {
        id: "presc-002",
        ocrText: "1. Lisinopril 10mg - Once daily evening\n2. Continue Aspirin",
        doctorName: "Dr. Amit Singh",
        date: "2024-02-10T14:30:00Z",
        medicines: [
          "Lisinopril 10mg - Once daily in evening",
          "Continue Aspirin 500mg",
        ],
      },
    ],
    reports: [
      {
        id: "report-001",
        type: "blood",
        name: "Complete Blood Count (CBC)",
        fileUrl: "https://via.placeholder.com/800x600?text=Blood+Report",
        uploadDate: "2024-03-15T09:00:00Z",
        description: "CBC results - All values within normal range",
      },
      {
        id: "report-002",
        type: "lab",
        name: "Lipid Profile Report",
        fileUrl: "https://via.placeholder.com/800x600?text=Lab+Report",
        uploadDate: "2024-03-10T11:00:00Z",
        description: "Cholesterol levels within recommended range",
      },
      {
        id: "report-003",
        type: "xray",
        name: "Chest X-Ray",
        fileUrl: "https://via.placeholder.com/800x600?text=Chest+X-Ray",
        uploadDate: "2024-02-28T10:00:00Z",
        description: "Chest X-ray shows clear lungs",
      },
      {
        id: "report-004",
        type: "scan",
        name: "Abdominal Ultrasound",
        fileUrl: "https://via.placeholder.com/800x600?text=Ultrasound",
        uploadDate: "2024-02-15T14:00:00Z",
        description: "Abdominal ultrasound - liver and kidneys normal",
      },
    ],
    documents: [
      {
        id: "doc-001",
        name: "Medical History Summary 2024",
        fileUrl: "https://via.placeholder.com/800x600?text=Medical+History",
        type: "application/pdf",
        uploadDate: "2024-01-15T15:00:00Z",
      },
      {
        id: "doc-002",
        name: "Previous Medical Records",
        fileUrl: "https://via.placeholder.com/800x600?text=Medical+Records",
        type: "image/jpeg",
        uploadDate: "2024-01-10T12:00:00Z",
      },
    ],
  },
  "HT-2026-002": {
    patient: {
      id: "pat-002",
      healthTwinId: "HT-2026-002",
      name: "Priya Verma",
      age: 32,
      gender: "Female",
      bloodGroup: "B+",
      phoneNumber: "+91-8765432109",
      address: "456 Health Avenue, Mumbai, India",
      email: "priya.verma@email.com",
    },
    prescriptions: [
      {
        id: "presc-003",
        prescriptionImage:
          "https://images.unsplash.com/photo-1576091160679-112df57d32ae?w=400&h=600&fit=crop",
        ocrText:
          "1. Prenatal Vitamins - Once daily\n2. Iron Supplement - Once daily\n3. Folic Acid 400mcg - Once daily",
        doctorName: "Dr. Neha Gupta",
        date: "2024-03-22T09:00:00Z",
        medicines: [
          "Prenatal Vitamins - Once daily",
          "Iron Supplement 500mg - Once daily",
          "Folic Acid 400mcg - Once daily",
        ],
      },
    ],
    reports: [
      {
        id: "report-005",
        type: "scan",
        name: "Pregnancy Ultrasound",
        fileUrl: "https://via.placeholder.com/800x600?text=Ultrasound",
        uploadDate: "2024-03-20T10:30:00Z",
        description: "Ultrasound shows healthy pregnancy at 20 weeks",
      },
      {
        id: "report-006",
        type: "lab",
        name: "Prenatal Blood Panel",
        fileUrl: "https://via.placeholder.com/800x600?text=Lab+Report",
        uploadDate: "2024-03-15T11:00:00Z",
        description: "All prenatal screening tests normal",
      },
    ],
    documents: [
      {
        id: "doc-003",
        name: "Pregnancy Record",
        fileUrl: "https://via.placeholder.com/800x600?text=Pregnancy+Record",
        type: "application/pdf",
        uploadDate: "2024-03-01T13:00:00Z",
      },
    ],
  },
  "HT-2026-003": {
    patient: {
      id: "pat-003",
      healthTwinId: "HT-2026-003",
      name: "Arun Kapoor",
      age: 58,
      gender: "Male",
      bloodGroup: "A-",
      phoneNumber: "+91-7654321098",
      address: "789 Wellness Street, Bangalore, India",
    },
    prescriptions: [
      {
        id: "presc-004",
        ocrText:
          "1. Atorvastatin 20mg - Once daily evening\n2. Metoprolol 50mg - Once daily morning",
        doctorName: "Dr. Vikram Raman",
        date: "2024-03-18T15:00:00Z",
        medicines: [
          "Atorvastatin 20mg - Once daily in evening",
          "Metoprolol 50mg - Once daily in morning",
        ],
      },
    ],
    reports: [
      {
        id: "report-007",
        type: "xray",
        name: "Cardiac Stress Test",
        fileUrl: "https://via.placeholder.com/800x600?text=Stress+Test",
        uploadDate: "2024-03-10T09:00:00Z",
        description: "Stress test completed - results normal",
      },
      {
        id: "report-008",
        type: "mri",
        name: "Coronary MRI",
        fileUrl: "https://via.placeholder.com/800x600?text=MRI",
        uploadDate: "2024-03-05T10:00:00Z",
        description: "MRI shows no significant blockage",
      },
      {
        id: "report-009",
        type: "blood",
        name: "Comprehensive Metabolic Panel",
        fileUrl: "https://via.placeholder.com/800x600?text=Metabolic+Panel",
        uploadDate: "2024-02-28T11:00:00Z",
        description: "All metabolic markers within acceptable range",
      },
    ],
    documents: [],
  },
};

/**
 * Mock function to simulate API call
 * In production, replace this with actual axios call to your backend
 */
export async function mockGetPatientData(
  healthTwinId: string
): Promise<PatientData> {
  return new Promise((resolve, reject) => {
    // Simulate API latency (500-1500ms)
    const delay = Math.random() * 1000 + 500;

    setTimeout(() => {
      const data = mockPatients[healthTwinId];

      if (!data) {
        reject({
          response: {
            status: 404,
            data: {
              message: "No patient found with this HealthTwin ID",
            },
          },
        });
      } else {
        resolve(data);
      }
    }, delay);
  });
}

/**
 * Get list of available mock patient IDs
 * Useful for testing/demo purposes
 */
export function getAvailableMockPatientIds(): string[] {
  return Object.keys(mockPatients);
}

/**
 * Add new mock patient data
 * Useful for testing specific scenarios
 */
export function addMockPatient(data: PatientData): void {
  mockPatients[data.patient.healthTwinId] = data;
}
