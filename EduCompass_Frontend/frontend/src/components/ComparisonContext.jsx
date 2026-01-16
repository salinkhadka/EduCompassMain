import React, { createContext, useContext, useState, useEffect } from 'react';

const ComparisonContext = createContext();

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within ComparisonProvider');
  }
  return context;
};

export const ComparisonProvider = ({ children }) => {
  const [compareIds, setCompareIds] = useState([]);
  const MAX_COMPARE = 4;

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('compareIds');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCompareIds(parsed.slice(0, MAX_COMPARE));
        }
      } catch (e) {
        console.error('Error parsing compareIds:', e);
        localStorage.removeItem('compareIds');
      }
    }
  }, []);

  // Sync to localStorage whenever compareIds changes
  useEffect(() => {
    localStorage.setItem('compareIds', JSON.stringify(compareIds));
  }, [compareIds]);

  const addToCompare = (id) => {
    if (compareIds.includes(id)) {
      return { success: false, message: 'Already in comparison' };
    }
    if (compareIds.length >= MAX_COMPARE) {
      return { success: false, message: `Maximum ${MAX_COMPARE} universities allowed` };
    }
    setCompareIds(prev => [...prev, id]);
    return { success: true, message: 'Added to comparison' };
  };

  const removeFromCompare = (id) => {
    setCompareIds(prev => prev.filter(cid => cid !== id));
    return { success: true, message: 'Removed from comparison' };
  };

  const clearComparison = () => {
    setCompareIds([]);
    return { success: true, message: 'Comparison cleared' };
  };

  const isInComparison = (id) => compareIds.includes(id);

  const value = {
    compareIds,
    addToCompare,
    removeFromCompare,
    clearComparison,
    isInComparison,
    count: compareIds.length,
    maxCount: MAX_COMPARE,
    isFull: compareIds.length >= MAX_COMPARE
  };

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
};