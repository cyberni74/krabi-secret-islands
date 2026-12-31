import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LogOut, Mail, Phone, RefreshCw } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { AuroraBackground, btn } from "@/components/secret-islands/fx";
import { WhatsAppIcon } from "@/components/secret-islands/ui";
import { listBookingRequests, updateBookingRequest, type BookingStatus } from "@/lib/server/booking-requests";
import { adminLogin, adminLogout, getAdminState } from "@/lib/server/admin";
import { adminListGuestReviews, adminSetReviewStatus } from "@/lib/server/guest-reviews";
import { StarDisplay } from "@/components/secret-islands/guest-reviews";
import { CostCalculator } from "@/components/admin/cost-calculator";
import { BookingFinancePanel } from "@/components/admin/booking-finance-panel";
import { FinanceOverview } from "@/components/admin/finance-overview";
import { ManualRequestForm } from "@/components/admin/manual-request-form";
import { areaLabel, captainBlock, rowMoney, sourceLabel } from "@/components/admin/operator-view";

/** Admin inbox for booking requests from the Secret Islands booking wizard (admins only, not indexed). */
export const Route = createFileRoute("/anfragen")({
  head: () => ({ meta: [{ title: "Anfragen – Krabi Secret Islands" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: BookingInbox,
});

const TAB_TITLE = { requests: "Buchungsanfragen", reviews: "Bewertungen", calc: "Kalkulation", finance: "Finanzen", manual: "Neu erfassen" } as const;

const STATUS: { id: BookingStatus; label: string; cls: string }[] = [
  { id: "new", label: "Neu", cls: "bg-si-cyan text-si-navy" },
  { id: "contacted", label: "Kontaktiert", cls: "bg-sky-500/80 text-white" },
  { id: "confirmed", label: "Bestätigt", cls: "bg-emerald-500 text-white" },
  { id: "declined", label: "Abgelehnt", cls: "bg-rose-500/80 text-white" },
  { id: "done", label: "Erledigt", cls: "bg-slate-500 text-white" },
];

type Row = Awaited<ReturnType<typeof listBookingRequests>>[number];

function BookingInbox() {
  const qc = useQueryClient();
  const auth = useQuery({ queryKey: ["admin-state"], queryFn: () => getAdminState(), retry: false });
  const [filter, setFilter] = useState<BookingStatus | "all">("all");
  const [tab, setTab] = useState<"requests" | "reviews" | "calc" | "finance" | "manual">("requests");
  const isAdmin = auth.data?.admin === true;
  const q = useQuery({ queryKey: ["booking-requests"], queryFn: () => listBookingRequests(), retry: false, refetchInterval: 60_000, enabled: isAdmin });
  const rows = (q.data ?? []).filter((r) => filter === "all" || r.status === filter);
  const rev = useQuery({ queryKey: ["guest-reviews-admin"], queryFn: () => adminListGuestReviews(), retry: false, enabled: isAdmin });
  const pendingReviews = (rev.data ?? []).filter((r) => r.status === "pending").length;
  const newRequests = (q.data ?? []).filter((r) => r.status === "new").length;
  const logout = useMutation({
    mutationFn: () => adminLogout(),
    onSuccess: () => {
      qc.removeQueries({ queryKey: ["booking-requests"] });
      void qc.invalidateQueries({ queryKey: ["admin-state"] });
    },
  });

  return (
    <div className="relative isolate min-h-dvh px-4 pb-16 pt-8 font-jakarta text-white sm:px-6">
      <AuroraBackground />
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Krabi Secret Islands</p>
            <h1 className="text-3xl font-extrabold">{TAB_TITLE[tab]}</h1>
          </div>
          {isAdmin ? (
            <div className="flex gap-2">
              <button type="button" onClick={() => void q.refetch()} className={cn(btn.glass, "min-h-11 px-4 text-sm")}>
                <RefreshCw className={cn("size-4", q.isFetching && "animate-spin")} /> Aktualisieren
              </button>
              <button type="button" onClick={() => logout.mutate()} className={cn(btn.glass, "min-h-11 px-4 text-sm")} aria-label="Abmelden">
                <LogOut className="size-4" />
              </button>
            </div>
          ) : null}
        </div>

        {auth.isLoading ? (
          <p className="mt-8 text-slate-300">Lade …</p>
        ) : !isAdmin ? (
          <LoginCard configured={auth.data?.configured ?? false} />
        ) : (
          <>
            <div role="tablist" className="mt-6 flex max-w-3xl flex-wrap gap-1 rounded-2xl bg-white/5 p-1">
              {[
                { id: "requests" as const, label: "Buchungsanfragen", n: newRequests },
                { id: "reviews" as const, label: "Bewertungen", n: pendingReviews },
                { id: "calc" as const, label: "Kalkulation", n: 0 },
                { id: "finance" as const, label: "Finanzen", n: 0 },
                { id: "manual" as const, label: "Neu erfassen", n: 0 },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={cn("min-h-11 rounded-xl px-3 text-sm font-bold", tab === t.id ? "bg-white text-si-navy" : "text-slate-200")}
                >
                  {t.label}
                  {t.n ? <span className="ml-2 rounded-full bg-si-cyan px-2 py-0.5 text-xs text-si-navy">{t.n}</span> : null}
                </button>
              ))}
            </div>
            {tab === "reviews" ? <ReviewModeration /> : null}
            {tab === "calc" ? <div className="mt-6"><CostCalculator /></div> : null}
            {tab === "finance" ? <div className="mt-6"><FinanceOverview /></div> : null}
            {tab === "manual" ? <div className="mt-6"><ManualRequestForm /></div> : null}
            {tab === "requests" ? (
              <>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat label="Neu" value={String(newRequests)} accent />
              <Stat label="Aktiv (neu, kontaktiert, bestätigt)" value={String((q.data ?? []).filter((r) => r.status === "new" || r.status === "contacted" || r.status === "confirmed").length)} />
              <Stat label="Umsatz bestätigt" value={`฿${(q.data ?? []).filter((r) => r.status === "confirmed").reduce((sum, r) => sum + r.total_thb, 0).toLocaleString("de-DE")}`} />
              <Stat label="Bewertungen offen" value={String(pendingReviews)} />
            </div>
            <div className="hide-scroll -mx-4 mt-6 flex gap-2 overflow-x-auto px-4">
              {[{ id: "all" as const, label: "Alle" }, ...STATUS].map((s) => {
                const n = s.id === "all" ? (q.data?.length ?? 0) : (q.data ?? []).filter((r) => r.status === s.id).length;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setFilter(s.id)}
                    className={cn(
                      "min-h-11 shrink-0 rounded-full px-4 text-sm font-bold",
                      filter === s.id ? "bg-white text-si-navy" : "si-glass text-slate-200",
                    )}
                  >
                    {s.label} ({n})
                  </button>
                );
              })}
            </div>
            {q.isLoading ? <p className="mt-8 text-slate-300">Lade …</p> : null}
            {!q.isLoading && rows.length === 0 ? <p className="mt-8 text-slate-300">Keine Anfragen.</p> : null}
            <ul className="mt-6 space-y-4">
              {rows.map((r) => (
                <RequestCard key={r.id} row={r} />
              ))}
            </ul>
              </>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="si-glass rounded-2xl p-4">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">{label}</p>
      <p className={cn("mt-1 text-2xl font-extrabold", accent ? "text-cyan-300" : "text-white")}>{value}</p>
    </div>
  );
}

function LoginCard({ configured }: { configured: boolean }) {
  const qc = useQueryClient();
  const [password, setPassword] = useState("");
  const login = useMutation({
    mutationFn: (pw: string) => adminLogin({ data: { password: pw } }),
    onSuccess: (res) => {
      if (res.ok) void qc.invalidateQueries({ queryKey: ["admin-state"] });
    },
  });
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password) login.mutate(password);
  };
  if (!configured) {
    return (
      <div className="si-glass mt-8 rounded-3xl p-6">
        <p className="font-bold">Admin-Zugang noch nicht eingerichtet.</p>
        <p className="mt-1 text-sm text-slate-300">
          Im Hosting die Einstellung <code className="text-cyan-200">ADMIN_PASSWORD</code> setzen und neu veröffentlichen.
        </p>
      </div>
    );
  }
  const failed = login.data && !login.data.ok;
  return (
    <form onSubmit={onSubmit} className="si-glass mt-8 max-w-md rounded-3xl p-6">
      <label htmlFor="admin-pw" className="font-bold">
        Admin-Passwort
      </label>
      <input
        id="admin-pw"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mt-2 min-h-11 w-full rounded-2xl bg-white/5 px-3 text-white outline-none ring-1 ring-white/10 focus:ring-si-cyan"
      />
      {failed ? <p className="mt-2 text-sm text-rose-300">Passwort falsch.</p> : null}
      {login.isError ? <p className="mt-2 text-sm text-rose-300">Anmeldung fehlgeschlagen.</p> : null}
      <button type="submit" disabled={login.isPending || !password} className={cn(btn.primary, "mt-4 w-full")}>
        {login.isPending ? "Prüfe …" : "Anmelden"}
      </button>
    </form>
  );
}

function RequestCard({ row: r }: { row: Row }) {
  const qc = useQueryClient();
  const [note, setNote] = useState(r.admin_note ?? "");
  const [open, setOpen] = useState(false);
  const save = useMutation({
    mutationFn: (status: BookingStatus) => updateBookingRequest({ data: { id: r.id, status, note: note.trim() || null } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["booking-requests"] }),
  });
  const st = STATUS.find((s) => s.id === r.status) ?? STATUS[0];
  const phoneDigits = r.phone?.replace(/\D/g, "") ?? "";
  const created = new Date(r.created_at).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" });
  const money = rowMoney(r);
  const [copied, setCopied] = useState(false);
  const copyCaptain = async () => {
    const text = captainBlock(r);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <li className="si-glass rounded-3xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-sm font-bold text-cyan-200">{r.ref}</p>
          <p className="mt-1 text-lg font-extrabold leading-snug">{r.tour_title}</p>
          <p className="mt-1 text-sm text-slate-300">
            {r.tour_date ?? "–"} {r.time_window ? `· ${r.time_window}` : r.slot ? `· ${r.slot}` : ""} · {r.guests} Pers.{r.kids ? ` (${r.kids} Kinder)` : ""}
            {r.sunset_extension ? " · 🌅 Sunset-Verlängerung bis 19:00" : ""} ·{" "}
            <b className="text-white">฿{r.total_thb.toLocaleString("de-DE")}</b>
            {money ? (
              <span className="ml-2 text-xs text-slate-400">
                Brutto ฿{money.gross.toLocaleString("de-DE")} · Netto ฿{money.net.toLocaleString("de-DE")} · Provision ฿{money.commission.toLocaleString("de-DE")}
              </span>
            ) : null}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Eingang {created} · Sprache {r.lang.toUpperCase()} · via {r.channel === "wa" ? "WhatsApp" : "E-Mail"}
            {r.occasion ? ` · Anlass: ${r.occasion}` : ""}
            {sourceLabel(r.source) ? ` · Wie erfahren: ${sourceLabel(r.source)}` : ""}
          </p>
        </div>
        <span className={cn("rounded-full px-3 py-1 text-xs font-bold", st.cls)}>{st.label}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <span className="si-glass rounded-full px-3 py-1.5 font-semibold">{r.name}</span>
        {phoneDigits ? (
          <>
            <a href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Hallo ${r.name}, danke für Ihre Anfrage ${r.ref} bei Krabi Secret Islands!`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-si-wa px-3 font-bold text-white">
              <WhatsAppIcon className="size-4" /> Antworten
            </a>
            <a href={`tel:${r.phone}`} className="si-glass inline-flex min-h-9 items-center gap-1.5 rounded-full px-3">
              <Phone className="size-4" /> {r.phone}
            </a>
          </>
        ) : null}
        {r.email ? (
          <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Ihre Anfrage ${r.ref} – Krabi Secret Islands`)}`} className="si-glass inline-flex min-h-9 items-center gap-1.5 rounded-full px-3">
            <Mail className="size-4" /> {r.email}
          </a>
        ) : null}
        {areaLabel(r.area) ? <span className="si-glass rounded-full px-3 py-1.5 text-slate-300">Area: {areaLabel(r.area)}</span> : null}
        {r.hotel ? <span className="si-glass rounded-full px-3 py-1.5 text-slate-300">Hotel: {r.hotel}</span> : null}
      </div>
      {r.wishes ? <p className="mt-3 rounded-2xl bg-white/5 p-3 text-sm text-slate-200">„{r.wishes}“</p> : null}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="button" onClick={() => setOpen((o) => !o)} className="text-sm font-semibold text-cyan-300">
          {open ? "Details ausblenden" : "Komplette Anfrage anzeigen"}
        </button>
        <button type="button" onClick={copyCaptain} className="si-glass inline-flex min-h-9 items-center rounded-full px-3 text-sm font-semibold text-white">
          {copied ? "Kopiert ✓" : "Für Captain kopieren"}
        </button>
      </div>
      {open ? <pre className="mt-2 whitespace-pre-wrap rounded-2xl bg-black/30 p-3 text-xs text-slate-300">{r.message}</pre> : null}
      <BookingFinancePanel row={r} />

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Interne Notiz (nur für euch)"
          className="min-h-11 rounded-2xl bg-white/5 px-3 py-2 text-sm text-white outline-none ring-1 ring-white/10 focus:ring-si-cyan"
        />
        <div className="flex flex-wrap gap-1.5">
          {STATUS.map((s) => (
            <button
              key={s.id}
              type="button"
              disabled={save.isPending}
              onClick={() => save.mutate(s.id)}
              className={cn("min-h-11 rounded-xl px-3 text-xs font-bold", r.status === s.id ? s.cls : "si-glass text-slate-200")}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </li>
  );
}

function ReviewModeration() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["guest-reviews-admin"], queryFn: () => adminListGuestReviews(), retry: false });
  const act = useMutation({
    mutationFn: (v: { id: string; status: "pending" | "approved" | "rejected" | "delete" }) => adminSetReviewStatus({ data: v }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["guest-reviews-admin"] }),
  });
  const rows = q.data ?? [];
  const pendingIds = rows.filter((r) => r.status === "pending").map((r) => r.id);
  const pending = pendingIds.length;
  const approveAll = useMutation({
    mutationFn: () => Promise.all(pendingIds.map((id) => adminSetReviewStatus({ data: { id, status: "approved" } }))),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["guest-reviews-admin"] }),
  });
  const LABEL = { pending: "Zu prüfen", approved: "Veröffentlicht", rejected: "Abgelehnt" } as const;
  return (
    <section className="mt-6">
      {pending ? (
        <button
          type="button"
          disabled={approveAll.isPending}
          onClick={() => window.confirm(`Alle ${pending} wartenden Bewertungen veröffentlichen?`) && approveAll.mutate()}
          className="mt-4 min-h-11 rounded-xl bg-emerald-500 px-5 text-sm font-bold text-white disabled:opacity-60"
        >
          {approveAll.isPending ? "Veröffentliche …" : `Alle veröffentlichen (${pending})`}
        </button>
      ) : null}
      {q.isLoading ? <p className="mt-4 text-slate-300">Lade …</p> : null}
      {!q.isLoading && rows.length === 0 ? <p className="mt-4 text-slate-300">Noch keine Bewertungen.</p> : null}
      <ul className="mt-4 space-y-3">
        {rows.map((r) => (
          <li key={r.id} className="si-glass rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <StarDisplay value={r.rating} className="size-5" />
                <b>{r.rating.toLocaleString("de-DE", { minimumFractionDigits: 1 })} / 5</b>
                <span className="text-slate-300">{r.name}</span>
              </div>
              <span className="text-xs text-slate-400">
                {r.created_at ? `${new Date(r.created_at).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" })} · ` : "ohne Datum · "}{r.lang.toUpperCase()} · {LABEL[r.status]}
              </span>
            </div>
            {r.text ? <p className="mt-3 rounded-2xl bg-white/5 p-3 text-sm text-slate-200">{r.text}</p> : null}
            <div className="mt-3 flex flex-wrap gap-2">
              {r.status !== "approved" ? (
                <button type="button" disabled={act.isPending} onClick={() => act.mutate({ id: r.id, status: "approved" })} className="min-h-11 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-white">
                  Veröffentlichen
                </button>
              ) : null}
              {r.status !== "rejected" ? (
                <button type="button" disabled={act.isPending} onClick={() => act.mutate({ id: r.id, status: "rejected" })} className="si-glass min-h-11 rounded-xl px-4 text-sm font-bold">
                  Ablehnen
                </button>
              ) : null}
              <button
                type="button"
                disabled={act.isPending}
                onClick={() => window.confirm("Bewertung endgültig löschen?") && act.mutate({ id: r.id, status: "delete" })}
                className="si-glass min-h-11 rounded-xl px-4 text-sm font-bold text-rose-300"
              >
                Löschen
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
