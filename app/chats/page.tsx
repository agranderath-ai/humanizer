"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { chats as initialChats, ChatKontakt, ChatNachricht } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/Avatar";
import { cn, formatTime, formatRelative } from "@/lib/utils";
import { Search, Send, Paperclip, Smile, Phone, Video, MoreVertical } from "lucide-react";

export default function ChatsPage() {
  const [chats, setChats] = useState<ChatKontakt[]>(initialChats);
  const [activeId, setActiveId] = useState<string>(initialChats[0].id);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Chats · Vision";
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeId, chats]);

  const aktiv = chats.find((c) => c.id === activeId)!;

  const gefiltert = useMemo(() => {
    if (!query) return chats;
    return chats.filter((c) =>
      c.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, [chats, query]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const newMsg: ChatNachricht = {
      id: `m-${Date.now()}`,
      von: "u1",
      text: draft.trim(),
      zeit: new Date(),
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, nachrichten: [...c.nachrichten, newMsg], ungelesen: 0 }
          : c,
      ),
    );
    setDraft("");
  };

  const openChat = (id: string) => {
    setActiveId(id);
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ungelesen: 0 } : c)),
    );
  };

  return (
    <Shell>
      <div className="h-full flex">
        {/* Liste */}
        <aside className="w-80 border-r border-border bg-white flex flex-col flex-shrink-0">
          <div className="px-5 pt-5 pb-3 border-b border-border">
            <h1 className="text-xl font-bold text-text-primary mb-3">Chats</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Personen suchen…"
                className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-100 text-sm placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 border border-transparent focus:border-border"
              />
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto">
            {gefiltert.map((c) => {
              const last = c.nachrichten[c.nachrichten.length - 1];
              const isActive = c.id === activeId;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => openChat(c.id)}
                    className={cn(
                      "w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-slate-50 transition-colors border-l-2",
                      isActive
                        ? "bg-primary/5 border-primary"
                        : "border-transparent",
                    )}
                  >
                    <Avatar name={c.name} size="lg" status={c.status} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-text-primary truncate">
                          {c.name}
                        </span>
                        <span className="text-[11px] text-text-secondary flex-shrink-0">
                          {formatRelative(last.zeit)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <span className="text-xs text-text-secondary truncate">
                          {last.von === "u1" ? "Du: " : ""}{last.text}
                        </span>
                        {c.ungelesen > 0 && (
                          <span className="rounded-full bg-primary text-white text-[10px] font-semibold px-1.5 min-w-[18px] h-[18px] flex items-center justify-center flex-shrink-0">
                            {c.ungelesen}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
            {gefiltert.length === 0 && (
              <li className="px-4 py-8 text-center text-sm text-text-secondary">
                Keine Treffer.
              </li>
            )}
          </ul>
        </aside>

        {/* Chat-Fenster */}
        <section className="flex-1 flex flex-col min-w-0 bg-slate-50">
          {/* Header */}
          <div className="h-16 border-b border-border bg-white px-6 flex items-center gap-3 flex-shrink-0">
            <Avatar name={aktiv.name} size="md" status={aktiv.status} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-text-primary">{aktiv.name}</div>
              <div className="text-xs text-text-secondary">
                {aktiv.status === "online"
                  ? "Online"
                  : aktiv.status === "abwesend"
                  ? "Abwesend"
                  : "Offline"}{" "}
                · {aktiv.rolle}
              </div>
            </div>
            <div className="flex items-center gap-1 text-text-secondary">
              <IconBtn icon={Phone} />
              <IconBtn icon={Video} />
              <IconBtn icon={MoreVertical} />
            </div>
          </div>

          {/* Nachrichten */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="max-w-3xl mx-auto space-y-3">
              {aktiv.nachrichten.map((m, i) => {
                const istIch = m.von === "u1";
                const prev = aktiv.nachrichten[i - 1];
                const groupStart = !prev || prev.von !== m.von;
                return (
                  <div
                    key={m.id}
                    className={cn(
                      "flex gap-2",
                      istIch ? "justify-end" : "justify-start",
                      groupStart ? "mt-3" : "mt-0.5",
                    )}
                  >
                    {!istIch && (
                      <div className="w-7 flex-shrink-0">
                        {groupStart && <Avatar name={aktiv.name} size="sm" />}
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[70%] rounded-2xl px-3.5 py-2 text-sm",
                        istIch
                          ? "bg-primary text-white rounded-br-md"
                          : "bg-white border border-border text-text-primary rounded-bl-md",
                      )}
                    >
                      <div className="whitespace-pre-wrap break-words">{m.text}</div>
                      <div
                        className={cn(
                          "text-[10px] mt-1",
                          istIch ? "text-white/70" : "text-text-secondary",
                        )}
                      >
                        {formatTime(m.zeit)}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Eingabe */}
          <form
            onSubmit={sendMessage}
            className="px-6 py-4 border-t border-border bg-white flex items-end gap-2 flex-shrink-0"
          >
            <button
              type="button"
              className="h-10 w-10 rounded-lg flex items-center justify-center text-text-secondary hover:bg-slate-100 transition-colors"
            >
              <Paperclip className="h-[18px] w-[18px]" />
            </button>
            <div className="flex-1 relative">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(e as unknown as React.FormEvent);
                  }
                }}
                placeholder={`Nachricht an ${aktiv.name}…`}
                rows={1}
                className="w-full px-3 py-2.5 pr-10 rounded-lg border border-border bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none max-h-32"
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
              >
                <Smile className="h-[18px] w-[18px]" />
              </button>
            </div>
            <button
              type="submit"
              disabled={!draft.trim()}
              className="h-10 w-10 rounded-lg bg-primary text-white hover:bg-primary-700 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors"
              aria-label="Senden"
            >
              <Send className="h-[18px] w-[18px]" />
            </button>
          </form>
        </section>
      </div>
    </Shell>
  );
}

function IconBtn({ icon: Icon }: { icon: typeof Phone }) {
  return (
    <button className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors">
      <Icon className="h-[18px] w-[18px]" />
    </button>
  );
}
