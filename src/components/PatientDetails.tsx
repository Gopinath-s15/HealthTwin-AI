import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User, Phone, MapPin, Droplet, Calculator, Users } from "lucide-react";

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

interface PatientDetailsProps {
  patient: Patient;
}

export default function PatientDetails({ patient }: PatientDetailsProps) {
  const detailsItems = [
    {
      label: "Patient Name",
      value: patient.name,
      icon: User,
    },
    {
      label: "Age",
      value: `${patient.age} years`,
      icon: Calculator,
    },
    {
      label: "Gender",
      value: patient.gender,
      icon: Users,
    },
    {
      label: "Blood Group",
      value: patient.bloodGroup,
      icon: Droplet,
    },
    {
      label: "Phone Number",
      value: patient.phoneNumber,
      icon: Phone,
    },
    {
      label: "Address",
      value: patient.address,
      icon: MapPin,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card className="shadow-lg border-0 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Patient Details</CardTitle>
            <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <p className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                ID: {patient.healthTwinId}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailsItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                  className="p-4 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border border-slate-200 dark:border-slate-600"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900 flex-shrink-0">
                      <IconComponent className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Email Display */}
          {patient.email && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-6 p-4 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
            >
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Email
              </p>
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100 break-all">
                {patient.email}
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
