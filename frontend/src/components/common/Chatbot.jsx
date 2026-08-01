import React, { useState, useRef, useEffect } from 'react';
import { sendAIChatMessage } from '../../services/aiService';
import { useNavigate } from 'react-router-dom';
import { Bot, Send, X, ShieldAlert, Sparkles, User } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: '👋 Welcome to RailSafe AI Assistant! Need help filing a complaint, emergency SOS, or tracking your issue?',
      action: null
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (customText) => {
    const query = customText || input;
    if (!query.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text: query }];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);

    try {
      const res = await sendAIChatMessage(query);
      if (res.success) {
        setMessages([...newMsgs, { sender: 'ai', text: res.response.text, action: res.response.action }]);
      }
    } catch (err) {
      setMessages([...newMsgs, { sender: 'ai', text: 'Sorry, I am having trouble connecting to AI services right now.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action) => {
    if (action === 'NAVIGATE_SOS') navigate('/sos');
    if (action === 'FILE_COMPLAINT') navigate('/complaint/new');
    if (action === 'TRACK_COMPLAINT') navigate('/complaints');
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 2000 }}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            background: 'linear-gradient(135deg, var(--primary-navy), var(--primary-blue))',
            color: 'white',
            border: '2px solid #D4AF37',
            borderRadius: '50px',
            padding: '12px 20px',
            cursor: 'pointer',
            boxShadow: '0 8px 25px rgba(11, 37, 69, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 700,
            fontSize: '14px'
          }}
        >
          <Bot size={22} color="#D4AF37" />
          <span>RailSafe AI Assistant</span>
          <Sparkles size={16} color="#D4AF37" />
        </button>
      ) : (
        <div style={{
          width: '380px',
          height: '520px',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            background: 'var(--primary-navy)',
            color: 'white',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Bot size={24} color="#D4AF37" />
              <div>
                <div style={{ fontWeight: 800, fontSize: '15px' }}>RailSafe Assistant</div>
                <div style={{ fontSize: '11px', color: '#8DA9C4' }}>AI Safety & Guidance Engine</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((m, idx) => (
              <div key={idx} style={{
                alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}>
                <div style={{
                  background: m.sender === 'user' ? 'var(--primary-blue)' : 'white',
                  color: m.sender === 'user' ? 'white' : 'var(--text-main)',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  fontSize: '13px',
                  lineHeight: '1.5',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                  border: m.sender === 'user' ? 'none' : '1px solid var(--border-color)'
                }}>
                  {m.text}
                </div>
                {m.action && (
                  <button
                    onClick={() => handleAction(m.action)}
                    className="btn btn-primary"
                    style={{ marginTop: '8px', padding: '6px 12px', fontSize: '11px', borderRadius: '8px' }}
                  >
                    Take Quick Action
                  </button>
                )}
              </div>
            ))}
            {loading && (
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>AI thinking...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{ padding: '8px 12px', background: 'var(--bg-light)', display: 'flex', gap: '6px', overflowX: 'auto' }}>
            <button onClick={() => handleSend('Emergency SOS Help')} style={{ background: 'white', border: '1px solid #E63946', color: '#E63946', borderRadius: '12px', padding: '4px 10px', fontSize: '11px', whiteSpace: 'nowrap', cursor: 'pointer' }}>
              🚨 Emergency SOS
            </button>
            <button onClick={() => handleSend('Report Theft')} style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '4px 10px', fontSize: '11px', whiteSpace: 'nowrap', cursor: 'pointer' }}>
              🛡️ Report Theft
            </button>
            <button onClick={() => handleSend('Coach Cleanliness')} style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '4px 10px', fontSize: '11px', whiteSpace: 'nowrap', cursor: 'pointer' }}>
              🧹 Cleanliness
            </button>
          </div>

          {/* Input Form */}
          <div style={{ padding: '12px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Ask AI safety assistant..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '20px',
                border: '1px solid var(--border-color)',
                outline: 'none',
                fontSize: '13px'
              }}
            />
            <button
              onClick={() => handleSend()}
              style={{
                background: 'var(--primary-navy)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '38px',
                height: '38px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
