// src/pages/NewBillPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { createResto, createBill } from '../services/api';
import { Loader2 } from 'lucide-react';

function NewBillPage() {
  const [restoName, setRestoName] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!restoName.trim()) {
      setError('Restaurant name cannot be empty.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. Create Resto
      const restoResponse = await createResto(restoName.trim());
      const restoId = restoResponse.data?.data?.id; // Assuming response structure { data: { id: '...' } }

      if (!restoId) {
        throw new Error('Failed to create restaurant. No ID returned.');
      }

      // 2. Create Bill using the created restoId
      const billResponse = await createBill(restoId, note.trim());
      const billId = billResponse.data?.data?.id; // Assuming response structure { data: { id: '...' } }

      if (!billId) {
        throw new Error('Failed to create bill. No ID returned.');
      }

      navigate(`/bill/${billId}`);

    } catch (err) {
      console.error('Error creating bill:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Failed to create bill. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center">Create New Bill</h1>
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="restoName" className="block text-sm font-medium text-gray-700">
                Restaurant Name
              </label>
              <Input
                type="text"
                id="restoName"
                value={restoName}
                onChange={(e) => setRestoName(e.target.value)}
                placeholder="e.g., Pizza Palace"
                required
              />
            </div>
            <div>
              <label htmlFor="note" className="block text-sm font-medium text-gray-700">
                Note (Optional)
              </label>
              <Input
                type="text"
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Birthday dinner"
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Create Bill'}
            </Button>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
}

export default NewBillPage;
