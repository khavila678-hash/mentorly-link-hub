import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth-context";
import { RequestsProvider } from "@/lib/requests-context";
import { AppHeader } from "@/components/AppHeader";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Directory from "./pages/Directory";
import AlumniProfilePage from "./pages/AlumniProfilePage";
import AlumniDashboard from "./pages/AlumniDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <AuthProvider>
        <RequestsProvider>
          <BrowserRouter>
            <AppHeader />
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/alumni/:id" element={<AlumniProfilePage />} />
              <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
              <Route path="/student-dashboard" element={<StudentDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </RequestsProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
