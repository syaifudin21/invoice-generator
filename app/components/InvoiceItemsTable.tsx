import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { InvoiceData } from '../types';

interface InvoiceItemsTableProps {
  invoiceData: InvoiceData;
  addItem: () => void;
  removeItem: (index: number) => void;
  updateItem: (index: number, field: string, value: string | number) => void;
  formatCurrency: (amount: number) => string;
}

const InvoiceItemsTable: React.FC<InvoiceItemsTableProps> = ({
  invoiceData,
  addItem,
  removeItem,
  updateItem,
  formatCurrency,
}) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-700">Item Invoice</h2>
        <button
          onClick={addItem}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Item</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Deskripsi</th>
              <th className="py-3 px-6 text-center">Qty</th>
              <th className="py-3 px-6 text-right">Harga</th>
              <th className="py-3 px-6 text-right">Total</th>
              <th className="py-3 px-6 text-center"></th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 text-left">
                  <input
                    type="text"
                    placeholder="Deskripsi"
                    value={item.description}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    className="w-full p-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </td>
                <td className="py-3 px-6 text-center">
                  <input
                    type="number"
                    placeholder="Qty"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                    className="w-20 p-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                  />
                </td>
                <td className="py-3 px-6 text-right">
                  <input
                    type="number"
                    placeholder="Harga"
                    value={item.price}
                    onChange={(e) => updateItem(index, 'price', e.target.value)}
                    className="w-full p-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
                  />
                </td>
                <td className="py-3 px-6 text-right font-semibold text-gray-700">
                  {formatCurrency(item.quantity * item.price)}
                </td>
                <td className="py-3 px-6 text-center">
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceItemsTable;
