import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import UploadTypeSelector from '../../components/ui/UploadTypeSelector';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import Button from '../../components/ui/Button';
import TextInputArea from './components/TextInputArea';
import FileUploadZone from './components/FileUploadZone';
import SenderInfoPanel from './components/SenderInfoPanel';
import ValidationStatus from './components/ValidationStatus';
import InstructionsPanel from './components/InstructionsPanel';

const TextEmailUpload = () => {
  const navigate = useNavigate();
  
  const [textContent, setTextContent] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [senderEmail, setSenderEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [includeHeaders, setIncludeHeaders] = useState(false);
  const [emailHeaders, setEmailHeaders] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisStage, setAnalysisStage] = useState('');

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes?.[i];
  };

  const hasContent = textContent?.trim()?.length > 0 || uploadedFile !== null;
  const isValidLength = textContent?.trim()?.length >= 10 || uploadedFile !== null;
  const isValid = hasContent && isValidLength;

  const handleTextChange = (e) => {
    setTextContent(e?.target?.value);
    if (uploadedFile) {
      setUploadedFile(null);
    }
  };

  const handleClearText = () => {
    setTextContent('');
  };

  const handleFileSelect = (file) => {
    setUploadedFile(file);
    setTextContent('');
  };

  const simulateAnalysis = async () => {
    const stages = [
      { stage: 'Uploading content...', progress: 20 },
      { stage: 'Analyzing text patterns...', progress: 40 },
      { stage: 'Detecting suspicious links...', progress: 60 },
      { stage: 'Checking sender reputation...', progress: 80 },
      { stage: 'Generating confidence score...', progress: 100 }
    ];

    for (const { stage, progress } of stages) {
      setAnalysisStage(stage);
      setUploadProgress(progress);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
  };

  const handleAnalyze = async () => {
    if (!isValid) return;

    setIsAnalyzing(true);
    setUploadProgress(0);
    setAnalysisStage('Initializing analysis...');

    try {
      await simulateAnalysis();
      
      setTimeout(() => {
        navigate('/results-analysis', {
          state: {
            contentType: 'text',
            fileName: uploadedFile?.name || 'Text Content',
            fileSize: uploadedFile ? formatFileSize(uploadedFile?.size) : `${textContent?.length} characters`,
            senderEmail,
            senderName,
            analysisDate: new Date()?.toISOString()
          }
        });
      }, 500);
    } catch (error) {
      console.error('Analysis failed:', error);
      setIsAnalyzing(false);
      setUploadProgress(0);
      setAnalysisStage('');
    }
  };

  const handleClearAll = () => {
    setTextContent('');
    setUploadedFile(null);
    setSenderEmail('');
    setSenderName('');
    setIncludeHeaders(false);
    setEmailHeaders('');
    setUploadProgress(0);
    setAnalysisStage('');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Text & Email Phishing Detection
            </h1>
            <p className="text-muted-foreground">
              Analyze suspicious communications for phishing attempts, malicious links, and social engineering tactics
            </p>
          </div>

          <div className="mb-6">
            <UploadTypeSelector />
          </div>

          {isAnalyzing ? (
            <div className="mb-6">
              <ProgressIndicator
                progress={uploadProgress}
                status="processing"
                fileName={uploadedFile?.name || 'Text Content'}
                fileSize={uploadedFile ? formatFileSize(uploadedFile?.size) : `${textContent?.length} characters`}
                stage={analysisStage}
                showDetails={true}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <TextInputArea
                  value={textContent}
                  onChange={handleTextChange}
                  onClear={handleClearText}
                  maxLength={10000}
                />

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-background text-sm text-muted-foreground">
                      OR
                    </span>
                  </div>
                </div>

                <FileUploadZone
                  onFileSelect={handleFileSelect}
                  acceptedFormats={['.txt', '.eml', '.msg']}
                  maxFileSize={10485760}
                  disabled={textContent?.length > 0}
                />

                <SenderInfoPanel
                  senderEmail={senderEmail}
                  onSenderEmailChange={setSenderEmail}
                  senderName={senderName}
                  onSenderNameChange={setSenderName}
                  includeHeaders={includeHeaders}
                  onIncludeHeadersChange={setIncludeHeaders}
                  emailHeaders={emailHeaders}
                  onEmailHeadersChange={setEmailHeaders}
                />

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleAnalyze}
                    disabled={!isValid || isAnalyzing}
                    loading={isAnalyzing}
                    iconName="Scan"
                    iconPosition="left"
                    fullWidth
                  >
                    Analyze for Phishing
                  </Button>
                  
                  {hasContent && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleClearAll}
                      disabled={isAnalyzing}
                      iconName="X"
                      iconPosition="left"
                    >
                      Clear All
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <ValidationStatus
                  hasContent={hasContent}
                  hasFile={uploadedFile !== null}
                  fileName={uploadedFile?.name}
                  fileSize={uploadedFile ? formatFileSize(uploadedFile?.size) : ''}
                  contentLength={textContent?.length}
                  isValid={isValid}
                />

                <InstructionsPanel />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default TextEmailUpload;