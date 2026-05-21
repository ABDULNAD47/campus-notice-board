import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Auth from './Auth';
import NoticeBoard from './NoticeBoard';

export default function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="app-container">
      <h1 className="page-title">Campus Notice Board</h1>
      
      <div className="header-actions">
        <p style={{ margin: 0, color: 'var(--text-muted)', fontWeight: '500' }}>
          {session ? `Logged in as: ${session.user.email}` : 'Viewing as: Public Visitor'}
        </p>
        {session && (
          <button className="btn btn-secondary" style={{ width: 'auto' }} onClick={handleSignOut}>
            Sign Out
          </button>
        )}
      </div>
      
      {!session && <Auth />}
      
      <NoticeBoard session={session} />
    </div>
  );
}