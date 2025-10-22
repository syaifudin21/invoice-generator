import React from 'react';
import { InvoiceData } from '../types';

interface CompanyInfoFormProps {
  invoiceData: InvoiceData;
  setInvoiceData: React.Dispatch<React.SetStateAction<InvoiceData>>;
}

const CompanyInfoForm: React.FC<CompanyInfoFormProps> = ({ invoiceData, setInvoiceData }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Informasi Perusahaan</h2>
      <input
        type="text"
        placeholder="Nama Perusahaan"
        value={invoiceData.companyName}
        onChange={(e) => setInvoiceData({ ...invoiceData, companyName: e.target.value })}
        className="w-full mb-3 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <input
        type="text"
        placeholder="Alamat"
        value={invoiceData.companyAddress}
        onChange={(e) => setInvoiceData({ ...invoiceData, companyAddress: e.target.value })}
        className="w-full mb-3 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <input
        type="text"
        placeholder="Telepon"
        value={invoiceData.companyPhone}
        onChange={(e) => setInvoiceData({ ...invoiceData, companyPhone: e.target.value })}
        className="w-full mb-3 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <input
        type="email"
        placeholder="Email"
        value={invoiceData.companyEmail}
        onChange={(e) => setInvoiceData({ ...invoiceData, companyEmail: e.target.value })}
        className="w-full mb-3 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <input
        type="text"
        placeholder="URL Logo Perusahaan (Base64 atau URL)"
        value={invoiceData.companyLogo}
        onChange={(e) => setInvoiceData({ ...invoiceData, companyLogo: e.target.value })}
        className="w-full mb-3 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
};

export default CompanyInfoForm;
