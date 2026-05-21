import { supabase } from './supabaseClient';

export default function NoticeCard({ notice, session }) {
  const isAuthor = session?.user?.id === notice.user_id;

  const handleDelete = async () => {
    await supabase.from('notices').delete().eq('id', notice.id);
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>{notice.title}</h3>
        <span style={{ backgroundColor: '#eee', padding: '3px 8px', borderRadius: '12px', fontSize: '12px' }}>
          {notice.category}
        </span>
      </div>
      <p>{notice.body}</p>
      <small style={{ color: '#666' }}>{new Date(notice.created_at).toLocaleString()}</small>
      <br />
      {isAuthor && (
        <button onClick={handleDelete} style={{ marginTop: '10px', backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
          Delete
        </button>
      )}
    </div>
  );
}