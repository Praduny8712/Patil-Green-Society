import { useRef } from 'react';
import '../css/print-bill.css';

export default function PrintBill({ bill, owner, onClose }) {
  const printRef = useRef();

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const win = window.open('', '_blank');
    win.document.write(`
      <html><head><title>Maintenance Bill - ${bill.flatNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; }
        .bill-header { text-align: center; border-bottom: 2px solid #2d6a4f; padding-bottom: 16px; margin-bottom: 24px; }
        .bill-header h1 { color: #2d6a4f; margin: 0; }
        .bill-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
        .bill-total { font-size: 1.4em; font-weight: bold; color: #2d6a4f; margin-top: 16px; }
        .status-paid { color: green; } .status-overdue { color: red; } .status-pending { color: orange; }
      </style></head><body>${content}</body></html>
    `);
    win.document.close();
    win.print();
  };

  const statusClass = bill.paymentStatus?.toLowerCase() || 'pending';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal print-bill-modal" onClick={(e) => e.stopPropagation()}>
        <div ref={printRef} className="print-bill-content">
          <div className="bill-header">
            <h1>Patil Green Society</h1>
            <p>Maintenance Bill</p>
          </div>
          <div className="bill-row"><span>Flat Number</span><strong>{bill.flatNumber}</strong></div>
          <div className="bill-row"><span>Owner Name</span><strong>{bill.ownerName || owner?.ownerName}</strong></div>
          <div className="bill-row"><span>Bill Month</span><strong>{bill.billMonth}</strong></div>
          <div className="bill-row"><span>Due Date</span><strong>1st of month ({bill.dueDate})</strong></div>
          <div className="bill-row"><span>Status</span><strong className={`status-${statusClass}`}>{bill.paymentStatus}</strong></div>
          {bill.paymentStatus === 'PAID' && (
            <>
              <div className="bill-row"><span>Payment Method</span><strong>{bill.paymentMethod?.replace(/_/g, ' ')}</strong></div>
              <div className="bill-row"><span>Transaction Ref</span><strong>{bill.transactionRef}</strong></div>
              <div className="bill-row"><span>Paid On</span><strong>{bill.paidAt ? new Date(bill.paidAt).toLocaleString() : '-'}</strong></div>
            </>
          )}
          <div className="bill-total">Amount: ₹{bill.amount}</div>
          <p style={{ marginTop: 24, fontSize: 12, color: '#666' }}>This is a computer-generated bill. For queries contact society office.</p>
        </div>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={handlePrint}>🖨️ Print Bill</button>
        </div>
      </div>
    </div>
  );
}
