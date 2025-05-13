
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, 
  ShieldAlert, 
  ListChecks, 
  Users, 
  FileBarChart2,
  Bell,
  BarChart3
} from 'lucide-react';

const MobileNav = () => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 border-t bg-background z-50">
      <div className="flex items-center justify-around h-16">
        <Link to="/" className="flex flex-col items-center justify-center text-muted-foreground">
          <Home size={20} />
          <span className="text-xs mt-1">Home</span>
        </Link>
        <Link to="/threats" className="flex flex-col items-center justify-center text-muted-foreground">
          <ShieldAlert size={20} />
          <span className="text-xs mt-1">Threats</span>
        </Link>
        <Link to="/alerts" className="flex flex-col items-center justify-center text-muted-foreground">
          <Bell size={20} />
          <div className="relative">
            <span className="absolute -top-1 -right-3 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-white">
              3
            </span>
          </div>
          <span className="text-xs mt-1">Alerts</span>
        </Link>
        <Link to="/transactions" className="flex flex-col items-center justify-center text-muted-foreground">
          <ListChecks size={20} />
          <span className="text-xs mt-1">Trans.</span>
        </Link>
        <Link to="/users" className="flex flex-col items-center justify-center text-muted-foreground">
          <Users size={20} />
          <span className="text-xs mt-1">Users</span>
        </Link>
      </div>
    </div>
  );
};

export default MobileNav;
