import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileBarChart2, Download, Calendar, Eye, Share2 } from 'lucide-react';

const Reports = () => {
  const reports = [
    {
      id: 'RPT-001',
      title: 'Monthly Fraud Analysis',
      type: 'Fraud Detection',
      period: 'January 2024',
      status: 'ready',
      size: '2.4 MB',
      generated: '2024-01-15 09:30:00',
      description: 'Comprehensive analysis of fraud patterns and prevention metrics'
    },
    {
      id: 'RPT-002',
      title: 'Risk Assessment Summary',
      type: 'Risk Analysis',
      period: 'Q4 2023',
      status: 'ready',
      size: '1.8 MB',
      generated: '2024-01-10 14:15:00',
      description: 'Quarterly risk assessment with trend analysis and recommendations'
    },
    {
      id: 'RPT-003',
      title: 'Transaction Monitoring Report',
      type: 'Transaction Analysis',
      period: 'Weekly',
      status: 'generating',
      size: '-',
      generated: 'In Progress',
      description: 'Weekly transaction patterns and anomaly detection results'
    },
    {
      id: 'RPT-004',
      title: 'User Behavior Analytics',
      type: 'User Analysis',
      period: 'January 2024',
      status: 'ready',
      size: '3.1 MB',
      generated: '2024-01-14 11:45:00',
      description: 'User behavior patterns and risk scoring analysis'
    },
    {
      id: 'RPT-005',
      title: 'Compliance Audit Report',
      type: 'Compliance',
      period: 'Annual 2023',
      status: 'ready',
      size: '4.7 MB',
      generated: '2024-01-05 16:20:00',
      description: 'Annual compliance review and regulatory requirements assessment'
    },
    {
      id: 'RPT-006',
      title: 'Threat Intelligence Brief',
      type: 'Threat Analysis',
      period: 'Daily',
      status: 'scheduled',
      size: '-',
      generated: 'Scheduled for 18:00',
      description: 'Daily threat landscape overview and emerging risks'
    }
  ];

  const reportTypes = [
    { name: 'Fraud Detection', count: 12, icon: '🛡️' },
    { name: 'Risk Analysis', count: 8, icon: '📊' },
    { name: 'Transaction Analysis', count: 15, icon: '💳' },
    { name: 'User Analysis', count: 6, icon: '👥' },
    { name: 'Compliance', count: 4, icon: '📋' },
    { name: 'Threat Analysis', count: 10, icon: '⚠️' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800';
      case 'generating': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'Fraud Detection': 'bg-red-100 text-red-800',
      'Risk Analysis': 'bg-orange-100 text-orange-800',
      'Transaction Analysis': 'bg-blue-100 text-blue-800',
      'User Analysis': 'bg-purple-100 text-purple-800',
      'Compliance': 'bg-green-100 text-green-800',
      'Threat Analysis': 'bg-yellow-100 text-yellow-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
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
                  <FileBarChart2 className="h-6 w-6 text-primary" />
                  Reports & Analytics
                </h1>
                <p className="text-muted-foreground">
                  Generate and manage comprehensive fraud detection reports
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Report
                </Button>
                <Button>Generate New Report</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">55</div>
                  <div className="text-sm text-muted-foreground">Total Reports</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">42</div>
                  <div className="text-sm text-muted-foreground">Ready for Download</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">8</div>
                  <div className="text-sm text-muted-foreground">Scheduled</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">5</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reports.map((report) => (
                      <div key={report.id} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{report.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {report.id} • {report.period}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Badge className={getTypeColor(report.type)}>
                              {report.type}
                            </Badge>
                            <Badge className={getStatusColor(report.status)}>
                              {report.status}
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-sm">{report.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div>
                            <span>Size: </span>
                            <span className="font-medium">{report.size}</span>
                          </div>
                          <div>
                            <span>Generated: </span>
                            <span className="font-medium">{report.generated}</span>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          {report.status === 'ready' && (
                            <>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                Preview
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                              <Button variant="outline" size="sm">
                                <Share2 className="h-4 w-4 mr-1" />
                                Share
                              </Button>
                            </>
                          )}
                          {report.status === 'generating' && (
                            <Button variant="outline" size="sm" disabled>
                              Generating...
                            </Button>
                          )}
                          {report.status === 'scheduled' && (
                            <Button variant="outline" size="sm">
                              Edit Schedule
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Report Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportTypes.map((type, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{type.icon}</span>
                          <div>
                            <p className="font-medium text-sm">{type.name}</p>
                          </div>
                        </div>
                        <Badge variant="outline">{type.count}</Badge>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 space-y-2">
                    <Button className="w-full" variant="outline">
                      Create Custom Report
                    </Button>
                    <Button className="w-full" variant="outline">
                      Report Templates
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
};

export default Reports;