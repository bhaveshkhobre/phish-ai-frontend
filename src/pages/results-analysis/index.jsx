import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ConfidenceScoreDisplay from '../../components/ui/ConfidenceScoreDisplay';
import ThreatLevelIndicator from './components/ThreatLevelIndicator';
import DetectionDetails from './components/DetectionDetails';
import ScanMetadata from './components/ScanMetadata';
import ActionButtons from './components/ActionButtons';
import ComparisonPanel from './components/ComparisonPanel';
import Icon from '../../components/AppIcon';

const ResultsAnalysis = () => {
  const location = useLocation();
  const [scanResults, setScanResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadResults = () => {
      setIsLoading(true);

      setTimeout(() => {
        const mockResults = {
          scanId: 'SCAN-2025-001234',
          score: 78,
          threatLevel: 'high',
          fileName: 'suspicious_email.eml',
          fileSize: '45.2 KB',
          fileType: 'Email Message',
          scanDate: '2025-11-24T17:15:26.480582',
          processingTime: '2.3 seconds',
          analysisModel: 'Phish-AI v2.0',
          confidenceThreshold: 50,
          detectionsCount: 4,
          detections: [
            {
              id: 1,
              severity: 'critical',
              title: 'Suspicious URL Pattern Detected',
              description: 'The email contains a URL that mimics a legitimate banking website but uses a different domain.',
              evidence: 'https://secure-bank-login.phishing-site.com/verify',
              explanation: `Our AI model identified this URL as highly suspicious based on several factors:\n1. Domain mismatch with claimed sender (legitimate bank uses different domain)\n2. Use of security-related keywords in subdomain to appear trustworthy\n3. URL structure matches known phishing campaign patterns from our threat database\n4. SSL certificate is recently issued and not associated with the legitimate organization`
            },
            {
              id: 2,
              severity: 'high',
              title: 'Urgent Action Language',
              description: 'The message uses psychological manipulation tactics to create false urgency.',
              evidence: 'Your account will be suspended within 24 hours unless you verify your identity immediately.',
              explanation: `Phishing emails commonly employ urgency tactics to bypass rational decision-making. This message exhibits multiple red flags:\n1. Artificial time pressure (24-hour deadline)\n2. Threat of negative consequences (account suspension)\n3. Request for immediate action without proper verification channels\n4. Language pattern matches 87% of known phishing templates in our database`
            },
            {
              id: 3,
              severity: 'high',
              title: 'Sender Email Mismatch',
              description: 'The sender email address does not match the claimed organization.',
              evidence: 'From: security@bank-notifications.info (Claims to be from: First National Bank)',
              explanation: `Email authentication analysis revealed:\n1. Sender domain (bank-notifications.info) is not associated with First National Bank\n2. Domain was registered only 15 days ago\n3. No valid SPF or DKIM records found\n4. IP address originates from a known phishing infrastructure location`
            },
            {
              id: 4,
              severity: 'medium',
              title: 'Generic Greeting',
              description: 'The email uses a generic greeting instead of personalized information.',
              evidence: 'Dear Valued Customer,',
              explanation: `Legitimate financial institutions typically use personalized greetings with your actual name. Generic greetings like "Dear Customer" or "Valued Member" are common in mass phishing campaigns because:\n1. Attackers don't have access to personal information\n2. Generic messages can be sent to thousands of recipients\n3. Legitimate banks have your name in their systems and use it in communications`
            }
          ],
          details: {
            'Malicious Links': 1,'Suspicious Attachments': 0,'Spoofed Sender': 'Yes','Known Threat Pattern': 'Banking Phishing Campaign','Geographic Origin': 'Eastern Europe','Threat Database Match': '87% similarity'
          },
          previousScans: [
            {
              id: 'SCAN-2025-001233',fileName: 'newsletter.eml',scanDate: '2025-11-23T14:30:00',
              score: 15,
              detectionsCount: 0
            },
            {
              id: 'SCAN-2025-001232',fileName: 'invoice_document.pdf',scanDate: '2025-11-22T09:15:00',
              score: 45,
              detectionsCount: 2
            },
            {
              id: 'SCAN-2025-001231',fileName: 'marketing_email.eml',scanDate: '2025-11-21T16:45:00',
              score: 25,
              detectionsCount: 1
            }
          ]
        };

        setScanResults(mockResults);
        setIsLoading(false);
      }, 1000);
    };

    loadResults();
  }, [location]);

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="main-content bg-background min-h-screen">
          <div className="max-w-7xl mx-auto py-8">
            <div className="flex flex-col items-center justify-center py-20">
              <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <Icon name="Loader2" size={32} color="var(--color-primary)" className="animate-spin" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Loading Results
              </h2>
              <p className="text-sm text-muted-foreground">
                Please wait while we retrieve your scan analysis...
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!scanResults) {
    return (
      <>
        <Header />
        <div className="main-content bg-background min-h-screen">
          <div className="max-w-7xl mx-auto py-8">
            <div className="flex flex-col items-center justify-center py-20">
              <div className="flex items-center justify-center w-16 h-16 bg-error/10 rounded-full mb-6">
                <Icon name="AlertCircle" size={32} color="var(--color-error)" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                No Results Found
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                We couldn't find any scan results. Please try scanning a file first.
              </p>
              <ActionButtons scanData={{}} />
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="main-content bg-background min-h-screen">
        <div className="max-w-7xl mx-auto py-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                <Icon name="BarChart3" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Analysis Results
                </h1>
                <p className="text-base text-muted-foreground">
                  Comprehensive threat detection report
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2 space-y-6">
              <ThreatLevelIndicator 
                score={scanResults?.score} 
                threatLevel={scanResults?.threatLevel}
              />

              <ConfidenceScoreDisplay
                score={scanResults?.score}
                threatLevel={scanResults?.threatLevel}
                details={scanResults?.details}
                showExpandedView={true}
              />

              <DetectionDetails detections={scanResults?.detections} />

              <ActionButtons scanData={scanResults} />
            </div>

            <div className="space-y-6">
              <ScanMetadata
                metadata={{
                  fileName: scanResults?.fileName,
                  fileSize: scanResults?.fileSize,
                  fileType: scanResults?.fileType,
                  scanDate: scanResults?.scanDate,
                  processingTime: scanResults?.processingTime,
                  scanId: scanResults?.scanId,
                  analysisModel: scanResults?.analysisModel,
                  confidenceThreshold: scanResults?.confidenceThreshold
                }}
              />

              <ComparisonPanel
                currentScan={{
                  score: scanResults?.score,
                  detectionsCount: scanResults?.detectionsCount
                }}
                previousScans={scanResults?.previousScans}
              />
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-sm p-6">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg flex-shrink-0">
                <Icon name="Shield" size={20} color="var(--color-accent)" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-foreground mb-2">
                  Security Best Practices
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                    <span>Never click on suspicious links or download unexpected attachments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                    <span>Verify sender identity through official channels before responding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                    <span>Enable two-factor authentication on all important accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                    <span>Report suspicious content to your IT security team immediately</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResultsAnalysis;