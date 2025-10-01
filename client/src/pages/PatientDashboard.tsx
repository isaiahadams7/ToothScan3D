import { useState } from "react";
import { FileImage, Box, MessageSquare, FileText, LogOut } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ImageGallery } from "@/components/ImageGallery";
import { ToothViewer3D } from "@/components/ToothViewer3D";
import { ChatInterface } from "@/components/ChatInterface";
import { ReportViewer } from "@/components/ReportViewer";
import { Badge } from "@/components/ui/badge";

interface PatientDashboardProps {
  onLogout: () => void;
}

export default function PatientDashboard({ onLogout }: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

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
              <p className="text-xs text-muted-foreground">Patient Dashboard</p>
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
            <h2 className="text-3xl font-bold mb-2">Welcome back, John</h2>
            <p className="text-muted-foreground">
              Dr. Sarah Johnson • Bright Smile Dental
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 max-w-2xl">
              <TabsTrigger value="overview" data-testid="tab-overview">
                <FileText className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="images" data-testid="tab-images">
                <FileImage className="h-4 w-4 mr-2" />
                Images
              </TabsTrigger>
              <TabsTrigger value="3d-model" data-testid="tab-3d">
                <Box className="h-4 w-4 mr-2" />
                3D Model
              </TabsTrigger>
              <TabsTrigger value="chat" data-testid="tab-chat">
                <MessageSquare className="h-4 w-4 mr-2" />
                AI Assistant
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              <div className="grid gap-6 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Latest Report</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">Sept 28, 2025</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Early stage caries detected
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Images Uploaded</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">8</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      3 X-rays, 5 photos
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Next Appointment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">Mar 28, 2026</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      6-month follow-up
                    </p>
                  </CardContent>
                </Card>
              </div>

              <ReportViewer />

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-3">
                  <Button onClick={() => setActiveTab("images")} data-testid="button-view-images">
                    <FileImage className="h-4 w-4 mr-2" />
                    View All Images
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setActiveTab("3d-model")}
                    data-testid="button-view-3d"
                  >
                    <Box className="h-4 w-4 mr-2" />
                    View 3D Model
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setActiveTab("chat")}
                    data-testid="button-ask-questions"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Ask AI Questions
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="images" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Dental Images</CardTitle>
                    <Badge variant="secondary">8 images</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ImageGallery />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="3d-model" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>3D Tooth Model</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[600px]">
                    {activeTab === "3d-model" && <ToothViewer3D />}
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Click and drag to rotate • Scroll to zoom • Interactive visualization
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="chat" className="mt-6">
              <Card className="h-[700px] flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>AI Dental Assistant</CardTitle>
                    <Badge variant="secondary">Always available</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col min-h-0">
                  <ChatInterface />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
