import React from 'react';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AdminContent } from '../components/admin/AdminContent';

const AdminPanel: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100%', background: 'var(--bg-main)', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <AdminSidebar />
      <AdminContent />
    </div>
  );
};

export default AdminPanel;
