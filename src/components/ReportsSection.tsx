import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Download,
  Eye,
  Activity,
  Beaker,
  Radio,
  Zap,
  Droplets,
  Calendar,
} from "lucide-react";
import { format } from "date-fns";

interface Report {
  id: string;
  type: string;
  name: string;
  fileUrl: string;
  uploadDate: string;
  description?: string;
}

interface ReportsSectionProps {
  reports: Report[];
}

const reportTypeConfig: Record<
  string,
  { icon: React.ReactNode; color: string; bgColor: string; label: string }
> = {
  scan: {
    icon: <Activity className="h-5 w-5" />,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    label: "Scan Report",
  },
  lab: {
    icon: <Beaker className="h-5 w-5" />,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    label: "Lab Report",
  },
  xray: {
    icon: <Radio className="h-5 w-5" />,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    label: "X-ray Report",
  },
  mri: {
    icon: <Zap className="h-5 w-5" />,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    label: "MRI Report",
  },
  blood: {
    icon: <Droplets className="h-5 w-5" />,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    label: "Blood Report",
  },
};

const getReportTypeConfig = (type: string) => {
  const config = reportTypeConfig[type.toLowerCase()];
  return config || reportTypeConfig.lab;
};

export default function ReportsSection({ reports }: ReportsSectionProps) {
  const reportsByType = reports.reduce(
    (acc, report) => {
      const type = report.type.toLowerCase();
      if (!acc[type]) {
        acc[type] = [];
      }
      acc[type].push(report);
      return acc;
    },
    {} as Record<string, Report[]>
  );

  const handleDownload = (fileUrl: string, fileName: string) => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    link.click();
  };

  const handlePreview = (fileUrl: string) => {
    window.open(fileUrl, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2">
        <FileText className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Medical Reports
        </h2>
        <Badge variant="secondary" className="ml-auto">
          {reports.length}
        </Badge>
      </div>

      <div className="space-y-6">
        {Object.entries(reportsByType).map(([type, typeReports], sectionIndex) => {
          const config = getReportTypeConfig(type);

          return (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (sectionIndex + 1) }}
              className="space-y-3"
            >
              {/* Section Header */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                <div className={`p-2 rounded-lg ${config.bgColor}`}>
                  <span className={config.color}>{config.icon}</span>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">
                  {config.label}
                </h3>
                <Badge variant="outline" className="ml-auto">
                  {typeReports.length}
                </Badge>
              </div>

              {/* Reports Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {typeReports.map((report, reportIndex) => (
                  <motion.div
                    key={report.id || reportIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 * reportIndex }}
                  >
                    <Card className="shadow-md border-0 h-full hover:shadow-lg transition-shadow">
                      <div className={`h-1 bg-gradient-to-r from-blue-500 to-purple-500`} />

                      <CardHeader className={`${config.bgColor} border-b border-slate-200 dark:border-slate-700`}>
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <CardTitle className="text-base line-clamp-2">
                                {report.name}
                              </CardTitle>
                            </div>
                            <span className={config.color}>
                              {config.icon}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(report.uploadDate), "MMM dd, yyyy")}
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="p-4 space-y-3">
                        {/* Description */}
                        {report.description && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2"
                          >
                            {report.description}
                          </motion.p>
                        )}

                        {/* Action Buttons */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 }}
                          className="flex gap-2 pt-2"
                        >
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => handlePreview(report.fileUrl)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="default"
                            className="flex-1"
                            onClick={() => handleDownload(report.fileUrl, report.name)}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
