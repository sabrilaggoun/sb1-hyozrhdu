import React, { useRef, useState } from 'react';
import { Upload, FileText, Check, AlertCircle, ArrowRight } from 'lucide-react';
import { AppState, UserData } from '../types';
import { extractDataFromFile } from '../utils/fileProcessor';

interface UploadStepProps {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
  onNext: () => void;
}

const UploadStep: React.FC<UploadStepProps> = ({ appState, updateAppState, onNext }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const acceptedTypes = '.pdf,.doc,.docx,.txt';
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const handleFileSelect = async (file: File) => {
    setError(null);
    
    if (file.size > maxFileSize) {
      setError('File size must be less than 10MB');
      return;
    }

    const fileType = file.type;
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];

    if (!allowedTypes.includes(fileType) && !file.name.match(/\.(pdf|doc|docx|txt)$/i)) {
      setError('Please upload a PDF, DOC, DOCX, or TXT file');
      return;
    }

    setUploading(true);
    
    try {
      const extractedData = await extractDataFromFile(file);
      updateAppState({
        uploadedFile: file,
        extractedData
      });
      
      setTimeout(() => {
        setUploading(false);
      }, 1500);
    } catch (err) {
      setError('Error processing file. Please try again.');
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const isFileProcessed = appState.uploadedFile && appState.extractedData;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Your Resume</h2>
        <p className="text-gray-600">Upload your current CV to get started with AI-powered tailoring</p>
      </div>

      {!isFileProcessed && (
        <div
          className={`
            border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 cursor-pointer
            ${dragOver 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }
          `}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="space-y-4">
            <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center transition-colors duration-300 ${
              dragOver ? 'bg-blue-100' : 'bg-gray-100'
            }`}>
              <Upload className={`w-10 h-10 ${dragOver ? 'text-blue-600' : 'text-gray-400'}`} />
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-900 mb-2">
                Drop your resume here, or click to browse
              </p>
              <p className="text-sm text-gray-500">
                Supports PDF, DOC, DOCX, and TXT files up to 10MB
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept={acceptedTypes}
            onChange={handleFileInputChange}
          />
        </div>
      )}

      {uploading && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 animate-pulse">
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Processing Resume...</h3>
          <p className="text-gray-600">Extracting your information using AI</p>
        </div>
      )}

      {isFileProcessed && (
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-green-800">Resume Successfully Processed</h3>
                <p className="text-green-700">
                  File: {appState.uploadedFile.name} • 
                  Size: {(appState.uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Extracted Information</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• Name: {appState.extractedData?.personalInfo.name}</p>
                <p>• Email: {appState.extractedData?.personalInfo.email}</p>
                <p>• Experience entries: {appState.extractedData?.experience.length || 0}</p>
                <p>• Skills identified: {appState.extractedData?.skills.length || 0}</p>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Next Steps</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• Add job description</p>
                <p>• AI will analyze requirements</p>
                <p>• Generate tailored CV</p>
                <p>• Download in your preferred format</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={onNext}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Continue to Job Description
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadStep;