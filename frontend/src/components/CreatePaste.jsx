import { useState } from 'react';
import { createPaste } from '../api';
import Spinner from './Spinner';

const CreatePaste = () => {
  const [content, setContent] = useState('');
  const [ttlSeconds, setTtlSeconds] = useState('');
  const [maxViews, setMaxViews] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const ttl = ttlSeconds ? parseInt(ttlSeconds) : undefined;
      const views = maxViews ? parseInt(maxViews) : undefined;
      
      const response = await createPaste(content, ttl, views);
      setResult(response);
      setContent('');
      setTtlSeconds('');
      setMaxViews('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create paste');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Create Paste</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Content *</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-64 p-3 border border-gray-300 rounded-md font-mono"
            placeholder="Enter your paste content here..."
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">TTL (seconds)</label>
            <input
              type="number"
              value={ttlSeconds}
              onChange={(e) => setTtlSeconds(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Optional"
              min="1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Max Views</label>
            <input
              type="number"
              value={maxViews}
              onChange={(e) => setMaxViews(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Optional"
              min="1"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !content.trim()}
          className="cursor-pointer w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
        >
          Create Paste
        </button>
        
        {loading && (
          <div className="mt-4">
            <Spinner size="md" />
            <p className="text-center text-gray-600 mt-2">Creating paste...</p>
          </div>
        )}
      </form>

      {error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-4 p-4 bg-green-100 border border-green-400 rounded-md">
          <h3 className="font-medium text-green-800 mb-2">Paste created successfully!</h3>
          <p className="text-sm text-green-700 mb-2">ID: {result.id}</p>
          <p className="text-sm text-green-700 mb-2">URL:</p>
          <a 
            href={result.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 break-all"
          >
            {result.url}
          </a>
        </div>
      )}
    </div>
  );
};

export default CreatePaste;