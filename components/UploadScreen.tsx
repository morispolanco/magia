
import React, { useState } from 'react';

interface UploadScreenProps {
  onUpload: (data: string, name: string) => void;
}

const UploadScreen: React.FC<UploadScreenProps> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const processFile = (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are accepted for the philosophy core.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      onUpload(base64, file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 p-8 rounded-lg shadow-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight uppercase mb-2">Upload Philosophy Core</h2>
        <p className="text-neutral-400 text-sm">Upload the "No Magic, No Method" PDF to seed the model with the necessary reality-based constraints.</p>
      </div>

      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) processFile(file);
        }}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
          isDragging ? 'border-white bg-neutral-800' : 'border-neutral-700 bg-black'
        }`}
      >
        <div className="flex flex-col items-center">
          <svg className="w-12 h-12 mb-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-neutral-300 font-medium mb-1">Drop the PDF here</p>
          <p className="text-neutral-500 text-xs mono mb-4">OR CLICK TO BROWSE</p>
          
          <input 
            type="file" 
            accept=".pdf" 
            onChange={handleFileChange} 
            className="hidden" 
            id="fileInput" 
          />
          <label 
            htmlFor="fileInput"
            className="cursor-pointer bg-neutral-800 hover:bg-neutral-700 text-white px-6 py-2 rounded-md text-sm transition-colors border border-neutral-600"
          >
            Select Book
          </label>
        </div>
      </div>

      {error && <p className="text-red-500 text-xs mt-4 mono text-center">{error}</p>}
      
      <div className="mt-8 pt-6 border-t border-neutral-800 text-xs text-neutral-500 italic">
        "Knowledge without application is just magic in disguise."
      </div>
    </div>
  );
};

export default UploadScreen;
