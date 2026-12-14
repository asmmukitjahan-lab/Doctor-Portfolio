import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle,
  Loader2,
  Lock,
  LogOut,
  MailOpen,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";

const TOKEN_KEY = "dr_sharmin_admin_token";

export default function AdminPortal({ open, onClose }) {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState("appointments");
  const [statusFilter, setStatusFilter] = useState("All");
  const [overview, setOverview] = useState({
    appointments: [],
    messages: [],
    stats: {},
  });

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(TOKEN_KEY);
      if (saved) setToken(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const fetchOverview = useCallback(async (authToken) => {
    if (!authToken) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken("");
        sessionStorage.removeItem(TOKEN_KEY);
        return;
      }
      const data = await res.json();
      setOverview(data);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open && token) {
      fetchOverview(token);
    }
  }, [open, token, fetchOverview]);

  if (!open) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Login failed.");
        return;
      }
      setToken(data.token);
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setPassword("");
      fetchOverview(data.token);
    } catch {
      setAuthError("Could not connect to backend server.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      /* ignore */
    }
    setToken("");
    sessionStorage.removeItem(TOKEN_KEY);
  };

  const updateAppointment = async (id, patch) => {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(patch),
    });
    if (res.ok) fetchOverview(token);
  };

  const deleteAppointment = async (id) => {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) fetchOverview(token);
  };

  const markMessageRead = async (id) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ read: true }),
    });
    if (res.ok) fetchOverview(token);
  };

  const deleteMessage = async (id) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) fetchOverview(token);
  };

  const filteredAppointments =
    statusFilter === "All"
      ? overview.appointments
      : overview.appointments.filter((a) => a.status === statusFilter);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Doctor Portal"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 text-navy shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Doctor Portal"
          className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-mist text-navy hover:bg-royal hover:text-white"
        >
          <X size={18} />
        </button>

        {!token ? (
          <div className="mx-auto max-w-sm py-6">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-mist text-royal">
              <Lock size={22} />
            </div>
            <h2 className="mt-4 text-center font-display text-2xl font-semibold">
              Doctor Portal Login
            </h2>
            <p className="mt-1 text-center text-xs text-navy/60">
              Manage online appointments and patient inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode"
                required
                className="w-full rounded-xl border border-royal/25 px-4 py-3 text-sm outline-none focus:border-royal"
              />
              {authError && (
                <p role="alert" className="text-xs text-red-600">
                  {authError}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-royal py-3 text-sm font-semibold text-white hover:bg-navy disabled:opacity-60"
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                Sign In
              </button>
            </form>
            <p className="mt-4 text-center text-xs text-navy/50">
              Default passcode: <code>sharmin2026</code>
            </p>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Doctor Dashboard
                </h2>
                <p className="text-xs text-navy/60">
                  Live clinic bookings & patient messages
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchOverview(token)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-royal/20 px-3.5 py-1.5 text-xs font-medium hover:bg-mist"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-mist px-3.5 py-1.5 text-xs font-medium text-navy hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                ["Total", overview.stats?.totalAppointments ?? 0],
                ["Pending", overview.stats?.pending ?? 0],
                ["Confirmed", overview.stats?.confirmed ?? 0],
                ["Completed", overview.stats?.completed ?? 0],
                ["Unread Msg", overview.stats?.unreadMessages ?? 0],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-royal/10 bg-mist/60 p-3 text-center"
                >
                  <p className="text-xl font-bold text-royal">{val}</p>
                  <p className="text-[11px] font-medium text-navy/70">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-royal/10 pb-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTab("appointments")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                    tab === "appointments"
                      ? "bg-royal text-white"
                      : "bg-mist text-navy"
                  }`}
                >
                  Appointments ({overview.appointments.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab("messages")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                    tab === "messages"
                      ? "bg-royal text-white"
                      : "bg-mist text-navy"
                  }`}
                >
                  Messages ({overview.messages.length})
                </button>
              </div>

              {tab === "appointments" && (
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-lg border border-royal/20 px-3 py-1.5 text-xs"
                >
                  {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map(
                    (s) => (
                      <option key={s} value={s}>
                        Filter: {s}
                      </option>
                    )
                  )}
                </select>
              )}
            </div>

            {/* Content */}
            {tab === "appointments" ? (
              <div className="mt-4 space-y-3">
                {filteredAppointments.length === 0 ? (
                  <p className="py-10 text-center text-sm text-navy/50">
                    No appointments found.
                  </p>
                ) : (
                  filteredAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="rounded-2xl border border-royal/15 p-4 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-bold text-royal">{apt.id}</span>
                          <span className="ml-2 text-xs text-navy/60">
                            Serial #{apt.serial} • {apt.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={apt.status}
                            onChange={(e) =>
                              updateAppointment(apt.id, {
                                status: e.target.value,
                              })
                            }
                            className="rounded-lg border border-royal/20 bg-mist/60 px-2.5 py-1 text-xs font-semibold"
                          >
                            {[
                              "Pending",
                              "Confirmed",
                              "Completed",
                              "Cancelled",
                            ].map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteAppointment(apt.id)}
                            aria-label={`Delete ${apt.id}`}
                            className="cursor-pointer rounded-lg p-1.5 text-navy/50 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      <p className="mt-1.5 font-semibold">
                        {apt.name}{" "}
                        <span className="font-normal text-navy/65">
                          ({apt.phone}
                          {apt.age ? `, ${apt.age}y` : ""}
                          {apt.gender ? `, ${apt.gender}` : ""})
                        </span>
                      </p>
                      <p className="text-xs text-royal">{apt.type}</p>
                      {apt.message && (
                        <p className="mt-1.5 text-xs text-navy/75">
                          Symptoms/Note: {apt.message}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {overview.messages.length === 0 ? (
                  <p className="py-10 text-center text-sm text-navy/50">
                    No messages yet.
                  </p>
                ) : (
                  overview.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-2xl border p-4 text-sm ${
                        msg.read
                          ? "border-royal/10 bg-white"
                          : "border-royal/30 bg-mist/50"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold">
                          {msg.name}{" "}
                          <span className="font-normal text-navy/60">
                            ({msg.phone || msg.email})
                          </span>
                        </p>
                        <div className="flex items-center gap-2">
                          {!msg.read ? (
                            <button
                              type="button"
                              onClick={() => markMessageRead(msg.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-royal px-2.5 py-1 text-[11px] font-medium text-white"
                            >
                              <CheckCircle size={12} />
                              Mark read
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-navy/50">
                              <MailOpen size={13} /> Read
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteMessage(msg.id)}
                            aria-label="Delete message"
                            className="cursor-pointer rounded-lg p-1.5 text-navy/50 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-navy/80">
                        {msg.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
