// src/pages/VerifyAccountPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import { verifyAccount } from '../services/api';
import { Loader2, AlertTriangle, BadgeCheck } from 'lucide-react';

function VerifyAccountPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'
  const [message, setMessage] = useState('Verifying your account...');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token found. Please check the link and try again.');
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await verifyAccount(token);
        setStatus('success');
        setMessage(response.data.message || 'Your account has been successfully verified!');
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Verification failed. The link may be invalid or expired.');
      }
    };

    verifyToken();
  }, [token]);

  const StatusDisplay = () => {
    switch (status) {
      case 'success':
        return (
          <div className="text-center">
            <BadgeCheck className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Verification Successful</h2>
            <p className="text-gray-700 mb-6">{message}</p>
            <Link to="/login">
              <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Proceed to Login
              </button>
            </Link>
          </div>
        );
      case 'error':
        return (
          <div className="text-center">
            <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Verification Failed</h2>
            <p className="text-gray-700">{message}</p>
          </div>
        );
      default: // 'loading'
        return (
          <div className="text-center">
            <Loader2 className="h-16 w-16 text-indigo-600 mx-auto animate-spin mb-4" />
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Verifying Account</h2>
            <p className="text-gray-700">{message}</p>
          </div>
        );
    }
  };

  return (
    <MainLayout>
      <div className="max-w-md mx-auto">
        <Card>
          <div className="p-6">
            <StatusDisplay />
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}

export default VerifyAccountPage;
