// src/components/Item.jsx
import React, { useState, useEffect } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { Edit2, Trash2, Check, X } from 'lucide-react';
import { formatRupiah } from '../lib/utils';

const Item = ({ item, isEditing, onSetEditing, onCancelEditing, onSave, onDelete }) => {
  const [editedName, setEditedName] = useState('');
  const [editedPrice, setEditedPrice] = useState('');
  const [editedQuantity, setEditedQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setEditedName(item.name);
      setEditedPrice(item.price);
      setEditedQuantity(item.quantity);
    }
  }, [item]);

  const handleSave = () => {
    const updates = {
      name: editedName,
      price: Number(editedPrice),
      quantity: Number(editedQuantity),
    };
    onSave(item.id, updates);
    onCancelEditing(); // Exit edit mode after saving
  };

  if (!item) return null;

  if (isEditing) {
    return (
      <Card>
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <Input
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              className="sm:col-span-3"
              placeholder="Item Name"
            />
            <Input
              type="number"
              value={editedPrice}
              onChange={(e) => setEditedPrice(e.target.value)}
              className="sm:col-span-2"
              placeholder="Price"
            />
            <Input
              type="number"
              value={editedQuantity}
              onChange={(e) => setEditedQuantity(e.target.value)}
              className="sm:col-span-1"
              placeholder="Qty"
              min="1"
            />
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <Button onClick={onCancelEditing} variant="secondary" className="p-2">
              <X className="w-5 h-5 text-gray-900" />
            </Button>
            <Button onClick={handleSave} className="p-2">
              <Check className="w-5 h-5 text-gray-900" />
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex justify-between items-center">
      <div>
        <h4 className="font-bold text-gray-800">
          {item.name} <span className="text-sm font-normal text-gray-500">x{item.quantity}</span>
        </h4>
        <p className="text-gray-600">{formatRupiah(item.price)}</p>
      </div>
      <div className="flex gap-2">
        <Button onClick={onSetEditing} variant="secondary" className="p-2">
          <Edit2 className="w-5 h-5 text-gray-900" />
        </Button>
        <Button onClick={onDelete} variant="danger" className="p-2">
          <Trash2 className="w-5 h-5 text-gray-900" />
        </Button>
      </div>
    </Card>
  );
};

export default Item;
