// src/components/AssignmentGrid.jsx
import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { Plus, Minus } from 'lucide-react';

const AssignmentGrid = ({ items, participants, onUpdateAssignment }) => {
  if (items.length === 0 || participants.length === 0) {
    return (
      <Card>
        <div className="text-center py-10">
          <h3 className="text-lg font-medium text-gray-900">Waiting for Items and Participants</h3>
          <p className="text-sm text-gray-500 mt-1">
            Add at least one item and one participant to start assigning.
          </p>
        </div>
      </Card>
    );
  }
  
  return (
    <Card>
      <h2 className="text-lg md:text-xl font-bold mb-4">Assign Items to Participants</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Item
              </th>
              {participants.map(p => (
                <th key={p.id} scope="col" className="px-3 py-2 sm:px-6 sm:py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map(item => (
              <tr key={item.id}>
                <td className="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap">
                  <div className="text-sm sm:text-base font-medium text-gray-900">{item.name}</div>
                  <div className="text-xs sm:text-sm text-gray-500">Qty: {item.quantity}</div>
                </td>
                {participants.map(p => {
                  const assignment = item.assignments?.find(a => a.participantId === p.id);
                  const qtyTaken = assignment?.qtyTaken || 0;
                  return (
                    <td key={p.id} className="px-3 py-2 sm:px-6 sm:py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button onClick={() => onUpdateAssignment(item.id, p.id, -1)} variant="secondary" className="p-1" disabled={qtyTaken <= 0}>
                          <Minus className="w-5 h-5 text-gray-900" />
                        </Button>
                        <span className="text-sm font-bold w-4">{qtyTaken}</span>
                        <Button onClick={() => onUpdateAssignment(item.id, p.id, 1)} variant={qtyTaken > 0 ? 'primary' : 'secondary'} className="p-1">
                          <Plus className="w-5 h-5 text-gray-900" />
                        </Button>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default AssignmentGrid;
