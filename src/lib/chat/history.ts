import { ChatMessage, ChatSession } from "@/types/chat";

// Chat history lives entirely client-side in localStorage. Ask Cortex is
// anonymous (no accounts, no server-side history), so a visitor's chats stay
// on their own machine and persist across reloads — until they clear storage.

const STORAGE_KEY = "cortex-chats";
// The session both surfaces (widget + /ask page) currently continue, so the
// widget's fullscreen button lands on the same conversation.
const ACTIVE_KEY = "cortex-active-chat";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readAll(): ChatSession[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ChatSession[]) : [];
  } catch {
    return [];
  }
}

function writeAll(sessions: ChatSession[]): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    /* quota exceeded or storage disabled — history is best-effort */
  }
}

function newId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Most-recently-updated first.
export function listChats(): ChatSession[] {
  return readAll().sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getChat(id: string): ChatSession | null {
  return readAll().find((s) => s.id === id) ?? null;
}

export function createChat(title?: string): ChatSession {
  const now = Date.now();
  const session: ChatSession = {
    id: newId(),
    title: title ?? "",
    messages: [],
    memory: undefined,
    createdAt: now,
    updatedAt: now,
  };
  const sessions = readAll();
  sessions.push(session);
  writeAll(sessions);
  return session;
}

export function updateChatMessages(
  id: string,
  messages: ChatMessage[],
  memory?: unknown
): void {
  const sessions = readAll();
  const session = sessions.find((s) => s.id === id);
  if (!session) return;
  session.messages = messages;
  // Only overwrite memory when we actually have one, so we never clobber a
  // stored blob with undefined on a turn that produced no memory_update.
  if (memory !== undefined) session.memory = memory;
  session.updatedAt = Date.now();
  writeAll(sessions);
}

export function updateChatTitle(id: string, title: string): void {
  const sessions = readAll();
  const session = sessions.find((s) => s.id === id);
  if (!session) return;
  session.title = title;
  session.updatedAt = Date.now();
  writeAll(sessions);
}

export function deleteChat(id: string): void {
  writeAll(readAll().filter((s) => s.id !== id));
  if (getActiveChatId() === id) setActiveChatId(null);
}

export function getActiveChatId(): string | null {
  if (!canUseStorage()) return null;
  return window.localStorage.getItem(ACTIVE_KEY);
}

export function setActiveChatId(id: string | null): void {
  if (!canUseStorage()) return;
  try {
    if (id) window.localStorage.setItem(ACTIVE_KEY, id);
    else window.localStorage.removeItem(ACTIVE_KEY);
  } catch {
    /* best-effort */
  }
}
