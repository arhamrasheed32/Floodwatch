import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import MobileBottomNav from './MobileBottomNav';

export default function AppLayout({ 
  children, 
  activeView, 
  setActiveView, 
  onExportReport, 
  isAuthUser, 
  onOpenAuth,
  selectedZone,
  setSelectedZone,
  processedLocations,
  theme, 
  toggleTheme,
  notifications,
  unreadCount,
  onMarkAllAsRead,
  onClearAll,
  onMarkAsRead,
  notificationSettings,
  onUpdateNotificationSettings,
  onTestNotification,
  selectedBasinKey,
  onSelectBasin,
  isLoadingBasin
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text-primary)', display: 'flex' }}>

      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        isAuthUser={isAuthUser}
        onOpenAuth={onOpenAuth}
      />

      <div style={{ flex: 1, marginLeft: 'var(--sidebar-w)', display: 'flex', flexDirection: 'column', minWidth: 0 }} className="main-content">

        <TopHeader
          activeView={activeView}
          setIsMobileOpen={setIsMobileOpen}
          onExportReport={onExportReport}
          selectedZone={selectedZone}
          setSelectedZone={setSelectedZone}
          processedLocations={processedLocations}
          theme={theme}
          toggleTheme={toggleTheme}
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAllAsRead={onMarkAllAsRead}
          onClearAll={onClearAll}
          onMarkAsRead={onMarkAsRead}
          notificationSettings={notificationSettings}
          onUpdateNotificationSettings={onUpdateNotificationSettings}
          onTestNotification={onTestNotification}
          onNavigate={setActiveView}
          selectedBasinKey={selectedBasinKey}
          onSelectBasin={onSelectBasin}
          isLoadingBasin={isLoadingBasin}
        />

        <main style={{ padding: '20px 24px', flex: 1, minWidth: 0, maxWidth: '1400px', width: '100%' }}>
          {children}
        </main>

      </div>

      {/* Ergonomic Mobile Dock Nav */}
      <MobileBottomNav activeView={activeView} setActiveView={setActiveView} />

    </div>
  );
}

