import React from 'react';
import { Download, Eye, ArrowLeft, FileText, Star } from 'lucide-react';
import { AppState } from '../types';

interface PreviewStepProps {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
  onBack: () => void;
}

const PreviewStep: React.FC<PreviewStepProps> = ({ appState, onBack }) => {
  const { tailoredCV } = appState;

  if (!tailoredCV) {
    return null;
  }

  const handleDownloadPDF = () => {
    // In a real implementation, this would generate and download a PDF
    const element = document.createElement('a');
    const file = new Blob(['Tailored CV Content'], { type: 'application/pdf' });
    element.href = URL.createObjectURL(file);
    element.download = `${tailoredCV.userData.personalInfo.name}_Tailored_CV.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadDOCX = () => {
    // In a real implementation, this would generate and download a DOCX
    const element = document.createElement('a');
    const file = new Blob(['Tailored CV Content'], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    element.href = URL.createObjectURL(file);
    element.download = `${tailoredCV.userData.personalInfo.name}_Tailored_CV.docx`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-8">
      {/* Success Banner */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">CV Successfully Tailored! 🎉</h2>
            <p className="text-green-100">
              Your CV has been optimized with {tailoredCV.addedKeywords.length} key terms and 
              shows a {tailoredCV.matchPercentage}% match with the job requirements.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <Star className="w-10 h-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats and Info */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-green-600">{tailoredCV.matchPercentage}%</h3>
            <p className="text-gray-600 text-sm">Job Match Score</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-blue-600">{tailoredCV.addedKeywords.length}</h3>
            <p className="text-gray-600 text-sm">Keywords Added</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-purple-600">ATS</h3>
            <p className="text-gray-600 text-sm">Optimized</p>
          </div>
        </div>
      </div>

      {/* CV Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Tailored CV Preview</h3>
          <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
            Master Template Applied
          </span>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 max-h-96 overflow-y-auto">
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center border-b border-gray-300 pb-6">
              <h1 className="text-3xl font-bold text-gray-900">{tailoredCV.userData.personalInfo.name}</h1>
              <p className="text-lg text-blue-600 mt-2">{tailoredCV.jobRequirements.title}</p>
              <div className="flex justify-center space-x-4 mt-3 text-sm text-gray-600">
                <span>{tailoredCV.userData.personalInfo.email}</span>
                <span>•</span>
                <span>{tailoredCV.userData.personalInfo.phone}</span>
                <span>•</span>
                <span>{tailoredCV.userData.personalInfo.location}</span>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Professional Summary</h3>
              <p className="text-gray-700 leading-relaxed">{tailoredCV.tailoredContent.summary}</p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Key Skills</h3>
              <div className="flex flex-wrap gap-2">
                {tailoredCV.tailoredContent.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience Preview */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Professional Experience</h3>
              {tailoredCV.tailoredContent.experience.slice(0, 2).map((exp) => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-900">{exp.title}</h4>
                      <p className="text-blue-600">{exp.company} • {exp.location}</p>
                    </div>
                    <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-gray-700">
                    {exp.description.slice(0, 2).map((desc, idx) => (
                      <li key={idx}>• {desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="text-sm text-gray-500 italic">+ More experience sections...</p>
            </div>
          </div>
        </div>
      </div>

      {/* Added Keywords */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="font-medium text-gray-900 mb-4">Keywords Added to Your CV</h4>
        <div className="flex flex-wrap gap-2">
          {tailoredCV.addedKeywords.map((keyword, index) => (
            <span key={index} className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* Download Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Download Your Tailored CV</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center justify-center space-x-3 w-full py-4 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors duration-200"
          >
            <Download className="w-5 h-5" />
            <span>Download PDF</span>
          </button>
          
          <button
            onClick={handleDownloadDOCX}
            className="flex items-center justify-center space-x-3 w-full py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Download className="w-5 h-5" />
            <span>Download DOCX</span>
          </button>
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={onBack}
            className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
};

export default PreviewStep;