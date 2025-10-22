import React from 'react';
import { InvoiceData } from '../types';

interface ClientInfoFormProps {
  invoiceData: InvoiceData;
  setInvoiceData: React.Dispatch<React.SetStateAction<InvoiceData>>; 
}

const ClientInfoForm: React.FC<ClientInfoFormProps> = ({ invoiceData, setInvoiceData }) => {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Informasi Klien</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Nama Klien"
          value={invoiceData.clientName}
          onChange={(e) => setInvoiceData({ ...invoiceData, clientName: e.target.value })}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="text"
          placeholder="Alamat Klien"
          value={invoiceData.clientAddress}
          onChange={(e) => setInvoiceData({ ...invoiceData, clientAddress: e.target.value })}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="text"
          placeholder="Telepon Klien"
          value={invoiceData.clientPhone}
          onChange={(e) => setInvoiceData({ ...invoiceData, clientPhone: e.target.value })}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="email"
          placeholder="Email Klien"
          value={invoiceData.clientEmail}
          onChange={(e) => setInvoiceData({ ...invoiceData, clientEmail: e.target.value })}
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default ClientInfoForm;
