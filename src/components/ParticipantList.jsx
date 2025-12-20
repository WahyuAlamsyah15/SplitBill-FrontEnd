// src/components/ParticipantList.jsx
import React from 'react';
import Participant from './Participant';
import Card from './ui/Card';

const ParticipantList = ({ participants, editingParticipantId, onSetEditing, onSaveParticipant, onDeleteParticipant }) => {
  return (
    <Card>
      <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
        Participants
      </h3>
      {(!participants || participants.length === 0) ? (
        <div className="text-center py-5 px-4 rounded-lg bg-gray-50">
          <p className="text-sm text-gray-500">No participants added yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {participants.map(p => (
            <Participant 
              key={p.id} 
              participant={p}
              isEditing={editingParticipantId === p.id}
              onSetEditing={() => onSetEditing(p.id)}
              onCancelEditing={() => onSetEditing(null)}
              onSave={onSaveParticipant}
              onDelete={() => onDeleteParticipant(p.id)}
            />
          ))}
        </div>
      )}
    </Card>
  );
};

export default ParticipantList;
