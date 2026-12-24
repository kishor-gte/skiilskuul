import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Eye,
  IndianRupee,
  Plus,
  Search,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';

type SubStatus = 'Active' | 'Trial' | 'Expiring Soon' | 'Cancelled' | 'Expired';

interface SubscriptionPlan {
  id: string;
  name: string;
  priceInr: number;
  billingPeriod: 'Monthly' | 'Yearly';
  subscribers: number;
  features: string[];
  status: 'Active' | 'Draft';
}

interface SubscriptionRecord {
  id: string;
  customerName: string;
  customerType: 'Student' | 'School';
  planName: string;
  billingCycle: 'Monthly' | 'Yearly';
  amountInr: number;
  startDate: string;
  expiryDate: string;
  status: SubStatus;
}

const INITIAL_PLANS: SubscriptionPlan[] = [
  {
    id: 'PLN-01',
    name: 'Free Explorer',
    priceInr: 0,
    billingPeriod: 'Monthly',
    subscribers: 8400,
    features: ['Learning Hub (Limited)', 'Social Feed', 'Basic Quizzes'],
    status: 'Active',
  },
  {
    id: 'PLN-02',
    name: 'Student Pro',
    priceInr: 299,
    billingPeriod: 'Monthly',
    subscribers: 2150,
    features: ['Full Learning Hub', 'Talent Passport', 'All Competitions', 'Special Experiences'],
    status: 'Active',
  },
  {
    id: 'PLN-03',
    name: 'School Enterprise',
    priceInr: 24999,
    billingPeriod: 'Yearly',
    subscribers: 48,
    features: ['Up to 1,500 Student Seats', 'Teacher Analytics', 'Custom Competitions', 'Priority Support'],
    status: 'Active',
  },
];

const INITIAL_SUBSCRIPTIONS: SubscriptionRecord[] = [
  {
    id: 'SUB-1001',
    customerName: 'Delhi Public School, Bengaluru',
    customerType: 'School',
    planName: 'School Enterprise',
    billingCycle: 'Yearly',
    amountInr: 24999,
    startDate: 'Apr 01, 2026',
    expiryDate: 'Mar 31, 2027',
    status: 'Active',
  },
  {
    id: 'SUB-1002',
    customerName: 'Aarav Sharma',
    customerType: 'Student',
    planName: 'Student Pro',
    billingCycle: 'Monthly',
    amountInr: 299,
    startDate: 'Dec 01, 2026',
    expiryDate: 'Dec 31, 2026',
    status: 'Expiring Soon',
  },
  {
    id: 'SUB-1003',
    customerName: 'Diya Patel',
    customerType: 'Student',
    planName: 'Student Pro',
    billingCycle: 'Monthly',
    amountInr: 0,
    startDate: 'Dec 15, 2026',
    expiryDate: 'Dec 29, 2026',
    status: 'Trial',
  },
  {
    id: 'SUB-1004',
    customerName: 'Rohan Verma',
    customerType: 'Student',
    planName: 'Student Pro',
    billingCycle: 'Monthly',
    amountInr: 299,
    startDate: 'Nov 01, 2026',
    expiryDate: 'Nov 30, 2026',
    status: 'Cancelled',
  },
];

const TABS = [
  'Overview',
  'Subscription Plans',
  'Pricing & Features',
  'All Subscriptions',
  'Student Subscriptions',
  'School Subscriptions',
  'Renewals',
  'Upgrades & Downgrades',
  'Cancellations',
  'Subscription History',
  'Settings',
] as const;

export function SuperAdminSubscriptionManagementContent() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>(INITIAL_PLANS);
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>(INITIAL_SUBSCRIPTIONS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerSub, setDrawerSub] = useState<SubscriptionRecord | null>(null);
  const [showCreatePlan, setShowCreatePlan] = useState(false);

  // Create Plan Form
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('499');
  const [planPeriod, setPlanPeriod] = useState<'Monthly' | 'Yearly'>('Monthly');

  const stats = useMemo(() => {
    const active = subscriptions.filter((s) => s.status === 'Active').length;
    const trial = subscriptions.filter((s) => s.status === 'Trial').length;
    const expiring = subscriptions.filter((s) => s.status === 'Expiring Soon').length;
    const cancelled = subscriptions.filter((s) => s.status === 'Cancelled').length;
    const mrr = subscriptions
      .filter((s) => s.status === 'Active' || s.status === 'Expiring Soon')
      .reduce(
        (acc, s) => acc + (s.billingCycle === 'Yearly' ? Math.round(s.amountInr / 12) : s.amountInr),
        0
      );
    return {
      total: subscriptions.length,
      active,
      trial,
      expiring,
      cancelled,
      mrr,
    };
  }, [subscriptions]);

  const filteredSubs = useMemo(() => {
    return subscriptions.filter((s) => {
      const matchesTab =
        activeTab === 'Overview' ||
        activeTab === 'All Subscriptions' ||
        (activeTab === 'Student Subscriptions' && s.customerType === 'Student') ||
        (activeTab === 'School Subscriptions' && s.customerType === 'School') ||
        (activeTab === 'Cancellations' && s.status === 'Cancelled') ||
        (activeTab === 'Renewals' && s.status === 'Expiring Soon');

      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.customerName.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.planName.toLowerCase().includes(q);
      return matchesTab && matchesStatus && matchesSearch;
    });
  }, [subscriptions, activeTab, statusFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['ID', 'Customer', 'Type', 'Plan', 'Cycle', 'Amount (INR)', 'Start', 'Expiry', 'Status'],
      ...filteredSubs.map((s) => [
        s.id,
        s.customerName,
        s.customerType,
        s.planName,
        s.billingCycle,
        String(s.amountInr),
        s.startDate,
        s.expiryDate,
        s.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-subscriptions-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreatePlan = () => {
    if (!planName.trim()) return;
    setPlans((prev) => [
      ...prev,
      {
        id: `PLN-0${prev.length + 1}`,
        name: planName.trim(),
        priceInr: Math.max(0, Number(planPrice) || 0),
        billingPeriod: planPeriod,
        subscribers: 0,
        features: ['Learning Hub Access', 'Competitions'],
        status: 'Active',
      },
    ]);
    setPlanName('');
    setShowCreatePlan(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Subscription Management</span>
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
            Subscription Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage subscription plans, pricing, features, renewals and customer subscriptions
            across Skiilskuul.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowCreatePlan(true)}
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
            <Plus size={15} />
            Create New Plan
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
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
            <Download size={15} />
            Export Subscriptions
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
          { label: 'Total Subscriptions', value: stats.total, bg: '#eff6ff', color: '#3b82f6', icon: CreditCard, tab: 'All Subscriptions' as const },
          { label: 'Active Subscriptions', value: stats.active, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'All Subscriptions' as const },
          { label: 'Trial Subscriptions', value: stats.trial, bg: '#f5f3ff', color: '#8b5cf6', icon: Sparkles, tab: 'All Subscriptions' as const },
          { label: 'Expiring Soon', value: stats.expiring, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Renewals' as const },
          { label: 'Cancelled', value: stats.cancelled, bg: '#fef2f2', color: '#dc2626', icon: XCircle, tab: 'Cancellations' as const },
          { label: 'Est. MRR (INR)', value: `₹${stats.mrr.toLocaleString()}`, bg: '#f0fdfa', color: '#0f766e', icon: IndianRupee, tab: 'Overview' as const },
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

      {activeTab === 'Subscription Plans' || activeTab === 'Pricing & Features' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '14px',
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '18px',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>{plan.name}</h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#059669' }}>
                  {plan.status}
                </span>
              </div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f3d3e', margin: '8px 0' }}>
                ₹{plan.priceInr.toLocaleString()}{' '}
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#64748b' }}>
                  / {plan.billingPeriod}
                </span>
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '10px' }}>
                {plan.subscribers.toLocaleString()} subscribers
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.82rem', color: '#334155' }}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <>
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
                placeholder="Search by subscription ID, customer or plan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Trial">Trial</option>
              <option value="Expiring Soon">Expiring Soon</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Subscriptions Table */}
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
                  <th style={{ padding: '10px 12px' }}>ID</th>
                  <th style={{ padding: '10px 8px' }}>Customer</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Plan</th>
                  <th style={{ padding: '10px 8px' }}>Cycle</th>
                  <th style={{ padding: '10px 8px' }}>Amount</th>
                  <th style={{ padding: '10px 8px' }}>Expiry</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubs.map((s) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{s.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{s.customerName}</td>
                    <td style={{ padding: '10px 8px' }}>{s.customerType}</td>
                    <td style={{ padding: '10px 8px' }}>{s.planName}</td>
                    <td style={{ padding: '10px 8px' }}>{s.billingCycle}</td>
                    <td style={{ padding: '10px 8px' }}>₹{s.amountInr.toLocaleString()}</td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>{s.expiryDate}</td>
                    <td style={{ padding: '10px 8px' }}>{s.status}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <button
                        type="button"
                        onClick={() => setDrawerSub(s)}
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
        </>
      )}

      {/* Subscription Details Drawer */}
      {drawerSub && (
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
                Subscription Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerSub(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerSub.customerName}
              </div>
              <div>{drawerSub.id} • {drawerSub.customerType}</div>
              <div><strong>Plan:</strong> {drawerSub.planName} ({drawerSub.billingCycle}) — ₹{drawerSub.amountInr.toLocaleString()}</div>
              <div><strong>Period:</strong> {drawerSub.startDate} – {drawerSub.expiryDate}</div>
              <div style={{ marginTop: '6px' }}>Status: <strong>{drawerSub.status}</strong></div>
            </div>

            {drawerSub.status !== 'Cancelled' && (
              <button
                type="button"
                onClick={() => {
                  setSubscriptions((prev) =>
                    prev.map((s) =>
                      s.id === drawerSub.id ? { ...s, status: 'Cancelled' } : s
                    )
                  );
                  setDrawerSub(null);
                }}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #fecaca',
                  background: '#fef2f2',
                  color: '#dc2626',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Cancel Subscription
              </button>
            )}
          </div>
        </div>
      )}

      {/* Create Plan Modal */}
      {showCreatePlan && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
              Create Subscription Plan
            </h3>
            <input
              type="text"
              placeholder="Plan Name"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="number"
                placeholder="Price (INR)"
                value={planPrice}
                onChange={(e) => setPlanPrice(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              <select
                value={planPeriod}
                onChange={(e) => setPlanPeriod(e.target.value as 'Monthly' | 'Yearly')}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Monthly">Monthly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setShowCreatePlan(false)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreatePlan}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Save Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
