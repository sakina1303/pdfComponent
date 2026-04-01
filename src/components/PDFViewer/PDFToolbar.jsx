import React from 'react';
import { Button } from '@carbon/react';
import { ArrowLeft, ArrowRight, ZoomIn, ZoomOut, Grid as GridIcon, DocumentView } from '@carbon/icons-react';
import './PDFToolbar.scss';

const PDFToolbar = ({
  pageNumber,
  numPages,
  onPrev,
  onNext,
  onZoomIn,
  onZoomOut,
  onPageJump,
  onFitWidth,
  onFitPage,
  onActualSize,
  onUploadAnother,
  viewMode,
  setViewMode,
}) => {
  const [pageInput, setPageInput] = React.useState(String(pageNumber || 1));

  React.useEffect(() => {
    setPageInput(String(pageNumber || 1));
  }, [pageNumber]);

  const handlePageSubmit = () => {
    if (!onPageJump) return;
    const parsed = Number.parseInt(pageInput, 10);
    if (Number.isNaN(parsed)) return;
    onPageJump(parsed);
  };

  return (
    <div className="pdf-toolbar">
      <div className="pdf-toolbar__controls">
        {viewMode === 'detail' && (
          <>
            <Button kind="tertiary" onClick={() => setViewMode('grid')}>
              <ArrowLeft size={20} />
              <span className="pdf-toolbar__btn-label">Back to Grid</span>
            </Button>
            <Button kind="ghost" hasIconOnly iconDescription="Previous Page" onClick={onPrev} disabled={pageNumber <= 1}>
              <ArrowLeft size={20} />
            </Button>
            <Button kind="ghost" hasIconOnly iconDescription="Next Page" onClick={onNext} disabled={pageNumber >= numPages}>
              <ArrowRight size={20} />
            </Button>
            <Button kind="ghost" hasIconOnly iconDescription="Zoom Out" onClick={onZoomOut}>
              <ZoomOut size={20} />
            </Button>
            <Button kind="ghost" hasIconOnly iconDescription="Zoom In" onClick={onZoomIn}>
              <ZoomIn size={20} />
            </Button>
            <div className="pdf-toolbar__fit-group">
              <Button kind="ghost" size="sm" onClick={onFitWidth}>Fit Width</Button>
              <Button kind="ghost" size="sm" onClick={onFitPage}>Fit Page</Button>
              <Button kind="ghost" size="sm" onClick={onActualSize}>100%</Button>
            </div>
          </>
        )}
        <Button
          kind="tertiary"
          onClick={() => setViewMode(viewMode === 'grid' ? 'detail' : 'grid')}
          iconDescription={viewMode === 'grid' ? 'Switch to Detail View' : 'Switch to Grid View'}
        >
          {viewMode === 'grid' ? <DocumentView size={20} /> : <GridIcon size={20} />}
          <span className="pdf-toolbar__btn-label">{viewMode === 'grid' ? 'Detail View' : 'Grid View'}</span>
        </Button>
        <Button kind="secondary" size="sm" className="pdf-toolbar__upload-btn" onClick={onUploadAnother}>Upload Another</Button>
      </div>
      {viewMode === 'detail' && (
        <div className="pdf-toolbar__right">
          <form
            className="pdf-toolbar__jump"
            onSubmit={(event) => {
              event.preventDefault();
              handlePageSubmit();
            }}
          >
            <input
              className="pdf-toolbar__jump-input"
              type="number"
              min={1}
              max={numPages || 1}
              value={pageInput}
              onChange={(event) => setPageInput(event.target.value)}
              aria-label="Jump to page"
            />
            <Button kind="ghost" size="sm" type="submit">Go</Button>
          </form>
          <span className="pdf-toolbar__page-info">Page {pageNumber} of {numPages || '--'}</span>
        </div>
      )}
    </div>
  );
};

export default PDFToolbar;
