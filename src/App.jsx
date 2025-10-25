import React, { useState } from 'react';
import Header from './components/Header';
import UserList from './components/UserList';
import AddUserModal from './components/AddUserModal';
import UserProfile from './components/UserProfile';

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Dave Richards', email: 'dave@mail.com', phone: '+91 8332883854' },
    { id: 2, name: 'Abhishek Hari', email: 'hari@mail.com', phone: '+91 9876543210' },
    { id: 3, name: 'Nishta Gupta', email: 'nishta@mail.com', phone: '+91 8765432109' }
  ]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleAddUser = (newUser) => {
    setUsers([...users, { 
      id: users.length + 1, 
      name: newUser.name, 
      email: newUser.email,
      phone: newUser.contact
    }]);
    setShowAddModal(false);
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
  };

  const handleBackToList = () => {
    setSelectedUser(null);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Header />
      {selectedUser ? (
        <UserProfile user={selectedUser} onBack={handleBackToList} />
      ) : (
        <UserList 
          users={users}
          onAddUser={() => setShowAddModal(true)}
          onViewUser={handleViewUser}
          onDeleteUser={handleDeleteUser}
        />
      )}
      <AddUserModal 
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddUser}
      />
    </div>
  );
}

export default App;