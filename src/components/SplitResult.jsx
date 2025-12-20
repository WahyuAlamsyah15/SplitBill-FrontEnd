// src/components/SplitResult.jsx
import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { Share2 } from 'lucide-react';
import { formatRupiah } from '../lib/utils';

const SplitResult = ({ splitResult, restoName }) => {
  if (!splitResult) {
    return null;
  }

  const shareWA = () => {
    const text = encodeURIComponent(`*SPLIT BILL - ${restoName ? restoName.toUpperCase() : 'BILL'}*\n\n` +
      splitResult.results.map(r => `${r.participant}\n${formatRupiah(r.amountToPay)}`).join('\n\n') +
      `\n\n*Total: ${formatRupiah(splitResult.grandTotal)}*`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <Card className="text-center p-8">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Split Result</h3>
      <p className="text-4xl font-extrabold text-indigo-600 mb-8">{formatRupiah(splitResult.grandTotal)}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {splitResult.results.map(r => (
          <div key={r.participant} className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-gray-700">{r.participant}</p>
            <p className="text-lg font-bold text-gray-900">{formatRupiah(r.amountToPay)}</p>
          </div>
        ))}
      </div>

      <Button onClick={shareWA} className="mt-4 inline-flex items-center gap-2">
        <Share2 className="h-5 w-5" /> Share to WhatsApp
      </Button>
    </Card>
  );
};

export default SplitResult;
