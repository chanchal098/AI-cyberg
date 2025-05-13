
import React from 'react';
import { Bell, Settings, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Navbar = () => {
  return (
    <header className="border-b backdrop-blur-sm bg-background/80 sticky top-0 z-50">
      <div className="flex items-center h-16 px-4 md:px-6 justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <div className="size-9 rounded-full bg-gradient-to-br from-brand-purple-300 to-brand-purple-500 flex items-center justify-center mr-2">
              <span className="font-bold text-white text-lg">FS</span>
            </div>
            <h1 className="text-lg font-bold">FraudSense</h1>
          </div>
        </div>

        <div className="flex-1 mx-4 hidden md:block">
          <div className="relative max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search threats, users, or transactions..."
              className="pl-8 bg-background"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="flex items-center justify-between p-2">
                <h2 className="font-semibold">Notifications</h2>
                <Button variant="ghost" size="sm">Mark all as read</Button>
              </div>
              <DropdownMenuItem className="flex flex-col items-start cursor-default">
                <div className="font-medium">High risk transaction detected</div>
                <div className="text-xs text-muted-foreground">Transaction #8294 was flagged as suspicious</div>
                <div className="text-xs text-muted-foreground mt-1">2 minutes ago</div>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start cursor-default">
                <div className="font-medium">New user login from unusual location</div>
                <div className="text-xs text-muted-foreground">User john@example.com logged in from Kyiv, Ukraine</div>
                <div className="text-xs text-muted-foreground mt-1">15 minutes ago</div>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start cursor-default">
                <div className="font-medium">System alert</div>
                <div className="text-xs text-muted-foreground">Detection models have been updated</div>
                <div className="text-xs text-muted-foreground mt-1">1 hour ago</div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button variant="outline" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative rounded-full h-9 w-9">
                <div className="rounded-full bg-brand-purple-100 flex items-center justify-center h-9 w-9 text-brand-purple-500 text-sm font-semibold">
                  AD
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <div className="flex items-center justify-start p-2">
                <div className="rounded-full bg-brand-purple-100 flex items-center justify-center h-8 w-8 text-brand-purple-500 text-sm font-semibold mr-2">
                  AD
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-medium">Admin Demo</p>
                  <p className="text-xs text-muted-foreground">admin@fraudsense.io</p>
                </div>
              </div>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Team Settings</DropdownMenuItem>
              <DropdownMenuItem>Preferences</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
