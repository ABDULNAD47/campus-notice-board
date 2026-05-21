import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import NoticeForm from './NoticeForm';
import NoticeCard from './NoticeCard';

export default function NoticeBoard({ session }) {
  const [notices, setNotices] = useState([]);
  const [filter, setFilter] = useState('All');

  const fetchNotices = async () => {
    const { data, error } = await supabase
      .from('notices')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (data) setNotices(data);
    if (error) console.error("Error fetching notices:", error);
  };

  useEffect(() => {
    fetchNotices();

    const channel = supabase
      .channel('realtime-notices')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notices' }, () => {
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
      
      <div className="filter-section">
        <label>Filter Notices:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Academic">Academic</option>
          <option value="Event">Event</option>
          <option value="Urgent">Urgent</option>
          <option value="General">General</option>
        </select>
      </div>

      <div className="notices-list">
        {filteredNotices.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
            No notices found in this category.
          </p>
        ) : (
          filteredNotices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} session={session} />
          ))
        )}
      </div>
    </div>
  );
}