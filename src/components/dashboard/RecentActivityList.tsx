
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CircleAlert, Flag, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityItem {
  id: string;
  type: 'warning' | 'alert' | 'success';
  title: string;
  description: string;
  time: string;
}

const activityItems: ActivityItem[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Critical security alert',
    description: 'Multiple login attempts from unusual IP address 192.168.1.254',
    time: '2 minutes ago',
  },
  {
    id: '2',
    type: 'warning',
    title: 'Suspicious transaction detected',
    description: 'Transaction #8294 flagged for unusual spending pattern',
    time: '15 minutes ago',
  },
  {
    id: '3',
    type: 'success',
    title: 'Account verification successful',
    description: 'User jane.doe@example.com completed 2FA setup',
    time: '35 minutes ago',
  },
  {
    id: '4',
    type: 'warning',
    title: 'Potential phishing attempt',
    description: 'User john.smith@example.com reported suspicious email',
    time: '1 hour ago',
  },
  {
    id: '5',
    type: 'success',
    title: 'Fraud prevention update',
    description: 'System successfully blocked 3 suspicious login attempts',
    time: '2 hours ago',
  },
];

const RecentActivityList = () => {
  return (
    <Card className="col-span-1">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Activity</CardTitle>
        </div>
        <Button variant="ghost" size="sm">
          View all
        </Button>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-4">
          {activityItems.map((item) => (
            <div key={item.id} className="px-6 py-2 hover:bg-accent/50 transition-colors">
              <div className="flex items-start gap-3">
                <div className={cn(
                  "rounded-full p-1 mt-0.5",
                  {
                    'bg-red-100 text-red-600': item.type === 'alert',
                    'bg-amber-100 text-amber-600': item.type === 'warning',
                    'bg-green-100 text-green-600': item.type === 'success',
                  }
                )}>
                  {item.type === 'alert' && <CircleAlert size={14} />}
                  {item.type === 'warning' && <Flag size={14} />}
                  {item.type === 'success' && <ShieldCheck size={14} />}
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivityList;
