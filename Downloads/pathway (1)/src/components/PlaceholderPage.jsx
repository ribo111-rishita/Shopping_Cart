import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { motion } from 'motion/react';

const PlaceholderPage = ({ title, description }) => {
  const navigate = useNavigate();

  return (
    <div className="placeholder-page" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      background: 'var(--bg-main)',
      color: 'white',
      padding: '40px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-ghost" 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px' }}
        >
          <ArrowLeft size={18} /> Go Back
        </button>

        <motion.div 
          className="glass-premium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ padding: '64px 40px', textAlign: 'center', borderRadius: '24px' }}
        >
          <div style={{ 
            width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px',
            color: '#3b82f6'
          }}>
            <Compass size={40} />
          </div>
          <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px' }}>{title}</h1>
          <p style={{ fontSize: '18px', color: '#9ca3af', maxWidth: '500px', margin: '0 auto', lineHeight: '1.6' }}>
            {description}
          </p>
          
          <div style={{ marginTop: '48px' }}>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
              Return to Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
