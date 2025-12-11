import React from 'react';

interface SidebarProps {
  isCollapsed?: boolean;
  userRole?: string;
  onCollapse?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, userRole, onCollapse }) => {
  const menuItems = [
    { label: 'Dashboard', icon: '📊' },
    { label: 'Attendance', icon: '📋' },
    { label: 'Grades', icon: '📈' },
    { label: 'Library', icon: '📚' },
    { label: 'Messages', icon: '💬' },
    { label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className={`fixed left-0 top-60 h-screen bg-card border-r border-border transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    } hidden lg:block overflow-y-auto`}>
      <nav className="p-4 space-y-2">
        {menuItems.map((item, idx) => (
          <div key={idx} className="p-3 hover:bg-muted rounded-md cursor-pointer transition-colors">
            <span className="text-xl">{item.icon}</span>
            {!isCollapsed && <span className="ml-3 text-sm font-medium">{item.label}</span>}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
