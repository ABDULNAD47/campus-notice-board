import { useState } from 'react';
import { supabase } from './supabaseClient';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isLogin) {
      await supabase.auth.signInWithPassword({ email, password });
    } else {
      await supabase.auth.signUp({ email, password });
    }
  };

  return (
    <div className="card auth-card">
      <h2>{isLogin ? 'Sign In' : 'Sign Up'}</h2>
      <form onSubmit={handleAuth}>
        <div className="form-group">
          <input 
            type="email" 
            placeholder="Student/Faculty Email" 
            required 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            required 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
        </div>
        <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '0.5rem' }}>
          {isLogin ? 'Access Board' : 'Create Account'}
        </button>
      </form>
      <button 
        className="btn btn-secondary btn-full" 
        onClick={() => setIsLogin(!isLogin)}
        style={{ marginTop: '1rem' }}
      >
        Switch to {isLogin ? 'Sign Up' : 'Sign In'}
      </button>
    </div>
  );
}