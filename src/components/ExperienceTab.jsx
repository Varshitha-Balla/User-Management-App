import React from 'react';
import { Edit2, FileText } from 'lucide-react';

const ExperienceTab = () => (
  <>
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-semibold mb-0">Work Experience</h4>
          <Edit2 size={20} className="text-purple" style={{ cursor: 'pointer' }} />
        </div>
        <div className="mb-4">
          <label className="form-label text-muted small">Domain</label>
          <input type="text" className="form-control" placeholder="e.g. Technology" />
        </div>
        <div className="row g-3 ps-3 border-start border-2">
          <div className="col-md-6">
            <label className="form-label text-muted small">Sub-domain</label>
            <input type="text" className="form-control" placeholder="e.g. MERN Stack" />
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted small">Experience</label>
            <select className="form-select">
              <option>Select an option</option>
              <option>0-1 years</option>
              <option>1-3 years</option>
              <option>3-5 years</option>
              <option>5+ years</option>
            </select>
          </div>
        </div>
        <div className="mt-4">
          <label className="form-label text-muted small">Domain</label>
          <input type="text" className="form-control" placeholder="e.g. Technology" />
        </div>
        <div className="row g-3 ps-3 border-start border-2 mt-2">
          <div className="col-md-6">
            <label className="form-label text-muted small">Sub-domain</label>
            <input type="text" className="form-control" placeholder="e.g. MERN Stack" />
          </div>
          <div className="col-md-6">
            <label className="form-label text-muted small">Experience</label>
            <select className="form-select">
              <option>Select an option</option>
              <option>0-1 years</option>
              <option>1-3 years</option>
              <option>3-5 years</option>
              <option>5+ years</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div className="row g-4">
      <div className="col-md-6">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-semibold mb-0">LinkedIn</h4>
              <Edit2 size={20} className="text-purple" style={{ cursor: 'pointer' }} />
            </div>
            <label className="form-label text-muted small">Profile URL</label>
            <input type="text" className="form-control" placeholder="linkedin.com/in/mrbean" />
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-semibold mb-0">Resume</h4>
              <Edit2 size={20} className="text-purple" style={{ cursor: 'pointer' }} />
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <FileText size={20} className="text-purple" />
                <span className="small">myresume.pdf</span>
              </div>
              <button className="btn bg-light-purple text-purple btn-sm px-3">View</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default ExperienceTab;