import React from 'react';
import { SideNav, SideNavItems, SideNavLink, SideNavMenu, SideNavMenuItem } from '@carbon/react';
import './PDFSidebar.scss';

const PDFSidebar = ({ numPages, viewMode, setViewMode, onPageSelect }) => {
  return (
    <SideNav isFixedNav expanded className="pdf-sidebar">
      <SideNavItems>
        <SideNavLink
          href="#"
          onClick={(event) => {
            event.preventDefault();
            setViewMode('grid');
          }}
          isActive={viewMode === 'grid'}
        >
          Grid View
        </SideNavLink>
        <SideNavLink
          href="#"
          onClick={(event) => {
            event.preventDefault();
            setViewMode('detail');
          }}
          isActive={viewMode === 'detail'}
        >
          Detail View
        </SideNavLink>
        {numPages && (
          <>
            <SideNavMenu title={`Pages (${numPages})`} defaultExpanded>
              {Array.from({ length: numPages }, (_, i) => (
                <SideNavMenuItem
                  key={i + 1}
                  onClick={() => {
                    if (onPageSelect) {
                      onPageSelect(i + 1);
                    }
                    setViewMode('detail');
                  }}
                >
                  Page {i + 1}
                </SideNavMenuItem>
              ))}
            </SideNavMenu>
          </>
        )}
      </SideNavItems>
    </SideNav>
  );
};

export default PDFSidebar;
