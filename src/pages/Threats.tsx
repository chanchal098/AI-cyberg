import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShieldAlert, MapPin, Clock, AlertTriangle } from 'lucide-react';

const Threats = () => {
  const threats = [
    {
      id: 'T001',
      title: 'Credential Stuffing Attack',
      severity: 'critical',
      location: 'Multiple Locations',
      targetedAccounts: 1250,
      status: 'active',
      firstDetected: '2 hours ago',
      description: 'Large-scale automated login attempts using compromised credentials'
    },
    {
      id: 'T002',
      title: 'Card Testing Scheme',
      severity: 'high',
      location: 'San Francisco, CA',
      targetedAccounts: 89,
      status: 'contained',
      firstDetected: '4 hours ago',
      description: 'Systematic testing of stolen card numbers with small transactions'
    },
    {
      id: 'T003',
      title: 'Account Takeover Pattern',
      severity: 'high',
      location: 'New York, NY',
      targetedAccounts: 156,
      status: 'investigating',
      firstDetected: '6 hours ago',
      description: 'Suspicious login patterns suggesting compromised user accounts'
    },
    {
      id: 'T004',
      title: 'Phishing Campaign',
      severity: 'medium',
      location: 'London, UK',
      targetedAccounts: 45,
      status: 'mitigated',
      firstDetected: '1 day ago',
      description: 'Email-based phishing attempt targeting customer credentials'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'investigating': return 'bg-yellow-100 text-yellow-800';
      case 'contained': return 'bg-blue-100 text-blue-800';
      case 'mitigated': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-1 lg:pl-64 pb-16 lg:pb-0">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <ShieldAlert className="h-6 w-6 text-primary" />
                  Threat Detection
                </h1>
                <p className="text-muted-foreground">
                  Monitor and respond to security threats in real-time
                </p>
              </div>
              <Button>Generate Report</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">4</div>
                  <div className="text-sm text-muted-foreground">Active Threats</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-600">12</div>
                  <div className="text-sm text-muted-foreground">Under Investigation</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">8</div>
                  <div className="text-sm text-muted-foreground">Contained</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">156</div>
                  <div className="text-sm text-muted-foreground">Mitigated Today</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Current Threats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {threats.map((threat) => (
                    <div key={threat.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="h-5 w-5 text-primary" />
                          <div>
                            <h3 className="font-semibold">{threat.title}</h3>
                            <p className="text-sm text-muted-foreground">ID: {threat.id}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge className={getSeverityColor(threat.severity)}>
                            {threat.severity}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(threat.status)}>
                            {threat.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-sm">{threat.description}</p>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {threat.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {threat.firstDetected}
                          </div>
                        </div>
                        <div>
                          {threat.targetedAccounts} accounts affected
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        <Button variant="outline" size="sm">Take Action</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
};

export default Threats;