import React, { useState } from 'react';
import { Delete, Printer, Settings, Bookmark, ArrowLeft, Plus, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const POSQuickSell: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<any[]>([]);
  const [currentAmount, setCurrentAmount] = useState('0');

  const addItem = () => {
      const amt = parseFloat(currentAmount);
      if (amt <= 0) return;
      setItems(prev => [...prev, { sn: prev.length + 1, rate: amt }]);
      setCurrentAmount('0');
  }

  const printBill = async () => {
    const total = items.reduce((sum, item) => sum + item.rate, 0);
    console.log("POS Quick Sell finalize function called");

    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: "finalize_quick_sell",
            items: items,
            total: total
          })
        });
      }
      alert(`BILLIN SWISSP\n\nTotal Items: ${items.length}\nTotal: ₹${total}\n\nPrinting...`);
      setItems([]);
    } catch (error) {
      console.error("Quick sell finalization failed", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-brand">
      {/* Sidebar */}
      <div className="w-16 bg-purple-100 flex flex-col items-center py-4 gap-6 border-r border-purple-200">
        <button className="text-purple-700" onClick={() => navigate(-1)}><ArrowLeft /></button>
        <Bookmark className="text-purple-700" size={24}/>
      </div>

      {/* Main Area */}
      <div className="flex-1 flex gap-4 p-4">
        {/* Table Area */}
        <div className="flex-1 bg-white p-4 rounded-xl shadow border">
            <h2 className="font-bold mb-4 uppercase tracking-widest text-sm text-gray-500">Quick Sell Bill</h2>
            <table className="w-full">
                <thead className="bg-gray-100">
                    <tr className="text-xs uppercase">
                        <th className="border p-2">#</th>
                        <th className="border p-2">Item Name</th>
                        <th className="border p-2">Rate</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {items.map(row => (
                        <tr key={row.sn} className="border-b">
                            <td className="p-2 text-center">{row.sn}</td>
                            <td className="p-2">Manual Item</td>
                            <td className="p-2 text-right">₹ {row.rate.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="mt-8 pt-4 border-t-2 font-bold text-xl flex justify-between">
                <span>Total</span>
                <span>₹ {items.reduce((sum, item) => sum + item.rate, 0).toFixed(2)}</span>
            </div>
            
            <button onClick={printBill} disabled={items.length === 0} className="w-full mt-6 bg-green-600 text-white p-4 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-green-700 disabled:bg-gray-300">
                <Printer size={20} /> Print & Finalize
            </button>
        </div>

        {/* Keypad */}
        <div className="w-80 bg-white p-4 rounded-xl shadow border">
            <div className="bg-gray-100 p-4 rounded-xl mb-4 text-right font-mono text-3xl font-bold">
                {currentAmount}
            </div>
            <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => 
                    <button key={n} onClick={() => setCurrentAmount(prev => prev === '0' ? n.toString() : prev + n)} 
                            className="p-6 bg-gray-100 hover:bg-gray-200 rounded-lg text-xl font-bold">{n}</button>
                )}
                <button onClick={() => setCurrentAmount('0')} className="p-6 bg-red-100 text-red-600 rounded-lg text-xl font-bold">C</button>
                <button onClick={() => setCurrentAmount(prev => prev === '0' ? '0' : prev + '0')} className="p-6 bg-gray-100 rounded-lg text-xl font-bold">0</button>
                <button onClick={() => setCurrentAmount(prev => prev.includes('.') ? prev : prev + '.')} className="p-6 bg-gray-100 rounded-lg text-xl font-bold">.</button>
            </div>
            
            <button className="w-full mt-4 p-6 bg-blue-600 text-white rounded-xl flex items-center justify-center gap-2 font-bold" onClick={addItem}>
                <Plus /> Add Item
            </button>
        </div>
      </div>
    </div>
  );
};
