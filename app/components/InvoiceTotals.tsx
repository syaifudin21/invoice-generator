import React from 'react';
import { InvoiceData } from '../types';

interface InvoiceTotalsProps {
  invoiceData: InvoiceData;
  setInvoiceData: React.Dispatch<React.SetStateAction<InvoiceData>>;
  calculateSubtotal: () => number;
  calculateTax: () => number;
  calculateTotal: () => number;
  formatCurrency: (amount: number) => string;
}

const InvoiceTotals: React.FC<InvoiceTotalsProps> = ({
  invoiceData,
  setInvoiceData,
  calculateSubtotal,
  calculateTax,
  calculateTotal,
  formatCurrency,
}) => {
  return (
    <div className="flex justify-end mb-8">
      <div className="w-full md:w-96 space-y-3">
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <span className="font-medium text-gray-700">Subtotal:</span>
          <span className="font-semibold text-gray-900">{formatCurrency(calculateSubtotal())}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="font-medium text-gray-700">PPN:</span>
            <input
              type="number"
              min="0"
              value={invoiceData.tax}
              onChange={(e) => setInvoiceData({ ...invoiceData, tax: parseFloat(e.target.value) || 0 })}
              className="w-16 p-1 border border-gray-300 rounded text-center"
            />
            <span className="text-gray-700">%</span>
          </div>
          <span className="font-semibold text-gray-900">{formatCurrency(calculateTax())}</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-blue-600 text-white rounded-lg">
          <span className="font-bold text-lg">TOTAL:</span>
          <span className="font-bold text-xl">{formatCurrency(calculateTotal())}</span>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTotals;
