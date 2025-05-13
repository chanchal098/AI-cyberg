
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  ChevronDown, 
  Layers, 
  ZoomIn, 
  ZoomOut,
  MousePointer2 
} from "lucide-react";

const ThreatMap = () => {
  const [activeThreats] = useState(14);
  
  return (
    <Card className="col-span-2 xl:col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Threat Map</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {activeThreats} active threats detected worldwide
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <MousePointer2 size={14} className="mr-1" />
            Select
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Layers size={14} className="mr-1" />
                Layers
                <ChevronDown size={14} className="ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Map Layers</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center justify-between">
                Attack Vector
                <div className="size-3 bg-brand-purple-300 rounded-full"></div>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center justify-between">
                High Risk Areas
                <div className="size-3 bg-fraud-high rounded-full"></div>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center justify-between">
                Recent Attacks
                <div className="size-3 bg-fraud-critical rounded-full"></div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex rounded-md overflow-hidden border">
            <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
              <ZoomOut size={14} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
              <ZoomIn size={14} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="aspect-video w-full rounded-md grid-pattern overflow-hidden relative border">
          {/* World Map with threat indicators */}
          <div className="absolute grid grid-cols-6 gap-4 inset-0 p-8">
            {/* North America */}
            <div className="col-start-1 col-span-1 row-start-2 relative">
              <div className="absolute size-6 rounded-full bg-red-400/20 flex items-center justify-center">
                <div className="size-3 rounded-full bg-fraud-high"></div>
                <div className="absolute inset-0 animate-ripple rounded-full bg-fraud-high/30"></div>
              </div>
            </div>
            
            {/* Europe */}
            <div className="col-start-3 col-span-1 row-start-2 relative">
              <div className="absolute size-8 rounded-full bg-red-400/20 flex items-center justify-center">
                <div className="size-4 rounded-full bg-fraud-critical"></div>
                <div className="absolute inset-0 animate-ripple rounded-full bg-fraud-critical/30"></div>
              </div>
            </div>
            
            {/* Asia */}
            <div className="col-start-4 col-span-1 row-start-2 relative">
              <div className="absolute size-6 rounded-full bg-orange-400/20 flex items-center justify-center">
                <div className="size-3 rounded-full bg-fraud-medium"></div>
                <div className="absolute inset-0 animate-ripple rounded-full bg-fraud-medium/30"></div>
              </div>
            </div>
            
            {/* Australia */}
            <div className="col-start-5 col-span-1 row-start-3 relative">
              <div className="absolute size-4 rounded-full bg-green-400/20 flex items-center justify-center">
                <div className="size-2 rounded-full bg-fraud-low"></div>
                <div className="absolute inset-0 animate-ripple rounded-full bg-fraud-low/30"></div>
              </div>
            </div>

            {/* South America */}
            <div className="col-start-2 col-span-1 row-start-3 relative">
              <div className="absolute size-5 rounded-full bg-orange-400/20 flex items-center justify-center">
                <div className="size-2.5 rounded-full bg-fraud-medium"></div>
                <div className="absolute inset-0 animate-ripple rounded-full bg-fraud-medium/30"></div>
              </div>
            </div>
            
            {/* Africa */}
            <div className="col-start-3 col-span-1 row-start-3 relative">
              <div className="absolute size-5 rounded-full bg-orange-400/20 flex items-center justify-center">
                <div className="size-2.5 rounded-full bg-fraud-medium"></div>
                <div className="absolute inset-0 animate-ripple rounded-full bg-fraud-medium/30"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="size-3 bg-fraud-low rounded-full"></div>
              <span className="text-xs text-muted-foreground">Low (4)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="size-3 bg-fraud-medium rounded-full"></div>
              <span className="text-xs text-muted-foreground">Medium (6)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="size-3 bg-fraud-high rounded-full"></div>
              <span className="text-xs text-muted-foreground">High (3)</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="size-3 bg-fraud-critical rounded-full"></div>
              <span className="text-xs text-muted-foreground">Critical (1)</span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            Last updated: Just now
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThreatMap;
