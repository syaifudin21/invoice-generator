import React from 'react';
import { InvoiceData } from '../types';

interface InvoiceDetailsFormProps {
  invoiceData: InvoiceData;
  setInvoiceData: React.Dispatch<React.SetStateAction<InvoiceData>>;
}

const InvoiceDetailsForm: React.FC<InvoiceDetailsFormProps> = ({ invoiceData, setInvoiceData }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Detail Invoice</h2>
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">No. Invoice</label>
        <input
          type="text"
          value={invoiceData.invoiceNumber}
          onChange={(e) => setInvoiceData({ ...invoiceData, invoiceNumber: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Invoice</label>
        <input
          type="date"
          value={invoiceData.date}
          onChange={(e) => setInvoiceData({ ...invoiceData, date: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Jatuh Tempo</label>
        <input
          type="date"
          value={invoiceData.dueDate}
          onChange={(e) => setInvoiceData({ ...invoiceData, dueDate: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Berlaku Sampai</label>
        <input
          type="date"
          value={invoiceData.validUntil}
          onChange={(e) => setInvoiceData({ ...invoiceData, validUntil: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default InvoiceDetailsForm;
