import { useState } from "react";
import { FileImage, Box, MessageSquare, FileText, LogOut, Activity } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ImageGallery } from "@/components/ImageGallery";
import { ToothViewer3D } from "@/components/ToothViewer3D";
import { ChatInterface } from "@/components/ChatInterface";
import { ReportViewer } from "@/components/ReportViewer";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface PatientDashboardProps {
  onLogout: () => void;
}

export default function PatientDashboard({ onLogout }: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Enhanced Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
                  <Activity className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-tight">DentalVision</h1>
                  <p className="text-xs text-muted-foreground">Advanced Imaging Platform</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Separator orientation="vertical" className="h-6" />
              <Button variant="ghost" size="sm" onClick={onLogout} data-testid="button-logout">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-3xl font-bold tracking-tight">Welcome back, John</h2>
              <Badge variant="secondary" className="text-sm">
                Patient ID: #12847
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-sm">Dr. Sarah Johnson</span>
              <span className="text-muted-foreground/50">•</span>
              <span className="text-sm">Bright Smile Dental</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 max-w-3xl h-auto p-1">
              <TabsTrigger value="overview" className="data-[state=active]:shadow-sm" data-testid="tab-overview">
                <div className="flex items-center gap-2 py-2">
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Overview</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="images" className="data-[state=active]:shadow-sm" data-testid="tab-images">
                <div className="flex items-center gap-2 py-2">
                  <FileImage className="h-4 w-4" />
                  <span className="hidden sm:inline">Images</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="3d-model" className="data-[state=active]:shadow-sm" data-testid="tab-3d">
                <div className="flex items-center gap-2 py-2">
                  <Box className="h-4 w-4" />
                  <span className="hidden sm:inline">3D Model</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="chat" className="data-[state=active]:shadow-sm" data-testid="tab-chat">
                <div className="flex items-center gap-2 py-2">
                  <MessageSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">AI Assistant</span>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6 mt-6">
              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="hover-elevate transition-all duration-200">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs uppercase tracking-wide font-medium">
                      Latest Report
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold mb-1">Sept 28, 2025</p>
                    <p className="text-sm text-muted-foreground">
                      Early stage caries detected
                    </p>
                  </CardContent>
                </Card>
                <Card className="hover-elevate transition-all duration-200">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs uppercase tracking-wide font-medium">
                      Images Uploaded
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold mb-1">8 Files</p>
                    <p className="text-sm text-muted-foreground">
                      3 X-rays, 5 photos
                    </p>
                  </CardContent>
                </Card>
                <Card className="hover-elevate transition-all duration-200">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs uppercase tracking-wide font-medium">
                      Next Appointment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold mb-1">Mar 28, 2026</p>
                    <p className="text-sm text-muted-foreground">
                      6-month follow-up
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Report Viewer */}
              <ReportViewer />

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                  <CardDescription>
                    Access your dental information and tools
                  </CardDescription>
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

            {/* Images Tab */}
            <TabsContent value="images" className="mt-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Dental Images</CardTitle>
                      <CardDescription className="mt-1.5">
                        Your complete imaging history
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">8 images</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ImageGallery />
                </CardContent>
              </Card>
            </TabsContent>

            {/* 3D Model Tab */}
            <TabsContent value="3d-model" className="mt-6">
              <Card className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <CardTitle className="flex items-center gap-2">
                    <Box className="h-5 w-5 text-primary" />
                    3D Tooth Visualization
                  </CardTitle>
                  <CardDescription className="mt-1.5">
                    Interactive anatomical model - Rotate and zoom to explore
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-[650px] relative">
                    {activeTab === "3d-model" && <ToothViewer3D />}
                  </div>
                  <div className="p-4 bg-muted/30 border-t">
                    <p className="text-sm text-center text-muted-foreground">
                      <span className="font-medium">Controls:</span> Click and drag to rotate • Scroll to zoom • Double-click to reset view
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Chat Tab */}
            <TabsContent value="chat" className="mt-6">
              <Card className="h-[750px] flex flex-col overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        AI Dental Assistant
                      </CardTitle>
                      <CardDescription className="mt-1.5">
                        Get help understanding your dental reports
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                      ● Online
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col min-h-0 p-0">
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
