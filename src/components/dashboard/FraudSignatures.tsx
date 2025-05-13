
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle } from "lucide-react";

const fraudSignatures = [
  {
    id: "fs1",
    name: "Identity Theft Pattern",
    risk: "high",
    occurrences: 42,
    increase: "+18%",
  },
  {
    id: "fs2",
    name: "Card Testing Sequence",
    risk: "critical",
    occurrences: 27,
    increase: "+32%",
  },
  {
    id: "fs3",
    name: "Account Takeover Attempt",
    risk: "medium",
    occurrences: 19,
    increase: "+5%",
  },
  {
    id: "fs4",
    name: "Bot Attack Pattern",
    risk: "high",
    occurrences: 35,
    increase: "+24%",
  }
];

const getRiskColor = (risk: string) => {
  switch (risk) {
    case "low":
      return "bg-fraud-low text-fraud-low";
    case "medium":
      return "bg-fraud-medium text-fraud-medium";
    case "high":
      return "bg-fraud-high text-fraud-high";
    case "critical":
      return "bg-fraud-critical text-fraud-critical";
    default:
      return "bg-muted-foreground text-muted-foreground";
  }
};

const getProgressValue = (risk: string) => {
  switch (risk) {
    case "low":
      return 25;
    case "medium":
      return 50;
    case "high":
      return 75;
    case "critical":
      return 95;
    default:
      return 0;
  }
};

const FraudSignatures = () => {
  return (
    <Card className="col-span-2 xl:col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center">
          <AlertTriangle size={16} className="mr-2 text-amber-500" />
          <CardTitle>Emerging Fraud Signatures</CardTitle>
        </div>
        <Button variant="outline" size="sm">
          Manage Rules
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {fraudSignatures.map((signature) => (
            <div key={signature.id} className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{signature.name}</span>
                  <Badge
                    className={`bg-opacity-10 ${getRiskColor(signature.risk)}`}
                    variant="outline"
                  >
                    {signature.risk}
                  </Badge>
                </div>
                <div className="flex items-center text-xs">
                  <span>{signature.occurrences} occurrences</span>
                  <span className="ml-2 text-red-500">{signature.increase}</span>
                </div>
              </div>
              <div className="w-1/3">
                <Progress 
                  value={getProgressValue(signature.risk)} 
                  className={`h-2 ${getRiskColor(signature.risk)} bg-opacity-20`} 
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default FraudSignatures;
