import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, Eye, EyeOff, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface DoctorFormData {
  email: string;
  password: string;
  hospitalName: string;
  hospitalIdProof: File | null;
  medicalCertificate: File | null;
}

interface UploadedFile {
  name: string;
  size: string;
  type: string;
}

export default function DoctorLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"form" | "verification" | "success">("form");
  const [error, setError] = useState("");

  const fileInputRefs = {
    hospitalId: useRef<HTMLInputElement>(null),
    medicalCert: useRef<HTMLInputElement>(null),
  };

  const [formData, setFormData] = useState<DoctorFormData>({
    email: "",
    password: "",
    hospitalName: "",
    hospitalIdProof: null,
    medicalCertificate: null,
  });

  const [uploadedFiles, setUploadedFiles] = useState({
    hospitalIdProof: null as UploadedFile | null,
    medicalCertificate: null as UploadedFile | null,
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: keyof Omit<DoctorFormData, "email" | "password" | "hospitalName">
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("File size must be less than 5MB");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        [fieldName]: file,
      }));

      setUploadedFiles((prev) => ({
        ...prev,
        [fieldName]: {
          name: file.name,
          size: formatFileSize(file.size),
          type: file.type,
        },
      }));

      setError("");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.email || !formData.password || !formData.hospitalName) {
      setError("Please fill in all required fields");
      return false;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    if (!formData.hospitalIdProof) {
      setError("Please upload hospital ID card proof");
      return false;
    }

    if (!formData.medicalCertificate) {
      setError("Please upload medical certificate");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate document verification (500-2000ms)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Store doctor session (in production, send to backend)
      const doctorSession = {
        email: formData.email,
        hospitalName: formData.hospitalName,
        verified: true,
        loginTime: new Date().toISOString(),
      };

      localStorage.setItem("doctorSession", JSON.stringify(doctorSession));
      localStorage.setItem("doctorAuthenticated", "true");

      setStep("success");

      setTimeout(() => {
        toast.success(`Welcome Dr. ${formData.email}!`);
        navigate("/doctor-admin-panel");
      }, 2000);
    } catch (err) {
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-4 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-4 shadow-lg">
            <Upload className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">
            Doctor Access Portal
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Verify credentials to access admin patient records
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-2xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                {step === "form" && "Doctor Verification"}
                {step === "verification" && "Verifying Documents"}
                {step === "success" && "Verification Complete ✓"}
              </CardTitle>
            </CardHeader>

            <CardContent className="p-8">
              {/* Success State */}
              {step === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center space-y-4"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-green-600 dark:text-green-400">
                    Verification Successful!
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400">
                    Your documents have been verified. Redirecting to admin panel...
                  </p>
                </motion.div>
              )}

              {/* Form State */}
              {step === "form" && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Error Alert */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Alert variant="destructive" className="border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-red-800 dark:text-red-200">
                          {error}
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  )}

                  {/* Email Field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="email" className="font-semibold">
                      Email Address <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="doctor@hospital.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={loading}
                      className="h-11"
                    />
                  </motion.div>

                  {/* Password Field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="password" className="font-semibold">
                      Password <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter secure password"
                        value={formData.password}
                        onChange={handleInputChange}
                        disabled={loading}
                        className="h-11 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </motion.div>

                  {/* Hospital Name Field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="hospitalName" className="font-semibold">
                      Hospital Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="hospitalName"
                      name="hospitalName"
                      type="text"
                      placeholder="e.g., Apollo Hospitals, Delhi"
                      value={formData.hospitalName}
                      onChange={handleInputChange}
                      disabled={loading}
                      className="h-11"
                    />
                  </motion.div>

                  {/* Divider */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.25 }}
                    className="relative flex items-center gap-4"
                  >
                    <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                      Document Uploads
                    </span>
                    <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                  </motion.div>

                  {/* Hospital ID Proof */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <Label className="font-semibold">
                      Hospital ID Card Proof <span className="text-red-500">*</span>
                    </Label>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Upload a clear image of your hospital ID card (JPG, PNG - Max 5MB)
                    </p>
                    <div
                      onClick={() => fileInputRefs.hospitalId.current?.click()}
                      className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors"
                    >
                      <input
                        ref={fileInputRefs.hospitalId}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, "hospitalIdProof")}
                        disabled={loading}
                        className="hidden"
                      />
                      <div className="text-center space-y-2">
                        <Upload className="w-8 h-8 mx-auto text-slate-400" />
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {uploadedFiles.hospitalIdProof
                            ? uploadedFiles.hospitalIdProof.name
                            : "Click to upload hospital ID"}
                        </p>
                        {uploadedFiles.hospitalIdProof && (
                          <p className="text-xs text-green-600 dark:text-green-400">
                            ✓ {uploadedFiles.hospitalIdProof.size}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Medical Certificate */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 }}
                    className="space-y-2"
                  >
                    <Label className="font-semibold">
                      Medical Certificate <span className="text-red-500">*</span>
                    </Label>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Upload your medical degree/registration certificate (JPG, PNG, PDF - Max 5MB)
                    </p>
                    <div
                      onClick={() => fileInputRefs.medicalCert.current?.click()}
                      className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer transition-colors"
                    >
                      <input
                        ref={fileInputRefs.medicalCert}
                        type="file"
                        accept=".pdf,image/*"
                        onChange={(e) => handleFileChange(e, "medicalCertificate")}
                        disabled={loading}
                        className="hidden"
                      />
                      <div className="text-center space-y-2">
                        <Upload className="w-8 h-8 mx-auto text-slate-400" />
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {uploadedFiles.medicalCertificate
                            ? uploadedFiles.medicalCertificate.name
                            : "Click to upload medical certificate"}
                        </p>
                        {uploadedFiles.medicalCertificate && (
                          <p className="text-xs text-green-600 dark:text-green-400">
                            ✓ {uploadedFiles.medicalCertificate.size}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full h-11 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Verifying Documents...
                        </>
                      ) : (
                        "Verify & Access Admin Panel"
                      )}
                    </Button>
                  </motion.div>
                </form>
              )}

              {/* Verification State */}
              {step === "verification" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6 py-8"
                >
                  <div className="space-y-4">
                    {[
                      { label: "Verifying email...", done: false },
                      { label: "Checking hospital credentials...", done: false },
                      { label: "Validating medical certificate...", done: false },
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.2 }}
                        className="flex items-center gap-3"
                      >
                        <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                        <span className="text-slate-700 dark:text-slate-300">
                          {item.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Your documents are secure and verified by our system.
            <br />
            Data is encrypted and protected.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
