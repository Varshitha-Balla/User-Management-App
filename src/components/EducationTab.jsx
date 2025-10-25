import React from 'react';
import { Edit2 } from 'lucide-react';

const EducationTab = () => (
  <>
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-semibold mb-0">Education Details</h4>
          <Edit2 size={20} className="text-purple" style={{ cursor: 'pointer' }} />
        </div>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label text-muted small">School / College</label>
            <input type="text" className="form-control" placeholder="e.g. Lincoln College" />
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted small">Highest degree or equivalent</label>
            <input type="text" className="form-control" placeholder="e.g. Bachelors in Technology" />
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted small">Course</label>
            <input type="text" className="form-control" placeholder="e.g. Computer science engineering" />
          </div>
          <div className="col-md-3">
            <label className="form-label text-muted small">Year of completion</label>
            <select className="form-select">
              <option>YYYY</option>
              <option>2024</option>
              <option>2023</option>
              <option>2022</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label text-muted small">Grade</label>
            <input type="text" className="form-control" placeholder="Enter here" />
          </div>
        </div>
      </div>
    </div>

    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-semibold mb-0">Skills & Projects</h4>
          <Edit2 size={20} className="text-purple" style={{ cursor: 'pointer' }} />
        </div>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label text-muted small">Skills</label>
            <textarea className="form-control" rows="4" placeholder="Enter here"></textarea>
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted small">Projects</label>
            <textarea className="form-control" rows="4" placeholder="Enter here"></textarea>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default EducationTab;