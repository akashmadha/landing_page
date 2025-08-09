import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./components/Login";
import SongUpload from "./components/SongUpload";
import AdminDashboard from "./components/AdminDashboard";

const queryClient = new QueryClient();

// Protected Route Component
const ProtectedRoute = ({ children, token }: { children: React.ReactNode; token: string | null }) => {
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const App = () => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('authToken'));
  const [user, setUser] = useState<any>(null);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
  }, [token]);

  const handleLoginSuccess = (newToken: string, userData: any) => {
    setToken(newToken);
    setUser(userData);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
  };

  const handleUploadSuccess = (song: any) => {
    console.log('Song uploaded:', song);
    // You can add a toast notification here
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route 
              path="/" 
              element={
                <Index 
                  token={token}
                  user={user}
                  onShowLogin={() => setShowLogin(true)}
                  onLogout={handleLogout}
                />
              } 
            />
            <Route 
              path="/upload" 
              element={
                <ProtectedRoute token={token}>
                  <SongUpload 
                    token={token!} 
                    onUploadSuccess={handleUploadSuccess}
                  />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute token={token}>
                  <AdminDashboard 
                    token={token!} 
                    user={user}
                  />
                </ProtectedRoute>
              } 
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        
        {showLogin && (
          <Login 
            onLoginSuccess={handleLoginSuccess}
            onClose={() => setShowLogin(false)}
          />
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
