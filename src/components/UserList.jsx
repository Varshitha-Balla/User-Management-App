import React from 'react';
import { Eye, Trash2 } from 'lucide-react';

const UserList = ({ users, onAddUser, onViewUser, onDeleteUser }) => (
  <div className="container py-5" style={{ maxWidth: '1200px' }}>
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0 fw-semibold">Users</h2>
          <button className="btn btn-purple px-4 py-2" onClick={onAddUser}>
            + Add user
          </button>
        </div>
        
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="bg-light">
              <tr
                style={{
                  backgroundColor: '#0c0c0cff', 
                  borderBottom: '2px solid #e9ecef',
                }}
              >
                <th className="py-3 text-muted fw-medium">Sr. No</th>
                <th className="py-3 text-muted fw-medium">User name</th>
                <th className="py-3 text-muted fw-medium">E-mail</th>
                <th className="py-3 text-muted fw-medium text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td className="py-3">{index + 1}</td>
                  <td className="py-3">{user.name}</td>
                  <td className="py-3">{user.email}</td>
                  <td className="py-3 text-end">
                    <button className="table-action-btn me-2" onClick={() => onViewUser(user)}>
                      <Eye size={20} />
                    </button>
                    <button className="table-action-btn" onClick={() => onDeleteUser(user.id)}>
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export default UserList;



