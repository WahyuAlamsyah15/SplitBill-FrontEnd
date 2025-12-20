// src/components/AddItemForm.jsx
import React, { useState } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

const AddItemForm = ({ onAddItem, isLoading }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !quantity) {
      // Basic validation
      return;
    }
    onAddItem({ name, price: Number(price), quantity: Number(quantity) });
    // Reset form
    setName('');
    setPrice('');
    setQuantity(1);
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
          Add New Item
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          <div className="sm:col-span-3">
            <label htmlFor="item-name" className="block text-sm font-medium text-gray-700">
              Item Name
            </label>
            <Input
              type="text"
              id="item-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Pizza Margherita"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="item-price" className="block text-sm font-medium text-gray-700">
              Price
            </label>
            <Input
              type="number"
              id="item-price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g., 85000"
              required
              min="0"
            />
          </div>

          <div className="sm:col-span-1">
            <label htmlFor="item-quantity" className="block text-sm font-medium text-gray-700">
              Qty
            </label>
            <Input
              type="number"
              id="item-quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              min="1"
            />
          </div>
        </div>
        <div className="mt-4 text-right">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Adding...' : 'Add Item'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default AddItemForm;
