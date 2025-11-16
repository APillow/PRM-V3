'use client';
import { useState } from 'react';
export default function NewActivity() {
  const [loading,setLoading] = useState(false);
  const [msg,setMsg] = useState('');
  return (
    <div>
      <h1>New Activity</h1>
      <form onSubmit={async (e)=>{
        e.preventDefault(); setLoading(true);
        const f = new FormData(e.currentTarget as HTMLFormElement);
        const res = await fetch('/api/activities', { method:'POST', headers:{'Content-Type':'application/json','x-prm-secret':process.env.NEXT_PUBLIC_WRITE_HEADER ?? ''}, body: JSON.stringify({
          title: f.get('title'),
          occurredAt: f.get('occurredAt'),
          location: f.get('location'),
          body: f.get('body'),
        })});
        setMsg(res.ok? 'Created' : 'Failed'); setLoading(false);
      }}>
        <input name="title" placeholder="Title" required />
        <input type="datetime-local" name="occurredAt" required />
        <input name="location" placeholder="Location" />
        <textarea name="body" placeholder="Notes" />
        <button disabled={loading}>{loading? 'Saving...' : 'Save'}</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
