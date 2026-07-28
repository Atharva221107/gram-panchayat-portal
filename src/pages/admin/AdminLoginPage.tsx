import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Building2, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

export function AdminLoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();

  if (user) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = isLogin ? await signIn(email, password) : await signUp(email, password);
      if (result.error) setError(result.error.message);
      else navigate('/admin');
    } catch { setError('An unexpected error occurred'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-900 text-white mb-4"><Building2 className="w-8 h-8" /></div>
          <h1 className="text-2xl font-bold text-navy-900">Admin Portal</h1>
          <p className="mt-2 text-navy-600">Gram Panchayat Administration</p>
        </div>
        <div className="bg-white rounded-2xl shadow-xl border border-navy-100 p-8">
          <div className="flex rounded-xl bg-navy-50 p-1 mb-6">
            <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${isLogin ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-600'}`}>Sign In</button>
            <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${!isLogin ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-600'}`}>Create Account</button>
          </div>
          {error && <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3"><AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><div className="text-sm text-red-700">{error}</div></div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div><label className="label">Email Address</label><div className="relative"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" /><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input pl-12" placeholder="admin@example.com" /></div></div>
            <div><label className="label">Password</label><div className="relative"><Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" /><input type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className="input pl-12 pr-12" placeholder="Enter password" minLength={6} /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-navy-400 hover:text-navy-600">{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button></div><p className="mt-1 text-xs text-navy-500">Minimum 6 characters</p></div>
            <button type="submit" disabled={loading} className="btn btn-primary w-full justify-center py-3">{loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}</button>
          </form>
        </div>
        <p className="mt-6 text-center text-sm text-navy-500"><a href="/" className="text-royal-600 hover:text-royal-700">Return to website</a></p>
      </div>
    </div>
  );
}
