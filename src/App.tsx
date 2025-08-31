import React, { useState } from 'react';
import { FileText, Target, Download, ArrowRight, Check } from 'lucide-react';
import UploadStep from './components/UploadStep';
import JobDescriptionStep from './components/JobDescriptionStep';
import ProcessingStep from './components/ProcessingStep';
import PreviewStep from './components/PreviewStep';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import { AppState, ProcessingStatus } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [appState, setAppState] = useState<AppState>({
    uploadedFile: null,
    extractedData: null,
    jobDescription: '',
    tailoredCV: null,
    processingStatus: ProcessingStatus.IDLE
  });

  const steps = [
    { id: 1, title: 'Upload Resume', icon: FileText, description: 'Upload your current CV' },
    { id: 2, title: 'Job Description', icon: Target, description: 'Paste the job description' },
    { id: 3, title: 'Generate CV', icon: Download, description: 'Download tailored CV' }
  ];

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <UploadStep
            appState={appState}
            updateAppState={updateAppState}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <JobDescriptionStep
            appState={appState}
            updateAppState={updateAppState}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <>
            {appState.processingStatus !== ProcessingStatus.COMPLETE ? (
              <ProcessingStep
                appState={appState}
                updateAppState={updateAppState}
              />
            ) : (
              <PreviewStep
                appState={appState}
                updateAppState={updateAppState}
                onBack={handleBack}
              />
            )}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <ProgressBar currentStep={currentStep} steps={steps} />
          
          {/* Main Content */}
          <div className="mt-8">
            {renderCurrentStep()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;