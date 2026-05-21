import { supabase } from './supabaseClient';

export default function NoticeCard({ notice, session }) {
  const isAuthor = session?.user?.id === notice.user_id;

  const handleDelete = async () => {
    // Only the author can delete, enforced by RLS in Supabase
    await supabase.from('notices').delete().eq('id', notice.id);
  };

  return (
    <div className="card">
      <div className="notice-header">
        <h3>{notice.title}</h3>
        <span className="notice-category">{notice.category}</span>
      </div>
      
      <div className="notice-body">
        {notice.body}
      </div>
      
      <div className="notice-footer">
        <span className="notice-date">
          Posted on {new Date(notice.created_at).toLocaleDateString()} at {new Date(notice.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
        </span>
        
        {isAuthor && (
          <button onClick={handleDelete} className="btn btn-danger">
            Delete Post
          </button>
        )}
      </div>
    </div>
  );
}