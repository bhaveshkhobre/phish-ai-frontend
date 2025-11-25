import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import UploadTypeSelector from '../../components/ui/UploadTypeSelector';
import VideoUploadZone from './components/VideoUploadZone';
import TechnicalRequirements from './components/TechnicalRequirements';
import UploadQueue from './components/UploadQueue';
import AnalysisOptions from './components/AnalysisOptions';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const VideoUpload = () => {
  const navigate = useNavigate();
  const [queueItems, setQueueItems] = useState([]);
  const [analysisOptions, setAnalysisOptions] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const acceptedFormats = ['video/mp4', 'video/avi', 'video/quicktime', 'video/webm'];
  const maxFileSize = 500 * 1024 * 1024;
  const maxDuration = 10;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFilesSelected = (files) => {
    const newQueueItems = files?.map(file => ({
      id: file?.id,
      fileName: file?.name,
      fileSize: file?.file?.size,
      duration: '0:00',
      status: 'queued',
      progress: 0,
      estimatedTime: Math.floor(Math.random() * 180) + 120,
      stage: null,
      error: null
    }));

    setQueueItems(prev => [...prev, ...newQueueItems]);
  };

  const handleRemoveItem = (id) => {
    setQueueItems(prev => prev?.filter(item => item?.id !== id));
  };

  const handleClearQueue = () => {
    if (window.confirm('Are you sure you want to clear all items from the queue?')) {
      setQueueItems([]);
    }
  };

  const handleOptionsChange = (options) => {
    setAnalysisOptions(options);
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);

    const stages = [
      { status: 'uploading', stage: 'Uploading video file...', duration: 2000 },
      { status: 'preprocessing', stage: 'Extracting frames...', duration: 3000 },
      { status: 'analyzing', stage: 'Analyzing facial features...', duration: 4000 },
      { status: 'analyzing', stage: 'Checking audio synchronization...', duration: 3000 },
      { status: 'analyzing', stage: 'Detecting temporal inconsistencies...', duration: 3000 },
      { status: 'analyzing', stage: 'Identifying artifacts...', duration: 2000 },
      { status: 'completed', stage: 'Analysis complete', duration: 1000 }
    ];

    let currentStageIndex = 0;
    let currentProgress = 0;

    const processStage = () => {
      if (currentStageIndex >= stages?.length) {
        setIsAnalyzing(false);
        setTimeout(() => {
          navigate('/results-analysis');
        }, 1000);
        return;
      }

      const stage = stages?.[currentStageIndex];
      const progressIncrement = 100 / stages?.length;
      const steps = 10;
      const stepDuration = stage?.duration / steps;

      let step = 0;
      const interval = setInterval(() => {
        step++;
        currentProgress = Math.min(
          currentProgress + progressIncrement / steps,
          (currentStageIndex + 1) * progressIncrement
        );

        setQueueItems(prev =>
          prev?.map(item => ({
            ...item,
            status: stage?.status,
            stage: stage?.stage,
            progress: Math.round(currentProgress),
            estimatedTime: Math.max(0, item?.estimatedTime - (stepDuration / 1000))
          }))
        );

        if (step >= steps) {
          clearInterval(interval);
          currentStageIndex++;
          processStage();
        }
      }, stepDuration);
    };

    processStage();
  };

  const handleStartAnalysis = () => {
    if (queueItems?.length === 0) {
      alert('Please upload at least one video file to start analysis.');
      return;
    }

    simulateAnalysis();
  };

  const hasQueuedItems = queueItems?.some(item => item?.status === 'queued');
  const isProcessing = queueItems?.some(item => 
    ['uploading', 'preprocessing', 'analyzing']?.includes(item?.status)
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="max-w-7xl mx-auto space-y-8 pb-12">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Video Deepfake Analysis
              </h1>
              <p className="text-muted-foreground">
                Upload video files to detect manipulation and deepfake content using advanced AI analysis
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/user-dashboard')}
              iconName="LayoutDashboard"
              iconPosition="left"
            >
              View Dashboard
            </Button>
          </div>

          <UploadTypeSelector />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <VideoUploadZone
                onFilesSelected={handleFilesSelected}
                acceptedFormats={acceptedFormats}
                maxFileSize={maxFileSize}
                maxDuration={maxDuration}
              />

              <AnalysisOptions onOptionsChange={handleOptionsChange} />

              {queueItems?.length > 0 && (
                <div className="flex items-center gap-4 p-6 bg-card border border-border rounded-lg shadow-sm">
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      Ready to Analyze
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {queueItems?.length} video{queueItems?.length !== 1 ? 's' : ''} in queue • Est. {Math.floor(queueItems?.reduce((sum, item) => sum + item?.estimatedTime, 0) / 60)} minutes
                    </p>
                  </div>
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleStartAnalysis}
                    disabled={!hasQueuedItems || isProcessing}
                    loading={isAnalyzing}
                    iconName="Play"
                    iconPosition="left"
                  >
                    {isProcessing ? 'Analyzing...' : 'Start Analysis'}
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <TechnicalRequirements />
              <UploadQueue
                queueItems={queueItems}
                onRemoveItem={handleRemoveItem}
                onClearQueue={handleClearQueue}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-card border border-border rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                  <Icon name="Shield" size={20} color="var(--color-primary)" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  Secure Processing
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                All videos are processed securely and deleted after analysis. Your content remains private and confidential.
              </p>
            </div>

            <div className="p-6 bg-card border border-border rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
                  <Icon name="Zap" size={20} color="var(--color-accent)" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  Fast Analysis
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Advanced AI models provide accurate deepfake detection results in minutes, not hours.
              </p>
            </div>

            <div className="p-6 bg-card border border-border rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg">
                  <Icon name="FileCheck" size={20} color="var(--color-success)" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  Detailed Reports
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Receive comprehensive analysis reports with confidence scores and detailed explanations.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VideoUpload;