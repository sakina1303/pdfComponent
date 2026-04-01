import React, { useState } from 'react';
import { Button } from '@carbon/react';
import { DocumentAdd } from '@carbon/icons-react';
import AppHeader from './components/Layout/AppHeader';
import PDFViewer from './components/PDFViewer/PDFViewer';
import './styles/carbon-overrides.scss';
import './App.scss';

const App = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('Please upload a PDF file or place sample.pdf in the public folder');
  const [loading, setLoading] = useState(true);
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    // Try to load local sample.pdf on mount
    const checkPDF = async () => {
      try {
        const response = await fetch('/sample.pdf', { cache: 'no-store' });
        const contentType = response.headers.get('content-type') || '';

        if (response.ok && contentType.toLowerCase().includes('pdf')) {
          const blob = await response.blob();
          if (!blob || blob.size === 0) {
            setError('Please upload a PDF file or place sample.pdf in the public folder');
            return;
          }
          setFile('/sample.pdf');
          setError(null);
        } else {
          setError('Please upload a PDF file or place sample.pdf in the public folder');
        }
      } catch (e) {
        setError('Please upload a PDF file or place sample.pdf in the public folder');
      } finally {
        setLoading(false);
      }
    };

    checkPDF();
  }, []);

  const handleFileSelect = (event) => {
    const uploadedFile = event.target.files?.[0];
    if (uploadedFile && (uploadedFile.type === 'application/pdf' || uploadedFile.name.toLowerCase().endsWith('.pdf'))) {
      setFile(uploadedFile);
      setError(null);
      setLoading(false);
    } else {
      setError('Please select a valid PDF file');
    }
  };

  const triggerFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <>
      <AppHeader />
      <main className="app-main">
        <div className="app-container">
        <input
          ref={fileInputRef}
          id="pdf-file-input-global"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileSelect}
          className="app-file-input-hidden"
        />
        {loading && (
          <div className="app-upload-prompt">
            <div className="app-upload-card">
              <p>Loading...</p>
            </div>
          </div>
        )}
        {!loading && error && !file && (
          <div className="app-upload-prompt">
            <div className="app-upload-card">
              <DocumentAdd size={48} className="app-upload-icon" />
              <h2>Upload a PDF to Get Started</h2>
              <p>{error}</p>
              <div className="app-file-input-wrapper">
                <label htmlFor="pdf-file-input-global" className="app-file-input-label">
                  <Button kind="primary" as="span" onClick={triggerFilePicker}>
                    Choose PDF File
                  </Button>
                </label>
              </div>
              <p className="app-upload-hint">
                Or place <code>sample.pdf</code> in the <code>public/</code> folder and refresh
              </p>
            </div>
          </div>
        )}
        {file && <PDFViewer file={file} onUploadAnother={triggerFilePicker} />}
        </div>
      </main>
    </>
  );
};

export default App;
