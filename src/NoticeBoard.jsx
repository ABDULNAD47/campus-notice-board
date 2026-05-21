import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import NoticeForm from './NoticeForm';
import NoticeCard from './NoticeCard';

export default function NoticeBoard({ session }) {
  const [notices, setNotices] = useState([]);
  const [filter, setFilter] = useState('All');

  const fetchNotices = async () => {
    const { data } = await supabase
      .from('notices')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setNotices(data);
  };

  useEffect(() => {
    fetchNotices();

    const channel = supabase
      .channel('realtime-notices')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notices' }, (payload) => {
        fetchNotices();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredNotices = filter === 'All' ? notices : notices.filter(n => n.category === filter);

  return (
    <div>
      {session && <NoticeForm session={session} />}
      
      <div style={{ margin: '20px 0' }}>
        <label>Filter by Category: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Academic">Academic</option>
          <option value="Event">Event</option>
          <option value="Urgent">Urgent</option>
        </select>
      </div>

      <div>
        {filteredNotices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} session={session} />
        ))}
      </div>
    </div>
  );
}