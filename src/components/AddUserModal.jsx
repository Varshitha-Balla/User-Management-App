import React, { useState } from 'react';

const AddUserModal = ({ show, onClose, onAdd }) => {
  const [newUser, setNewUser] = useState({ name: '', email: '', contact: '' });

  const handleSubmit = () => {
    if (newUser.name && newUser.email && newUser.contact) {
      onAdd(newUser);
      setNewUser({ name: '', email: '', contact: '' });
    }
  };

  const sideModalStyle = {
    position: 'fixed',
    top: 0,
    right: show ? 0 : '-50%',
    width: '50%',
    height: '100vh',
    backgroundColor: '#fff',
    boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.1)',
    zIndex: 1055,
    transition: 'right 0.3s ease-in-out',
    overflowY: 'auto',
    borderTopLeftRadius: '10px',
    borderBottomLeftRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    paddingBottom: '80px',
  };

  const backdropStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 1050,
  };

  const btnPurple = {
    backgroundColor: '#6f42c1',
    color: '#fff',
  };

  const footerStyle = {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: '100%',
    padding: '20px',
    backgroundColor: '#fff',
    boxShadow: '0 -2px 5px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    zIndex: 1060,
  };
  
  const whiteInputStyle = {
    backgroundColor: '#fff',
  };

  return (
    <>
      {show && <div style={backdropStyle} onClick={onClose}></div>}

      <div style={sideModalStyle}>
        <div className="modal-header px-4 pt-4 pb-3 border-bottom">
          <h4 className="modal-title fw-semibold">Add User</h4>
          <button type="button" className="btn-close" onClick={onClose}></button>
        </div>

        <div className="modal-body px-4 pt-3 pb-5 flex-grow-1">
          <div className="mb-3">
            <label className="form-label text-muted small">Name of the user</label>
            <input
              type="text"
              className="form-control py-2"
              placeholder="Type here"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              style={whiteInputStyle}
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted small">E-mail</label>
              <input
                type="email"
                className="form-control py-2"
                placeholder="Type here"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                style={whiteInputStyle}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label text-muted small">Contact</label>
              <input
                type="text"
                className="form-control py-2"
                placeholder="Type here"
                value={newUser.contact}
                onChange={(e) => setNewUser({ ...newUser, contact: e.target.value })}
                style={whiteInputStyle}
              />
            </div>
          </div>
        </div>

        {show && (
          <div style={footerStyle}>
            <button type="button" className="btn btn-light px-4" onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="btn px-4"
              style={btnPurple}
              onClick={handleSubmit}
            >
              Add
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default AddUserModal;