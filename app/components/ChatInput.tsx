'use client';
import { useState } from 'react';

export default function ChatInput() {
    const [loading, setLoading] = useState(false);
    const [answer, setAnswer] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const message = formData.get('message');
        setLoading(true);
        const res = await fetch('/api/askme', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: message }),
        });
        const data = await res.json();
        setAnswer(data);
        setLoading(false);
    }
    
    return (<>
        <form onSubmit={handleSubmit} className="bg-gray-100 flex flex-col gap-2 w-1/2 p-5 rounded-3xl">
            <h1 className="text-2xl text-black text-center">Chat Input</h1>
            <textarea className="w-full h-20 text-black p-5 border-2 border-blue-500" name="message" id="message" placeholder="Type your message here..."></textarea>
            <button className="bg-blue-500 text-white p-2 rounded text-2xl text-center" type="submit">Send</button>
        </form>
        {loading && <p>Loading...</p>}
        {answer && <pre style={{ whiteSpace: 'pre-wrap' }}>{answer}</pre>}
    </>
    );
}