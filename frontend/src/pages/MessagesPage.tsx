import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  BellOff,
  Copy,
  FileText,
  Flag,
  Info,
  Link2,
  Paperclip,
  Pin,
  Plus,
  Search,
  Send,
  ShieldAlert,
  Smile,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';

interface MessagesPageProps {
  userName: string;
}

type ConvFilter = 'All' | 'Unread' | 'Personal' | 'Groups' | 'Competition Teams';
type ConvType = 'personal' | 'group' | 'competition';
type InfoTab = 'Media' | 'Files' | 'Links';

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isOwn: boolean;
  attachment?: string;
}

interface Conversation {
  id: string;
  name: string;
  subtitle: string;
  type: ConvType;
  unread: number;
  online?: boolean;
  pinned?: boolean;
  muted?: boolean;
  members?: string[];
  deadline?: string;
  messages: ChatMessage[];
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    name: 'Ananya Patel',
    subtitle: 'Class 12 • Delhi Public School',
    type: 'personal',
    unread: 2,
    online: true,
    pinned: true,
    messages: [
      {
        id: 'm1',
        sender: 'Ananya Patel',
        text: 'Hey! Did you finish the Physics lab report?',
        time: '10:15 AM',
        isOwn: false,
      },
      {
        id: 'm2',
        sender: 'Ananya Patel',
        text: 'Also, are you joining the Coding Championship this weekend?',
        time: '10:16 AM',
        isOwn: false,
      },
    ],
  },
  {
    id: 'conv-2',
    name: 'Solar Purifier Team',
    subtitle: 'Science Innovation Challenge • 4 members',
    type: 'competition',
    unread: 1,
    deadline: 'Dec 30, 2026',
    members: ['Aasif Khan (Leader)', 'Ananya Patel', 'Kabir Mehta', 'Zoya Khan'],
    messages: [
      {
        id: 'm3',
        sender: 'Kabir Mehta',
        text: 'I uploaded the latest circuit diagram and TDS sensor readings.',
        time: 'Yesterday',
        isOwn: false,
        attachment: 'circuit-diagram-v2.pdf',
      },
    ],
  },
  {
    id: 'conv-3',
    name: 'Class 12 STEM Study Group',
    subtitle: '18 members • Study Group',
    type: 'group',
    unread: 0,
    members: ['Aasif Khan', 'Rahul Sharma', 'Maya Lin', '15 others'],
    messages: [
      {
        id: 'm4',
        sender: 'Rahul Sharma',
        text: 'Sharing our calculus formula sheet for Friday’s mock test!',
        time: 'Mon',
        isOwn: false,
      },
    ],
  },
];

const EMOJIS = ['👍', '🎉', '🚀', '💡', '🏆', '❤️', '👏', '🔥'];

export function MessagesPage({ userName }: MessagesPageProps) {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string | null>(INITIAL_CONVERSATIONS[0].id);
  const [filter, setFilter] = useState<ConvFilter>('All');
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [infoTab, setInfoTab] = useState<InfoTab>('Media');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupCategory, setNewGroupCategory] = useState('Study Group');
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const activeConv = conversations.find((c) => c.id === activeId) ?? null;

  const filteredConvs = conversations
    .filter((c) => {
      if (filter === 'Unread' && c.unread === 0) return false;
      if (filter === 'Personal' && c.type !== 'personal') return false;
      if (filter === 'Groups' && c.type !== 'group') return false;
      if (filter === 'Competition Teams' && c.type !== 'competition') return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.messages.some((m) => m.text.toLowerCase().includes(q))
        );
      }
      return true;
    })
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  const selectConversation = (id: string) => {
    setActiveId(id);
    setMobileChatOpen(true);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if ((!draft.trim() && !attachmentName) || !activeConv) return;
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: userName || 'Aasif Khan',
      text: draft.trim() || (attachmentName ? `Shared file: ${attachmentName}` : ''),
      time: 'Just now',
      isOwn: true,
      attachment: attachmentName ?? undefined,
    };
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, messages: [...c.messages, msg] } : c)),
    );
    setDraft('');
    setAttachmentName(null);
    setShowEmoji(false);
  };

  const handleCreateGroup = (e: FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    const created: Conversation = {
      id: `conv-${Date.now()}`,
      name: newGroupName.trim(),
      subtitle: `${newGroupCategory} • 1 member`,
      type: 'group',
      unread: 0,
      members: [userName || 'Aasif Khan'],
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: userName || 'Aasif Khan',
          text: `Created group "${newGroupName.trim()}"`,
          time: 'Just now',
          isOwn: true,
        },
      ],
    };
    setConversations((prev) => [created, ...prev]);
    setActiveId(created.id);
    setNewGroupName('');
    setGroupModalOpen(false);
    notify('Group created!');
  };

  return (
    <div className="msg-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Messages Header */}
      <div className="sf-header">
        <div>
          <h1>Messages</h1>
          <p>Connect, collaborate and communicate with your Skiilskuul community.</p>
        </div>
        <div className="sf-header-actions">
          <button
            type="button"
            className="sd-quick-btn"
            onClick={() => setGroupModalOpen(true)}
          >
            <Users size={15} /> New Group
          </button>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => notify('Select a student from Explore to start a new chat.')}
          >
            <Plus size={15} /> New Message
          </button>
        </div>
      </div>

      {/* 3-Section Messaging Shell */}
      <div className={`msg-shell ${showInfo ? 'with-info' : ''} ${mobileChatOpen ? 'mobile-chat-open' : ''}`}>
        {/* Left: Conversations */}
        <aside className="msg-conv-col" aria-label="Conversations">
          <div className="msg-search-wrap">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search people or conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="msg-filters">
            {(['All', 'Unread', 'Personal', 'Groups', 'Competition Teams'] as ConvFilter[]).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  className={`sd-tag-btn ${filter === f ? 'active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ),
            )}
          </div>

          <div className="msg-conv-list">
            {filteredConvs.length === 0 ? (
              <div className="ex-empty">
                <p>No conversations match this filter.</p>
              </div>
            ) : (
              filteredConvs.map((conv) => {
                const last = conv.messages[conv.messages.length - 1];
                const isActive = conv.id === activeId;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    className={`msg-conv-card ${isActive ? 'active' : ''}`}
                    onClick={() => selectConversation(conv.id)}
                  >
                    <div className="msg-conv-avatar">
                      {conv.type === 'competition' ? (
                        <Trophy size={17} />
                      ) : conv.type === 'group' ? (
                        <Users size={17} />
                      ) : (
                        conv.name.slice(0, 2).toUpperCase()
                      )}
                      {conv.online && <span className="msg-online-dot" />}
                    </div>
                    <div className="msg-conv-meta">
                      <div className="msg-conv-top">
                        <strong>
                          {conv.pinned && <Pin size={11} style={{ marginRight: '4px' }} />}
                          {conv.name}
                        </strong>
                        <small>{last?.time ?? ''}</small>
                      </div>
                      <div className="msg-conv-bottom">
                        <span>{last?.text ?? conv.subtitle}</span>
                        {conv.unread > 0 && <em className="msg-unread-badge">{conv.unread}</em>}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Centre: Active Chat */}
        <section className="msg-chat-col" aria-label="Active Chat">
          {!activeConv ? (
            <div className="ex-empty" style={{ margin: 'auto' }}>
              <p>Your conversations will appear here. Connect with students and start collaborating!</p>
            </div>
          ) : (
            <>
              <header className="msg-chat-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    type="button"
                    className="msg-back-btn"
                    onClick={() => setMobileChatOpen(false)}
                    aria-label="Back to conversations"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <div>
                    <strong>{activeConv.name}</strong>
                    <small>{activeConv.subtitle}</small>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="sd-icon-btn"
                    onClick={() =>
                      setConversations((prev) =>
                        prev.map((c) =>
                          c.id === activeConv.id ? { ...c, muted: !c.muted } : c,
                        ),
                      )
                    }
                    aria-label="Mute notifications"
                  >
                    <BellOff size={16} />
                  </button>
                  <button
                    type="button"
                    className="sd-icon-btn"
                    onClick={() => setShowInfo((s) => !s)}
                    aria-label="Toggle chat info"
                  >
                    <Info size={16} />
                  </button>
                </div>
              </header>

              <div className="msg-messages-list">
                {activeConv.messages.map((m) => (
                  <div key={m.id} className={`msg-bubble-row ${m.isOwn ? 'own' : ''}`}>
                    <div className={`msg-bubble ${m.isOwn ? 'own' : ''}`}>
                      {!m.isOwn && <small className="msg-sender">{m.sender}</small>}
                      <p>{m.text}</p>
                      {m.attachment && (
                        <div className="msg-attachment-chip">
                          <FileText size={13} /> {m.attachment}
                        </div>
                      )}
                      <div className="msg-bubble-footer">
                        <span>{m.time}</span>
                        <div className="msg-bubble-actions">
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(m.text);
                              notify('Copied message');
                            }}
                            aria-label="Copy message"
                          >
                            <Copy size={12} />
                          </button>
                          {m.isOwn ? (
                            <button
                              type="button"
                              onClick={() =>
                                setConversations((prev) =>
                                  prev.map((c) =>
                                    c.id === activeConv.id
                                      ? { ...c, messages: c.messages.filter((x) => x.id !== m.id) }
                                      : c,
                                  ),
                                )
                              }
                              aria-label="Delete message"
                            >
                              <Trash2 size={12} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => notify('Message reported for moderation.')}
                              aria-label="Report message"
                            >
                              <Flag size={12} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Composer */}
              <form className="msg-composer" onSubmit={handleSend}>
                {attachmentName && (
                  <div className="msg-attach-preview">
                    <span><FileText size={13} /> {attachmentName}</span>
                    <button type="button" onClick={() => setAttachmentName(null)}>×</button>
                  </div>
                )}
                {showEmoji && (
                  <div className="msg-emoji-bar">
                    {EMOJIS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setDraft((d) => d + em)}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                )}
                <div className="msg-composer-row">
                  <button
                    type="button"
                    className="sd-icon-btn"
                    onClick={() => setShowEmoji((e) => !e)}
                    aria-label="Emoji picker"
                  >
                    <Smile size={17} />
                  </button>
                  <label className="sd-icon-btn" style={{ cursor: 'pointer' }} aria-label="Attach file">
                    <Paperclip size={17} />
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setAttachmentName(file.name);
                      }}
                    />
                  </label>
                  <input
                    type="text"
                    placeholder="Write a message..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <button type="submit" className="sd-btn-teal" aria-label="Send message">
                    <Send size={16} />
                  </button>
                </div>
              </form>
            </>
          )}
        </section>

        {/* Right: Chat Info */}
        {showInfo && activeConv && (
          <aside className="msg-info-col" aria-label="Chat Information">
            <div className="msg-info-head">
              <strong>{activeConv.name}</strong>
              <small>{activeConv.subtitle}</small>
              {activeConv.deadline && (
                <span className="sd-pill-gold" style={{ marginTop: '6px' }}>
                  Deadline: {activeConv.deadline}
                </span>
              )}
            </div>

            {activeConv.members && (
              <div className="msg-info-section">
                <h4>Members ({activeConv.members.length})</h4>
                <ul>
                  {activeConv.members.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="msg-info-tabs">
              {(['Media', 'Files', 'Links'] as InfoTab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`sd-tag-btn ${infoTab === t ? 'active' : ''}`}
                  onClick={() => setInfoTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="msg-info-section">
              {infoTab === 'Media' && <p style={{ fontSize: '0.8rem', color: '#5b7370' }}>No shared photos or videos yet.</p>}
              {infoTab === 'Files' && (
                <div className="msg-attachment-chip">
                  <FileText size={13} /> circuit-diagram-v2.pdf
                </div>
              )}
              {infoTab === 'Links' && (
                <div className="msg-attachment-chip">
                  <Link2 size={13} /> skiilskuul.com/competitions
                </div>
              )}
            </div>

            <div className="msg-info-section">
              <button
                type="button"
                className="sd-quick-btn"
                style={{ width: '100%' }}
                onClick={() => notify('Safety & privacy controls updated.')}
              >
                <ShieldAlert size={14} /> Block / Report
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Create Group Modal */}
      {groupModalOpen && (
        <div className="modal-backdrop" onClick={() => setGroupModalOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateGroup}
          >
            <h3>Create Group</h3>
            <div className="field">
              <label htmlFor="grp-name">Group Name *</label>
              <input
                id="grp-name"
                type="text"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="e.g. Class 12 Robotics Team"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="grp-cat">Category</label>
              <select
                id="grp-cat"
                value={newGroupCategory}
                onChange={(e) => setNewGroupCategory(e.target.value)}
              >
                {['Study Group', 'School Friends', 'Science Club', 'Coding Club', 'Project Team', 'General Discussion'].map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ),
                )}
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setGroupModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Create Group
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
