import React from 'react';

interface HeaderProps {
  userRole?: string;
  userName?: string;
  onMenuToggle?: () => void;
}

const Header: React.FC<HeaderProps> = ({ userRole, userName, onMenuToggle }) => {
  return (
    <header className="bg-card border-b border-border shadow-soft sticky top-0 z-40">
      <div className="px-4 lg:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="p-2 hover:bg-muted rounded-md transition-colors lg:hidden"
          >
            ☰
          </button>
          <h1 className="text-xl font-heading font-bold text-foreground">Academy Portal</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">{userName}</p>
            <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
