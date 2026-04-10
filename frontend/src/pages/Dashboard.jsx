import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, Pill, Info, LogOut } from 'lucide-react';
import { productService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await productService.search(query);
      setProducts(response.data);
    } catch (err) {
      setError('Erro ao buscar produtos. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem 1rem' }}>
      {/* Header */}
      <header className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
            <Pill color="white" size={24} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.025em' }}>Pharma<span style={{ color: 'var(--accent)' }}>AI</span></h1>
        </div>
        <button 
          onClick={handleLogout}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            background: 'rgba(255,255,255,0.05)', 
            border: '1px solid var(--glass-border)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            color: 'var(--text-muted)',
            fontSize: '0.875rem'
          }}
        >
          <LogOut size={16} /> Sair
        </button>
      </header>

      {/* Hero Search Section */}
      <main className="container">
        <section style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem' }}>
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.2 }}
          >
            Busca Inteligente de <span style={{ color: 'var(--primary)' }}>Produtos</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}
          >
            Digite sintomas, nomes ou categorias para encontrar os melhores produtos farmacêuticos com ajuda de IA.
          </motion.p>

          <form onSubmit={handleSearch} style={{ position: 'relative' }}>
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="O que você está procurando? (ex: dor de cabeça, febre)"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--glass-border)',
                borderRadius: '16px',
                padding: '1.25rem 4rem 1.25rem 1.5rem',
                fontSize: '1.125rem',
                color: 'white',
                outline: 'none',
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
            />
            <button 
              type="submit"
              disabled={loading}
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'var(--primary)',
                border: 'none',
                borderRadius: '12px',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}
            >
              {loading ? <Loader2 size={20} className="spin" /> : <Search size={20} />}
            </button>
          </form>
        </section>

        {/* Results Section */}
        <section>
          {error && (
            <div style={{ textAlign: 'center', color: 'var(--error)', marginBottom: '2rem' }}>{error}</div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <AnimatePresence>
              {products.map((product, index) => (
                <motion.div
                  key={index}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="glass"
                  style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
                      <Pill size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>{product.produto}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>{product.descricao}</p>
                  </div>
                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontSize: '0.8125rem' }}>
                    <Info size={14} /> Recomendação Inteligente
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {!loading && products.length === 0 && !error && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
              {query ? 'Nenhum produto encontrado para sua busca.' : 'Seus resultados aparecerão aqui.'}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
