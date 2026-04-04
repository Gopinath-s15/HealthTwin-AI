import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Loader2, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import PatientDetails from "@/components/PatientDetails";
import PrescriptionSection from "@/components/PrescriptionSection";
import ReportsSection from "@/components/ReportsSection";
import DocumentsSection from "@/components/DocumentsSection";
import { mockGetPatientData, getAvailableMockPatientIds } from "@/services/mockPatientAPI";

interface Patient {
  id: string;
  healthTwinId: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  phoneNumber: string;
  address: string;
  email?: string;
}

interface Prescription {
  id: string;
  prescriptionImage?: string;
  ocrText: string;
  doctorName: string;
  date: string;
  medicines?: string[];
}

interface Report {
  id: string;
  type: string; // 'scan', 'lab', 'xray', 'mri', 'blood'
  name: string;
  fileUrl: string;
  uploadDate: string;
  description?: string;
}

interface Document {
  id: string;
  name: string;
  fileUrl: string;
  type: string;
  uploadDate: string;
}

interface PatientData {
  patient: Patient | null;
  prescriptions: Prescription[];
  reports: Report[];
  documents: Document[];
}

export default function AdminSearch() {
  const navigate = useNavigate();
  const [healthTwinId, setHealthTwinId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [patientData, setPatientData] = useState<PatientData | null>(null);

  // Get doctor session info
  const doctorSession = localStorage.getItem("doctorSession")
    ? JSON.parse(localStorage.getItem("doctorSession")!)
    : null;
  const isDoctorPortal =
    localStorage.getItem("doctorAuthenticated") === "true";

  const handleLogout = () => {
    localStorage.removeItem("doctorAuthenticated");
    localStorage.removeItem("doctorSession");
    navigate("/doctor-login", { replace: true });
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!healthTwinId.trim()) {
      setError("Please enter a HealthTwin ID");
      return;
    }

    setLoading(true);
    setError("");
    setPatientData(null);

    try {
      // Use mock API for testing - replace with real API when backend is ready
      const response = await mockGetPatientData(healthTwinId);
      setPatientData(response);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "No patient found with this HealthTwin ID";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 md:p-8">
      {/* Doctor Portal Header */}
      {isDoctorPortal && doctorSession && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg text-white"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm opacity-90">Logged in as</p>
              <p className="text-lg font-semibold">{doctorSession.email}</p>
              <p className="text-sm opacity-90">
                Hospital: {doctorSession.hospitalName}
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-white text-blue-600 hover:bg-slate-100 border-0 font-semibold"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </motion.div>
      )}

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50">
            {isDoctorPortal ? "Doctor Portal" : "Admin Patient Search"}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Search patient records by HealthTwin ID
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle>Search Patient</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-2 flex-col sm:flex-row">
                <Input
                  type="text"
                  placeholder="Enter HealthTwin ID (e.g., HT-2026-001)"
                  value={healthTwinId}
                  onChange={(e) => setHealthTwinId(e.target.value)}
                  disabled={loading}
                  className="flex-1 h-11"
                />
                <Button
                  type="submit"
                  disabled={loading || !healthTwinId.trim()}
                  className="h-11 px-6 sm:w-auto w-full"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Search
                    </>
                  )}
                </Button>
              </form>

              {/* Helper: Test IDs */}
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-xs font-semibold text-blue-900 dark:text-blue-100 mb-2">
                  📝 Test with these IDs:
                </p>
                <div className="flex flex-wrap gap-2">
                  {getAvailableMockPatientIds().map((id) => (
                    <button
                      key={id}
                      onClick={() => setHealthTwinId(id)}
                      className="px-2 py-1 text-xs bg-white dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors font-mono border border-blue-300 dark:border-blue-700"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Alert variant="destructive" className="border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800">
              <AlertDescription className="text-red-800 dark:text-red-200">
                {error}
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* Patient Data Display */}
        {patientData && patientData.patient ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Patient Details */}
            <PatientDetails patient={patientData.patient} />

            {/* Prescriptions Section */}
            {patientData.prescriptions && patientData.prescriptions.length > 0 && (
              <PrescriptionSection prescriptions={patientData.prescriptions} />
            )}

            {/* Reports Section */}
            {patientData.reports && patientData.reports.length > 0 && (
              <ReportsSection reports={patientData.reports} />
            )}

            {/* Documents Section */}
            {patientData.documents && patientData.documents.length > 0 && (
              <DocumentsSection documents={patientData.documents} />
            )}
          </motion.div>
        ) : null}

        {/* Empty State */}
        {!loading && !error && !patientData && healthTwinId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <div className="text-center space-y-2">
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Search for a patient to view their records
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
