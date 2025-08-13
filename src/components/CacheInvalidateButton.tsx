'use client';

import { useState } from 'react';

export function CacheInvalidateButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInvalidateCache = async () => {
    setIsLoading(true);
    setMessage('');
    
    try {
      const response = await fetch('/api/revalidate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ tag: 'api-data' }),
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setMessage('Cache invalidated! Refreshing page...');
        // Refresh the page to show new data
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setMessage(`Error: ${result.error}`);
      }
    } catch {
      setMessage('Failed to invalidate cache');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-yellow-50">
      <h3 className="font-semibold mb-2">Cache Control</h3>
      <button
        onClick={handleInvalidateCache}
        disabled={isLoading}
        className="bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-4 py-2 rounded font-medium"
      >
        {isLoading ? 'Invalidating...' : 'Invalidate Cache'}
      </button>
      {message && (
        <p className={`mt-2 text-sm ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}