import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, Clock, User, DollarSign } from 'lucide-react';

const Alerts = () => {
  const alerts = [
    {
      id: 'A001',
      type: 'High Risk Transaction',
      priority: 'critical',
      user: 'john.doe@example.com',
      amount: '$8,450.00',
      time: '2 minutes ago',
      status: 'unread',
      description: 'Transaction amount exceeds normal spending pattern by 400%'
    },
    {
      id: 'A002',
      type: 'Suspicious Login',
      priority: 'high',
      user: 'sarah.wilson@company.com',
      location: 'Unknown IP (Russia)',
      time: '15 minutes ago',
      status: 'investigating',
      description: 'Login attempt from previously unseen geographic location'
    },
    {
      id: 'A003',
      type: 'Multiple Failed Logins',
      priority: 'high',
      user: 'mike.johnson@business.co',
      attempts: '12 failed attempts',
      time: '32 minutes ago',
      status: 'blocked',
      description: 'Account temporarily locked due to multiple failed login attempts'
    },
    {
      id: 'A004',
      type: 'Card Velocity Alert',
      priority: 'medium',
      user: 'emma.davis@email.com',
      transactions: '15 transactions in 5 minutes',
      time: '1 hour ago',
      status: 'reviewed',
      description: 'Unusual transaction frequency detected'
    },
    {
      id: 'A005',
      type: 'Device Fingerprint Mismatch',
      priority: 'medium',
      user: 'alex.brown@domain.com',
      device: 'New device detected',
      time: '2 hours ago',
      status: 'resolved',
      description: 'User accessed account from unrecognized device'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'unread': return 'bg-blue-100 text-blue-800';
      case 'investigating': return 'bg-yellow-100 text-yellow-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      case 'reviewed': return 'bg-purple-100 text-purple-800';
      case 'resolved': return 'bg-green-100 text-green-800';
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
                  <Bell className="h-6 w-6 text-primary" />
                  Security Alerts
                </h1>
                <p className="text-muted-foreground">
                  Review and respond to security alerts across your system
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Mark All Read</Button>
                <Button>Configure Alerts</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">3</div>
                  <div className="text-sm text-muted-foreground">Critical Alerts</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-600">8</div>
                  <div className="text-sm text-muted-foreground">High Priority</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">15</div>
                  <div className="text-sm text-muted-foreground">Medium Priority</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">42</div>
                  <div className="text-sm text-muted-foreground">Resolved Today</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <div>
                            <h3 className="font-semibold">{alert.type}</h3>
                            <p className="text-sm text-muted-foreground">Alert ID: {alert.id}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge className={getPriorityColor(alert.priority)}>
                            {alert.priority}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(alert.status)}>
                            {alert.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-sm">{alert.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">User:</span>
                          <span>{alert.user}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Time:</span>
                          <span>{alert.time}</span>
                        </div>
                        {alert.amount && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Amount:</span>
                            <span className="font-semibold">{alert.amount}</span>
                          </div>
                        )}
                        {alert.location && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Location:</span>
                            <span>{alert.location}</span>
                          </div>
                        )}
                        {alert.attempts && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Attempts:</span>
                            <span>{alert.attempts}</span>
                          </div>
                        )}
                        {alert.transactions && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Activity:</span>
                            <span>{alert.transactions}</span>
                          </div>
                        )}
                        {alert.device && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Device:</span>
                            <span>{alert.device}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Investigate</Button>
                        <Button variant="outline" size="sm">Resolve</Button>
                        <Button variant="outline" size="sm">Block User</Button>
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

export default Alerts;