import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Download,
  Eye,
  Image as ImageIcon,
  File,
  Calendar,
} from "lucide-react";
import { format } from "date-fns";

interface Document {
  id: string;
  name: string;
  fileUrl: string;
  type: string;
  uploadDate: string;
}

interface DocumentsSectionProps {
  documents: Document[];
}

const getDocumentIcon = (type: string) => {
  const normalizedType = type.toLowerCase();
  
  if (
    normalizedType.includes("image") ||
    normalizedType.includes("jpg") ||
    normalizedType.includes("png") ||
    normalizedType.includes("jpeg")
  ) {
    return <ImageIcon className="h-5 w-5" />;
  }
  
  if (normalizedType.includes("pdf")) {
    return <FileText className="h-5 w-5" />;
  }
  
  return <File className="h-5 w-5" />;
};

const getDocumentColor = (type: string) => {
  const normalizedType = type.toLowerCase();
  
  if (
    normalizedType.includes("image") ||
    normalizedType.includes("jpg") ||
    normalizedType.includes("png") ||
    normalizedType.includes("jpeg")
  ) {
    return {
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
      category: "Medical Images",
    };
  }
  
  if (normalizedType.includes("pdf")) {
    return {
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      category: "PDF Documents",
    };
  }
  
  return {
    color: "text-slate-600 dark:text-slate-400",
    bgColor: "bg-slate-50 dark:bg-slate-900/20",
    category: "Documents",
  };
};

export default function DocumentsSection({ documents }: DocumentsSectionProps) {
  // Group documents by type
  const documentsByCategory = documents.reduce(
    (acc, doc) => {
      const colorConfig = getDocumentColor(doc.type);
      const category = colorConfig.category;
      
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(doc);
      return acc;
    },
    {} as Record<string, Document[]>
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
      transition={{ delay: 0.4 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2">
        <FileText className="h-6 w-6 text-violet-600 dark:text-violet-400" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Medical Documents
        </h2>
        <Badge variant="secondary" className="ml-auto">
          {documents.length}
        </Badge>
      </div>

      {/* Empty State */}
      {documents.length === 0 ? (
        <Card className="shadow-lg border-0">
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 mx-auto text-slate-400 dark:text-slate-600 mb-4" />
            <p className="text-slate-600 dark:text-slate-400">
              No documents available
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(documentsByCategory).map(
            ([category, categoryDocs], sectionIndex) => {
              const colorConfig = getDocumentColor(categoryDocs[0].type);

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (sectionIndex + 1) }}
                  className="space-y-3"
                >
                  {/* Section Header */}
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div className={`p-2 rounded-lg ${colorConfig.bgColor}`}>
                      <span className={colorConfig.color}>
                        {getDocumentIcon(categoryDocs[0].type)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-50">
                      {category}
                    </h3>
                    <Badge variant="outline" className="ml-auto">
                      {categoryDocs.length}
                    </Badge>
                  </div>

                  {/* Documents Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {categoryDocs.map((doc, docIndex) => (
                      <motion.div
                        key={doc.id || docIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.05 * docIndex }}
                      >
                        <Card className="shadow-md border-0 h-full hover:shadow-lg transition-shadow flex flex-col">
                          <div className={`h-1 bg-gradient-to-r from-violet-500 to-pink-500`} />

                          <CardHeader
                            className={`${colorConfig.bgColor} border-b border-slate-200 dark:border-slate-700 flex-grow`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <CardTitle className="text-base line-clamp-3">
                                    {doc.name}
                                  </CardTitle>
                                </div>
                                <span className={colorConfig.color}>
                                  {getDocumentIcon(doc.type)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                                <Calendar className="h-3 w-3" />
                                {format(new Date(doc.uploadDate), "MMM dd, yyyy")}
                              </div>
                            </div>
                          </CardHeader>

                          <CardContent className="p-4 flex-shrink-0">
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.15 }}
                              className="flex gap-2"
                            >
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1"
                                onClick={() => handlePreview(doc.fileUrl)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                variant="default"
                                className="flex-1"
                                onClick={() => handleDownload(doc.fileUrl, doc.name)}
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
            }
          )}
        </div>
      )}
    </motion.div>
  );
}
