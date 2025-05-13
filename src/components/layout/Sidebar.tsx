
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  Home, 
  ShieldAlert, 
  ListChecks, 
  Users, 
  FileBarChart2, 
  Settings, 
  HelpCircle, 
  Bell,
  BarChart3
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
}

const SidebarItem = ({ icon, label, href, isActive = false }: SidebarItemProps) => {
  return (
    <Link 
      to={href} 
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-accent",
        isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
      )}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
      {label === "Alerts" && (
        <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-xs text-white">
          3
        </span>
      )}
    </Link>
  );
};

const Sidebar = () => {
  const location = useLocation();
  
  const sidebarItems = [
    { icon: <Home size={18} />, label: "Dashboard", href: "/" },
    { icon: <ShieldAlert size={18} />, label: "Threats", href: "/threats" },
    { icon: <Bell size={18} />, label: "Alerts", href: "/alerts" },
    { icon: <ListChecks size={18} />, label: "Transaction Log", href: "/transactions" },
    { icon: <Users size={18} />, label: "User Monitoring", href: "/users" },
    { icon: <BarChart3 size={18} />, label: "Risk Analysis", href: "/risk" },
    { icon: <FileBarChart2 size={18} />, label: "Reports", href: "/reports" },
  ];
  
  const bottomSidebarItems = [
    { icon: <Settings size={18} />, label: "Settings", href: "/settings" },
    { icon: <HelpCircle size={18} />, label: "Help & Support", href: "/support" },
  ];
  
  return (
    <div className="hidden lg:flex lg:flex-col h-[calc(100vh-4rem)] w-64 border-r bg-background fixed">
      <div className="flex flex-col gap-2 p-4 pt-6">
        {sidebarItems.map((item) => (
          <SidebarItem
            key={item.href}
            icon={item.icon}
            label={item.label}
            href={item.href}
            isActive={location.pathname === item.href}
          />
        ))}
      </div>
      
      <div className="mt-auto p-4">
        <div className="rounded-lg border bg-card text-card-foreground p-4">
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-primary/10 p-1">
              <ShieldAlert size={16} className="text-primary" />
            </div>
            <h4 className="text-sm font-semibold">Premium Features</h4>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Upgrade to unlock advanced fraud detection and prevention features
          </p>
          <button className="w-full mt-2 bg-primary text-primary-foreground rounded-md p-1 text-xs font-medium">
            Upgrade Now
          </button>
        </div>

        <div className="border-t my-4" />
        
        {bottomSidebarItems.map((item) => (
          <SidebarItem
            key={item.href}
            icon={item.icon}
            label={item.label}
            href={item.href}
            isActive={location.pathname === item.href}
          />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
