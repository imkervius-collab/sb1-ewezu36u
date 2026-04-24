import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Success from './pages/Success';
import Cancel from './pages/Cancel';
import { Shield } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-300 py-8">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-teal-400" />
          <span className="font-semibold text-white">PassportPhoto</span>
        </div>
        <p className="text-sm">
          UK passport photo service. Compliant with HMPO requirements.
        </p>
        <p className="text-xs mt-2 text-navy-400">
          &copy; {new Date().getFullYear()} PassportPhoto. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <Footer />
              </>
            }
          />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
