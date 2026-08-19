'use client';
import { useState } from 'react';

export default function PdfUploader() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/loaddata', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    setText(data.text || data.error);
    setLoading(false);
  }

  return (
    <div className="p-5">
      <input 
        type="file" 
        accept="application/txt" 
        className='bg-blue-500 text-white p-5 rounded-3xl' 
        onChange={handleUpload} 
      />
      {loading && <p>Extracting...</p>}
      {text && <pre style={{ whiteSpace: 'pre-wrap' }}>{text}</pre>}
    </div>
  );
}