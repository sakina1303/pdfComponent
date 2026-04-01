import React from 'react';
import './PDFDetailView.scss';

const PDFDetailView = ({ children, pageNumber, numPages }) => (
  <div className="pdf-detail-view">
    <div className="pdf-detail-view__header">
      <span className="pdf-detail-view__title">
        Page {pageNumber} of {numPages}
      </span>
    </div>
    <div className="pdf-detail-view__document">{children}</div>
  </div>
);

export default PDFDetailView;
