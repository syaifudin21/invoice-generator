"use client";

import { useState, use } from 'react';
import { Download } from 'lucide-react';
import { InvoiceData } from '../types';
import InvoiceHeader from '../components/InvoiceHeader';
import CompanyInfoForm from '../components/CompanyInfoForm';
import InvoiceDetailsForm from '../components/InvoiceDetailsForm';
import ClientInfoForm from '../components/ClientInfoForm';
import InvoiceItemsTable from '../components/InvoiceItemsTable';
import InvoiceTotals from '../components/InvoiceTotals';
import InvoiceNotes from '../components/InvoiceNotes';
import html2canvas from 'html2canvas';
import merchantData from '../../data/merchant.json';

export default function InvoiceGenerator({ params }: { params: Promise<{ key_merchant: string }> }) {
  const { key_merchant } = use(params);
  const initialInvoiceData = merchantData[key_merchant as keyof typeof merchantData] || merchantData['default'];

  const [invoiceData, setInvoiceData] = useState<InvoiceData>(initialInvoiceData);

  const addItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: '', quantity: 1, price: 0 }]
    });
  };

  const removeItem = (index: number) => {
    const newItems = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const updateItem = (index: number, field: string, value: string | number) => {
    const newItems = [...invoiceData.items];
    if (field === 'description') {
      newItems[index].description = value as string;
    } else if (field === 'quantity') {
      newItems[index].quantity = parseFloat(value as string) || 0;
    } else if (field === 'price') {
      newItems[index].price = parseFloat(value as string) || 0;
    }
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const calculateSubtotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * (invoiceData.tax / 100);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}-${month}-${year}`;
  };

  const downloadPDF = async () => {
    const jsPDF = (await import('jspdf')).default;
    const input = document.getElementById('pdf-template');

    if (!input) {
      console.error('PDF template element not found!');
      return;
    }

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    const itemDescriptions = invoiceData.items.map(item => item.description).join(' & ');
    pdf.save(`Surat Penawaran ${invoiceData.companyName} (${itemDescriptions}).pdf`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <InvoiceHeader />

          <div className="p-8">
            {/* Company & Invoice Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <CompanyInfoForm invoiceData={invoiceData} setInvoiceData={setInvoiceData} />
              <InvoiceDetailsForm invoiceData={invoiceData} setInvoiceData={setInvoiceData} />
            </div>

            {/* Client Info */}
            <ClientInfoForm invoiceData={invoiceData} setInvoiceData={setInvoiceData} />

            {/* Items */}
            <InvoiceItemsTable
              invoiceData={invoiceData}
              addItem={addItem}
              removeItem={removeItem}
              updateItem={updateItem}
              formatCurrency={formatCurrency}
            />

            {/* Totals */}
            <InvoiceTotals
              invoiceData={invoiceData}
              setInvoiceData={setInvoiceData}
              calculateSubtotal={calculateSubtotal}
              calculateTax={calculateTax}
              calculateTotal={calculateTotal}
              formatCurrency={formatCurrency}
            />

                      {/* Notes */}
                      <InvoiceNotes invoiceData={invoiceData} setInvoiceData={setInvoiceData} />
            
                      {/* Download Button */}
                      <div className="mt-8 text-center">
                        <button
                          onClick={downloadPDF}
                          className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md w-full md:w-auto"
                        >
                          <Download className="w-5 h-5" />
                          <span>Download PDF</span>
                        </button>
                      </div>          </div>
        </div>

        {/* Hidden PDF Template */}
        <div id="pdf-template" style={{ position: 'absolute', left: '-9999px', width: '210mm', padding: '10mm' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            {invoiceData.companyLogo && (
              <img src={invoiceData.companyLogo} alt="Company Logo" style={{ width: '150px', height: 'auto', margin: '0 auto' }} />
            )}
            <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>{invoiceData.companyName}</h1>
            <p>{invoiceData.companyAddress}</p>
            <p>{invoiceData.companyPhone} | {invoiceData.companyEmail}</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ width: '50%' }}>
              <p style={{ fontWeight: 'bold' }}>Kepada:</p>
              <p>{invoiceData.clientName}</p>
              <p>{invoiceData.clientAddress}</p>
              <p>{invoiceData.clientPhone}</p>
              <p>{invoiceData.clientEmail}</p>
            </div>
            <div style={{ textAlign: 'right', width: '50%' }}>
              {invoiceData.invoiceNumber && <p><span style={{ fontWeight: 'bold' }}>No. Penawaran:</span> {invoiceData.invoiceNumber}</p>}
              <p><span style={{ fontWeight: 'bold' }}>Tanggal Terbit:</span> {formatDate(invoiceData.date)}</p>
              <p><span style={{ fontWeight: 'bold' }}>Berlaku Sampai:</span> {formatDate(invoiceData.validUntil)}</p>
            </div>
          </div>

          <h2 style={{ textAlign: 'center', fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Penawaran Harga</h2>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6' }}>
                <th style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'left' }}>Deskripsi</th>
                <th style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'center' }}>Qty</th>
                <th style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'right' }}>Harga</th>
                <th style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item, index) => (
                <tr key={index}>
                  <td style={{ padding: '8px', border: '1px solid #e5e7eb' }}>{item.description}</td>
                  <td style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'right' }}>{formatCurrency(item.price)}</td>
                  <td style={{ padding: '8px', border: '1px solid #e5e7eb', textAlign: 'right' }}>{formatCurrency(item.quantity * item.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>



          {invoiceData.notes && (
            <div style={{ marginTop: '30px' }}>
              <p style={{ fontWeight: 'bold' }}>Note:</p>
              <p>{invoiceData.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
