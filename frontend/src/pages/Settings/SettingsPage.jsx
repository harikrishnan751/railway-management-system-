import React, { useState } from 'react';
import { Settings, Save, ShieldCheck, BellRing, Bot } from 'lucide-react';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    systemName: 'RailSafe AI Portal',
    emergencyHotline: '139',
    rpfHelpline: '182',
    enableAutoDispatch: true,
    enableSmsAlerts: true,
    enableEmailAlerts: true,
    aiChatbotActive: true
  });
  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: '750px', margin: '0 auto' }}>
      <div className="card">
        <h2 style={{ fontSize: '22px', marginBottom: '20px' }}>System Settings & Security Configuration</h2>

        {saved && (
          <div style={{ background: 'rgba(42,157,143,0.15)', color: '#2A9D8F', padding: '12px', borderRadius: '10px', fontWeight: 700, marginBottom: '20px' }}>
            Settings Saved Successfully!
          </div>
        )}

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group">
            <label>Portal Title</label>
            <input type="text" className="form-control" value={settings.systemName} onChange={(e) => setSettings({ ...settings, systemName: e.target.value })} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Rail Madad Hotline</label>
              <input type="text" className="form-control" value={settings.emergencyHotline} onChange={(e) => setSettings({ ...settings, emergencyHotline: e.target.value })} />
            </div>
            <div className="form-group">
              <label>RPF Security Helpline</label>
              <input type="text" className="form-control" value={settings.rpfHelpline} onChange={(e) => setSettings({ ...settings, rpfHelpline: e.target.value })} />
            </div>
          </div>

          <div style={{ background: 'var(--bg-light)', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '14px' }}>Automatic Police Dispatch</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Auto-assign next station RPF squad upon emergency SOS</div>
              </div>
              <input type="checkbox" checked={settings.enableAutoDispatch} onChange={() => handleToggle('enableAutoDispatch')} style={{ width: '20px', height: '20px' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '14px' }}>AI Assistant Chatbot</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Enable AI passenger safety assistant drawer</div>
              </div>
              <input type="checkbox" checked={settings.aiChatbotActive} onChange={() => handleToggle('aiChatbotActive')} style={{ width: '20px', height: '20px' }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: '12px', fontSize: '15px' }}>
            <Save size={18} /> Save Settings
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
