// src/components/ItemList.jsx
import React from 'react';
import Item from './Item';

const ItemList = ({ items, editingItemId, onSetEditing, onSaveItem, onDeleteItem }) => {
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-10 px-4 rounded-lg bg-gray-50">
        <h3 className="text-sm font-medium text-gray-900">No Items Added</h3>
        <p className="text-sm text-gray-500">Use the form above to add the first item to your bill.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map(item => (
        <Item 
          key={item.id} 
          item={item}
          isEditing={editingItemId === item.id}
          onSetEditing={() => onSetEditing(item.id)}
          onCancelEditing={() => onSetEditing(null)}
          onSave={onSaveItem}
          onDelete={() => onDeleteItem(item.id)}
        />
      ))}
    </div>
  );
};

export default ItemList;
