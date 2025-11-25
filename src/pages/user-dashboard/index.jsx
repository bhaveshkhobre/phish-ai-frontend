import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ScanHistoryFilter from '../../components/ui/ScanHistoryFilter';
import DashboardStats from './components/DashboardStats';
import ScanHistoryTable from './components/ScanHistoryTable';
import ScanHistoryMobileCard from './components/ScanHistoryMobileCard';
import BulkActionsBar from './components/BulkActionsBar';
import QuickActionsPanel from './components/QuickActionsPanel';
import Button from '../../components/ui/Button';


const UserDashboard = () => {
  const navigate = useNavigate();
  const [selectedScans, setSelectedScans] = useState([]);
  const [filteredScans, setFilteredScans] = useState([]);
  const [activeFilters, setActiveFilters] = useState({});

  const dashboardStats = {
    totalScans: 1247,
    scansTrend: 12,
    threatsDetected: 89,
    threatsTrend: -8,
    safeContent: 1158,
    safeTrend: 15,
    avgConfidence: 87,
    confidenceTrend: 3
  };

  const mockScans = [
    {
      id: "scan_001",
      fileName: "suspicious_email_invoice.eml",
      fileSize: "24 KB",
      contentType: "text",
      confidenceScore: 92,
      threatLevel: "high",
      timestamp: new Date(Date.now() - 3600000)?.toISOString()
    },
    {
      id: "scan_002",
      fileName: "profile_photo_verification.jpg",
      fileSize: "1.2 MB",
      contentType: "image",
      confidenceScore: 15,
      threatLevel: "safe",
      timestamp: new Date(Date.now() - 7200000)?.toISOString()
    },
    {
      id: "scan_003",
      fileName: "ceo_announcement_video.mp4",
      fileSize: "45 MB",
      contentType: "video",
      confidenceScore: 78,
      threatLevel: "medium",
      timestamp: new Date(Date.now() - 86400000)?.toISOString()
    },
    {
      id: "scan_004",
      fileName: "bank_notification_message.txt",
      fileSize: "3 KB",
      contentType: "text",
      confidenceScore: 88,
      threatLevel: "high",
      timestamp: new Date(Date.now() - 172800000)?.toISOString()
    },
    {
      id: "scan_005",
      fileName: "product_showcase_image.png",
      fileSize: "2.8 MB",
      contentType: "image",
      confidenceScore: 35,
      threatLevel: "low",
      timestamp: new Date(Date.now() - 259200000)?.toISOString()
    },
    {
      id: "scan_006",
      fileName: "customer_testimonial_video.webm",
      fileSize: "38 MB",
      contentType: "video",
      confidenceScore: 12,
      threatLevel: "safe",
      timestamp: new Date(Date.now() - 345600000)?.toISOString()
    },
    {
      id: "scan_007",
      fileName: "password_reset_email.msg",
      fileSize: "18 KB",
      contentType: "text",
      confidenceScore: 65,
      threatLevel: "medium",
      timestamp: new Date(Date.now() - 432000000)?.toISOString()
    },
    {
      id: "scan_008",
      fileName: "identity_document_scan.jpg",
      fileSize: "4.5 MB",
      contentType: "image",
      confidenceScore: 8,
      threatLevel: "safe",
      timestamp: new Date(Date.now() - 518400000)?.toISOString()
    },
    {
      id: "scan_009",
      fileName: "urgent_payment_request.txt",
      fileSize: "5 KB",
      contentType: "text",
      confidenceScore: 95,
      threatLevel: "high",
      timestamp: new Date(Date.now() - 604800000)?.toISOString()
    },
    {
      id: "scan_010",
      fileName: "conference_recording.mp4",
      fileSize: "125 MB",
      contentType: "video",
      confidenceScore: 42,
      threatLevel: "low",
      timestamp: new Date(Date.now() - 691200000)?.toISOString()
    }
  ];

  useEffect(() => {
    setFilteredScans(mockScans);
  }, []);

  const handleFilterChange = (filters) => {
    setActiveFilters(filters);
    let filtered = [...mockScans];

    if (filters?.threatLevel) {
      filtered = filtered?.filter(scan => scan?.threatLevel === filters?.threatLevel);
    }

    if (filters?.contentType) {
      filtered = filtered?.filter(scan => scan?.contentType === filters?.contentType);
    }

    if (filters?.dateRange) {
      const now = new Date();
      filtered = filtered?.filter(scan => {
        const scanDate = new Date(scan.timestamp);
        const diffDays = Math.floor((now - scanDate) / 86400000);

        switch (filters?.dateRange) {
          case 'today':
            return diffDays === 0;
          case 'week':
            return diffDays <= 7;
          case 'month':
            return diffDays <= 30;
          case 'quarter':
            return diffDays <= 90;
          case 'year':
            return diffDays <= 365;
          default:
            return true;
        }
      });
    }

    if (filters?.searchQuery) {
      const query = filters?.searchQuery?.toLowerCase();
      filtered = filtered?.filter(scan =>
        scan?.fileName?.toLowerCase()?.includes(query)
      );
    }

    setFilteredScans(filtered);
  };

  const handleClearFilters = () => {
    setActiveFilters({});
    setFilteredScans(mockScans);
  };

  const handleExport = () => {
    const selectedData = filteredScans?.filter(scan => selectedScans?.includes(scan?.id));
    const csvContent = [
      ['File Name', 'Type', 'Confidence Score', 'Threat Level', 'Timestamp'],
      ...selectedData?.map(scan => [
        scan?.fileName,
        scan?.contentType,
        scan?.confidenceScore,
        scan?.threatLevel,
        new Date(scan.timestamp)?.toLocaleString()
      ])
    ]?.map(row => row?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `scan_history_${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    link?.click();
    window.URL?.revokeObjectURL(url);
  };

  const handleDelete = () => {
    setFilteredScans(filteredScans?.filter(scan => !selectedScans?.includes(scan?.id)));
    setSelectedScans([]);
  };

  const handleCompare = () => {
    if (selectedScans?.length === 2) {
      navigate('/results-analysis', { 
        state: { 
          compareMode: true, 
          scanIds: selectedScans 
        } 
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Security Dashboard
              </h1>
              <p className="text-muted-foreground">
                Monitor and manage your scan history and security analytics
              </p>
            </div>
            <Button
              variant="default"
              size="lg"
              iconName="Plus"
              iconPosition="left"
              onClick={() => navigate('/text-email-upload')}
            >
              New Scan
            </Button>
          </div>

          <DashboardStats stats={dashboardStats} />

          <QuickActionsPanel />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                Scan History
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {filteredScans?.length} {filteredScans?.length === 1 ? 'result' : 'results'}
                </span>
              </div>
            </div>

            <ScanHistoryFilter
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />

            <div className="hidden lg:block">
              <ScanHistoryTable
                scans={filteredScans}
                selectedScans={selectedScans}
                onSelectionChange={setSelectedScans}
              />
            </div>

            <div className="lg:hidden">
              <ScanHistoryMobileCard
                scans={filteredScans}
                selectedScans={selectedScans}
                onSelectionChange={setSelectedScans}
              />
            </div>
          </div>
        </div>
      </main>
      <BulkActionsBar
        selectedCount={selectedScans?.length}
        onExport={handleExport}
        onDelete={handleDelete}
        onCompare={handleCompare}
        onClearSelection={() => setSelectedScans([])}
      />
    </div>
  );
};

export default UserDashboard;