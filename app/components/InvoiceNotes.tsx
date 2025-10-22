import React from 'react';
import { InvoiceData } from '../types';

interface InvoiceNotesProps {
  invoiceData: InvoiceData;
  setInvoiceData: React.Dispatch<React.SetStateAction<InvoiceData>>;
}

const InvoiceNotes: React.FC<InvoiceNotesProps> = ({ invoiceData, setInvoiceData }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Catatan</h2>
      <textarea
        placeholder="Tambahkan catatan atau syarat pembayaran..."
        value={invoiceData.notes}
        onChange={(e) => setInvoiceData({ ...invoiceData, notes: e.target.value })}
        rows={3}
        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
};

export default InvoiceNotes;
