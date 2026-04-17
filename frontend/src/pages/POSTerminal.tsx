import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Edit3, Filter, Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories = ['All Item', 'Shirts', 'T-Shirt', 'Jeans', 'Inner Wear', 'Top Wear', 'Bottom Wear', 'Western Wear'];

const mockItems = [
  { id: 1, name: 'VAN HEUSEN Dark Red T-Shirt', sku: 'SKU707#7', price: 1159, category: 'T-Shirt', sizes: ['S', 'M', 'XL', 'XXL'] },
  { id: 2, name: 'Levi\'s Denim Jeans', sku: 'SKU808#8', price: 2999, category: 'Jeans', sizes: ['30', '32', '34'] },
  { id: 3, name: 'White Formal Shirt', sku: 'SKU101#1', price: 899, category: 'Shirts', sizes: ['M', 'L', 'XL'] },
  { id: 4, name: 'Cotton V-Neck Vest', sku: 'SKU202#2', price: 349, category: 'Inner Wear', sizes: ['S', 'M'] },
  { id: 5, name: 'Graphic Hoodie', sku: 'SKU303#3', price: 1599, category: 'Top Wear', sizes: ['M', 'L', 'XL'] },
  { id: 6, name: 'Chino Shorts', sku: 'SKU404#4', price: 799, category: 'Bottom Wear', sizes: ['30', '32'] },
  { id: 7, name: 'Leather Belt', sku: 'SKU505#5', price: 499, category: 'Western Wear', sizes: ['One Size'] },
];

export const POSTerminal: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(categories[0]); // Default to 'All Item'
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [cart, setCart] = useState<any[]>([]);
  
  const filteredItems = mockItems.filter(item => {
      const matchesCategory = activeCategory === 'All Item' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
  }).sort((a, b) => sortOrder === 'asc' ? a.price - b.price : b.price - a.price);
  
  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? {...i, qty: i.qty + 1} : i);
      return [...prev, {...item, qty: 1}];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(i => i.id === id ? {...i, qty: Math.max(0, i.qty + delta)} : i).filter(i => i.qty > 0));
  };
  
  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = total * 0.05;
  const grandTotal = total + tax;

  const processTransaction = async () => {
    console.log("POS Terminal process transaction function called");
    
    const API_ENDPOINT = "";
    
    try {
      if (API_ENDPOINT) {
        await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: "process_pos_transaction",
            items: cart,
            summary: { total, tax, grandTotal }
          })
        });
      }
      // On success, clear the cart or show a modal (simulated by alert here or just clearing cart)
      alert("Transaction Processed Successfully!");
      setCart([]);
    } catch (error) {
      console.error("Transaction failed", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-brand">
      {/* Sidebar Navigation - Hidden on mobile */}
      <aside className="hidden md:flex w-40 bg-blue-100 border-r-2 border-blue-400 flex-col p-4 gap-2">
        <button className="flex items-center gap-2 mb-4 font-bold text-gray-700" onClick={() => navigate(-1)}><ArrowLeft size={16}/> Back</button>
        <h2 className="text-center font-bold text-gray-700 mb-2">Select</h2>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`w-full py-3 rounded-lg font-bold text-xs transition-all ${activeCategory === cat ? 'bg-gray-300 shadow-inner' : 'bg-white hover:bg-gray-50'}`}
          >
            {cat}
          </button>
        ))}
      </aside>

      {/* Main Grid Area */}
      <main className="flex-1 flex flex-col p-4 gap-4 bg-indigo-200/50">
        <header className="flex gap-4">
          <button className="md:hidden p-2 bg-white rounded-lg" onClick={() => navigate(-1)}><ArrowLeft size={20}/></button>
          <div className="flex-1 flex items-center bg-gray-200 rounded-lg px-4 py-2 border border-gray-300">
            <Search className="text-gray-500 mr-2" size={20} />
            <input 
                type="text" 
                placeholder="Search by name or SKU..." 
                className="bg-transparent w-full outline-none" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2 bg-gray-500/50 text-white rounded-lg"><Edit3 size={20} /></button>
          <button onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')} className={`p-2 rounded-lg ${sortOrder === 'asc' ? 'bg-blue-600' : 'bg-blue-800'} text-white`}>
            <Filter size={20} />
          </button>
        </header>

        <section className="flex-1 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow border border-gray-200 flex flex-col items-center">
              <div className="w-20 h-20 bg-gray-100 rounded-lg mb-2"></div>
              <p className="text-[10px] font-bold text-center mb-1 h-8">{item.name}</p>
              <p className="text-[9px] text-gray-400 mb-2">{item.sku}</p>
              <p className="font-bold mb-3 text-sm">₹ {item.price}</p>
              <button 
                onClick={() => addToCart(item)}
                className="w-full py-2 bg-gray-100 border rounded flex items-center justify-center gap-2 font-bold text-xs hover:bg-gray-200"
              >
                <Plus size={14} /> ADD
              </button>
            </div>
          ))}
        </section>
      </main>

      {/* Order Details Panel */}
      <aside className="w-full md:w-80 bg-gray-200 p-4 flex flex-col border-l border-gray-300 fixed md:static inset-0 z-50">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-xl">Order Details</h2>
          <span className="bg-gray-300 px-3 py-1 rounded text-xs font-bold">#707</span>
        </div>
        
        <div className="space-y-4 mb-auto overflow-y-auto">
          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">ITEMS</h3>
            {cart.length === 0 ? (
                <p className="text-xs text-gray-500 italic p-4 text-center">List is empty</p>
            ) : (
                cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 bg-white p-2 rounded mb-2">
                        <div className="w-10 h-10 bg-gray-100 rounded"></div>
                        <div className="flex-1">
                            <p className="text-[10px] font-bold">{item.name}</p>
                            <p className="text-[9px]">₹ {item.price} x {item.qty}</p>
                        </div>
                        <div className="flex items-center gap-1">
                            <button onClick={() => updateQty(item.id, -1)} className="p-1 border rounded"><Minus size={10}/></button>
                            <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="p-1 border rounded"><Plus size={10}/></button>
                            <button onClick={() => removeFromCart(item.id)} className="p-1 border rounded text-red-500 ml-2"><Trash2 size={10}/></button>
                        </div>
                    </div>
                ))
            ) }
          </div>
        </div>

        <div className="bg-gray-300/50 p-4 rounded-xl border border-gray-400 space-y-2">
           <div className="flex justify-between text-xs font-bold"><span>Items</span><span>{cart.reduce((s, i) => s + i.qty, 0)} Items</span></div>
           <div className="flex justify-between text-xs font-bold border-b border-gray-400 pb-2"><span>Sub-Total</span><span>₹ {total.toFixed(2)}</span></div>
           <div className="flex justify-between text-xs font-bold"><span>Tax(5%)</span><span>₹ {tax.toFixed(2)}</span></div>
           <div className="flex justify-between text-lg font-bold border-t border-gray-400 pt-2"><span>Total</span><span>₹ {grandTotal.toFixed(2)}</span></div>
           <button onClick={processTransaction} disabled={cart.length === 0} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold mt-2 disabled:bg-gray-400">Process Transaction</button>
        </div>
      </aside>
    </div>
  );
};
