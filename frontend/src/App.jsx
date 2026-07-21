import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [queries, setQueries] = useState([]);
  const [text, setText] = useState('');

  // Fetch all queries from the Express backend
  const fetchQueries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/queries');
      setQueries(res.data);
    } catch (error) {
      console.error("Error fetching queries. Make sure the backend container is running:", error);
    }
  };

  // Load queries when the page first loads
  useEffect(() => {
    fetchQueries();
  }, []);

  // Handle form submission to save a new query
  const submitQuery = async (e) => {
    e.preventDefault();
    if (!text.trim()) return; // Don't submit empty text
    
    try {
      await axios.post('http://localhost:5000/api/queries', { text });
      setText(''); // Clear the input field
      fetchQueries(); // Refresh the list from the database
    } catch (error) {
      console.error("Error posting query:", error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ color: '#333' }}>Student Query Board</h2>
      
      <form onSubmit={submitQuery} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input 
          type="text"
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="What do you want to learn?" 
          style={{ flex: 1, padding: '12px', fontSize: '16px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          style={{ padding: '12px 24px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}
        >
          Post
        </button>
      </form>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {queries.map((q) => (
          <li 
            key={q._id} 
            style={{ padding: '16px', border: '1px solid #e5e7eb', marginBottom: '12px', borderRadius: '6px', backgroundColor: '#f9fafb', color: '#1f2937' }}
          >
            {q.text}
          </li>
        ))}
        {queries.length === 0 && (
          <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No queries yet. Be the first to ask!</p>
        )}
      </ul>
    </div>
  );
}

export default App;