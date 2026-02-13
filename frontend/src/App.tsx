import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard } from 'lucide-react';
import { Dashboard } from './pages/Dashboard';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { Features } from './pages/Features';
import { HowItWorks } from './pages/HowItWorks';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-700">
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 shadow-sm">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
            <Link to="/" className="flex items-center gap-3 decoration-0">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
                <LayoutDashboard className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-800">
                Hirelytix
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">How it Works</Link>
              <Link to="/features" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Features</Link>
              <Link to="/signin" className="px-4 py-2 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
                Sign In
              </Link>
              <Link to="/signup" className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
                Get Started
              </Link>
            </div>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/features" element={<Features />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
