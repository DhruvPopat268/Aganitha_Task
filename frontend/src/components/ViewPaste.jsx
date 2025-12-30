import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPaste } from '../api';
import Spinner from './Spinner';

const ViewPaste = () => {
  const { id } = useParams();
  const [paste, setPaste] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPaste = async () => {
      try {
        const data = await fetchPaste(id);
        setPaste(data);
      } catch (err) {
        setError(err.response?.status === 404 ? 'Paste not found or expired' : 'Failed to load paste');
      } finally {
        setLoading(false);
      }
    };

    loadPaste();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="text-gray-600 mt-4">Loading paste...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Paste</h1>
        <div className="text-sm text-gray-600 space-x-4">
          {paste.remaining_views !== null && (
            <span>Views remaining: {paste.remaining_views}</span>
          )}
          {paste.expires_at && (
            <span>Expires: {new Date(paste.expires_at).toLocaleString()}</span>
          )}
        </div>
      </div>
      
      <div className="bg-gray-50 border border-gray-300 rounded-md p-4">
        <pre className="whitespace-pre-wrap font-mono text-sm overflow-x-auto">
          {paste.content}
        </pre>
      </div>
    </div>
  );
};

export default ViewPaste;