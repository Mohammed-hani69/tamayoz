import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import AdminTests from './AdminTests';
import AdminBank from './AdminBank';
import AdminNotes from './AdminNotes';
import AdminPayments from './AdminPayments';
import AdminStudents from './AdminStudents';

interface AdminPanelProps {
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'tests':
        return <AdminTests />;
      case 'bank':
        return <AdminBank />;
      case 'notes':
        return <AdminNotes />;
      case 'payments':
        return <AdminPayments />;
      case 'students':
        return <AdminStudents />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout}>
      {renderContent()}
    </AdminLayout>
  );
};

export default AdminPanel;
