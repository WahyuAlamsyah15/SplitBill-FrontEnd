// src/pages/VerifyEmailPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { verifyEmail } from '../services/api';
import { Loader2 } from 'lucide-react';

function VerifyEmailPage() {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const navigate = useNavigate();

  useEffect(() => {
    if (!email) {
      // Redirect if no email is provided
      navigate('/register');
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length < 6) { // Assuming OTP is 6 digits
      setError('Please enter a valid OTP.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await verifyEmail(email, otp);
      // On successful verification, redirect to login with a success message
      navigate('/login?verified=true');
    } catch (err) {
      console.error('Email verification failed:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Invalid or expired OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center">Verify Your Email</h1>
        <Card>
          <div className="text-center mb-4">
            <p className="text-sm text-gray-600">
              An OTP has been sent to <span className="font-medium">{email}</span>.
            </p>
            <p className="text-sm text-gray-600">
              Please enter it below to verify your account.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700">One-Time Password (OTP)</label>
              <Input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                className="text-center tracking-widest"
                maxLength="6"
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm" role="alert">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Verify Account'}
            </Button>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
}

export default VerifyEmailPage;
