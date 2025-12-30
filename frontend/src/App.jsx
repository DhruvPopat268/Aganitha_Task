import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CreatePaste from './components/CreatePaste';
import ViewPaste from './components/ViewPaste';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Link to="/" className="text-xl font-bold text-blue-600 hover:text-blue-800">
              Pastebin
            </Link>
          </div>
        </nav>
        
        <main className="py-8">
          <Routes>
            <Route path="/" element={<CreatePaste />} />
            <Route path="/p/:id" element={<ViewPaste />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
