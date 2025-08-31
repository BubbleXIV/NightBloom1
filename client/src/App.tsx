import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Services from "@/pages/services";
import Staff from "@/pages/staff";
import Menu from "@/pages/menu";
import About from "@/pages/about";
import AdminDashboard from "@/pages/admin/dashboard";
import PageEditor from "@/pages/admin/page-editor";
import StaffManager from "@/pages/admin/staff-manager";
import MenuManager from "@/pages/admin/menu-manager";
import AdminUsers from "@/pages/admin/admin-users";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/services" component={Services} />
          <Route path="/staff" component={Staff} />
          <Route path="/menu" component={Menu} />
          <Route path="/about" component={About} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/staff" component={Staff} />
          <Route path="/menu" component={Menu} />
          <Route path="/about" component={About} />
          <Route path="/admin" component={AdminDashboard} />
          <Route path="/admin/pages" component={PageEditor} />
          <Route path="/admin/staff" component={StaffManager} />
          <Route path="/admin/menu" component={MenuManager} />
          <Route path="/admin/users" component={AdminUsers} />
        </>
      )}
      <Route component={NotFound} />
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
