"use client";

import * as React from "react";
import { Search, Send, Phone, Video, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn, formatTime, getInitials, relativeTime } from "@/lib/utils";
import {
  chats as initialChats,
  aktuellerNutzer,
  type Chat,
  type Nachricht,
  type UserStatus,
} from "@/lib/mock-data";

const statusDot: Record<UserStatus, string> = {
  online: "bg-emerald-500",
  abwesend: "bg-amber-500",
  offline: "bg-slate-400",
};

const statusLabel: Record<UserStatus, string> = {
  online: "Online",
  abwesend: "Abwesend",
  offline: "Offline",
};

export default function ChatsPage() {
  const [chats, setChats] = React.useState<Chat[]>(initialChats);
  const [aktiverPartnerId, setAktiverPartnerId] = React.useState<string>(
    initialChats[0]?.partner.id ?? ""
  );
  const [suche, setSuche] = React.useState("");
  const [text, setText] = React.useState("");
  const verlaufRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    document.title = "Chats – Vision";
  }, []);

  const aktiverChat = chats.find((c) => c.partner.id === aktiverPartnerId);

  const gefiltert = chats.filter((c) =>
    suche
      ? c.partner.name.toLowerCase().includes(suche.toLowerCase())
      : true
  );

  React.useEffect(() => {
    verlaufRef.current?.scrollTo({
      top: verlaufRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [aktiverPartnerId, aktiverChat?.nachrichten.length]);

  function senden(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !aktiverChat) return;
    const neueNachricht: Nachricht = {
      id: `local-${Date.now()}`,
      von: aktuellerNutzer.id,
      an: aktiverChat.partner.id,
      text: text.trim(),
      zeitpunkt: new Date().toISOString(),
    };
    setChats((prev) =>
      prev.map((c) =>
        c.partner.id === aktiverChat.partner.id
          ? { ...c, nachrichten: [...c.nachrichten, neueNachricht] }
          : c
      )
    );
    setText("");
  }

  function chatOeffnen(id: string) {
    setAktiverPartnerId(id);
    setChats((prev) =>
      prev.map((c) =>
        c.partner.id === id
          ? { ...c, partner: { ...c.partner, ungelesen: 0 } }
          : c
      )
    );
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      {/* Linke Spalte: Chatliste */}
      <aside className="w-80 shrink-0 border-r border-border bg-white flex flex-col">
        <div className="p-4 border-b border-border">
          <h1 className="text-lg font-semibold mb-3">Chats</h1>
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Person suchen ..."
              className="pl-9"
              value={suche}
              onChange={(e) => setSuche(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {gefiltert.length === 0 ? (
            <p className="px-4 py-8 text-sm text-muted-foreground text-center">
              Keine Treffer.
            </p>
          ) : (
            <ul>
              {gefiltert.map((c) => {
                const letzte = c.nachrichten[c.nachrichten.length - 1];
                const aktiv = c.partner.id === aktiverPartnerId;
                return (
                  <li key={c.partner.id}>
                    <button
                      type="button"
                      onClick={() => chatOeffnen(c.partner.id)}
                      className={cn(
                        "w-full text-left flex items-start gap-3 px-4 py-3 border-l-2 transition-colors",
                        aktiv
                          ? "bg-primary/5 border-primary"
                          : "border-transparent hover:bg-muted/40"
                      )}
                    >
                      <div className="relative shrink-0">
                        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center">
                          {getInitials(c.partner.name)}
                        </div>
                        <span
                          className={cn(
                            "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white",
                            statusDot[c.partner.status]
                          )}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium truncate">
                            {c.partner.name}
                          </p>
                          {letzte && (
                            <span className="text-[11px] text-muted-foreground shrink-0">
                              {relativeTime(letzte.zeitpunkt)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-2 mt-0.5">
                          <p className="text-xs text-muted-foreground truncate">
                            {letzte?.von === aktuellerNutzer.id ? "Du: " : ""}
                            {letzte?.text}
                          </p>
                          {c.partner.ungelesen > 0 && (
                            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground shrink-0">
                              {c.partner.ungelesen}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>

      {/* Rechte Spalte: Chat-Fenster */}
      <section className="flex-1 flex flex-col bg-slate-50 min-w-0">
        {!aktiverChat ? (
          <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground">
            Wähle einen Chat aus, um Nachrichten anzuzeigen.
          </div>
        ) : (
          <>
            <header className="h-16 px-6 border-b border-border bg-white flex items-center gap-4">
              <div className="relative">
                <div className="h-9 w-9 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
                  {getInitials(aktiverChat.partner.name)}
                </div>
                <span
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white",
                    statusDot[aktiverChat.partner.status]
                  )}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold leading-tight">
                  {aktiverChat.partner.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {aktiverChat.partner.rolle} ·{" "}
                  {statusLabel[aktiverChat.partner.status]}
                </p>
              </div>
              <Button variant="ghost" size="icon" aria-label="Anrufen">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Videoanruf">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Mehr">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </header>

            <div
              ref={verlaufRef}
              className="flex-1 overflow-y-auto px-6 py-6 space-y-3"
            >
              {aktiverChat.nachrichten.map((n, idx) => {
                const istMein = n.von === aktuellerNutzer.id;
                const vorherige = aktiverChat.nachrichten[idx - 1];
                const tagWechsel =
                  !vorherige ||
                  new Date(vorherige.zeitpunkt).toDateString() !==
                    new Date(n.zeitpunkt).toDateString();
                return (
                  <React.Fragment key={n.id}>
                    {tagWechsel && (
                      <div className="flex justify-center my-4">
                        <span className="px-3 py-1 rounded-full bg-white text-[11px] text-muted-foreground border border-border">
                          {new Date(n.zeitpunkt).toLocaleDateString("de-DE", {
                            weekday: "long",
                            day: "2-digit",
                            month: "long",
                          })}
                        </span>
                      </div>
                    )}
                    <div
                      className={cn(
                        "flex",
                        istMein ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm",
                          istMein
                            ? "bg-primary text-primary-foreground rounded-br-sm"
                            : "bg-white border border-border rounded-bl-sm"
                        )}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {n.text}
                        </p>
                        <p
                          className={cn(
                            "text-[10px] mt-1",
                            istMein
                              ? "text-primary-foreground/70 text-right"
                              : "text-muted-foreground"
                          )}
                        >
                          {formatTime(n.zeitpunkt)}
                        </p>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            <form
              onSubmit={senden}
              className="p-4 border-t border-border bg-white flex items-center gap-3"
            >
              <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`Nachricht an ${aktiverChat.partner.name} ...`}
                className="flex-1"
              />
              <Button type="submit" disabled={!text.trim()}>
                <Send className="h-4 w-4" />
                Senden
              </Button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
