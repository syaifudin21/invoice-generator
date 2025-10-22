import React from 'react';
import { FileText } from 'lucide-react';

const InvoiceHeader: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="w-8 h-8" />
          <h1 className="text-3xl font-bold">Invoice Generator</h1>
        </div>
      </div>
    </div>
  );
};

export default InvoiceHeader;
