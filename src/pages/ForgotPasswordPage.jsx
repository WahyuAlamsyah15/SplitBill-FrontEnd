import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { requestPasswordResetOtp } from '../services/api';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await requestPasswordResetOtp(email);
      setMessage('OTP sent to your email. Redirecting to reset password page...');
      setTimeout(() => {
        navigate('/reset-password', { state: { email } });
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
    }
  };

  return (
    <MainLayout>
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-8 w-full max-w-md">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-6">Forgot Password</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            {message && <p className="text-green-600 text-sm mb-4 text-center">{message}</p>}
            {error && <p className="text-red-600 text-sm mb-4 text-center">{error}</p>}
            <Button type="submit" className="w-full">Request Reset OTP</Button>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ForgotPasswordPage;
