import Symbol from "./components/Symbol";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import TitleBar from "./components/TitleBar";
import Sidebar from "./components/Sidebar";
import { schrittAnwenden } from "./lib/werkstatt";
import MessageBubble, { ChatCard, ChatEntry } from "./components/MessageBubble";
import { karteAnhaengen, kartenLesen } from "./lib/karten";
import Composer, { PendingAttachment } from "./components/Composer";
import BtwFenster from "./components/BtwFenster";
import { btwKontextAnmelden } from "./lib/btw";
import { backendVeraltet, OBERFLAECHE_VERSION } from "./lib/version";
import ClipboardPanel from "./components/ClipboardPanel";
import ModelPicker from "./components/ModelPicker";
import VoiceIndicator, { VoiceUiState } from "./components/VoiceIndicator";
import ApprovalDialog, { ApprovalRequest } from "./components/ApprovalDialog";
import SettingsMenu from "./components/SettingsMenu";
import ConnectionsModal from "./components/ConnectionsModal";
import AccountsModal from "./components/AccountsModal";
import CodeAgent from "./components/CodeAgent";
import PetConfig from "./components/PetConfig";
import OllamaShareModal from "./components/OllamaShareModal";
import PhoneCalls from "./components/PhoneCalls";
import ProfileModal from "./components/ProfileModal";
import FriendsChat from "./components/FriendsChat";
import FriendRequestPopup from "./components/FriendRequestPopup";
import Humanizer from "./components/Humanizer";
import Downloader from "./components/Downloader";
import Player from "./components/Player";
import EveningShow from "./components/EveningShow";
import RoutineBanner from "./components/RoutineBanner";
import Journal from "./components/Journal";
import Cleanup from "./components/Cleanup";
import Recipe from "./components/Recipe";
import Studio from "./components/Studio";
import Flashcards from "./components/Flashcards";
import Lehrer from "./components/Lehrer";
import Testumgebung from "./components/Testumgebung";
import DenkenPanel from "./components/DenkenPanel";
import ScreenExplain from "./components/ScreenExplain";
import PrivateBrowser from "./components/PrivateBrowser";
import Notes from "./components/Notes";
import Games from "./components/Games";
import ToolsModal from "./components/ToolsModal";
import HarnessWorkspace from "./components/HarnessWorkspace";
import Vault from "./components/Vault";
import TokenGate from "./components/TokenGate";
import Search from "./components/Search";
import Inbox from "./components/Inbox";
import SetupWizard from "./components/SetupWizard";
import CalendarPanel from "./components/CalendarPanel";
import type { JonMapsIntent } from "./maps/JonMaps";
const JonMaps = lazy(() => import("./maps/JonMaps"));
const DeepLearning = lazy(() => import("./components/DeepLearning"));
const DateiAnsicht = lazy(() => import("./components/DateiAnsicht"));
import { VoiceListener } from "./lib/voice";
import { MIKROFON_FEHLT, mikrofonMoeglich } from "./lib/umgebung";
import { applyTheme, istTheme } from "./lib/theme";
import { vomServer } from "./lib/design";
import { initTts, setNaturalVoice, speak, stopSpeaking } from "./lib/tts";
import MediaPanel from "./components/MediaPanel";
import AgentenDock from "./components/agenten/AgentenDock";
import StartHero from "./components/StartHero";
import { harnessRequest } from "./lib/harness";
import { appBefehl, dateiKarte } from "./lib/api";
import type { JonDatei, Steuerung, UserSettings } from "./lib/api";
import {
  ConversationSummary,
  P2PIdentity,
  P2PRequest,
  ProviderStatus,
  StreamEvent,
  ToolMode,
  addDream,
  getActions,
  getAppUsage,
  getCalendar,
  getCalendarDue,
  meetingStart,
  meetingStatus,
  meetingStop,
  getTrash,
  restoreTrash,
  undoTrash,
  answerRequest,
  checkUpdate,
  getChatNotifications,
  handyMeldungenNeu,
  getIdentity,
  getP2PInfo,
  getRequests,
  approveTool,
  createSnapshot,
  deleteConversation,
  getBriefing,
  getConversation,
  getConversations,
  unterhaltungBenennen,
  getDreamReports,
  getDueCapsules,
  getDueReminders,
  getHealth,
  getSpiele,
  Spiel,
  getHealthCheck,
  getProviders,
  getTaskReports,
  getTasks,
  getUserSettings,
  getWatcherReports,
  getWeekly,
  listSnapshots,
  observeScreen,
  observeWebcam,
  saveUserSettings,
  runDreams,
  runSimulation,
  runTeam,
  streamChat,
  zeitNeu,
  zeitStand,
  BASE,
} from "./lib/api";
import type { JonUhr } from "./lib/api";
import { istPremium, premiumLaden } from "./lib/premium";
import { beobachtungsMeldungen } from "./components/BeobachtenPanel";

const jonDesktop = (window as unknown as {
  jon?: {
    togglePet?: () => void;
    flashWindow?: () => void;
    focusWindow?: () => void;
    onExplainScreen?: (cb: () => void) => void;
    onOpenPrivate?: (cb: () => void) => void;
    openPrivateBrowser?: () => void;
  };
}).jon;

function chatPing() {
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    gain.connect(ctx.destination);
    [880, 1320].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.12);
      osc.connect(gain);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.3);
    });
    window.setTimeout(() => void ctx.close(), 800);
  } catch {
    void 0;
  }
}

let idc = 0;
const nextId = () => `m${Date.now()}_${idc++}`;

function uhrDauer(sekunden: number): string {
  const minuten = Math.round(Math.max(0, sekunden) / 60);
  if (minuten < 1) return `${Math.round(sekunden)} Sekunden`;
  if (minuten < 60) return `${minuten} Minuten`;
  const stunden = Math.floor(minuten / 60);
  const rest = minuten % 60;
  return rest ? `${stunden} Std. ${rest} Min.` : `${stunden} Stunden`;
}

function vorlesenAn(): boolean {
  try {
    return localStorage.getItem("jon_vorlesen") === "1";
  } catch {
    return false;
  }
}

function vorlesenSetzen(an: boolean) {
  try {
    localStorage.setItem("jon_vorlesen", an ? "1" : "0");
  } catch {
    return;
  }
}

const FORCE_COMMANDS: { pattern: RegExp; tool: string }[] = [
  { pattern: /^\/(maps|karte|karten|navigation)\s+([\s\S]+)$/i, tool: "maps" },
  { pattern: /^\/(visualise|visualize|visualisiere|visualisieren|zeig)\s+([\s\S]+)$/i, tool: "bild_zeigen" },
  {
    pattern: /^\/(lerne|deep|deeplearning|research|forschung)\s+([\s\S]+)$/i,
    tool: "deep_learning",
  },
];

const BRIEFING_PROMPT =
  "Erstelle ein kurzes Tagesbriefing: Begrüße den Nutzer passend zur Tageszeit, " +
  "nenne Wochentag und Datum (system_info). Hole das Wetter für die Stadt des " +
  "Nutzers (recall nach der Stadt; ist keine gespeichert, lass das Wetter weg und " +
  "bitte ihn freundlich, dir einmal seine Stadt zu nennen). Nenne fällige " +
  "Erinnerungen (list_reminders) und gestellte Wecker (list_alarms), falls " +
  "vorhanden. Maximal 8 kurze Zeilen.";

const CHECK_PROMPT = (data: Record<string, unknown>) =>
  "Hier ist der frische PC-Gesundheitscheck:\n" +
  JSON.stringify(data) +
  "\n\nErkläre dem Nutzer auf Deutsch kurz und verständlich, wie es seinem PC " +
  "geht: Speicherplatz, Arbeitsspeicher, größte RAM-Fresser, Autostart-" +
  "Programme, Laufzeit, Größe des Temp-Ordners. Nenne dann 2-4 konkrete " +
  "Aufräum-Vorschläge und biete an, sie direkt umzusetzen. Rufe KEINE Tools " +
  "auf, alle Daten stehen oben. Maximal 12 Zeilen.";

const WEEKLY_PROMPT = (data: Record<string, unknown>) =>
  "Hier sind die Daten deiner gemeinsamen Woche mit dem Nutzer:\n" +
  JSON.stringify(data) +
  "\n\nSchreibe ihm einen persönlichen, warmen Wochenrückblick auf Deutsch: " +
  "Woran ihr gearbeitet habt, was geschafft wurde, was noch offen ist, und " +
  "ein Ausblick auf die neue Woche. Sprich als Jon, der die Woche miterlebt " +
  "hat. Rufe KEINE Tools auf. Maximal 12 Zeilen.";

const briefingPrompt = (data: Record<string, unknown>) =>
  "Hier sind die frisch gesammelten Daten für dein Tagesbriefing:\n" +
  JSON.stringify(data) +
  "\n\nErstelle daraus ein kurzes, persönliches Tagesbriefing auf Deutsch: " +
  "Begrüßung passend zur Uhrzeit, Wochentag und Datum, das Wetter (falls " +
  "vorhanden, sonst erwähne kurz, dass die Stadt im Zahnrad-Menü eingetragen " +
  "werden kann), heutige Erinnerungen, Wecker und geplante Automationen (nur " +
  "falls vorhanden). Falls in_abwesenheit_getan Einträge enthält, fasse sie " +
  "unter „Was ich in deiner Abwesenheit getan habe“ in 1-3 Zeilen zusammen. " +
  "Rufe KEINE Tools auf, alle Daten stehen oben. Maximal 10 kurze Zeilen.";

import { useT } from "./hooks/useT";

function LazyCurtain({ label }: { label: string }) {
  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center bg-black/50 backdrop-blur-xl">
      <div className="glass rounded-2xl px-6 py-4 text-sm text-white/80">
        {label}
      </div>
    </div>
  );
}

export default function App() {
  const { t } = useT();
  const [providers, setProviders] = useState<ProviderStatus[]>([]);
  const [provider, setProvider] = useState("nvidia");
  const [model, setModel] = useState("nvidia/nemotron-3-ultra-550b-a55b");
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [entries, setEntries] = useState<ChatEntry[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [warteschlange, setWarteschlange] = useState<{ text: string; attachments: PendingAttachment[] }[]>([]);
  const [online, setOnline] = useState(false);
  const mikrofonDa = mikrofonMoeglich();
  const [voiceOn, setVoiceOn] = useState(
    () => mikrofonDa && localStorage.getItem("jon_voice") !== "0"
  );
  const [voiceState, setVoiceState] = useState<VoiceUiState>("idle");
  const [voiceDetail, setVoiceDetail] = useState<string | undefined>();
  const [toolMode, setToolMode] = useState<ToolMode>(() => {
    const gespeichert = localStorage.getItem("jon_tool_mode");
    return gespeichert === "allow" || gespeichert === "alles" ? gespeichert : "ask";
  });
  const [approval, setApproval] = useState<ApprovalRequest | null>(null);
  const [accountsTab, setAccountsTab] = useState<
    "accounts" | "usage" | "skills" | null
  >(null);
  const [codeOpen, setCodeOpen] = useState(false);
  const [harnessOpen, setHarnessOpen] = useState(false);
  const [harnessTask, setHarnessTask] = useState<string | undefined>(undefined);
  const imChat = useMemo(() => new Set(entries.flatMap((e) => (e.cards ?? []).filter((c) => c.kind === "agenten" || c.kind === "harness").map((c) => String((c.data as { id?: string }).id ?? "")))), [entries]);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaStart, setMediaStart] = useState({mode: "transcribe", text: "", auto: false});
  const [mediaUploads, setMediaUploads] = useState<{id: string; name: string}[]>([]);
  const [codePath, setCodePath] = useState("");
  const [inboxOpen, setInboxOpen] = useState(false);
  const [humanizerOpen, setHumanizerOpen] = useState(false);
  const [downloaderOpen, setDownloaderOpen] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [showOpen, setShowOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [cleanupOpen, setCleanupOpen] = useState(false);
  const [recipeOpen, setRecipeOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [flashcardsOpen, setFlashcardsOpen] = useState(false);
  const [lehrerOpen, setLehrerOpen] = useState(false);
  const [testOffen, setTestOffen] = useState<{ id: string; datei: string } | null>(null);
  useEffect(() => {
    const oeffnen = (e: Event) => {
      const ziel = (e as CustomEvent<{ id?: string; datei?: string }>).detail || {};
      setTestOffen({ id: ziel.id || "standard", datei: ziel.datei || "" });
    };
    const code = (e: Event) => {
      const pfad = (e as CustomEvent<string>).detail;
      if (!pfad) return;
      setCodePath("");
      setCodeOpen(true);
      requestAnimationFrame(() => setCodePath(pfad));
    };
    window.addEventListener("jon:testumgebung", oeffnen);
    window.addEventListener("jon-code-oeffnen", code);
    return () => {
      window.removeEventListener("jon:testumgebung", oeffnen);
      window.removeEventListener("jon-code-oeffnen", code);
    };
  }, []);
  const [denkenOpen, setDenkenOpen] = useState(false);
  const [explainOpen, setExplainOpen] = useState(false);
  const [privateBrowserOpen, setPrivateBrowserOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState<string | null>(null);
  const [werkzeugeOpen, setWerkzeugeOpen] = useState<string | null>(null);
  const [spiele, setSpiele] = useState<Spiel[]>([]);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [verbindungen, setVerbindungen] = useState<UserSettings | null>(null);
  const verbindungenOeffnen = () => {
    void getUserSettings().then(setVerbindungen).catch(() => {});
  };
  const [searchOpen, setSearchOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [toolsQuery, setToolsQuery] = useState("");
  const [petConfigOpen, setPetConfigOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [clipboardOpen, setClipboardOpen] = useState(false);
  const [identity, setIdentity] = useState<P2PIdentity | null>(null);
  useEffect(() => {
    const neu = (e: Event) => {
      const daten = (e as CustomEvent<P2PIdentity>).detail;
      if (daten) setIdentity(daten);
    };
    window.addEventListener("jon-identitaet", neu);
    return () => window.removeEventListener("jon-identitaet", neu);
  }, []);
  useEffect(() => {
    const neuLaden = () => void getProviders().then(setProviders).catch(() => undefined);
    const waehlen = (e: Event) => {
      const wahl = (e as CustomEvent<{ provider?: string; model?: string }>).detail;
      if (!wahl?.provider || !wahl.model) return;
      setProvider(wahl.provider);
      setModel(wahl.model);
      void saveUserSettings({ provider: wahl.provider, model: wahl.model });
      neuLaden();
    };
    window.addEventListener("jon-anbieter-neu", neuLaden);
    window.addEventListener("jon-modell-waehlen", waehlen);
    return () => {
      window.removeEventListener("jon-anbieter-neu", neuLaden);
      window.removeEventListener("jon-modell-waehlen", waehlen);
    };
  }, []);
  const [profileOpen, setProfileOpen] = useState(false);
  const [firstRun, setFirstRun] = useState(false);
  const [zugangFehlt, setZugangFehlt] = useState(false);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [friendsPeer, setFriendsPeer] = useState<string | null>(null);
  const [friendRequests, setFriendRequests] = useState<P2PRequest[]>([]);
  const [requestBusy, setRequestBusy] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [unread, setUnread] = useState(0);
  const [setupOpen, setSetupOpen] = useState(false);
  const [version, setVersion] = useState("");
  const [neustartZu, setNeustartZu] = useState(false);
  const [update, setUpdate] = useState<{ latest: string; url: string } | null>(
    null
  );
  const [screenOn, setScreenOn] = useState(
    () => localStorage.getItem("jon_screen") === "1"
  );
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [mapsOpen, setMapsOpen] = useState(false);
  const [mapsIntent, setMapsIntent] = useState<JonMapsIntent | undefined>();
  const [navOpen, setNavOpen] = useState(false);
  const [deepOpen, setDeepOpen] = useState(false);
  const [deepTaskId, setDeepTaskId] = useState<string | undefined>();
  const trashListRef = useRef<string[]>([]);
  const lastScreenRef = useRef("");
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const providerRef = useRef(provider);
  const modelRef = useRef(model);
  const streamingRef = useRef(false);
  const toolModeRef = useRef(toolMode);
  const listenerRef = useRef<VoiceListener | null>(null);
  const voiceTimerRef = useRef<number | null>(null);
  const voiceHistoryRef = useRef<{ role: "user" | "assistant"; content: string }[]>(
    []
  );

  useEffect(() => {
    jonDesktop?.onExplainScreen?.(() => setExplainOpen(true));
    jonDesktop?.onOpenPrivate?.(() => setPrivateBrowserOpen(true));
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    providerRef.current = provider;
  }, [provider]);
  useEffect(() => {
    modelRef.current = model;
  }, [model]);
  useEffect(() => {
    streamingRef.current = streaming;
  }, [streaming]);
  useEffect(() => {
    toolModeRef.current = toolMode;
  }, [toolMode]);
  useEffect(() => {
    if (!toolsMenuOpen && gamesOpen === null) return;
    void getSpiele()
      .then(setSpiele)
      .catch(() => setSpiele([]));
  }, [toolsMenuOpen, gamesOpen]);

  const changeToolMode = (mode: ToolMode) => {
    setToolMode(mode);
    localStorage.setItem("jon_tool_mode", mode);
  };

  const changeModel = (p: string, m: string) => {
    setProvider(p);
    setModel(m);
    void saveUserSettings({ provider: p, model: m });
  };

  const toggleScreen = () => {
    setScreenOn((v) => {
      const next = !v;
      localStorage.setItem("jon_screen", next ? "1" : "0");
      return next;
    });
  };

  const handleApprovalEvent = (evt: StreamEvent) => {
    if (evt.status === "running" && evt.approval_id) {
      setApproval({
        id: evt.approval_id,
        name: evt.name ?? "tool",
        args: evt.args,
        summary: evt.summary,
        risiko: evt.risiko,
      });
    }
  };

  const decideApproval = async (approved: boolean) => {
    if (!approval) return;
    const id = approval.id;
    setApproval(null);
    await approveTool(id, approved);
  };

  const refreshConversations = async () => {
    setConversations(await getConversations());
  };

  useEffect(() => {
    let cancelled = false;
    const connect = async () => {
      const health = await getHealth();
      setOnline(true);
      setVersion(health.version);
      setProvider(health.default_provider);
      setModel(health.default_model);
      const provs = await getProviders();
      if (!provs.length) throw new Error("keine Provider");
      setProviders(provs);
      const saved = await getUserSettings();
      if (istTheme(saved.theme)) {
        localStorage.setItem("jon_theme", saved.theme);
        applyTheme(saved.theme);
      }
      vomServer(saved.design, saved.design_liste);
      const savedProv = provs.find(
        (p) =>
          p.provider === saved.provider &&
          (p.configured ||
            p.models.length > 0 ||
            p.provider === "ollama" ||
            p.provider === "lmstudio")
      );
      if (saved.provider && saved.model && savedProv) {
        setProvider(saved.provider);
        setModel(
          savedProv.locked ? savedProv.models[0] ?? saved.model : saved.model
        );
      } else {
        const preferred = provs.find(
          (p) => p.provider === health.default_provider && p.configured
        );
        const chosen = preferred ?? provs.find((p) => p.configured);
        if (chosen) {
          setProvider(chosen.provider);
          const model =
            chosen.provider === health.default_provider &&
            chosen.models.includes(health.default_model)
              ? health.default_model
              : chosen.models[0] ?? health.default_model;
          setModel(model);
        }
      }
      setNaturalVoice(saved.natural_voice !== false);
      await refreshConversations();
      const now = new Date();
      const today = now.toISOString().slice(0, 10);
      void (async () => {
        if (localStorage.getItem("jon_briefing") !== today) {
          localStorage.setItem("jon_briefing", today);
          await runBriefing();
        }
        if (now.getDay() === 0 && localStorage.getItem("jon_weekly") !== today && istPremium(await premiumLaden())) {
          localStorage.setItem("jon_weekly", today);
          await runDataPrompt(async () => WEEKLY_PROMPT(await getWeekly()));
        }
      })();
    };
    (async () => {
      while (!cancelled) {
        try {
          await connect();
          return;
        } catch {
          setOnline(false);
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!online) return;
    void (async () => {
      try {
        const me = await getIdentity();
        setIdentity(me);
        if (!me.name.trim()) {
          setFirstRun(true);
          setProfileOpen(true);
        }
      } catch {
      }
      try {
        const info = await checkUpdate();
        if (info.update) setUpdate({ latest: info.latest, url: info.url });
      } catch {
      }
    })();
  }, [online]);

  useEffect(() => {
    if (!online || providers.length === 0) return;
    if (!providers.some((p) => p.configured || p.models.length > 0)) {
      setSetupOpen(true);
    }
  }, [online, providers]);

  useEffect(() => {
    if (!online || !identity?.name || friendsOpen) {
      if (friendsOpen) setUnread(0);
      return;
    }
    if ("Notification" in window && Notification.permission === "default") {
      void Notification.requestPermission();
    }
    const tick = async () => {
      setUnread((await getP2PInfo()).unread);
      const news = await getChatNotifications();
      if (news.length === 0) return;
      chatPing();
      jonDesktop?.flashWindow?.();
      for (const n of news) {
        const preview =
          n.text.trim() ||
          (n.media_kind === "image"
            ? "Foto"
            : n.media_kind === "video"
              ? "Video"
              : "Datei");
        if ("Notification" in window && Notification.permission === "granted") {
          const note = new Notification(`${n.avatar} ${n.sender_name}`, {
            body: preview.slice(0, 140),
            tag: n.peer_id,
          });
          note.onclick = () => {
            jonDesktop?.focusWindow?.();
            setFriendsOpen(true);
            note.close();
          };
        }
      }
    };
    void tick();
    const timer = window.setInterval(() => void tick(), 3000);
    return () => window.clearInterval(timer);
  }, [online, identity, friendsOpen]);

  useEffect(() => {
    if (!online || !identity?.name) return;
    const tick = async () => {
      const incoming = await getRequests();
      setFriendRequests(incoming);
      if (incoming.length > 0) jonDesktop?.flashWindow?.();
    };
    void tick();
    const timer = window.setInterval(() => void tick(), 3000);
    return () => window.clearInterval(timer);
  }, [online, identity]);

  const decideRequest = async (action: "accept" | "reject" | "block") => {
    const request = friendRequests[0];
    if (!request || requestBusy) return;
    setRequestBusy(true);
    setRequestError("");
    try {
      await answerRequest(request.id, action);
      setFriendRequests((prev) => prev.filter((r) => r.id !== request.id));
      if (action === "accept") {
        setFriendsPeer(request.id);
        setFriendsOpen(true);
      }
    } catch (e) {
      setRequestError(e instanceof Error ? e.message : String(e));
    } finally {
      setRequestBusy(false);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  useEffect(() => {
    const timer = window.setInterval(async () => {
      try {
        await getHealth();
        setOnline(true);
      } catch {
        setOnline(false);
      }
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!online) return;
    let beendet = false;
    const tick = async () => {
      let frisch: JonUhr[] = [];
      try {
        frisch = (await zeitNeu()).uhren;
      } catch {
        return;
      }
      if (beendet || !frisch.length) return;
      const alle = await zeitStand().catch(() => ({ uhren: frisch }));
      const namen = frisch
        .map((u) =>
          u.art === "wecker"
            ? `Wecker für ${(u.klingelt_um ?? "").slice(11, 16)} Uhr`
            : u.art === "timer"
              ? `Timer über ${uhrDauer(u.dauer ?? 0)}`
              : "Stoppuhr"
        )
        .join(", ");
      const quelle = String(frisch[0]?.quelle ?? "");
      const woher = quelle.startsWith("telegram")
        ? " über Telegram"
        : quelle === "handy"
          ? " vom Handy"
          : "";
      const satz = `${namen}${woher} gestartet.`;
      setEntries((prev) => [
        ...prev,
        {
          id: nextId(),
          role: "assistant",
          content: satz,
          cards: karteAnhaengen([], { kind: "zeit", data: { uhren: alle.uhren } }, nextId),
        },
      ]);
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Jon — Uhr läuft", { body: namen });
      }
    };
    void tick();
    const timer = window.setInterval(() => void tick(), 5000);
    return () => {
      beendet = true;
      window.clearInterval(timer);
    };
  }, [online]);

  useEffect(() => {
    if (!online) return;
    let beendet = false;
    const tick = async () => {
      const liste = await handyMeldungenNeu().catch(() => []);
      if (beendet || !liste.length) return;
      for (const meldung of liste) {
        const wer = meldung.name || "Handy";
        const um = new Date(meldung.zeit * 1000).toLocaleTimeString("de-AT", {
          hour: "2-digit",
          minute: "2-digit",
        });
        if (meldung.art === "sos") {
          const akku =
            typeof meldung.daten.akku === "number" && meldung.daten.akku >= 0
              ? ` Akku ${meldung.daten.akku} %${meldung.daten.laedt ? " (lädt)" : ""}.`
              : "";
          const notiz = meldung.daten.text ? ` Nachricht: „${String(meldung.daten.text)}“.` : "";
          const breite = meldung.daten.lat, laenge = meldung.daten.lon;
          const punkt =
            typeof breite === "number" && typeof laenge === "number"
              ? {
                  id: `sos-${meldung.id}`,
                  name: `SOS · ${wer}`,
                  label: `SOS von ${wer} um ${um} Uhr`,
                  lat: breite,
                  lon: laenge,
                  kind: "sos",
                  category: "sos",
                  address: {},
                  bbox: null,
                  distance_m: null,
                  source: "handy",
                  extra: {},
                }
              : null;
          const ort = punkt
            ? ` Standort${typeof meldung.daten.genau === "number" && meldung.daten.genau > 0 ? ` (± ${Math.round(meldung.daten.genau)} m)` : ""} siehst du auf der Karte.`
            : "";
          jonDesktop?.flashWindow?.();
          setEntries((prev) => [
            ...prev,
            {
              id: nextId(),
              role: "assistant",
              content: `**SOS von ${wer}** um ${um} Uhr.${akku}${notiz}${ort} Bitte gleich melden. Unter Einstellungen → Geräte kannst du es als erledigt markieren.`,
              cards: punkt
                ? karteAnhaengen(
                    [],
                    {
                      kind: "maps",
                      data: {
                        aktion: "suche",
                        ort: punkt,
                        treffer: [punkt],
                        karte: { center: { lat: punkt.lat, lon: punkt.lon }, zoom: 16, marker: [punkt] },
                        text: `SOS-Standort von ${wer}`,
                      },
                    },
                    nextId
                  )
                : undefined,
            },
          ]);
          if ("Notification" in window && Notification.permission === "granted") {
            const note = new Notification(`SOS von ${wer}`, {
              body: `Ausgelöst um ${um} Uhr.${akku}${notiz}`,
              requireInteraction: true,
              tag: `sos-${meldung.id}`,
            });
            note.onclick = () => {
              jonDesktop?.focusWindow?.();
              note.close();
            };
          }
        } else if (meldung.art === "bericht") {
          setEntries((prev) => [
            ...prev,
            {
              id: nextId(),
              role: "assistant",
              content: `Der Wochenbericht für ${wer} ist da.`,
              cards: karteAnhaengen(
                [],
                {
                  kind: "wochenbericht",
                  data: { geraet: meldung.geraet ?? "", bis: String(meldung.daten.bis || "") },
                },
                nextId
              ),
            },
          ]);
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(`Wochenbericht: ${wer}`, {
              body: "Bildschirmzeit, Apps und Schritte der letzten sieben Tage.",
            });
          }
        } else if (meldung.art === "zeitanfrage") {
          const app = String(meldung.daten.name || meldung.daten.app || "eine App");
          const minuten = Number(meldung.daten.minuten) || 30;
          jonDesktop?.flashWindow?.();
          setEntries((prev) => [
            ...prev,
            {
              id: nextId(),
              role: "assistant",
              content: `**${wer}** fragt um ${um} Uhr nach ${minuten} Minuten mehr ${app}.`,
              cards: karteAnhaengen(
                [],
                {
                  kind: "zeitanfrage",
                  data: {
                    geraet: meldung.geraet ?? "",
                    meldung: meldung.id,
                    name: wer,
                    app,
                    minuten,
                    text: meldung.daten.text ? String(meldung.daten.text) : "",
                  },
                },
                nextId
              ),
            },
          ]);
          if ("Notification" in window && Notification.permission === "granted") {
            const note = new Notification(`${wer} möchte mehr Zeit`, {
              body: `${minuten} Minuten mehr ${app}${meldung.daten.text ? ` – „${String(meldung.daten.text)}“` : ""}`,
              tag: `zeit-${meldung.id}`,
            });
            note.onclick = () => {
              jonDesktop?.focusWindow?.();
              note.close();
            };
          }
        } else if (
          meldung.art === "gelesen" &&
          "Notification" in window &&
          Notification.permission === "granted"
        ) {
          new Notification("Jon — Durchsage gelesen", {
            body: `${wer} hat deine Durchsage um ${um} Uhr gelesen.`,
          });
        }
      }
    };
    void tick();
    const timer = window.setInterval(() => void tick(), 5000);
    return () => {
      beendet = true;
      window.clearInterval(timer);
    };
  }, [online]);

  useEffect(() => {
    if (!online) return;
    if ("Notification" in window && Notification.permission === "default") {
      void Notification.requestPermission();
    }
    const fire = async () => {
      const due = await getDueReminders();
      for (const r of due) {
        setEntries((prev) => [
          ...prev,
          { id: nextId(), role: "assistant", content: `Erinnerung: ${r.text}` },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Erinnerung", { body: r.text });
        }
      }
      for (const b of await beobachtungsMeldungen()) {
        const fund = b.treffer;
        setEntries((prev) => [
          ...prev,
          { id: nextId(), role: "assistant", content: `Es ist so weit: **${b.frage}**\n\n${fund?.beweis ?? ""}${fund?.quelle ? `\n\nQuelle: ${fund.quelle}` : ""}` },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Beobachtung eingetreten", { body: b.frage });
        }
      }
      const calendarDue = await getCalendarDue();
      for (const e of calendarDue) {
        setEntries((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content: `Termin jetzt: **${e.title}** (${e.time} Uhr)`,
          },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Termin", { body: `${e.title} (${e.time} Uhr)` });
        }
      }
      const reports = await getDreamReports();
      for (const t of reports) {
        setEntries((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content: `Dream Mode — „${t.task}"\n\n${t.result ?? ""}`,
          },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Dream Mode fertig", { body: t.task });
        }
      }
      const taskReports = await getTaskReports();
      for (const t of taskReports) {
        setEntries((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content: `Automation erledigt — „${t.task}"\n\n${t.last_result ?? ""}`,
          },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Automation erledigt", { body: t.task });
        }
      }
      const watchers = await getWatcherReports();
      for (const w of watchers) {
        setEntries((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content: `Datei-Wächter (${w.path})\n\n${w.last_result ?? ""}`,
          },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Datei-Wächter", { body: w.task });
        }
      }
      const capsules = await getDueCapsules();
      for (const c of capsules) {
        const written = new Date(c.created_at).toLocaleDateString("de-DE");
        const mood = c.mood ? `\n\n_(Jon damals: ${c.mood})_` : "";
        setEntries((prev) => [
          ...prev,
          {
            id: nextId(),
            role: "assistant",
            content:
              `Eine Zeitkapsel ist angekommen!\n\nDu hast sie am ${written} ` +
              `versiegelt, und ich habe sie seitdem gehütet. Hier ist sie:\n\n` +
              `„${c.text ?? ""}"${mood}`,
          },
        ]);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Jon — Zeitkapsel geöffnet", {
            body: `Deine Nachricht vom ${written} ist da.`,
          });
        }
      }
    };
    void fire();
    const timer = window.setInterval(() => void fire(), 60000);
    return () => window.clearInterval(timer);
  }, [online]);

  useEffect(() => {
    if (!online || !screenOn) return;
    let stopped = false;
    const tick = async () => {
      if (stopped || streamingRef.current) return;
      const r = await observeScreen(providerRef.current, modelRef.current);
      if (stopped) return;
      const obs = (r.observation || "").trim();
      if (obs && obs !== lastScreenRef.current) {
        lastScreenRef.current = obs;
        setEntries((prev) => [
          ...prev,
          { id: nextId(), role: "assistant", content: `${obs}` },
        ]);
      }
    };
    void tick();
    const timer = window.setInterval(() => void tick(), 30000);
    return () => {
      stopped = true;
      window.clearInterval(timer);
    };
  }, [online, screenOn]);

  const runVoiceCommand = async (text: string) => {
    if (streamingRef.current) return;
    const listener = listenerRef.current;
    listener?.setBusy(true);
    if (voiceTimerRef.current) window.clearTimeout(voiceTimerRef.current);
    setVoiceDetail(text);
    setVoiceState("processing");
    let answer = "";
    let failed = false;
    const outgoing = [
      ...voiceHistoryRef.current,
      { role: "user" as const, content: text },
    ];
    try {
      await streamChat(
        {
          messages: outgoing,
          provider: providerRef.current,
          model: modelRef.current,
          conversation_id: null,
          persist: false,
          tool_mode: toolModeRef.current,
        },
        {
          onContent: (delta) => {
            answer += delta;
          },
          onTool: handleApprovalEvent,
          onError: (message) => {
            failed = true;
            if (!answer) answer = message;
          },
        }
      );
    } catch {
      failed = true;
    }
    setApproval(null);
    if (!failed && answer) {
      voiceHistoryRef.current = [
        ...outgoing,
        { role: "assistant" as const, content: answer },
      ].slice(-12);
    }
    const snippet = answer.replace(/\s+/g, " ").trim().slice(0, 140) || undefined;
    if (!failed && answer) {
      setVoiceState("speaking");
      setVoiceDetail(snippet);
      listener?.setSpeaking(true, answer);
      await speak(answer);
      listener?.setSpeaking(false);
    }
    listener?.setBusy(false);
    setVoiceState(failed ? "error" : "done");
    setVoiceDetail(snippet);
    voiceTimerRef.current = window.setTimeout(() => {
      setVoiceDetail(undefined);
      setVoiceState(listenerRef.current ? "listening" : "idle");
    }, 8000);
  };

  useEffect(() => {
    initTts();
  }, []);

  useEffect(() => {
    const merken = () => setZugangFehlt(true);
    window.addEventListener("jon_zugang_fehlt", merken);
    return () => window.removeEventListener("jon_zugang_fehlt", merken);
  }, []);

  useEffect(() => {
    if (!online || !voiceOn || !mikrofonDa) {
      stopSpeaking();
      setVoiceState("idle");
      setVoiceDetail(undefined);
      return;
    }
    let cancelled = false;
    const listener = new VoiceListener({
      onState: (s) => {
        if (cancelled) return;
        if (s === "recording" || s === "armed") setVoiceDetail(undefined);
        setVoiceState((prev) =>
          prev === "processing" || prev === "speaking" ? prev : s
        );
      },
      onCommand: (text) => {
        void runVoiceCommand(text);
      },
      onBargeIn: () => {
        stopSpeaking();
        listenerRef.current?.setSpeaking(false);
        listenerRef.current?.setBusy(false);
        setVoiceState("listening");
      },
    });
    listenerRef.current = listener;
    listener.start().catch(() => {
      if (!cancelled) setVoiceState("idle");
    });
    return () => {
      cancelled = true;
      listenerRef.current = null;
      listener.stop();
      listener.loesen();
    };
  }, [online, voiceOn, mikrofonDa]);

  const toggleVoice = () => {
    if (!mikrofonDa) {
      setVoiceState("error");
      setVoiceDetail(MIKROFON_FEHLT);
      return;
    }
    setVoiceOn((v) => {
      const next = !v;
      localStorage.setItem("jon_voice", next ? "1" : "0");
      return next;
    });
  };

  const loadConversation = async (id: string) => {
    setActiveId(id);
    const detail = await getConversation(id);
    setProvider(detail.provider);
    setModel(detail.model);
    setEntries(
      detail.messages
        .filter((m: any) => m.role !== "system")
        .map((m: any) => ({
          id: m.id,
          role: m.role,
          content: m.content,
          reasoning: m.reasoning ?? undefined,
          cards: kartenLesen(m.karten, nextId),
        }))
    );
  };

  const startNew = () => {
    setActiveId(null);
    setEntries([]);
  };

  const [ansichtDatei, setAnsichtDatei] = useState<JonDatei | null>(null);
  const sendRef = useRef<(text: string) => void>(() => {});

  useEffect(() => {
    const senden = (e: Event) => {
      const text = String((e as CustomEvent<string>).detail || "").trim();
      if (text) sendRef.current(text);
    };
    const ansehen = (e: Event) => {
      const wert = (e as CustomEvent<JonDatei | string>).detail;
      if (!wert) return;
      if (typeof wert === "string") void dateiKarte(wert).then(setAnsichtDatei).catch(() => {});
      else setAnsichtDatei(wert);
    };
    window.addEventListener("jon-senden", senden);
    window.addEventListener("jon-datei-ansehen", ansehen);
    return () => {
      window.removeEventListener("jon-senden", senden);
      window.removeEventListener("jon-datei-ansehen", ansehen);
    };
  }, []);

  const allesSchliessen = () => {
    setHarnessOpen(false);
    setMediaOpen(false);
    setCodeOpen(false);
    setInboxOpen(false);
    setHumanizerOpen(false);
    setDownloaderOpen(false);
    setPlayerOpen(false);
    setShowOpen(false);
    setJournalOpen(false);
    setCleanupOpen(false);
    setRecipeOpen(false);
    setStudioOpen(false);
    setFlashcardsOpen(false);
    setLehrerOpen(false);
    setDenkenOpen(false);
    setExplainOpen(false);
    setPrivateBrowserOpen(false);
    setNotesOpen(false);
    setGamesOpen(null);
    setWerkzeugeOpen(null);
    setVaultOpen(false);
    setSearchOpen(false);
    setToolsMenuOpen(false);
    setPetConfigOpen(false);
    setPhoneOpen(false);
    setClipboardOpen(false);
    setProfileOpen(false);
    setFriendsOpen(false);
    setCalendarOpen(false);
    setMapsOpen(false);
    setDeepOpen(false);
    setAccountsTab(null);
    setNavOpen(false);
    setAnsichtDatei(null);
  };

  const steuern = (befehl: Steuerung) => {
    if (befehl.aktion === "schliessen") {
      const schliessen: Record<string, () => void> = {
        harness: () => setHarnessOpen(false),
        medien: () => setMediaOpen(false),
        fachteam: () => setWerkzeugeOpen(null),
        beobachten: () => setWerkzeugeOpen(null),
        support: () => setWerkzeugeOpen(null),
        werkzeuge: () => setWerkzeugeOpen(null),
        handy: () => setWerkzeugeOpen(null),
        player: () => setPlayerOpen(false),
        profil: () => setProfileOpen(false),
        minijon: () => setPetConfigOpen(false),
        verlauf: () => setNavOpen(false),
        datei: () => setAnsichtDatei(null),
        maps: () => setMapsOpen(false),
        studio: () => setStudioOpen(false),
        deep: () => setDeepOpen(false),
        code: () => setCodeOpen(false),
        kalender: () => setCalendarOpen(false),
        notizen: () => setNotesOpen(false),
        tresor: () => setVaultOpen(false),
        einstellungen: () => setToolsMenuOpen(false),
      };
      (schliessen[befehl.ziel] ?? allesSchliessen)();
      return;
    }
    if (befehl.ziel === "datei" && befehl.datei) {
      setAnsichtDatei(befehl.datei);
      return;
    }
    oberflaecheOeffnen(befehl.ziel);
  };

  const removeConversation = async (id: string) => {
    await deleteConversation(id);
    if (id === activeId) startNew();
    await refreshConversations();
  };

  const runDataPrompt = async (
    build: () => Promise<string>,
    userLabel?: string
  ) => {
    if (streamingRef.current) return;
    const assistantEntry: ChatEntry = {
      id: nextId(),
      role: "assistant",
      content: "",
      streaming: true,
      tools: [],
    };
    setEntries((prev) =>
      userLabel
        ? [
            ...prev,
            { id: nextId(), role: "user", content: userLabel },
            assistantEntry,
          ]
        : [...prev, assistantEntry]
    );
    setStreaming(true);
    let prompt: string;
    try {
      prompt = await build();
    } catch (e) {
      setEntries((prev) =>
        prev.map((en) =>
          en.id === assistantEntry.id
            ? {
                ...en,
                content: `[Fehler] ${e instanceof Error ? e.message : String(e)}`,
                streaming: false,
              }
            : en
        )
      );
      setStreaming(false);
      return;
    }
    await streamChat(
      {
        messages: [{ role: "user", content: prompt }],
        provider: providerRef.current,
        model: modelRef.current,
        conversation_id: null,
        persist: false,
        tool_mode: toolModeRef.current,
      },
      {
        onTool: (evt) => {
          handleApprovalEvent(evt);
          if (evt.steuerung) steuern(evt.steuerung);
          else if (evt.oeffne) oberflaecheOeffnen(evt.oeffne);
          setEntries((prev) =>
            prev.map((e) => {
              if (e.id !== assistantEntry.id) return e;
              const tools = schrittAnwenden(e.tools, evt);
              const cards = karteAnhaengen(e.cards, evt.card, nextId);
              return { ...e, tools, cards };
            })
          );
        },
        onContent: (delta) =>
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id
                ? { ...e, content: e.content + delta }
                : e
            )
          ),
        onError: (message) => {
          setApproval(null);
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id
                ? { ...e, content: (e.content ? e.content + "\n\n" : "") + `[Fehler] ${message}`, streaming: false }
                : e
            )
          );
        },
        onDone: () => {
          setApproval(null);
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id ? { ...e, streaming: false } : e
            )
          );
          setStreaming(false);
        },
      }
    );
  };

  const runBriefing = () =>
    runDataPrompt(async () => {
      try {
        return briefingPrompt(await getBriefing());
      } catch {
        return BRIEFING_PROMPT;
      }
    });

  const oberflaecheOeffnen = (ziel: string) => {
    const aktionen: Record<string, () => void> = {
      denken: () => setDenkenOpen(true),
      aufgaben: () => setDenkenOpen(true),
      werkzeuge: () => setWerkzeugeOpen(""),
      suche: () => setSearchOpen(true),
      notizen: () => setNotesOpen(true),
      tagebuch: () => setJournalOpen(true),
      tresor: () => setVaultOpen(true),
      kalender: () => setCalendarOpen(true),
      inbox: () => setInboxOpen(true),
      maps: () => setMapsOpen(true),
      studio: () => setStudioOpen(true),
      deep: () => setDeepOpen(true),
      code: () => setCodeOpen(true),
      humanize: () => setHumanizerOpen(true),
      download: () => setDownloaderOpen(true),
      privat: () => setPrivateBrowserOpen(true),
      zwischenablage: () => setClipboardOpen(true),
      aufraeumen: () => setCleanupOpen(true),
      kochen: () => setRecipeOpen(true),
      lernen: () => setFlashcardsOpen(true),
      lehrer: () => setLehrerOpen(true),
      testumgebung: () => setTestOffen({ id: "standard", datei: "" }),
      erklaer: () => setExplainOpen(true),
      telefon: () => setPhoneOpen(true),
      handy: () => setWerkzeugeOpen("handy"),
      spiele: () => setGamesOpen(""),
      abendshow: () => setShowOpen(true),
      freunde: () => setFriendsOpen(true),
      konten: () => setAccountsTab("accounts"),
      nutzung: () => setAccountsTab("usage"),
      skills: () => setAccountsTab("skills"),
      einstellungen: () => setToolsMenuOpen(true),
      diagnose: () => setAccountsTab("accounts"),
      harness: () => setHarnessOpen(true),
      medien: () => setMediaOpen(true),
      fachteam: () => setWerkzeugeOpen("agents"),
      beobachten: () => setWerkzeugeOpen("beobachten"),
      support: () => setWerkzeugeOpen("support"),
      player: () => setPlayerOpen(true),
      premium: () => window.dispatchEvent(new CustomEvent("jon-premium-oeffnen")),
      profil: () => setProfileOpen(true),
      minijon: () => setPetConfigOpen(true),
      verlauf: () => setNavOpen(true),
      neuer_chat: () => startNew(),
      datei: () => {},
      alles_schliessen: () => allesSchliessen(),
    };
    aktionen[ziel]?.();
  };

  const runSlashJob = async (
    commandText: string,
    placeholder: string,
    job: () => Promise<string>
  ) => {
    const userEntry: ChatEntry = {
      id: nextId(),
      role: "user",
      content: commandText,
    };
    const assistantEntry: ChatEntry = {
      id: nextId(),
      role: "assistant",
      content: placeholder,
      streaming: true,
    };
    setEntries((prev) => [...prev, userEntry, assistantEntry]);
    setStreaming(true);
    let result = "";
    try {
      result = await job();
    } catch (e) {
      result = `[Fehler] ${e instanceof Error ? e.message : String(e)}`;
    }
    setEntries((prev) =>
      prev.map((en) =>
        en.id === assistantEntry.id
          ? { ...en, content: result, streaming: false }
          : en
      )
    );
    setStreaming(false);
  };

  const exportChat = () => {
    if (entries.length === 0) return;
    const md = entries
      .filter((e) => e.content.trim() !== "")
      .map((e) => `**${e.role === "user" ? "Du" : "Jon"}:**\n\n${e.content.trim()}`)
      .join("\n\n---\n\n");
    const blob = new Blob([`# Jon — Unterhaltung\n\n${md}\n`], {
      type: "text/markdown;charset=utf-8",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `jon-chat-${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const runBefehl = async (befehlText: string) => {
    const userEntry: ChatEntry = { id: nextId(), role: "user", content: befehlText };
    const assistantEntry: ChatEntry = { id: nextId(), role: "assistant", content: "", streaming: true };
    setEntries((prev) => [...prev, userEntry, assistantEntry]);
    setStreaming(true);
    let inhalt = "";
    const karten: ChatCard[] = [];
    try {
      const antwort = await appBefehl(befehlText);
      inhalt = (antwort.text || "Erledigt.").replace(/\*\*(.+?)\*\*/g, "$1");
      if (antwort.video?.pfad) {
        const karte = await dateiKarte(antwort.video.pfad).catch(() => null);
        if (karte) karten.push({ id: nextId(), kind: "datei", data: { dateien: [karte] } });
      }
      if (antwort.bild_pfad) karten.push({ id: nextId(), kind: "webbild", data: { titel: "Bildschirm", bilder: [{ pfad: antwort.bild_pfad, titel: "Bildschirm" }] } });
    } catch (e) {
      inhalt = `[Fehler] ${e instanceof Error ? e.message : String(e)}`;
    }
    setEntries((prev) => prev.map((en) => (en.id === assistantEntry.id ? { ...en, content: inhalt, cards: karten.length ? karten : undefined, streaming: false } : en)));
    setStreaming(false);
  };

  const telegramBefehl = async (roh: string): Promise<boolean> => {
    const sauber = roh.trim();
    const [kopf, ...rest] = sauber.split(/\s+/);
    const befehl = kopf.toLowerCase().split("@")[0];
    const argument = rest.join(" ").trim();
    if (befehl === "/reset" || befehl === "/neu") {
      startNew();
      return true;
    }
    if (befehl === "/stopp" || befehl === "/stop") {
      stop();
      void runBefehl(sauber);
      return true;
    }
    if (befehl === "/stimme" || befehl === "/voice" || befehl === "/endstimme") {
      const an = befehl !== "/endstimme";
      vorlesenSetzen(an);
      if (!an) stopSpeaking();
      void runSlashJob(sauber, "", async () => (an ? "Ich lese dir meine Antworten ab jetzt vor." : "Okay, nur noch Text."));
      return true;
    }
    if (befehl === "/modell" || befehl === "/model" || befehl === "/ki" || befehl === "/anbieter" || befehl === "/provider") {
      const anbieterSuche = befehl === "/anbieter" || befehl === "/provider";
      const suche = argument.toLowerCase();
      if (!suche) {
        const zeilen = providers.filter((p) => p.configured).map((p) => `- **${p.label || p.provider}**${p.provider === provider ? ` · aktiv: ${model}` : ""}`);
        void runSlashJob(sauber, "", async () => [`**Aktiv:** ${provider} · ${model}`, "", ...zeilen, "", "Wechseln: /anbieter ollama oder /modell gemma"].join("\n"));
        return true;
      }
      for (const p of providers) {
        const passendAnbieter = p.provider.toLowerCase().startsWith(suche) || String(p.label || "").toLowerCase().includes(suche);
        const treffer = anbieterSuche ? (passendAnbieter ? p.models[0] || "" : null) : p.models.find((m) => m.toLowerCase().includes(suche)) ?? null;
        if (treffer !== null && (anbieterSuche || treffer)) {
          changeModel(p.provider, treffer || model);
          void runSlashJob(sauber, "", async () => `Gewechselt zu **${p.label || p.provider}**${treffer ? ` · ${treffer.split("/").pop()}` : ""}.`);
          return true;
        }
      }
      void runSlashJob(sauber, "", async () => `Das finde ich nicht: ${argument}. Tippe ${anbieterSuche ? "/anbieter" : "/modell"} ohne Namen, dann siehst du alle.`);
      return true;
    }
    const backend = ["/video", "/live", "/livebild", "/livestop", "/bildschirme", "/monitore", "/ja", "/nein", "/telegram", "/lernstatus", "/lernstop", "/lernweiter", "/projekte", "/projekt", "/harness", "/hneu", "/code", "/aufgaben", "/hstatus", "/hstop", "/diff", "/erlauben", "/ablehnen", "/hhelp", "/befehle", "/hilfe"];
    if (backend.includes(befehl) || (befehl === "/lernen" && argument)) {
      void runBefehl(sauber);
      return true;
    }
    return false;
  };

  const send = async (text: string, attachments: PendingAttachment[] = []) => {
    if (!attachments.length && text.trim().startsWith("/") && (await telegramBefehl(text))) return;
    let forceTool = "";
    for (const entry of FORCE_COMMANDS) {
      const hit = text.trim().match(entry.pattern);
      if (hit) {
        forceTool = entry.tool;
        text = hit[2].trim();
        break;
      }
    }
    const command = text.trim().toLowerCase();
    if (/^\/(transkript|transcribe|stt|podcast|tts|audio)(\s|$)/i.test(command) || (attachments.some(item => item.mediaId) && /transkrib|transkript|verschrift|in text/i.test(text))) {
      setMediaUploads(attachments.filter(item => item.mediaId).map(item => ({id: item.mediaId!, name: item.name})));
      const speech = /^\/(podcast|tts|audio)(\s|$)/i.test(command);
      const script = speech ? text.replace(/^\/\S+\s*/, "") : "";
      setMediaStart({mode: speech ? "speech" : "transcribe", text: script, auto: speech ? !!script.trim() : attachments.some(item => item.mediaId)});
      setMediaOpen(true);
      return;
    }
    if (!forceTool && /https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//i.test(text)) forceTool = "youtube_transkript";
    if (command === "/usage" || command === "/nutzung") {
      setAccountsTab("usage");
      return;
    }
    if (command === "/clipboard" || command === "/zwischenablage") {
      setClipboardOpen(true);
      return;
    }
    if (command === "/human" || command === "/humanize") {
      setHumanizerOpen(true);
      return;
    }
    if (command === "/download" || command === "/dl") {
      setDownloaderOpen(true);
      return;
    }
    if (command === "/privat" || command === "/private" || command === "/inkognito") {
      setPrivateBrowserOpen(true);
      return;
    }
    if (command === "/show" || command === "/abendshow") {
      setShowOpen(true);
      return;
    }
    if (command === "/spiel" || command === "/blockwelt" || command === "/game") {
      setGamesOpen("blockwelt");
      return;
    }
    if (
      command === "/spiele" ||
      command === "/games" ||
      command === "/echo" ||
      command === "/aetheria" ||
      command === "/harmonie"
    ) {
      setGamesOpen(
        command === "/spiele" || command === "/games" ? "" : command.slice(1)
      );
      return;
    }
    if (
      command === "/maps" ||
      command === "/karte" ||
      command === "/karten" ||
      command === "/navigation"
    ) {
      setMapsIntent(undefined);
      setMapsOpen(true);
      return;
    }
    if (
      command === "/bild" ||
      command === "/bilder" ||
      command === "/foto" ||
      command === "/studio"
    ) {
      setStudioOpen(true);
      return;
    }
    if (
      command === "/lerne" ||
      command === "/deep" ||
      command === "/deeplearning" ||
      command === "/research" ||
      command === "/forschung"
    ) {
      setDeepTaskId(undefined);
      setDeepOpen(true);
      return;
    }
    if (command === "/werkzeuge" || command === "/tools") {
      setWerkzeugeOpen("");
      return;
    }
    if (command === "/verbindungen" || command === "/telegram") {
      verbindungenOeffnen();
      return;
    }
    if (
      command === "/handy" ||
      command === "/android" ||
      command === "/geraete" ||
      command === "/geräte"
    ) {
      setWerkzeugeOpen("handy");
      return;
    }
    if (command === "/tagebuch" || command === "/journal") {
      setJournalOpen(true);
      return;
    }
    if (command === "/aufraeumen" || command === "/cleanup") {
      setCleanupOpen(true);
      return;
    }
    if (
      command === "/denken" ||
      command === "/ziele" ||
      command === "/kopf"
    ) {
      setDenkenOpen(true);
      return;
    }
    if (command === "/kochen" || command === "/rezept") {
      setRecipeOpen(true);
      return;
    }
    if (command === "/lehrer" || command === "/lernkurs" || command === "/nachhilfe" || command === "/tutor") {
      setLehrerOpen(true);
      return;
    }
    if (command === "/test" || command === "/testumgebung" || command === "/sandbox" || command === "/vm") {
      setTestOffen({ id: "standard", datei: "" });
      return;
    }
    if (command === "/lernen" || command === "/karten" || command === "/quiz") {
      setFlashcardsOpen(true);
      return;
    }
    if (command === "/erklaer" || command === "/erklaere" || command === "/screen") {
      setExplainOpen(true);
      return;
    }
    if (
      command === "/telefon" ||
      command === "/anruf" ||
      command === "/anrufe" ||
      command === "/phone"
    ) {
      setPhoneOpen(true);
      return;
    }
    if (command === "/notizen" || command === "/notes") {
      setNotesOpen(true);
      return;
    }
    if (command === "/tresor" || command === "/vault" || command === "/passwort") {
      setVaultOpen(true);
      return;
    }
    if (command === "/suche" || command === "/search" || command === "/find") {
      setSearchOpen(true);
      return;
    }
    if (command === "/check" || command === "/pc") {
      void runDataPrompt(
        async () => CHECK_PROMPT(await getHealthCheck()),
        text
      );
      return;
    }
    if (command === "/woche" || command === "/weekly" || command === "/week") {
      void runDataPrompt(async () => WEEKLY_PROMPT(await getWeekly()), text);
      return;
    }
    if (command === "/tasks" || command === "/automationen") {
      void runSlashJob(text, "Lade Automationen …", async () => {
        const tasks = await getTasks();
        if (!tasks.length)
          return "Keine Automationen geplant. Sag mir einfach: „Räum jeden Tag um 18 Uhr meinen Downloads-Ordner auf“ — ich erledige das dann wirklich.";
        return (
          "**Deine Automationen:**\n\n" +
          tasks
            .map(
              (t) =>
                `- **${t.time}** · ${t.repeat} · ${t.task}${
                  t.active ? "" : " _(inaktiv)_"
                }${t.last_run_at ? `\n  Zuletzt: ${new Date(t.last_run_at).toLocaleString("de-DE")}` : ""}`
            )
            .join("\n")
        );
      });
      return;
    }
    if (command === "/konten" || command === "/accounts" || command === "/login") {
      setAccountsTab("accounts");
      return;
    }
    if (command === "/skills") {
      setAccountsTab("skills");
      return;
    }
    if (command === "/briefing") {
      void runBriefing();
      return;
    }
    if (command === "/meeting" || command === "/mitschrift") {
      const st = await meetingStatus();
      if (st.running) {
        void runSlashJob(text, "Beende Mitschrift und fasse zusammen …", async () => {
          const r = await meetingStop();
          if (r.error) return `Das ging nicht: ${r.error}`;
          const todos =
            r.todos && r.todos.length
              ? "\n\n**In den Kalender eingetragen:**\n" +
                r.todos.map((t: string) => `- ${t}`).join("\n")
              : "";
          return `**Meeting-Zusammenfassung**\n\n${r.zusammenfassung || "—"}${todos}`;
        });
      } else {
        const r = await meetingStart();
        if (r.error) {
          setEntries((prev) => [
            ...prev,
            { id: nextId(), role: "user", content: text },
            { id: nextId(), role: "assistant", content: `Das ging nicht: ${r.error}` },
          ]);
        } else {
          setEntries((prev) => [
            ...prev,
            { id: nextId(), role: "user", content: text },
            {
              id: nextId(),
              role: "assistant",
              content: `Mitschrift läuft (Mikro: ${r.mikrofon}). Ich höre System-Ton und dein Mikrofon mit. Schreib nochmal \`/meeting\`, um zu stoppen und eine Zusammenfassung mit To-dos zu bekommen.`,
            },
          ]);
        }
      }
      return;
    }
    if (command === "/fokus" || command === "/focus" || command === "/stats") {
      void runSlashJob(text, "Werte deine App-Zeiten aus …", async () => {
        const r = await getAppUsage(7);
        if (!r.apps.length)
          return "Noch keine App-Zeiten erfasst. Aktiviere „App-Nutzung erfassen“ im Zahnrad-Menü — dann sehe ich, wo deine Zeit hingeht (alles bleibt lokal).";
        const max = r.apps[0].minuten || 1;
        const fmt = (m: number) =>
          m >= 60 ? `${Math.floor(m / 60)} h ${Math.round(m % 60)} min` : `${Math.round(m)} min`;
        const bars = r.apps
          .map((a) => {
            const filled = Math.max(1, Math.round((a.minuten / max) * 16));
            return `\`${"█".repeat(filled)}${"░".repeat(16 - filled)}\` **${a.app}** · ${fmt(a.minuten)}`;
          })
          .join("\n");
        return (
          `**Deine App-Zeiten (letzte 7 Tage)**\n\nGesamt: ${fmt(r.gesamt_minuten)}\n\n${bars}\n\n` +
          "_Nur lokal erfasst. Abschaltbar im Zahnrad-Menü._"
        );
      });
      return;
    }
    if (command === "/kalender" || command === "/calendar") {
      void runSlashJob(text, "Lade Kalender …", async () => {
        const events = await getCalendar("", 7);
        if (!events.length)
          return "Die nächsten 7 Tage sind frei. öffnet den Kalender — oder sag mir einfach: „Trag Freitag 15 Uhr Zahnarzt ein.“";
        const byDay = new Map<string, typeof events>();
        for (const e of events) {
          const list = byDay.get(e.datum) ?? [];
          list.push(e);
          byDay.set(e.datum, list);
        }
        const icons: Record<string, string> = {
          jon: "Jon",
          automation: "Automation",
          erinnerung: "Erinnerung",
          ics: "Kalender",
        };
        return (
          "**Deine nächsten 7 Tage:**\n\n" +
          [...byDay.entries()]
            .map(
              ([day, list]) =>
                `**${new Date(day).toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "2-digit" })}**\n` +
                list
                  .map(
                    (e) =>
                      `- ${e.zeit ? `${e.zeit} · ` : ""}${e.erledigt ? `~~${e.titel}~~` : e.titel}${icons[e.quelle] ? ` _(${icons[e.quelle]})_` : ""}`
                  )
                  .join("\n")
            )
            .join("\n\n")
        );
      });
      return;
    }
    if (command === "/undo") {
      void runSlashJob(text, "Stelle wieder her …", async () => {
        const r = await undoTrash();
        return r.error
          ? `Das ging nicht: ${r.error}`
          : `Wiederhergestellt: \`${r.restored}\``;
      });
      return;
    }
    if (command === "/papierkorb" || command === "/trash") {
      void runSlashJob(text, "Lade Papierkorb …", async () => {
        const items = await getTrash();
        trashListRef.current = items.map((e) => e.id);
        if (!items.length)
          return "Der Papierkorb ist leer. Gelöschte, überschriebene und verschobene Dateien landen hier und bleiben 30 Tage erhalten.";
        return (
          "**Papierkorb** (wird nach 30 Tagen geleert):\n\n" +
          items
            .slice(0, 20)
            .map(
              (e, i) =>
                `${i + 1}. **${e.name || "?"}** · ${e.action} · ${(e.deleted_at ?? "").replace("T", " ")}\n   \`${e.original}\``
            )
            .join("\n") +
          "\n\nWiederherstellen: `/restore <Nummer>` — oder `/undo` für die letzte Aktion."
        );
      });
      return;
    }
    if (command === "/export") {
      exportChat();
      return;
    }
    if (command === "/update") {
      const id = Date.now().toString();
      setEntries((prev) => [
        ...prev,
        { id: `u-${id}`, role: "user", content: text },
        { id: `s-${id}`, role: "assistant", content: t("update_progress") },
      ]);
      const appendTo = (extra: string) =>
        setEntries((prev) =>
          prev.map((e) =>
            e.id === `s-${id}` ? { ...e, content: e.content + extra } : e
          )
        );
      try {
        const res = await fetch(`${BASE}/update`, { method: "POST" });
        if (res.status === 405 || res.status === 404) {
          appendTo(
            "\nDein Backend läuft noch mit einer älteren Version und kennt " +
              "das Update noch nicht.\nStarte Jon einmal neu (start-jon.bat) — " +
              "danach funktioniert /update.\nAuf dem Raspberry Pi: `sudo " +
              "systemctl restart jon`."
          );
          return;
        }
        if (!res.ok || !res.body) {
          const detail = await res.text().catch(() => "");
          throw new Error(detail || `HTTP ${res.status}`);
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let collected = "";
        let pending = "";
        const flush = (final: boolean) => {
          const parts = pending.split("\n");
          pending = final ? "" : (parts.pop() ?? "");
          const shown = parts.filter((l) => !l.startsWith("INSTALLER "));
          if (shown.length) appendTo(shown.join("\n") + "\n");
        };
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          collected += chunk;
          pending += chunk;
          flush(false);
        }
        if (pending) flush(true);
        const installer = collected.match(/^INSTALLER (.+)$/m);
        if (installer) {
          const api = window.jon;
          if (!api?.installUpdate) {
            appendTo(
              `\nStarte das Installationsprogramm selbst: ${installer[1].trim()}\n`
            );
            return;
          }
          const result = await api.installUpdate(installer[1].trim());
          if (!result?.ok) {
            appendTo(`\n${result?.error ?? "Installation nicht gestartet."}\n`);
          }
        }
      } catch (err) {
        appendTo(
          `\nFehler: ${err instanceof Error ? err.message : String(err)}`
        );
      }
      return;
    }
    const arg = text.trim().slice(text.trim().indexOf(" ") + 1).trim();
    if (command.startsWith("/restore") || command.startsWith("/wiederherstellen")) {
      void runSlashJob(text, "Stelle wieder her …", async () => {
        const nr = parseInt(arg, 10);
        const id = trashListRef.current[nr - 1];
        if (!id)
          return "Nutzung: erst `/papierkorb` anzeigen, dann `/restore <Nummer>`.";
        const r = await restoreTrash(id);
        return r.error
          ? `Das ging nicht: ${r.error}`
          : `Wiederhergestellt: \`${r.restored}\``;
      });
      return;
    }
    if (command.startsWith("/log")) {
      void runSlashJob(text, "Lade Aktionsprotokoll …", async () => {
        const known = ["app", "mini-jon", "telegram", "automation", "watcher"];
        let source = "";
        let day = "";
        if (command !== "/log") {
          for (const part of arg.split(/\s+/)) {
            const val = part.toLowerCase();
            if (known.includes(val)) source = val;
            else if (val === "mini" || val === "emil") source = "mini-jon";
            else if (val) day = val;
          }
        }
        const actions = await getActions(source, day, 30);
        if (!actions.length)
          return source || day
            ? "Keine Aktionen im Protokoll für diesen Filter."
            : "Das Aktionsprotokoll ist noch leer.";
        const icons: Record<string, string> = {
          app: "App",
          "mini-jon": "Mini Jon",
          telegram: "Telegram",
          automation: "Automation",
          watcher: "Wächter",
        };
        return (
          "**Aktionsprotokoll** (neueste zuerst):\n\n" +
          actions
            .map(
              (a) =>
                `- ${a.ok ? "✓" : "✕"} ${icons[a.source] ?? a.source} · \`${a.tool}\` · ${a.created_at.replace("T", " ").slice(0, 16)}${a.args ? `\n  ${a.args.slice(0, 110)}` : ""}`
            )
            .join("\n") +
          "\n\nFilter: `/log telegram`, `/log automation heute`, `/log gestern`"
        );
      });
      return;
    }
    if (command.startsWith("/webcam") || command.startsWith("/kamera")) {
      void runSlashJob(text, "Jon schaut durch die Webcam …", async () => {
        const question =
          command === "/webcam" || command === "/kamera" ? "" : arg;
        const r = await observeWebcam(question);
        if (r.error) return `Das hat nicht geklappt: ${r.error}`;
        return `${r.beschreibung ?? ""}`;
      });
      return;
    }
    if (command.startsWith("/team")) {
      void runSlashJob(text, "KI-Team berät …", async () => {
        if (!arg || command === "/team") return "Nutzung: /team <Frage oder Thema>";
        const r = await runTeam(arg, providerRef.current, modelRef.current);
        const voices = r.voices
          .map((v) => `${v.emoji} **${v.role} (${v.name}):** ${v.text}`)
          .join("\n\n");
        return `${voices}\n\n---\n\n**Jons Empfehlung:**\n\n${r.recommendation}`;
      });
      return;
    }
    if (command.startsWith("/simulate") || command.startsWith("/simuliere")) {
      void runSlashJob(text, "Jon simuliert …", async () => {
        if (!arg || command === "/simulate" || command === "/simuliere")
          return "Nutzung: /simulate <Was wäre wenn …>";
        const r = await runSimulation(arg, providerRef.current, modelRef.current);
        return r.result;
      });
      return;
    }
    if (command === "/snapshots" || command === "/zeitreise") {
      void runSlashJob(text, "Lade Snapshots …", async () => {
        const snaps = await listSnapshots();
        if (!snaps.length)
          return "Noch keine Snapshots. Erstelle einen mit `/snapshot <Name>` oder bitte Jon darum.";
        return (
          "**Deine Zeitreise-Snapshots:**\n\n" +
          snaps
            .map(
              (s) =>
                `- **${s.label}** · ${new Date(s.created_at).toLocaleString(
                  "de-DE"
                )}${s.files ? ` · ${s.files} Dateien` : ""}${
                  s.note ? `\n  ${s.note}` : ""
                }`
            )
            .join("\n")
        );
      });
      return;
    }
    if (command.startsWith("/snapshot")) {
      void runSlashJob(text, "Speichere Snapshot …", async () => {
        const label = arg || `Snapshot ${new Date().toLocaleString("de-DE")}`;
        const s = await createSnapshot(label);
        return `Snapshot **${s.label}** gespeichert. Mit \`/snapshots\` siehst du alle.`;
      });
      return;
    }
    if (command === "/dreams" || command === "/traeume") {
      void runSlashJob(text, "Jon arbeitet an deinen Dream-Aufgaben …", async () => {
        const r = await runDreams();
        if (!r.started) return "Es gibt gerade keine offenen Dream-Aufgaben.";
        const reports = await getDreamReports();
        if (!reports.length) return "Fertig, aber es gab nichts zu berichten.";
        return (
          "**Ergebnisse aus dem Dream Mode:**\n\n" +
          reports.map((t) => `**${t.task}**\n\n${t.result}`).join("\n\n---\n\n")
        );
      });
      return;
    }
    if (command.startsWith("/dream") || command.startsWith("/traum")) {
      void runSlashJob(text, "Lege Dream-Aufgabe an …", async () => {
        if (!arg) return "Nutzung: /dream <Aufgabe, die Jon im Hintergrund erledigen soll>";
        await addDream(arg);
        return `Notiert. Ich arbeite daran, wenn du weg bist – oder starte es sofort mit \`/dreams\`.`;
      });
      return;
    }
    const attachmentText = attachments.length
      ? attachments
          .map(
            (a) =>
              `[Anhang „${a.name}" (${a.kind === "image" ? "Bildbeschreibung" : a.kind})]\n${a.content ?? ""}`
              + (a.pfad ? `
Diese Datei liegt auf dem PC unter: ${a.pfad}` : "")
          )
          .join("\n\n")
      : undefined;
    const userEntry: ChatEntry = {
      id: nextId(),
      role: "user",
      content: text,
      attachments: attachments.map((a) => ({ name: a.name, kind: a.kind, pfad: a.pfad })),
      attachmentText,
    };
    const assistantEntry: ChatEntry = {
      id: nextId(),
      role: "assistant",
      content: "",
      streaming: true,
      tools: [],
    };
    const history = [...entries, userEntry];
    setEntries([...history, assistantEntry]);
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const messages = history
      .filter(
        (e) =>
          e.content.trim() !== "" ||
          (e.tools?.length ?? 0) > 0 ||
          !!e.attachmentText
      )
      .map((e) => {
        let content =
          e.content.trim() !== ""
            ? e.content
            : (e.tools?.length ?? 0) > 0
              ? `[Bereits erledigt: ${(e.tools ?? [])
                  .map((t) => t.summary ?? t.name)
                  .join("; ")}]`
              : "";
        if (e.attachmentText)
          content = content
            ? `${content}\n\n${e.attachmentText}`
            : e.attachmentText;
        return { role: e.role, content };
      });

    let convId = activeId;
    let gesagt = "";

    await streamChat(
      {
        messages,
        provider,
        model,
        conversation_id: activeId,
        tool_mode: toolMode,
        force_tool: forceTool,
      },
      {
        onMeta: (e) => {
          if (e.conversation_id) convId = e.conversation_id;
        },
        onReasoning: (delta) =>
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id
                ? { ...e, reasoning: (e.reasoning ?? "") + delta }
                : e
            )
          ),
        onTool: (evt) => {
          handleApprovalEvent(evt);
          if (evt.steuerung) steuern(evt.steuerung);
          else if (evt.oeffne) oberflaecheOeffnen(evt.oeffne);
          setEntries((prev) =>
            prev.map((e) => {
              if (e.id !== assistantEntry.id) return e;
              const tools = schrittAnwenden(e.tools, evt);
              const cards = karteAnhaengen(e.cards, evt.card, nextId);
              return { ...e, tools, cards };
            })
          );
        },
        onContent: (delta) => {
          gesagt += delta;
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id
                ? { ...e, content: e.content + delta }
                : e
            )
          );
        },
        onError: (message) => {
          setApproval(null);
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id
                ? { ...e, content: (e.content ? e.content + "\n\n" : "") + `[Fehler] ${message}`, streaming: false }
                : e
            )
          );
        },
        onDone: async () => {
          setApproval(null);
          if (vorlesenAn() && gesagt.trim()) void speak(gesagt);
          setEntries((prev) =>
            prev.map((e) =>
              e.id === assistantEntry.id ? { ...e, streaming: false } : e
            )
          );
          setStreaming(false);
          const neu = !!convId && convId !== activeId;
          if (neu) setActiveId(convId);
          await refreshConversations();
          if (neu && convId)
            void unterhaltungBenennen(convId).then((r) => {
              if (r?.geaendert) void refreshConversations();
            });
        },
      },
      controller.signal
    );
  };

  const stop = () => {
    abortRef.current?.abort();
    setStreaming(false);
    setApproval(null);
    setEntries((prev) =>
      prev.map((e) => (e.streaming ? { ...e, streaming: false } : e))
    );
  };

  const schlangeSenden = useRef(send);
  schlangeSenden.current = send;
  const schlangeLaeuft = useRef(false);
  const [schlangeTakt, setSchlangeTakt] = useState(0);
  useEffect(() => {
    if (streaming || !online || !warteschlange.length || schlangeLaeuft.current) return;
    const [naechster, ...rest] = warteschlange;
    schlangeLaeuft.current = true;
    setWarteschlange(rest);
    void schlangeSenden.current(naechster.text, naechster.attachments).finally(() => {
      schlangeLaeuft.current = false;
      setSchlangeTakt((takt) => takt + 1);
    });
  }, [streaming, online, warteschlange, schlangeTakt]);

  const btwStand = useRef({ entries, streaming });
  btwStand.current = { entries, streaming };
  useEffect(
    () =>
      btwKontextAnmelden(() => {
        const { entries: liste, streaming: laeuft } = btwStand.current;
        const letzteFrage = [...liste].reverse().find((e) => e.role === "user");
        return {
          quelle: "chat",
          arbeitet: laeuft,
          verlauf: liste.filter((e) => e.content && !e.streaming).slice(-12).map((e) => ({ role: e.role, content: e.content })),
          nebenbei: laeuft && letzteFrage ? `Jon beantwortet gerade: ${letzteFrage.content}` : "",
          nachauftrag: (text: string) => setWarteschlange((alt) => [...alt, { text, attachments: [] }]),
        };
      }),
    []
  );

  return (
    <div className="flex flex-col h-screen h-[100dvh]">
      <TitleBar />
      <div className="flex flex-1 min-h-0">
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          version={version}
          onSelect={loadConversation}
          onNew={startNew}
          onDelete={removeConversation}
          open={navOpen}
          onClose={() => setNavOpen(false)}
        />
        <main className="flex-1 flex flex-col min-w-0">
          <div className="flex items-center justify-between gap-2 px-3 md:px-6 h-14 border-b border-white/10">
            <button
              onClick={() => setNavOpen(true)}
              aria-label="Unterhaltungen öffnen"
              className="md:hidden flex items-center justify-center w-10 h-10 shrink-0 rounded-xl border border-white/10 bg-white/5 text-white/70"
            >
              ☰
            </button>
            <div className="min-w-0 flex-1">
              <ModelPicker
                providers={providers}
                provider={provider}
                model={model}
                onChange={changeModel}
              />
            </div>
            <div className="flex items-center gap-2 md:gap-3 text-xs shrink-0 [&>*]:shrink-0">
              {jonDesktop?.togglePet && (
                <div className="flex items-center rounded-full border border-gold/30 bg-gold/10 text-gold/90 overflow-hidden">
                  <button
                    onClick={() => jonDesktop.togglePet?.()}
                    title="Mini Jon auf dem Bildschirm ein/aus (Strg+Alt+K)"
                    className="flex items-center gap-1.5 pl-2.5 pr-2 h-7 hover:bg-gold/20 transition-colors"
                  >
                    <span className="text-[13px] leading-none"><Symbol zeichen="🙂" /></span>
                    <span className="text-[11px] font-medium">{t("header_mini_jon")}</span>
                  </button>
                  <button
                    onClick={() => setPetConfigOpen(true)}
                    title="Mini Jon anpassen"
                    className="flex items-center justify-center w-7 h-7 border-l border-gold/30 hover:bg-gold/20 transition-colors"
                  >
                    <span className="text-[12px] leading-none"><Symbol zeichen="🎨" /></span>
                  </button>
                </div>
              )}
              <div className="relative">
                <button
                  onClick={() => { setToolsQuery(""); setToolsMenuOpen((v) => !v); }}
                  title="Werkzeuge & Apps"
                  className={`relative flex items-center gap-1 px-2.5 h-7 rounded-full border transition-colors ${
                    toolsMenuOpen
                      ? "border-gold/40 bg-gold/10 text-gold"
                      : "border-white/10 bg-white/5 text-white/40 hover:text-white/70"
                  }`}
                >
                  <span className="text-[12px] leading-none"><Symbol zeichen="🧰" /></span>
                  <span className="hidden md:inline text-[11px] font-medium">
                    {t("header_tools")}
                  </span>
                  {unread > 0 && !toolsMenuOpen && (
                    <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-black text-[9px] font-bold flex items-center justify-center">
                      {unread}
                    </span>
                  )}
                </button>
                {toolsMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setToolsMenuOpen(false)} />
                    <div className="absolute right-0 top-9 z-50 w-56 glass rounded-xl border border-white/15 p-1.5 text-left max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain">
                      <input autoFocus type="search" aria-label="Werkzeuge suchen" placeholder="Werkzeuge suchen …" value={toolsQuery} onChange={(e) => setToolsQuery(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setToolsMenuOpen(false); }} className="sticky top-0 mb-2 w-full rounded-lg border border-white/15 bg-surface px-2.5 py-2 text-xs text-white outline-none focus:border-gold/50" />
                      {([
                        {
                          title: t("tools_work"),
                          items: [
                            { icon: "🔎", label: "Alles durchsuchen", hint: "Strg+K", act: () => setSearchOpen(true) },
                            { icon: "📥", label: "Intelligente Inbox", act: () => setInboxOpen(true) },
                            { icon: "📅", label: t("header_calendar"), act: () => setCalendarOpen(true) },
                            { icon: "🗺️", label: "Jon Maps", hint: "/maps", act: () => { setMapsIntent(undefined); setMapsOpen(true); } },
                            { icon: "🧠", label: "Deep Learning", hint: "/lerne", act: () => { setDeepTaskId(undefined); setDeepOpen(true); } },
                            { icon: "🎨", label: "Video / Foto", hint: "/bild", act: () => setStudioOpen(true) },
                            { icon: "</>", label: "Jon Code", act: () => setCodeOpen(true) },
                            { icon: "🤖", label: "Jon Harness", hint: "Coding-Agent", act: () => setHarnessOpen(true) },
                            { icon: "🎙️", label: "Stimmen & Transkripte", hint: "/transkript", act: () => setMediaOpen(true) },
                            { icon: "✦", label: "Jon Fachteam", hint: "Agenten", act: () => setWerkzeugeOpen("agents") },
                            { icon: "👁️", label: "Beobachten", hint: "Jon meldet sich", act: () => setWerkzeugeOpen("beobachten") },
                            { icon: "✉️", label: "Support", hint: "Fehler & Ideen", act: () => setWerkzeugeOpen("support") },
                            { icon: "✍️", label: "Humanisierer", act: () => setHumanizerOpen(true) },
                            { icon: "📌", label: "Haftnotizen", act: () => setNotesOpen(true) },
                            { icon: "📞", label: "Telefonanrufe", act: () => setPhoneOpen(true) },
                            { icon: "🔒", label: "Passwort-Tresor", act: () => setVaultOpen(true) },
                            { icon: "📔", label: "Sprach-Tagebuch", act: () => setJournalOpen(true) },
                            { icon: "🎓", label: "Jon Lehrer", hint: "/lehrer", act: () => setLehrerOpen(true) },
                            { icon: "🧪", label: "Jon Testumgebung", hint: "/test", act: () => setTestOffen({ id: "standard", datei: "" }) },
                            { icon: "🎴", label: "Lern-Karteikarten", act: () => setFlashcardsOpen(true) },
                            { icon: "🧠", label: "Jons Denken", act: () => setDenkenOpen(true) },
                          ],
                        },
                        {
                          title: t("tools_pc"),
                          items: [
                            { icon: "🔌", label: "Verbindungen", hint: "Telegram, Mail, Kalender", act: verbindungenOeffnen },
                            { icon: "📱", label: "Handy & Geräte", hint: "/handy", act: () => setWerkzeugeOpen("handy") },
                            { icon: "🧰", label: "Alle Werkzeuge", hint: "/werkzeuge", act: () => setWerkzeugeOpen("") },
                            { icon: "🔍", label: "Bildschirm erklären", hint: "Strg+Alt+E", act: () => setExplainOpen(true) },
                            { icon: "🧹", label: "Ordner aufräumen", act: () => setCleanupOpen(true) },
                            { icon: "⬇️", label: "Downloader", act: () => setDownloaderOpen(true) },
                            { icon: "▶️", label: "Player", hint: "Downloads offline", act: () => setPlayerOpen(true) },
                            { icon: "🕶️", label: "Privater Browser", hint: jonDesktop?.openPrivateBrowser ? "Strg+Alt+P" : undefined, act: () => setPrivateBrowserOpen(true) },
                            { icon: "🍳", label: "Kochassistent", act: () => setRecipeOpen(true) },
                            { icon: "📋", label: "Clipboard-Historie", act: () => setClipboardOpen(true) },
                          ],
                        },
                        {
                          title: t("tools_games"),
                          items: [
                            { icon: "🕹️", label: "Alle Spiele", hint: spiele.length ? String(spiele.length) : undefined, act: () => setGamesOpen("") },
                            ...spiele.map((spiel) => ({
                              icon: spiel.icon || "🎮",
                              label: spiel.titel,
                              hint: spiel.typ === "link" ? spiel.herausgeber || undefined : undefined,
                              act: () => {
                                if (spiel.typ === "link" && spiel.url) {
                                  const fenster = window.open(spiel.url, "_blank");
                                  if (fenster) fenster.opener = null;
                                } else {
                                  setGamesOpen(spiel.id);
                                }
                              },
                            })),
                          ],
                        },
                        {
                          title: t("tools_fun"),
                          items: [
                            { icon: "🎙️", label: "Abend-Show", act: () => setShowOpen(true) },
                            { icon: "💬", label: "Freunde-Chat", badge: unread, act: () => setFriendsOpen(true) },
                            { icon: "👤", label: "Konten & Nutzung", act: () => setAccountsTab("accounts") },
                          ],
                        },
                      ] as {
                        title: string;
                        items: {
                          icon: string;
                          label: string;
                          hint?: string;
                          badge?: number;
                          act: () => void;
                        }[];
                      }[]).map((group) => ({ ...group, items: group.items.filter((item) => toolsQuery.trim().toLocaleLowerCase().split(/\s+/).every((word) => `${item.label} ${item.hint || ""} ${group.title}`.toLocaleLowerCase().includes(word))) })).filter((group) => group.items.length).map((group) => (
                        <div key={group.title} className="mb-1 last:mb-0">
                          <div className="text-[9px] uppercase tracking-wider text-white/30 px-2.5 pt-1.5 pb-1">
                            {group.title}
                          </div>
                          {group.items.map((it) => (
                            <button
                              key={it.label}
                              onClick={() => { it.act(); setToolsMenuOpen(false); }}
                              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-white/75 hover:bg-white/10 hover:text-white transition-colors text-left"
                            >
                              <span className="text-[13px] w-5 text-center"><Symbol zeichen={it.icon} /></span>
                              <span className="text-[12px] flex-1">{it.label}</span>
                              {it.badge ? (
                                <span className="min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-black text-[9px] font-bold flex items-center justify-center">
                                  {it.badge}
                                </span>
                              ) : it.hint ? (
                                <span className="text-[9.5px] text-white/30">{it.hint}</span>
                              ) : null}
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <button
                onClick={toggleScreen}
                title={screenOn ? t("live_screen_on") : t("live_screen_off")}
                className={`flex items-center justify-center w-7 h-7 rounded-full border transition-colors ${
                  screenOn
                    ? "border-sky-400/40 bg-sky-400/10 text-sky-300"
                    : "border-white/10 bg-white/5 text-white/30"
                }`}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                  {!screenOn && <line x1="3" y1="3" x2="21" y2="21" />}
                </svg>
              </button>
              <SettingsMenu toolMode={toolMode} onToolModeChange={changeToolMode} />
              <button
                onClick={toggleVoice}
                title={
                  !mikrofonDa
                    ? MIKROFON_FEHLT
                    : voiceOn
                      ? "Sprachsteuerung an — sag „Jon“, um zu sprechen"
                      : "Sprachsteuerung aus"
                }
                className={`flex items-center justify-center w-7 h-7 rounded-full border transition-colors ${
                  voiceOn
                    ? "border-gold/40 bg-gold/10 text-gold-light"
                    : "border-white/10 bg-white/5 text-white/30"
                } ${mikrofonDa ? "" : "opacity-40"}`}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="9" y="2" width="6" height="12" rx="3" />
                  <path d="M5 10a7 7 0 0 0 14 0" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  {(!voiceOn || !mikrofonDa) && (
                    <line x1="3" y1="3" x2="21" y2="21" />
                  )}
                </svg>
              </button>
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    online ? "bg-emerald-400" : "bg-red-400"
                  }`}
                />
                <span className="hidden md:inline text-white/50">
                  {online ? "Verbunden" : "Backend offline"}
                </span>
              </div>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto overscroll-contain px-3 py-4 md:px-6 md:py-6 space-y-4"
          >
            {backendVeraltet(version) && !neustartZu && (
              <div className="flex items-start gap-3 rounded-2xl border border-gold/35 bg-gold/10 px-4 py-3 text-[13px] text-white/85" role="status">
                <span className="flex-1">
                  <b className="text-gold">Jon wurde aktualisiert.</b> Die Oberfläche ist schon auf {OBERFLAECHE_VERSION}, das laufende Backend noch auf {version}. Starte Jon einmal neu, damit Lehrer, /btw und alles Neue funktionieren.
                </span>
                <button className="text-white/50 hover:text-white" aria-label="Hinweis schließen" onClick={() => setNeustartZu(true)}>
                  ✕
                </button>
              </div>
            )}
            <RoutineBanner />
            {entries.length === 0 && (
              <StartHero
                titel={t("empty_title")}
                hinweis={t("empty_hint")}
                onVorschlag={(text) => {
                  if (online && !streaming) void send(text, []);
                }}
              />
            )}
            {entries.map((e) => (
              <MessageBubble
                key={e.id}
                entry={e}
                onOpenMaps={(data) => {
                  setMapsIntent({
                    center: data.karte?.center ?? undefined,
                    zoom: data.karte?.zoom,
                    markers:
                      data.aktion === "route"
                        ? data.ziel_optionen
                        : data.karte?.marker,
                    kategorie: data.filter,
                    from: data.start,
                    to: data.ziel,
                    via: data.zwischenstopps,
                    stops: data.stationen,
                    mode: data.modus,
                    routes: data.routen,
                    street: data.aktion === "erkunden",
                    explorer: data.aktion === "welt",
                    explorerModus: data.fortbewegung,
                    jahr: data.jahr ?? undefined,
                  });
                  setMapsOpen(true);
                }}
                onOpenResearch={(id) => {
                  setDeepTaskId(id);
                  setDeepOpen(true);
                }}
                onOpenStudio={() => setStudioOpen(true)}
                onOpenHarness={(id) => {
                  setHarnessTask(id);
                  setHarnessOpen(true);
                }}
              />
            ))}
          </div>

          <Composer
            disabled={!online}
            streaming={streaming}
            onSend={send}
            onStop={stop}
            warteschlange={warteschlange.map((eintrag) => eintrag.text)}
            onQueue={(text, attachments) => setWarteschlange((alt) => [...alt, { text, attachments }])}
            onQueueRemove={(index) => setWarteschlange((alt) => alt.filter((_, stelle) => stelle !== index))}
          />
        </main>
      </div>
      <VoiceIndicator state={voiceState} detail={voiceDetail} />
      <BtwFenster />
      {approval && (
        <ApprovalDialog request={approval} onDecide={decideApproval} />
      )}
      {accountsTab && (
        <AccountsModal
          initialTab={accountsTab}
          onClose={() => setAccountsTab(null)}
        />
      )}
      {codeOpen && (
        <CodeAgent
          providers={providers}
          provider={provider}
          model={model}
          onModelChange={changeModel}
          openPath={codePath}
          onClose={() => {
            setCodeOpen(false);
            setCodePath("");
          }}
        />
      )}
      {inboxOpen && (
        <Inbox
          onClose={() => setInboxOpen(false)}
          onAsk={(text) => void send(text)}
          onOpenProject={(root) => {
            setCodePath(root);
            setCodeOpen(true);
          }}
        />
      )}
      {humanizerOpen && (
        <Humanizer
          provider={provider}
          model={model}
          onClose={() => setHumanizerOpen(false)}
        />
      )}
      {downloaderOpen && <Downloader onClose={() => setDownloaderOpen(false)} />}
      {playerOpen && <Player onClose={() => setPlayerOpen(false)} />}
      {mapsOpen && (
        <div className="fixed inset-0 z-[60]">
          <Suspense fallback={<LazyCurtain label="Jon Maps wird geladen …" />}>
            <JonMaps
              intent={mapsIntent}
              onClose={() => setMapsOpen(false)}
              onAskJon={(question) => {
                setMapsOpen(false);
                void send(question);
              }}
            />
          </Suspense>
        </div>
      )}
      {deepOpen && (
        <Suspense fallback={<LazyCurtain label="Deep Learning wird geladen …" />}>
          <DeepLearning
            openTaskId={deepTaskId}
            onClose={() => setDeepOpen(false)}
          />
        </Suspense>
      )}
      {showOpen && (
        <EveningShow
          provider={provider}
          model={model}
          onClose={() => setShowOpen(false)}
        />
      )}
      {journalOpen && <Journal onClose={() => setJournalOpen(false)} />}
      {cleanupOpen && <Cleanup onClose={() => setCleanupOpen(false)} />}
      {recipeOpen && <Recipe onClose={() => setRecipeOpen(false)} />}
      {studioOpen && <Studio onClose={() => setStudioOpen(false)} />}
      {flashcardsOpen && <Flashcards onClose={() => setFlashcardsOpen(false)} />}
      {lehrerOpen && <Lehrer onClose={() => setLehrerOpen(false)} />}
      {testOffen && <Testumgebung start={testOffen} onClose={() => setTestOffen(null)} />}
      {denkenOpen && <DenkenPanel onClose={() => setDenkenOpen(false)} />}
      {explainOpen && <ScreenExplain onClose={() => setExplainOpen(false)} />}
      {privateBrowserOpen && (
        <PrivateBrowser
          onClose={() => setPrivateBrowserOpen(false)}
          onPopOut={
            jonDesktop?.openPrivateBrowser
              ? () => {
                  jonDesktop.openPrivateBrowser?.();
                  setPrivateBrowserOpen(false);
                }
              : undefined
          }
        />
      )}
      {notesOpen && <Notes onClose={() => setNotesOpen(false)} />}
      {gamesOpen !== null && (
        <Games onClose={() => setGamesOpen(null)} fokus={gamesOpen || undefined} />
      )}
      {harnessOpen && <HarnessWorkspace initialTask={harnessTask} onClose={() => {setHarnessOpen(false); setHarnessTask(undefined);}}/>}
      {!harnessOpen && <AgentenDock request={harnessRequest} ausblenden={imChat} onHarness={(id) => {setHarnessTask(id); setHarnessOpen(true);}}/>}
      {mediaOpen && <MediaPanel onClose={() => {setMediaOpen(false); setMediaStart({mode: "transcribe", text: "", auto: false}); setMediaUploads([]);}} uploads={mediaUploads} initialMode={mediaStart.mode} initialText={mediaStart.text} autoStart={mediaStart.auto}/>}
      {werkzeugeOpen !== null && (
        <ToolsModal
          start={werkzeugeOpen || undefined}
          onHarness={() => {setWerkzeugeOpen(null); setHarnessOpen(true);}}
          onClose={() => setWerkzeugeOpen(null)}
        />
      )}
      {vaultOpen && <Vault onClose={() => setVaultOpen(false)} />}
      {verbindungen && <ConnectionsModal settings={verbindungen} onClose={() => setVerbindungen(null)} />}
      {searchOpen && (
        <Search
          onOpenConversation={(id) => void loadConversation(id)}
          onOpenPath={(path) => {
            setCodePath(path);
            setCodeOpen(true);
          }}
          onClose={() => setSearchOpen(false)}
        />
      )}
      {petConfigOpen && <PetConfig onClose={() => setPetConfigOpen(false)} />}
      {ansichtDatei && (
        <Suspense fallback={null}>
          <DateiAnsicht key={ansichtDatei.path} datei={ansichtDatei} onClose={() => setAnsichtDatei(null)} />
        </Suspense>
      )}
      {phoneOpen && <PhoneCalls onClose={() => setPhoneOpen(false)} />}
      {shareOpen && (
        <OllamaShareModal
          onClose={() => {
            setShareOpen(false);
            void getProviders().then(setProviders);
          }}
          onChanged={() => void getProviders().then(setProviders)}
        />
      )}
      {clipboardOpen && (
        <ClipboardPanel
          onClose={() => setClipboardOpen(false)}
          onAsk={(text) => {
            setClipboardOpen(false);
            void send(text);
          }}
        />
      )}
      {friendsOpen && identity && (
        <FriendsChat
          identity={identity}
          initialPeerId={friendsPeer}
          onEditProfile={() => setProfileOpen(true)}
          onShareOllama={() => setShareOpen(true)}
          onClose={() => {
            setFriendsOpen(false);
            setFriendsPeer(null);
          }}
        />
      )}
      {friendRequests.length > 0 && (
        <FriendRequestPopup
          request={friendRequests[0]}
          busy={requestBusy}
          error={requestError}
          onDecide={(action) => void decideRequest(action)}
        />
      )}
      {update && (
        <div className="fixed bottom-4 right-4 z-40 glass rounded-2xl border border-gold/30 px-4 py-3 flex items-center gap-3 max-w-[340px]">
          <span className="text-xl"><Symbol zeichen="🚀" /></span>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] text-white/90">
              Version {update.latest} ist da
            </div>
            <div className="text-[11px] text-white/45">
              Du nutzt eine ältere Version von Jon.
            </div>
          </div>
          <div className="flex flex-col gap-1.5 items-end">
            <button
              onClick={() => {
                setUpdate(null);
                void send("/update");
              }}
              className="px-2.5 py-1 rounded-lg bg-gold/15 text-gold text-[11px] hover:bg-gold/25 font-semibold"
            >
              Auto-Update
            </button>
            <div className="flex items-center gap-3">
              <a
                href={update.url}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] text-white/45 hover:text-white/70"
              >
                Manuell
              </a>
              <button
                onClick={() => setUpdate(null)}
                className="text-white/30 hover:text-white/70 text-[12px]"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
      <TokenGate open={zugangFehlt} />
      {calendarOpen && <CalendarPanel onClose={() => setCalendarOpen(false)} />}
      {setupOpen && <SetupWizard onDone={() => setSetupOpen(false)} />}
      {profileOpen && identity && (
        <ProfileModal
          identity={identity}
          firstRun={firstRun}
          onSaved={(next) => {
            setIdentity(next);
            setProfileOpen(false);
            setFirstRun(false);
          }}
          onClose={() => setProfileOpen(false)}
        />
      )}
    </div>
  );
}
