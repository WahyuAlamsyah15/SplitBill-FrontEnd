// src/hooks/useBill.js
import { useState, useEffect, useCallback } from 'react';
import { 
  getBillById, // Assuming this endpoint exists, or will be added
  getBillItems, 
  getBillParticipants,
  addItem as apiAddItem, // Rename to avoid conflict with local function
  updateItem as apiUpdateItem, 
  deleteItem as apiDeleteItem,
  addParticipant as apiAddParticipant, 
  updateParticipant as apiUpdateParticipant, 
  deleteParticipant as apiDeleteParticipant,
  updateAssignment as apiUpdateAssignment,
  updateTaxService as apiUpdateTaxService,
  getBillResult as apiGetBillResult,
} from '../services/api';

export const useBill = (billId) => {
  const [bill, setBill] = useState(null);
  const [items, setItems] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [splitResult, setSplitResult] = useState(null); // New state for calculation result
  const [isCalculating, setIsCalculating] = useState(false); // New state for calculation loading

  const fetchData = useCallback(async () => {
    if (!billId) return;
    try {
      setLoading(true);
      setError(null);
      
      // Fetch bill details (assuming GET /api/bills/{billId} exists)
      const billResponse = await getBillById(billId);
      setBill(billResponse.data?.data); // Assuming API returns { data: BillObject }

      // Fetch items and participants
      const [itemsResponse, participantsResponse] = await Promise.all([
        getBillItems(billId),
        getBillParticipants(billId),
      ]);
      
      // Initialize each item with an empty assignments array if not present
      const initialItems = itemsResponse.data?.data.map(item => ({
        ...item,
        assignments: item.assignments || [],
      })) || [];

      setItems(initialItems);
      setParticipants(participantsResponse.data?.data || []);
      
    } catch (err) {
      setError('Failed to fetch bill details. Please check the API service and ensure GET /api/bills/{billId} endpoint exists.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [billId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // --- Item CRUD operations ---
  const handleAddItem = useCallback(async (itemData) => {
    try {
      const response = await apiAddItem(billId, itemData);
      // Optimistically update or refetch
      // For now, refetch to keep state consistent with backend
      fetchData(); 
    } catch (err) {
      console.error('Failed to add item:', err);
      setError('Failed to add item.');
    }
  }, [billId, fetchData]);

  const handleUpdateItem = useCallback(async (itemId, updates) => {
    try {
      await apiUpdateItem(billId, itemId, updates);
      fetchData();
    } catch (err) {
      console.error('Failed to update item:', err);
      setError('Failed to update item.');
    }
  }, [billId, fetchData]);

  const handleDeleteItem = useCallback(async (itemId) => {
    try {
      await apiDeleteItem(billId, itemId);
      fetchData();
    } catch (err) {
      console.error('Failed to delete item:', err);
      setError('Failed to delete item.');
    }
  }, [billId, fetchData]);

  // --- Participant CRUD operations ---
  const handleAddParticipant = useCallback(async (participantData) => {
    try {
      await apiAddParticipant(billId, participantData);
      fetchData();
    } catch (err) {
      console.error('Failed to add participant:', err);
      setError('Failed to add participant.');
    }
  }, [billId, fetchData]);

  const handleUpdateParticipant = useCallback(async (participantId, updates) => {
    try {
      // For PUT, the backend DTO expects the ID to be in the body as well.
      await apiUpdateParticipant(billId, participantId, { id: participantId, ...updates });
      fetchData();
    } catch (err) {
      console.error('Failed to update participant:', err);
      setError('Failed to update participant.');
    }
  }, [billId, fetchData]);

  const handleDeleteParticipant = useCallback(async (participantId) => {
    try {
      await apiDeleteParticipant(billId, participantId);
      fetchData();
    } catch (err) {
      console.error('Failed to delete participant:', err);
      setError('Failed to delete participant.');
    }
  }, [billId, fetchData]);

  // --- Assignment operations ---
  const updateAssignment = useCallback(async (itemId, participantId, delta) => {
    try {
      // Calculate new quantity
      const currentItem = items.find(i => i.id === itemId);
      if (!currentItem) return;

      const currentAssignment = currentItem.assignments?.find(a => a.participantId === participantId);
      const currentQtyTaken = currentAssignment?.qtyTaken || 0;
      const newQtyTaken = Math.max(0, currentQtyTaken + delta);

      // Perform API update
      await apiUpdateAssignment(billId, itemId, participantId, newQtyTaken);

      // Update local state to reflect the change
      setItems(prevItems =>
        prevItems.map(item => {
          if (item.id === itemId) {
            let updatedAssignments;
            const existingAssignmentIndex = item.assignments.findIndex(a => a.participantId === participantId);

            if (existingAssignmentIndex > -1) {
              // Update existing assignment
              updatedAssignments = item.assignments.map((assign, index) =>
                index === existingAssignmentIndex
                  ? { ...assign, qtyTaken: newQtyTaken }
                  : assign
              );
            } else {
              // Add new assignment if it doesn't exist
              updatedAssignments = [...item.assignments, { participantId, qtyTaken: newQtyTaken }];
            }

            // Filter out assignments with 0 quantity if needed, but not specified in current requirement
            // updatedAssignments = updatedAssignments.filter(a => a.qtyTaken > 0);

            return {
              ...item,
              assignments: updatedAssignments,
            };
          }
          return item;
        })
      );
    } catch (err) {
      console.error('Failed to update assignment:', err);
      setError('Failed to update assignment.');
      // Optionally, revert local state if optimistic update was applied
    }
  }, [billId, items]); // Removed fetchData from dependencies, items is needed for finding currentQty

  // --- Calculation operations ---
  const handleCalculateSplit = useCallback(async (taxType, taxValue, serviceType, serviceValue) => {
    setIsCalculating(true);
    setError(null);
    try {
      await apiUpdateTaxService(billId, taxType, taxValue, serviceType, serviceValue);
      const resultResponse = await apiGetBillResult(billId);
      setSplitResult(resultResponse.data?.data); // Assuming API returns { data: SplitResultObject }
    } catch (err) {
      console.error('Failed to calculate split:', err);
      setError('Failed to calculate split.');
    } finally {
      setIsCalculating(false);
    }
  }, [billId]);

  return {
    bill,
    items,
    participants,
    loading,
    error,
    refetch: fetchData,
    handleAddItem,
    handleUpdateItem,
    handleDeleteItem,
    handleAddParticipant,
    handleUpdateParticipant,
    handleDeleteParticipant,
    updateAssignment,
    splitResult,
    isCalculating,
    handleCalculateSplit,
  };
};
