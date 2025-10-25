import React from 'react';
import { User, Bell, Headphones } from 'lucide-react';

const Header = () => (
  <nav className="navbar navbar-light bg-white border-bottom py-3">
    <div className="container-fluid px-4">
      <div className="d-flex flex-column align-items-center">
        <span className="fw-bolder fs-4 border border-2 border-dark py-1 px-3 text-dark">LOGO</span>
          <div className="fw-bold text-center text-muted fw-light" style={{ fontSize: '0.35rem', marginTop: '2px', lineHeight: '1.0' }}>
          <div>ESTD</div>
          <div>2025</div>
        </div>
      </div>
      <div className="d-flex align-items-center gap-3">
        <Headphones size={20} className="text-secondary" style={{ cursor: 'pointer' }} />
        <Bell size={20} className="text-secondary" style={{ cursor: 'pointer' }} />
        <div style={{ width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#e9d5ff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <User size={20} className="text-purple" />
        </div>
      </div>
    </div>
  </nav>
);

export default Header;