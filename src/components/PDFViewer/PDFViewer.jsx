import React, { useState } from 'react';
import { Document, Page } from 'react-pdf';
import PDFToolbar from './PDFToolbar';
import PDFSidebar from './PDFSidebar';
import PDFThumbnailGrid from './PDFThumbnailGrid';
import PDFDetailView from './PDFDetailView';
import { Grid, Column } from '@carbon/react';
import './PDFViewer.scss';

const PDFViewer = ({ file, onUploadAnother }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'detail'
  const [loadError, setLoadError] = useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
    setLoadError(null);
  };

  const onDocumentLoadError = () => {
    setLoadError('Unable to load this PDF. Please upload a valid PDF file.');
  };

  const handlePrev = () => setPageNumber((p) => Math.max(p - 1, 1));
  const handleNext = () => setPageNumber((p) => Math.min(p + 1, numPages));
  const handleZoomIn = () => setScale((s) => Math.min(s + 0.2, 3));
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.2, 0.5));
  const handlePageJump = (page) => {
    if (!numPages) return;
    const nextPage = Math.max(1, Math.min(page, numPages));
    setPageNumber(nextPage);
  };
  const handleFitWidth = () => setScale(1.25);
  const handleFitPage = () => setScale(0.9);
  const handleActualSize = () => setScale(1.0);
  const handlePageClick = (page) => {
    setPageNumber(page);
    setViewMode('detail');
  };

  return (
    <Grid className="pdf-viewer__container">
      <Column sm={0} md={2} lg={3} className="pdf-viewer__sidebar">
        <PDFSidebar
          numPages={numPages}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onPageSelect={setPageNumber}
        />
      </Column>
      <Column sm={4} md={6} lg={10} className="pdf-viewer__main">
        {loadError ? (
          <div className="pdf-viewer__error">{loadError}</div>
        ) : null}
        {viewMode === 'grid' ? (
          <>
            <PDFToolbar
              viewMode={viewMode}
              setViewMode={setViewMode}
              onUploadAnother={onUploadAnother}
            />
            <div className="pdf-viewer__grid-container">
              <Document
                file={file}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading="Loading PDF..."
              >
                <PDFThumbnailGrid
                  file={file}
                  numPages={numPages}
                  onPageClick={handlePageClick}
                  selectedPage={pageNumber}
                />
              </Document>
            </div>
          </>
        ) : (
          <>
            <PDFToolbar
              pageNumber={pageNumber}
              numPages={numPages}
              onPrev={handlePrev}
              onNext={handleNext}
              onZoomIn={handleZoomIn}
              onZoomOut={handleZoomOut}
              onPageJump={handlePageJump}
              onFitWidth={handleFitWidth}
              onFitPage={handleFitPage}
              onActualSize={handleActualSize}
              onUploadAnother={onUploadAnother}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
            <PDFDetailView pageNumber={pageNumber} numPages={numPages}>
              <Document
                file={file}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading="Loading PDF..."
              >
                <Page pageNumber={pageNumber} scale={scale} />
              </Document>
            </PDFDetailView>
          </>
        )}
      </Column>
    </Grid>
  );
};

export default PDFViewer;
