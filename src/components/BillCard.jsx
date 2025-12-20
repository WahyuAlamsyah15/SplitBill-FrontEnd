// src/components/BillCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Card from './ui/Card'; // Using the generic Card component
import { Trash2 } from 'lucide-react';

const BillCard = ({ bill, onDelete }) => {
  if (!bill) {
    return null;
  }

  const handleDeleteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(bill.id);
  };

  return (
    <Card className="flex flex-col justify-between h-full transition-shadow duration-200 ease-in-out hover:shadow-lg">
      <Link to={`/bill/${bill.id}`} className="block p-6 flex-grow">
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
      </Link>
      <div className="border-t border-gray-100 px-6 py-3 bg-gray-50">
        <button
          onClick={handleDeleteClick}
          className="flex items-center text-sm font-medium text-red-600 hover:text-red-800 transition-colors duration-150"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </button>
      </div>
    </Card>
  );
};

export default BillCard;
