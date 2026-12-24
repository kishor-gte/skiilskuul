import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Eye,
  IndianRupee,
  RotateCcw,
  Search,
  X,
  XCircle,
} from 'lucide-react';

type PaymentStatus = 'Successful' | 'Pending' | 'Failed' | 'Refunded';

interface PaymentTransaction {
  id: string;
  gatewayRef: string;
  customerName: string;
  customerType: 'Student' | 'School';
  purpose: string;
  amountInr: number;
  method: 'UPI' | 'Card' | 'NetBanking';
  date: string;
  status: PaymentStatus;
  failureReason?: string;
}

const INITIAL_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'TXN-9001',
    gatewayRef: 'pay_Rzp9001A',
    customerName: 'Delhi Public School, Bengaluru',
    customerType: 'School',
    purpose: 'School Subscription (Enterprise)',
    amountInr: 24999,
    method: 'NetBanking',
    date: 'Dec 23, 2026',
    status: 'Successful',
  },
  {
    id: 'TXN-9002',
    gatewayRef: 'pay_Rzp9002B',
    customerName: 'Aarav Sharma',
    customerType: 'Student',
    purpose: 'Student Pro (Monthly)',
    amountInr: 299,
    method: 'UPI',
    date: 'Dec 22, 2026',
    status: 'Successful',
  },
  {
    id: 'TXN-9003',
    gatewayRef: 'pay_Rzp9003C',
    customerName: 'Kabir Nair',
    customerType: 'Student',
    purpose: 'NSO Competition Fee',
    amountInr: 150,
    method: 'Card',
    date: 'Dec 22, 2026',
    status: 'Pending',
  },
  {
    id: 'TXN-9004',
    gatewayRef: 'pay_Rzp9004D',
    customerName: 'Rohan Verma',
    customerType: 'Student',
    purpose: 'Student Pro (Monthly)',
    amountInr: 299,
    method: 'UPI',
    date: 'Dec 21, 2026',
    status: 'Failed',
    failureReason: 'Payment timeout at bank gateway.',
  },
  {
    id: 'TXN-9005',
    gatewayRef: 'pay_Rzp9005E',
    customerName: 'Meera Krishnan',
    customerType: 'Student',
    purpose: 'Workshop Registration',
    amountInr: 199,
    method: 'Card',
    date: 'Dec 20, 2026',
    status: 'Refunded',
  },
];

const TABS = [
  'Overview',
  'All Transactions',
  'Successful Payments',
  'Pending Payments',
  'Failed Payments',
  'Invoices',
  'Refunds',
  'Payment Gateways',
  'Reconciliation',
  'Financial Reports',
  'Payment Settings',
] as const;

export function SuperAdminPaymentManagementContent() {
  const [transactions] = useState<PaymentTransaction[]>(INITIAL_TRANSACTIONS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState('All');
  const [drawerTxn, setDrawerTxn] = useState<PaymentTransaction | null>(null);

  const stats = useMemo(() => {
    const successful = transactions.filter((t) => t.status === 'Successful');
    const pending = transactions.filter((t) => t.status === 'Pending');
    const failed = transactions.filter((t) => t.status === 'Failed');
    const refunded = transactions.filter((t) => t.status === 'Refunded');
    const revenue = successful.reduce((acc, t) => acc + t.amountInr, 0);
    return {
      total: transactions.length,
      revenue,
      successfulCount: successful.length,
      pendingCount: pending.length,
      failedCount: failed.length,
      refundedCount: refunded.length,
    };
  }, [transactions]);

  const filteredTxns = useMemo(() => {
    return transactions.filter((t) => {
      const matchesTab =
        activeTab === 'Overview' ||
        activeTab === 'All Transactions' ||
        (activeTab === 'Successful Payments' && t.status === 'Successful') ||
        (activeTab === 'Pending Payments' && t.status === 'Pending') ||
        (activeTab === 'Failed Payments' && t.status === 'Failed') ||
        (activeTab === 'Refunds' && t.status === 'Refunded');

      const matchesMethod = methodFilter === 'All' || t.method === methodFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.gatewayRef.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q);
      return matchesTab && matchesMethod && matchesSearch;
    });
  }, [transactions, activeTab, methodFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['Transaction ID', 'Gateway Ref', 'Customer', 'Type', 'Purpose', 'Amount (INR)', 'Method', 'Date', 'Status'],
      ...filteredTxns.map((t) => [
        t.id,
        t.gatewayRef,
        t.customerName,
        t.customerType,
        t.purpose,
        String(t.amountInr),
        t.method,
        t.date,
        t.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-payments-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Payment Management</span>
      </div>

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
            Payment Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Monitor transactions, payment statuses, invoices, refunds and financial activity across
            Skiilskuul.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setActiveTab('Refunds')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={15} />
            Review Refunds
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <Download size={15} />
            Export Transactions
          </button>
        </div>
      </div>

      {/* 6 Pastel Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Total Transactions', value: stats.total, bg: '#eff6ff', color: '#3b82f6', icon: CreditCard, tab: 'All Transactions' as const },
          { label: 'Revenue Collected', value: `₹${stats.revenue.toLocaleString()}`, bg: '#ecfdf5', color: '#10b981', icon: IndianRupee, tab: 'Successful Payments' as const },
          { label: 'Successful Payments', value: stats.successfulCount, bg: '#f0fdfa', color: '#14b8a6', icon: CheckCircle2, tab: 'Successful Payments' as const },
          { label: 'Pending Payments', value: stats.pendingCount, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Payments' as const },
          { label: 'Failed Payments', value: stats.failedCount, bg: '#fef2f2', color: '#dc2626', icon: XCircle, tab: 'Failed Payments' as const },
          { label: 'Total Refunds', value: stats.refundedCount, bg: '#f5f3ff', color: '#8b5cf6', icon: RotateCcw, tab: 'Refunds' as const },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => setActiveTab(card.tab)}
              style={{
                background: card.bg,
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(15, 23, 42, 0.05)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Icon size={16} color={card.color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                {card.value}
              </div>
            </button>
          );
        })}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          background: '#ffffff',
          padding: '8px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
        }}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: active ? 700 : 500,
                background: active ? '#10b981' : 'transparent',
                color: active ? '#ffffff' : '#475569',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Search & Filters */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '9px',
            padding: '7px 12px',
            flex: 1,
            minWidth: '240px',
          }}
        >
          <Search size={15} color="#64748b" />
          <input
            type="text"
            placeholder="Search by Transaction ID, Gateway Ref or Customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
          />
        </div>

        <select
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Methods</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="NetBanking">NetBanking</option>
        </select>
      </div>

      {/* Transactions Table */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflowX: 'auto',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
              <th style={{ padding: '10px 12px' }}>Transaction ID</th>
              <th style={{ padding: '10px 8px' }}>Gateway Ref</th>
              <th style={{ padding: '10px 8px' }}>Customer</th>
              <th style={{ padding: '10px 8px' }}>Purpose</th>
              <th style={{ padding: '10px 8px' }}>Amount</th>
              <th style={{ padding: '10px 8px' }}>Method</th>
              <th style={{ padding: '10px 8px' }}>Date</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTxns.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{t.id}</td>
                <td style={{ padding: '10px 8px', fontFamily: 'monospace' }}>{t.gatewayRef}</td>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{t.customerName}</td>
                <td style={{ padding: '10px 8px' }}>{t.purpose}</td>
                <td style={{ padding: '10px 8px', fontWeight: 700 }}>₹{t.amountInr.toLocaleString()}</td>
                <td style={{ padding: '10px 8px' }}>{t.method}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{t.date}</td>
                <td style={{ padding: '10px 8px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      background:
                        t.status === 'Successful'
                          ? '#dcfce7'
                          : t.status === 'Pending'
                            ? '#fef3c7'
                            : t.status === 'Refunded'
                              ? '#ede9fe'
                              : '#fee2e2',
                      color:
                        t.status === 'Successful'
                          ? '#166534'
                          : t.status === 'Pending'
                            ? '#92400e'
                            : t.status === 'Refunded'
                              ? '#6d28d9'
                              : '#991b1b',
                    }}
                  >
                    {t.status}
                  </span>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <button
                    type="button"
                    onClick={() => setDrawerTxn(t)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Eye size={13} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transaction Details Drawer */}
      {drawerTxn && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            justifyContent: 'flex-end',
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              height: '100%',
              padding: '22px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                Transaction Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerTxn(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerTxn.id} — ₹{drawerTxn.amountInr.toLocaleString()}
              </div>
              <div><strong>Gateway Ref:</strong> {drawerTxn.gatewayRef}</div>
              <div><strong>Customer:</strong> {drawerTxn.customerName} ({drawerTxn.customerType})</div>
              <div><strong>Purpose:</strong> {drawerTxn.purpose}</div>
              <div><strong>Method:</strong> {drawerTxn.method} • {drawerTxn.date}</div>
              <div style={{ marginTop: '6px' }}>Status: <strong>{drawerTxn.status}</strong></div>
              {drawerTxn.failureReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Failure Reason: {drawerTxn.failureReason}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
