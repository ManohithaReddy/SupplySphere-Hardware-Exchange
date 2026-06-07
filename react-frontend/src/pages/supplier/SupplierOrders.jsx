import React, { useState } from 'react';
import { Truck, ClipboardCheck } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import Badge from '../../components/common/Badge';

export const SupplierOrders = () => {
  const [orders, setOrders] = useState([
    { id: 'ORD-2026-8940', client: 'Infosys Technologies Ltd.', item: 'Intel Core i9-14900K Bulk', qty: 100, unitPrice: 43500, date: '2026-06-08', status: 'PACKED' },
    { id: 'ORD-2026-8932', client: 'MicroHard Technologies', item: 'ASUS ROG Strix GeForce RTX 4080', qty: 20, unitPrice: 105000, date: '2026-06-04', status: 'DELIVERED' },
    { id: 'ORD-2026-8910', client: 'NetSwitch Solutions', item: 'Cisco Catalyst 9300 Switch', qty: 5, unitPrice: 340000, date: '2026-05-29', status: 'SHIPPED' }
  ]);

  const handleUpdateStatus = (idx, currentStatus) => {
    const nextStatusMap = {
      PENDING: 'CONFIRMED',
      CONFIRMED: 'PACKED',
      PACKED: 'SHIPPED',
      SHIPPED: 'DELIVERED'
    };

    const next = nextStatusMap[currentStatus];
    if (next) {
      if (confirm(`Advance order status to ${next}?`)) {
        setOrders((prev) => {
          const copy = [...prev];
          copy[idx].status = next;
          return copy;
        });
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="text-2xl font-black text-gray-800">Sales Purchase Orders</h1>
        <p className="text-xs text-gray-500 mt-1">Manage bulk sourcing purchase orders and trigger logistics status advancements.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Client Sourcing Org</th>
                <th className="px-6 py-3">Hardware Placed</th>
                <th className="px-6 py-3 text-right">Volume</th>
                <th className="px-6 py-3 text-right">Base Amount</th>
                <th className="px-6 py-3 text-right">Total (inc 18% GST)</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700 font-medium text-xs">
              {orders.map((ord, idx) => {
                const base = ord.qty * ord.unitPrice;
                const total = Math.round(base * 1.18);
                return (
                  <tr key={ord.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800">{ord.id}</td>
                    <td className="px-6 py-4">{ord.client}</td>
                    <td className="px-6 py-4 font-bold text-gray-800">{ord.item}</td>
                    <td className="px-6 py-4 text-right font-bold">{ord.qty}</td>
                    <td className="px-6 py-4 text-right">{formatCurrency(base)}</td>
                    <td className="px-6 py-4 text-right font-bold text-gray-800">{formatCurrency(total)}</td>
                    <td className="px-6 py-4">
                      <Badge status={ord.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      {ord.status !== 'DELIVERED' ? (
                        <button
                          onClick={() => handleUpdateStatus(idx, ord.status)}
                          className="bg-accent hover:bg-accent-dark text-secondary font-bold text-[11px] px-3 py-1.5 rounded shadow-sm cursor-pointer"
                        >
                          Advance to {ord.status === 'PENDING' ? 'Confirmed' : ord.status === 'CONFIRMED' ? 'Packed' : ord.status === 'PACKED' ? 'Shipped' : 'Delivered'}
                        </button>
                      ) : (
                        <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">Delivered Successfully</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SupplierOrders;
