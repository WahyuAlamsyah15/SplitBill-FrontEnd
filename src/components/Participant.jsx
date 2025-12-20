// src/components/Participant.jsx
import React, { useState, useEffect } from 'react';
import Button from './ui/Button';
import Input from './ui/Input';
import { Edit2, Trash2, Check, X } from 'lucide-react';

const Participant = ({ participant, isEditing, onSetEditing, onCancelEditing, onSave, onDelete }) => {
  const [editedName, setEditedName] = useState('');

  useEffect(() => {
    if (participant) {
      setEditedName(participant.name);
    }
  }, [participant]);

  const handleSave = () => {
    onSave(participant.id, { name: editedName });
    onCancelEditing(); // Exit edit mode
  };

  if (!participant) return null;

  if (isEditing) {
    return (
      <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-md">
        <Input
          value={editedName}
          onChange={(e) => setEditedName(e.target.value)}
          className="flex-grow"
          autoFocus
        />
        <Button onClick={onCancelEditing} variant="secondary" className="p-1 flex-shrink-0">
          <X className="w-5 h-5 text-gray-900" />
        </Button>
        <Button onClick={handleSave} className="p-1 flex-shrink-0">
          <Check className="w-5 h-5 text-gray-900" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center bg-gray-100 p-2 rounded-md">
      <p className="text-sm font-medium text-gray-800">{participant.name}</p>
      <div className="flex gap-1">
        <Button onClick={onSetEditing} variant="secondary" className="p-1">
          <Edit2 className="w-5 h-5 text-gray-900" />
        </Button>
        <Button onClick={onDelete} variant="danger" className="p-1">
          <Trash2 className="w-5 h-5 text-gray-900" />
        </Button>
      </div>
    </div>
  );
};

export default Participant;
