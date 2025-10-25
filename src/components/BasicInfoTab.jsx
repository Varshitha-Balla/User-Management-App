import React from 'react';
import { Edit2 } from 'lucide-react';

const BasicInfoTab = () => (
  <div className="card shadow-sm border-0">
    <div className="card-body p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-semibold mb-0">Basic Details</h4>
        <Edit2 size={20} className="text-purple" style={{ cursor: 'pointer' }} />
      </div>
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label text-muted small">First name</label>
          <input type="text" className="form-control" placeholder="e.g. John" />
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Last name</label>
          <input type="text" className="form-control" placeholder="e.g. Doe" />
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Email ID</label>
          <input type="text" className="form-control" placeholder="e.g. mrnobody@mail.com" />
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Year of birth</label>
          <select className="form-select">
            <option>YYYY</option>
            <option>2000</option>
            <option>1999</option>
            <option>1998</option>
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Gender</label>
          <select className="form-select">
            <option>Select an option</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Phone number</label>
          <div className="input-group">
            <span className="input-group-text">🇮🇳</span>
            <input type="text" className="form-control" placeholder="8332883854" />
          </div>
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Alternate Phone no</label>
          <input type="text" className="form-control" placeholder="e.g. 9876543210" />
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Pincode</label>
          <input type="text" className="form-control" placeholder="Enter here" />
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Domicile state</label>
          <select className="form-select">
            <option>Select an option</option>
            <option>Andhra Pradesh</option>
            <option>Maharashtra</option>
            <option>Karnataka</option>
          </select>
        </div>
        <div className="col-md-8">
          <label className="form-label text-muted small">Address</label>
          <textarea className="form-control" rows="3" placeholder="Enter here"></textarea>
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted small">Domicile country</label>
          <select className="form-select">
            <option>Select an option</option>
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
          </select>
        </div>
      </div>
    </div>
  </div>
);

export default BasicInfoTab;