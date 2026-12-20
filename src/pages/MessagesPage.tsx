import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Avatar } from '../components/Avatar';
import { useLanguage } from '../i18n/LanguageContext';
import type { ChatConversation, UserAccount } from '../types';

interface MessagesPageProps {
  conversations: ChatConversation[];
  activeConversationId: string | null;
  currentUser: UserAccount | null;
  onSelectConversation: (conversationId: string) => void;
  onSendMessage: (conversationId: string, text: string) => void;
  onOpenTutorProfile: (tutorId: string) => void;
  onRequireAuth: () => void;
}

export function MessagesPage({
  conversations,
  activeConversationId,
  currentUser,
  onSelectConversation,
  onSendMessage,
  onOpenTutorProfile,
  onRequireAuth,
}: MessagesPageProps) {
  const { t } = useLanguage();
  const [draft, setDraft] = useState('');
  const active =
    conversations.find((c) => c.id === activeConversationId) || conversations[0] || null;

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onRequireAuth();
      return;
    }
    if (!active || !draft.trim()) return;
    onSendMessage(active.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#0B63F6] mb-1">{t.messages.eyebrow}</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{t.messages.title}</h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid md:grid-cols-12 min-h-[560px]">
        <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 text-xs font-semibold text-slate-600 tabular-nums">
            {t.messages.activeConversations(conversations.length)}
          </div>
          <div className="divide-y divide-slate-100 overflow-y-auto flex-1">
            {conversations.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">{t.messages.emptyList}</p>
            ) : (
              conversations.map((conv) => {
                const isSelected = active?.id === conv.id;
                const lastMsg = conv.messages[conv.messages.length - 1];
                const unread = conv.messages.filter(
                  (m) => !m.read && m.senderId !== (currentUser?.id || 'u-demo-student')
                ).length;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => onSelectConversation(conv.id)}
                    className={`w-full px-5 py-4 flex items-start gap-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                    }`}
                  >
                    <Avatar
                      name={conv.tutorName}
                      initials={conv.tutorInitials}
                      src={conv.tutorAvatarUrl}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 truncate">{conv.tutorName}</p>
                        <span className="text-[11px] font-mono text-slate-400 shrink-0">
                          {conv.lastMessageAt}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {lastMsg ? lastMsg.text : t.messages.startChatHint}
                      </p>
                      {unread > 0 && (
                        <span className="inline-block mt-1 text-[11px] font-semibold text-[#0B63F6] tabular-nums">
                          {t.messages.newMessages(unread)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        <section className="md:col-span-8 flex flex-col">
          {active ? (
            <>
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar
                    name={active.tutorName}
                    initials={active.tutorInitials}
                    src={active.tutorAvatarUrl}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{active.tutorName}</p>
                    <p className="text-xs text-slate-500 truncate">{active.tutorUniversity}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTutorProfile(active.tutorId)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
                >
                  {t.messages.viewSchedule}
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#F8FAFC]">
                {active.messages.map((msg) => {
                  const mine = msg.senderId === (currentUser?.id || 'u-demo-student');
                  return (
                    <div key={msg.id} className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          mine
                            ? 'bg-[#0B63F6] text-white'
                            : 'bg-white border border-slate-200 text-slate-800'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 mt-1 px-1">
                        {msg.senderName} · {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 border-t border-slate-200 bg-white space-y-3">
                <div className="flex flex-wrap gap-2">
                  {t.messages.quickReplies.map((qr) => (
                    <button
                      key={qr}
                      type="button"
                      onClick={() => {
                        if (!currentUser) {
                          onRequireAuth();
                          return;
                        }
                        onSendMessage(active.id, qr);
                      }}
                      className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs text-slate-700 transition-colors cursor-pointer"
                    >
                      {qr}
                    </button>
                  ))}
                </div>
                <form onSubmit={handleSend} className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label={t.messages.inputAria}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={t.messages.inputPlaceholder}
                    className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#0B63F6] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    {t.messages.send}
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-12 text-sm text-slate-500">
              {t.messages.selectConversation}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
