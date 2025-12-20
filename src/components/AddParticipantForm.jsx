// src/components/AddParticipantForm.jsx
import React, { useState } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

const AddParticipantForm = ({ onAddParticipant, isLoading }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddParticipant({ name });
    setName('');
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
          Add Participant
        </h3>
        <div className="flex items-center gap-2">
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., John Doe"
            required
            className="flex-grow"
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Adding...' : 'Add'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default AddParticipantForm;
