import React from 'react';
import { Page } from 'react-pdf';
import './PDFThumbnailGrid.scss';

const PDFThumbnailGrid = ({ file, numPages, onPageClick, selectedPage }) => {
  if (!numPages) return null;

  return (
    <div className="pdf-thumbnail-grid">
      {Array.from({ length: numPages }, (_, i) => (
        <div
          key={i + 1}
          className={`pdf-thumbnail-grid__item ${selectedPage === i + 1 ? 'active' : ''}`}
          onClick={() => onPageClick(i + 1)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onPageClick(i + 1);
            }
          }}
        >
          <div className="pdf-thumbnail-grid__preview">
            <Page pageNumber={i + 1} width={120} renderAnnotationLayer={false} renderTextLayer={false} />
          </div>
          <div className="pdf-thumbnail-grid__label">Page {i + 1}</div>
        </div>
      ))}
    </div>
  );
};

export default PDFThumbnailGrid;
