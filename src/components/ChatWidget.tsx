"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { ChatConfig } from "@/components/ChatPanel";

// Reads the chat settings from the CRM (via same-origin proxy) once the browser
// is idle. The chat itself (ChatPanel) is a separate file, downloaded only when
// the chat is switched on in the CRM.
const ChatPanel = dynamic(() => import("@/components/ChatPanel"), { ssr: false });

export default function ChatWidget() {
  const [cfg, setCfg] = useState<ChatConfig | null>(null);

  useEffect(() => {
    const load = () => fetch("/api/chat/config").then(r => r.json()).then(d => setCfg(d.config || null)).catch(() => {});
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load, { timeout: 4000 });
    else setTimeout(load, 2500);
  }, []);

  return cfg?.enabled ? <ChatPanel cfg={cfg} /> : null;
}
