import React from 'react';
import { Download, FileText, FileSpreadsheet, Printer } from 'lucide-react';

const ReportsPage = () => {
  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,ComplaintID,Passenger,Train,Category,Status\nRC-2026-8942,Rajesh Sharma,12951,Harassment,Police Assigned\nSOS-2026-9110,Ananya Verma,12301,Medical Emergency,Police On the Way\nRC-2026-1049,Priya Mehta,12301,Cleanliness,Resolved";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "RailSafe_Monthly_Security_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '22px' }}>System Reports & Compliance Exports</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Generate official PDF reports and audit manifests for Ministry of Railways.</p>
          </div>
          <button onClick={handlePrint} className="btn btn-outline" style={{ display: 'flex', gap: '8px' }}>
            <Printer size={16} /> Print Official Copy
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '14px', padding: '20px', background: 'var(--bg-light)' }}>
            <FileText size={32} color="#134074" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Monthly RPF Security Audit</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>Comprehensive analysis of emergency dispatches, response times, and arrest records.</p>
            <button onClick={handlePrint} className="btn btn-primary" style={{ width: '100%', padding: '8px' }}>
              <Download size={14} /> Download PDF Report
            </button>
          </div>

          <div style={{ border: '1px solid var(--border-color)', borderRadius: '14px', padding: '20px', background: 'var(--bg-light)' }}>
            <FileSpreadsheet size={32} color="#2A9D8F" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Raw Complaints Dataset (Excel/CSV)</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>Export all passenger complaints, train numbers, PNRs, and resolution timelines.</p>
            <button onClick={handleExportCSV} className="btn btn-primary" style={{ width: '100%', padding: '8px', background: '#2A9D8F' }}>
              <Download size={14} /> Export CSV Spreadsheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
