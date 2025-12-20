// src/components/CalculateSplit.jsx
import React, { useState, useEffect } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import { Loader2 } from 'lucide-react';

const CalculateSplit = ({ 
  initialTaxType = 'PERCENT', 
  initialTaxValue = 0, 
  initialServiceType = 'PERCENT', 
  initialServiceValue = 0, 
  onCalculate, 
  isLoading 
}) => {
  const [taxType, setTaxType] = useState(initialTaxType);
  const [taxValue, setTaxValue] = useState(initialTaxValue);
  const [serviceType, setServiceType] = useState(initialServiceType);
  const [serviceValue, setServiceValue] = useState(initialServiceValue);

  useEffect(() => {
    setTaxType(initialTaxType);
    setTaxValue(initialTaxValue);
    setServiceType(initialServiceType);
    setServiceValue(initialServiceValue);
  }, [initialTaxType, initialTaxValue, initialServiceType, initialServiceValue]);

  const handleCalculateClick = () => {
    onCalculate(taxType, Number(taxValue), serviceType, Number(serviceValue));
  };

  return (
    <Card>
      <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
        Calculate Split
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Tax Input */}
        <div>
          <label htmlFor="taxValue" className="block text-sm font-medium text-gray-700">
            Tax
          </label>
          <Input
            type="number"
            id="taxValue"
            value={taxValue}
            onChange={(e) => setTaxValue(e.target.value)}
            min="0"
            className="text-center mb-2"
          />
          <div className="flex justify-center gap-2">
            <Button 
              onClick={() => setTaxType('PERCENT')} 
              variant={taxType === 'PERCENT' ? 'primary' : 'secondary'}
              className="px-3 py-1 text-xs"
            >
              PERCENT
            </Button>
            <Button 
              onClick={() => setTaxType('AMOUNT')} 
              variant={taxType === 'AMOUNT' ? 'primary' : 'secondary'}
              className="px-3 py-1 text-xs"
            >
              AMOUNT
            </Button>
          </div>
        </div>
        {/* Service Input */}
        <div>
          <label htmlFor="serviceValue" className="block text-sm font-medium text-gray-700">
            Service
          </label>
          <Input
            type="number"
            id="serviceValue"
            value={serviceValue}
            onChange={(e) => setServiceValue(e.target.value)}
            min="0"
            className="text-center mb-2"
          />
          <div className="flex justify-center gap-2">
            <Button 
              onClick={() => setServiceType('PERCENT')} 
              variant={serviceType === 'PERCENT' ? 'primary' : 'secondary'}
              className="px-3 py-1 text-xs"
            >
              PERCENT
            </Button>
            <Button 
              onClick={() => setServiceType('AMOUNT')} 
              variant={serviceType === 'AMOUNT' ? 'primary' : 'secondary'}
              className="px-3 py-1 text-xs"
            >
              AMOUNT
            </Button>
          </div>
        </div>
      </div>
      <Button onClick={handleCalculateClick} className="w-full" disabled={isLoading}>
        {isLoading ? <Loader2 className="animate-spin h-5 w-5 mx-auto" /> : 'Calculate Split!'}
      </Button>
    </Card>
  );
};

export default CalculateSplit;
