import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";

const Admin = lazy(() => import("@/pages/Admin"));

function AdminFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(40, 20%, 97%) 0%, hsl(174, 20%, 96%) 50%, hsl(40, 20%, 97%) 100%)' }}>
      <div className="text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-teal-200 border-t-teal-600 mx-auto" />
        <p className="mt-4 text-gray-500 text-sm">Loading dashboard...</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/admin">
        {() => (
          <Suspense fallback={<AdminFallback />}>
            <Admin />
          </Suspense>
        )}
      </Route>
      <Route>
        {() => (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl text-gray-900 mb-2">Page Not Found</h1>
              <p className="text-gray-500">The page you're looking for doesn't exist.</p>
            </div>
          </div>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
