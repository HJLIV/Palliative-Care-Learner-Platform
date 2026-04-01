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
    <div className="min-h-screen p-3 sm:p-6" style={{ background: 'var(--page-gradient)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <div className="h-8 w-48 bg-gray-200 rounded mx-auto mb-2 animate-pulse" />
          <div className="h-4 w-64 bg-gray-100 rounded mx-auto animate-pulse" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 animate-pulse">
              <div className="h-3 w-20 bg-gray-100 rounded mb-3" />
              <div className="h-7 w-12 bg-gray-200 rounded mb-1" />
              <div className="h-3 w-16 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 animate-pulse">
          <div className="h-5 w-48 bg-gray-200 rounded mb-4" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 bg-gray-50 rounded" />
            ))}
          </div>
        </div>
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
