import { useState } from 'react';
import { supabase } from './supabaseClient';

export default function NoticeForm({ session }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Academic');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('notices').insert([
      { title, body, category, user_id: session.user.id }
    ]);
    
    if (!error) {
      setTitle('');
      setBody('');
    } else {
      console.error("Error posting notice:", error);
    }
  };

  return (
    <div className="card" style={{ borderTop: '4px solid var(--accent)' }}>
      <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Post a New Notice</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input 
            type="text" 
            placeholder="Notice Title" 
            required 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Academic">Academic</option>
            <option value="Event">Event</option>
            <option value="Urgent">Urgent</option>
            <option value="General">General</option>
          </select>
          <textarea 
            placeholder="Write your notice details here..." 
            required 
            value={body} 
            onChange={(e) => setBody(e.target.value)} 
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
          Publish Notice
        </button>
      </form>
    </div>
  );
}