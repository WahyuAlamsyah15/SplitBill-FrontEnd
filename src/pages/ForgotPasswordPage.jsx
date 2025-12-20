import React, { useState } from 'react';
import { requestPasswordReset } from '../services/api';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Loader2 } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      await requestPasswordReset(email);
      setMessage('If your email is registered, we have sent a link to reset your password. Please check your inbox.');
    } catch (err) {
      // Don't reveal if the email exists or not, but for debugging, we can log it
      console.error('Request password reset failed:', err.response?.data?.message || err.message);
      // Show a generic message to the user
      setMessage('If your email is registered, we have sent a link to reset your password. Please check your inbox.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center">Forgot Password</h1>
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-gray-600">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                disabled={loading || !!message}
              />
            </div>

            {message && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative text-sm" role="alert">
                {message}
              </div>
            )}
            
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm" role="alert">
                {error}
              </div>
            )}

            {!message && (
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Send Reset Link'}
              </Button>
            )}
          </form>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ForgotPasswordPage;

