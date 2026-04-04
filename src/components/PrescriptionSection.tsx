import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pill, Calendar, User } from "lucide-react";
import { format } from "date-fns";

interface Prescription {
  id: string;
  prescriptionImage?: string;
  ocrText: string;
  doctorName: string;
  date: string;
  medicines?: string[];
}

interface PrescriptionSectionProps {
  prescriptions: Prescription[];
}

export default function PrescriptionSection({
  prescriptions,
}: PrescriptionSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2">
        <Pill className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Prescriptions
        </h2>
        <Badge variant="secondary" className="ml-auto">
          {prescriptions.length}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {prescriptions.map((prescription, index) => (
          <motion.div
            key={prescription.id || index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (index + 1) }}
          >
            <Card className="shadow-lg border-0 h-full overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />

              {/* Prescription Image */}
              {prescription.prescriptionImage && (
                <div className="aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src={prescription.prescriptionImage}
                    alt="Prescription"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">Prescription Details</CardTitle>
                  <Badge variant="outline" className="ml-auto">
                    {new Date(prescription.date).toLocaleDateString()}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-4">
                {/* Doctor Name */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700"
                >
                  <User className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Doctor Name
                    </p>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {prescription.doctorName}
                    </p>
                  </div>
                </motion.div>

                {/* Date */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700"
                >
                  <Calendar className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      Date
                    </p>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {format(new Date(prescription.date), "PPP")}
                    </p>
                  </div>
                </motion.div>

                {/* OCR Text / Medicines */}
                {(prescription.ocrText || prescription.medicines) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                      Medicines
                    </p>
                    {prescription.medicines && prescription.medicines.length > 0 ? (
                      <div className="space-y-2">
                        {prescription.medicines.map((medicine, idx) => (
                          <div
                            key={idx}
                            className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2"
                          >
                            <span className="font-semibold text-blue-600 dark:text-blue-400">
                              •
                            </span>
                            <span>{medicine}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                        {prescription.ocrText}
                      </p>
                    )}
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
