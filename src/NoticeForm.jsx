import { useState } from 'react';
import { supabase } from './supabaseClient';

export default function NoticeForm({ session }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Academic');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from('notices').insert([
      { title, body, category, user_id: session.user.id }
    ]);
    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '15px', border: '2px dashed #007BFF', marginBottom: '20px' }}>
      <h3>Post a Notice</h3>
      <input type="text" placeholder="Title" required value={title} onChange={(e) => setTitle(e.target.value)} style={{ display: 'block', margin: '5px 0' }}/>
      <textarea placeholder="Notice Body" required value={body} onChange={(e) => setBody(e.target.value)} style={{ display: 'block', margin: '5px 0', width: '100%', height: '60px' }} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Academic">Academic</option>
        <option value="Event">Event</option>
        <option value="Urgent">Urgent</option>
      </select>
      <button type="submit" style={{ marginLeft: '10px' }}>Post</button>
    </form>
  );
}