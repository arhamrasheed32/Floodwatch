import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';

export default function AppLayout({ 
  children, 
  activeView, 
  setActiveView, 
  onExportReport, 
  isAuthUser, 
  onOpenAuth,
  selectedZone,
  setSelectedZone,
  processedLocations 
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#070A11', color: '#F8FAFC', display: 'flex' }}>
      
      {/* Sidebar Navigation (Width 260px) */}
      <Sidebar 
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        isAuthUser={isAuthUser}
        onOpenAuth={onOpenAuth}
      />

      {/* Main Content Workspace Offset by Sidebar width */}
      <div style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column', minWidth: 0 }} className="main-workspace-container">
        
        {/* Contextual Top Header */}
        <TopHeader 
          activeView={activeView}
          setIsMobileOpen={setIsMobileOpen}
          onExportReport={onExportReport}
          selectedZone={selectedZone}
          setSelectedZone={setSelectedZone}
          processedLocations={processedLocations}
        />

        {/* View Body */}
        <main style={{ padding: '24px 28px', flex: 1, minWidth: 0 }}>
          {children}
        </main>

      </div>

    </div>
  );
}
