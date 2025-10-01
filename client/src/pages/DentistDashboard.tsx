import { useState } from "react";
import { Users, Upload, FileText, LogOut, UserRound } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FileUploadZone } from "@/components/FileUploadZone";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface DentistDashboardProps {
  onLogout: () => void;
}

export default function DentistDashboard({ onLogout }: DentistDashboardProps) {
  const [activeTab, setActiveTab] = useState("patients");

  //todo: remove mock functionality
  const patients = [
    { id: "1", name: "John Smith", lastVisit: "2025-09-28", status: "Active" },
    { id: "2", name: "Sarah Johnson", lastVisit: "2025-09-25", status: "Active" },
    { id: "3", name: "Michael Chen", lastVisit: "2025-09-20", status: "Follow-up" },
    { id: "4", name: "Emily Davis", lastVisit: "2025-09-15", status: "Active" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">D</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">DentalView</h1>
              <p className="text-xs text-muted-foreground">Dentist Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" onClick={onLogout} data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Dr. Sarah Johnson</h2>
            <p className="text-muted-foreground">Bright Smile Dental</p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Total Patients</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">124</p>
                <p className="text-sm text-muted-foreground mt-1">Active records</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">18</p>
                <p className="text-sm text-muted-foreground mt-1">Appointments</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Reports Created</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">45</p>
                <p className="text-sm text-muted-foreground mt-1">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Images Uploaded</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">312</p>
                <p className="text-sm text-muted-foreground mt-1">Total files</p>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 max-w-lg">
              <TabsTrigger value="patients" data-testid="tab-patients">
                <Users className="h-4 w-4 mr-2" />
                Patients
              </TabsTrigger>
              <TabsTrigger value="upload" data-testid="tab-upload">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </TabsTrigger>
              <TabsTrigger value="reports" data-testid="tab-reports">
                <FileText className="h-4 w-4 mr-2" />
                Reports
              </TabsTrigger>
            </TabsList>

            <TabsContent value="patients" className="space-y-4 mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Patient List</CardTitle>
                    <Badge variant="secondary">{patients.length} active</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {patients.map((patient) => (
                      <Card
                        key={patient.id}
                        className="hover-elevate cursor-pointer"
                        data-testid={`patient-${patient.id}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback>
                                  <UserRound className="h-4 w-4" />
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold">{patient.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  Last visit: {patient.lastVisit}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant={
                                patient.status === "Follow-up" ? "default" : "secondary"
                              }
                            >
                              {patient.status}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="upload" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upload Dental Images</CardTitle>
                </CardHeader>
                <CardContent>
                  <FileUploadZone />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {patients.slice(0, 3).map((patient) => (
                      <Card
                        key={patient.id}
                        className="hover-elevate cursor-pointer"
                        data-testid={`report-${patient.id}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-primary/10 rounded-md">
                                <FileText className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <p className="font-semibold">{patient.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {patient.lastVisit}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="secondary" data-testid={`button-view-report-${patient.id}`}>
                              View Report
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
