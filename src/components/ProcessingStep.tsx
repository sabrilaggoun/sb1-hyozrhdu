import React, { useEffect } from 'react';
import { Brain, Zap, FileText, Check } from 'lucide-react';
import { AppState, ProcessingStatus } from '../types';
import { tailorCV } from '../utils/cvTailor';

interface ProcessingStepProps {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
}

const ProcessingStep: React.FC<ProcessingStepProps> = ({ appState, updateAppState }) => {
  useEffect(() => {
    if (appState.processingStatus === ProcessingStatus.IDLE) {
      startProcessing();
    }
  }, []);

  const startProcessing = async () => {
    if (!appState.extractedData || !appState.jobDescription) return;

    // Step 1: Extracting data
    updateAppState({ processingStatus: ProcessingStatus.EXTRACTING });
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Step 2: Analyzing job requirements
    updateAppState({ processingStatus: ProcessingStatus.ANALYZING });
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Step 3: Tailoring CV
    updateAppState({ processingStatus: ProcessingStatus.TAILORING });
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate tailored CV
    try {
      const tailoredCV = await tailorCV(appState.extractedData, appState.jobDescription);
      updateAppState({
        tailoredCV,
        processingStatus: ProcessingStatus.COMPLETE
      });
    } catch (error) {
      updateAppState({ processingStatus: ProcessingStatus.ERROR });
    }
  };

  const processingSteps = [
    {
      status: ProcessingStatus.EXTRACTING,
      title: 'Extracting Resume Data',
      description: 'AI is reading and understanding your resume content',
      icon: FileText
    },
    {
      status: ProcessingStatus.ANALYZING,
      title: 'Analyzing Job Requirements',
      description: 'Identifying key requirements and keywords from job description',
      icon: Brain
    },
    {
      status: ProcessingStatus.TAILORING,
      title: 'Tailoring Your CV',
      description: 'Rewriting your CV to perfectly match job requirements',
      icon: Zap
    }
  ];

  const getStepState = (stepStatus: ProcessingStatus) => {
    const statusOrder = [
      ProcessingStatus.EXTRACTING,
      ProcessingStatus.ANALYZING,
      ProcessingStatus.TAILORING
    ];
    
    const currentIndex = statusOrder.indexOf(appState.processingStatus);
    const stepIndex = statusOrder.indexOf(stepStatus);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
          <Brain className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">AI is Working Its Magic</h2>
        <p className="text-gray-600 text-lg">
          Our advanced AI is analyzing your resume and tailoring it to perfectly match the job requirements
        </p>
      </div>

      <div className="space-y-8">
        {processingSteps.map((step, index) => {
          const state = getStepState(step.status);
          const IconComponent = step.icon;
          
          return (
            <div key={step.status} className="flex items-start space-x-4">
              <div className={`
                w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500
                ${state === 'completed' 
                  ? 'bg-green-500 border-green-500 text-white' 
                  : state === 'active'
                    ? 'bg-blue-600 border-blue-600 text-white animate-pulse' 
                    : 'bg-gray-100 border-gray-300 text-gray-400'
                }
              `}>
                {state === 'completed' ? (
                  <Check className="w-6 h-6" />
                ) : state === 'active' ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <IconComponent className="w-6 h-6" />
                )}
              </div>
              
              <div className="flex-1">
                <h3 className={`text-lg font-medium transition-colors duration-300 ${
                  state === 'completed' ? 'text-green-700' : state === 'active' ? 'text-blue-700' : 'text-gray-500'
                }`}>
                  {step.title}
                  {state === 'completed' && (
                    <span className="ml-2 text-sm font-normal text-green-600">✓ Complete</span>
                  )}
                  {state === 'active' && (
                    <span className="ml-2 text-sm font-normal text-blue-600">In Progress...</span>
                  )}
                </h3>
                <p className={`mt-1 transition-colors duration-300 ${
                  state === 'active' ? 'text-gray-700' : 'text-gray-500'
                }`}>
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
        <h4 className="font-medium text-gray-900 mb-2">What's Happening Behind the Scenes?</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Extracting your skills, experience, and achievements</li>
          <li>• Identifying job-specific keywords and requirements</li>
          <li>• Optimizing content for ATS (Applicant Tracking Systems)</li>
          <li>• Applying our master CV template for professional formatting</li>
        </ul>
      </div>
    </div>
  );
};

export default ProcessingStep;