// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBills, deleteBill } from '../services/api';
import BillCard from '../components/BillCard';
import MainLayout from '../layouts/MainLayout';
import { Plus, Loader2 } from 'lucide-react';

function HomePage() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        setLoading(true);
        const response = await getBills();
        // Assuming the API returns data in response.data.data
        setBills(response.data?.data || []);
      } catch (err) {
        setError('Failed to fetch bills. Please make sure the backend is running and you have provided the correct endpoint in src/services/api.js');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBills();
  }, []);

  const handleDeleteBill = async (billId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus bill ini?')) {
      try {
        await deleteBill(billId);
        setBills(bills.filter(b => b.id !== billId));
        alert('Bill berhasil dihapus.');
      } catch (err) {
        alert('Gagal menghapus bill. Silakan coba lagi.');
        console.error(err);
      }
    }
  };

  const pageContent = (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
          My Bills
        </h1>
        <Link
          to="/bill/new"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" />
          New Bill
        </Link>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bills.length > 0 ? (
            bills.map(bill => <BillCard key={bill.id} bill={bill} onDelete={handleDeleteBill} />)
          ) : (
            <div className="col-span-full text-center text-gray-500 py-10">
              <h3 className="text-lg font-medium">No bills found.</h3>
              <p className="mt-2 text-sm">Click "New Bill" to get started.</p>
            </div>
          )}
        </div>
      )}
    </>
  );

  return (
    <MainLayout>
      {pageContent}
    </MainLayout>
  );
}

export default HomePage;