// src/pages/CheckEmailPage.jsx
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import { MailCheck } from 'lucide-react';

function CheckEmailPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');

  return (
    <MainLayout>
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Registration Successful!</h1>
        <Card>
          <div className="p-6">
            <MailCheck className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <p className="text-gray-700 mb-2">
              We've sent a verification link to your email address:
            </p>
            {email && <p className="font-semibold text-gray-900 mb-4">{email}</p>}
            <p className="text-sm text-gray-600">
              Please check your inbox (and spam folder) to activate your account.
            </p>
          </div>
        </Card>
        <p className="mt-4 text-center text-sm text-gray-600">
          Didn't receive an email?{' '}
          <button className="font-medium text-indigo-600 hover:text-indigo-500 focus:outline-none">
            Resend link
          </button>
        </p>
        <p className="mt-6">
          <Link to="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            &larr; Back to Home
          </Link>
        </p>
      </div>
    </MainLayout>
  );
}

export default CheckEmailPage;
