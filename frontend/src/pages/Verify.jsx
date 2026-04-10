import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { authService } from '../services/api';

const Verify = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.verify({ email, code });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Código inválido. Verifique seu email.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setResendLoading(true);
    setError('');
    setResendSuccess('');
    
    try {
      await authService.resendCode(email);
      setResendSuccess('Código reenviado! Verifique seu email.');
      setTimeout(() => setResendSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao reenviar o código. Tente novamente.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '1rem' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass"
        style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--success)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <ShieldCheck size={24} color="white" />
          </div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Verifique seu Email</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Enviamos um código para <strong>{email}</strong></p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {error && (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--error)', color: 'var(--error)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          {resendSuccess && (
            <div style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid var(--success)', color: 'var(--success)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.875rem' }}>
              {resendSuccess}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Código de Verificação</label>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Digite o código de 6 dígitos"
              maxLength={6}
              style={{
                width: '100%',
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                padding: '0.75rem',
                color: 'white',
                textAlign: 'center',
                fontSize: '1.25rem',
                letterSpacing: '0.25rem',
                outline: 'none'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '0.75rem',
              fontWeight: '600',
              marginTop: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? <Loader2 size={18} className="spin" /> : 'Verificar'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Não recebeu o código? <button 
            onClick={handleResendCode} 
            disabled={resendLoading}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: resendLoading ? 'var(--text-muted)' : 'var(--accent)', 
              fontWeight: '500', 
              padding: 0,
              cursor: resendLoading ? 'not-allowed' : 'pointer',
              textDecoration: 'underline'
            }}
          >
            {resendLoading ? 'Reenviando...' : 'Reenviar'}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Verify;
