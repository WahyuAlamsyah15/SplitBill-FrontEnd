// src/components/BillCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Card from './ui/Card'; // Using the generic Card component

const BillCard = ({ bill }) => {
  if (!bill) {
    return null;
  }

  return (
    <Link to={`/bill/${bill.id}`} className="block hover:scale-105 transition-transform duration-200 ease-in-out">
      <Card className="flex flex-col justify-between h-full">
        <div>
          <h3 className="text-xl font-bold text-gray-800 truncate">{bill.restoName || 'Untitled Bill'}</h3>
          <p className="text-sm text-gray-500 mt-1">ID: {bill.id.slice(0, 8)}...</p>
        </div>
        <div className="mt-4">
          <p className="text-xs text-gray-400">
            {new Date(bill.createdAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
      </Card>
    </Link>
  );
};

export default BillCard;
