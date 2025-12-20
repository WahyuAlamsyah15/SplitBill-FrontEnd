import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { useBill } from '../hooks/useBill';
import { Loader2 } from 'lucide-react';
import AddItemForm from '../components/AddItemForm';
import ItemList from '../components/ItemList';
import AddParticipantForm from '../components/AddParticipantForm';
import ParticipantList from '../components/ParticipantList';
import AssignmentGrid from '../components/AssignmentGrid';
import CalculateSplit from '../components/CalculateSplit'; // New import
import SplitResult from '../components/SplitResult'; // New import

function BillPage() {
  const { billId } = useParams();
  const { 
    bill, 
    items, 
    participants, 
    loading, 
    error, 
    updateAssignment,
    handleAddItem,
    handleUpdateItem,
    handleDeleteItem,
    handleAddParticipant,
    handleUpdateParticipant,
    handleDeleteParticipant,
    splitResult,
    isCalculating,
    handleCalculateSplit,
  } = useBill(billId);

  const [editingItemId, setEditingItemId] = useState(null); // State to track editing
  const [editingParticipantId, setEditingParticipantId] = useState(null); // State for editing participant

  const billName = bill ? bill.name : `Bill ${billId}`;

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
        </div>
      );
    }

    if (error) {
      return (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <AddItemForm onAddItem={handleAddItem} />
            <ItemList 
              items={items} 
              editingItemId={editingItemId}
              onSetEditing={setEditingItemId}
              onSaveItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem} 
            />
          </div>

          <div className="md:col-span-1 space-y-6">
            <CalculateSplit 
              initialTaxType={bill?.taxType || 'PERCENT'} // New prop
              initialTaxValue={bill?.taxValue || 0}   // New prop
              initialServiceType={bill?.serviceType || 'PERCENT'} // New prop
              initialServiceValue={bill?.serviceValue || 0} // New prop
              onCalculate={handleCalculateSplit}
              isLoading={isCalculating}
            />
            <AddParticipantForm onAddParticipant={handleAddParticipant} />
            <ParticipantList 
              participants={participants}
              editingParticipantId={editingParticipantId}
              onSetEditing={setEditingParticipantId}
              onSaveParticipant={handleUpdateParticipant}
              onDeleteParticipant={handleDeleteParticipant} 
            />
          </div>
        </div>
        <div>
          <AssignmentGrid 
            items={items} 
            participants={participants} 
            onUpdateAssignment={updateAssignment} 
          />
        </div>
        <SplitResult splitResult={splitResult} restoName={bill?.restoName || billName} />
      </div>
    );
  };

  return (
    <MainLayout billName={billName}>
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
          {bill ? bill.name : 'Bill Details'}
        </h1>
        {renderContent()}
      </div>
    </MainLayout>
  );
}

export default BillPage;
