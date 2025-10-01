import { FileText, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Report {
  id: string;
  title: string;
  date: string;
  diagnosis: string;
  findings: string[];
  treatment: string;
}

interface ReportViewerProps {
  report?: Report;
}

export function ReportViewer({ report }: ReportViewerProps) {
  //todo: remove mock functionality
  const displayReport = report || {
    id: "1",
    title: "Dental Examination Report",
    date: "September 28, 2025",
    diagnosis: "Early stage caries on tooth #18",
    findings: [
      "Slight demineralization observed on occlusal surface",
      "No pulp involvement detected",
      "Surrounding tissue appears healthy",
    ],
    treatment: "Recommend fluoride treatment and monitoring. Schedule follow-up in 6 months.",
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-md">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>{displayReport.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{displayReport.date}</p>
              </div>
            </div>
            <Badge variant="secondary">Latest</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              Diagnosis
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">
                      Caries means tooth decay. Early stage means it was caught early and
                      can be treated with simple procedures.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </h3>
            <p className="text-muted-foreground">{displayReport.diagnosis}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Key Findings</h3>
            <ul className="space-y-2">
              {displayReport.findings.map((finding, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-muted-foreground">{finding}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Recommended Treatment</h3>
            <p className="text-muted-foreground">{displayReport.treatment}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
