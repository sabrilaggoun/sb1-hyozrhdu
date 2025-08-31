import React, { useState } from 'react';
import { Target, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { AppState } from '../types';
import { analyzeJobDescription } from '../utils/jobAnalyzer';

interface JobDescriptionStepProps {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
  onNext: () => void;
  onBack: () => void;
}

const JobDescriptionStep: React.FC<JobDescriptionStepProps> = ({ 
  appState, 
  updateAppState, 
  onNext, 
  onBack 
}) => {
  const [jobDescription, setJobDescription] = useState(appState.jobDescription);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleAnalyze = async () => {
    if (jobDescription.trim().length < 50) {
      return;
    }

    setAnalyzing(true);
    
    try {
      const analysisResult = await analyzeJobDescription(jobDescription);
      setAnalysis(analysisResult);
      updateAppState({ jobDescription });
      
      setTimeout(() => {
        setAnalyzing(false);
      }, 1500);
    } catch (error) {
      setAnalyzing(false);
    }
  };

  const canProceed = jobDescription.trim().length >= 50 && analysis;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Description</h2>
        <p className="text-gray-600">Paste the job description to analyze requirements and keywords</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Job Description *
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the complete job description here. Include job title, responsibilities, requirements, qualifications, and any specific skills or technologies mentioned..."
            className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 resize-none"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-sm text-gray-500">
              {jobDescription.length} characters (minimum 50 required)
            </p>
            {jobDescription.trim().length >= 50 && !analysis && (
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50"
              >
                {analyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze Description
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {analysis && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-medium text-blue-900 mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2" />
              Analysis Complete
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Required Skills ({analysis.requiredSkills.length})</h5>
                <div className="flex flex-wrap gap-2">
                  {analysis.requiredSkills.slice(0, 8).map((skill: string, index: number) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                  {analysis.requiredSkills.length > 8 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{analysis.requiredSkills.length - 8} more
                    </span>
                  )}
                </div>
              </div>
              
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Key Keywords ({analysis.keywords.length})</h5>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.slice(0, 8).map((keyword: string, index: number) => (
                    <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      {keyword}
                    </span>
                  ))}
                  {analysis.keywords.length > 8 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{analysis.keywords.length - 8} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-6">
          <button
            onClick={onBack}
            className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>

          <button
            onClick={onNext}
            disabled={!canProceed}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Tailored CV
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDescriptionStep;