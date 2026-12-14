import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  Search,
} from "lucide-react";
import { site } from "../data/site";
import { Section } from "./Sections";

const empty = {
  name: "",
  phone: "",
  age: "",
  gender: "",
  date: "",
  type: "",
  message: "",
};

const closedDay = (iso) => new Date(`${iso}T00:00`).getDay() === 4; // Thursday

function validate(v) {
  const e = {};
  if (v.name.trim().length < 3) e.name = "Enter the patient's full name.";
  if (!/^(\+?880|0)1[3-9]\d{8}$/.test(v.phone.replace(/[\s-]/g, "")))
    e.phone = "Enter a valid Bangladesh mobile number, e.g. 01XXXXXXXXX.";
  if (!v.date) e.date = "Choose a preferred date.";
  else if (new Date(`${v.date}T00:00`) < new Date(new Date().toDateString()))
    e.date = "Choose today or a later date.";
  else if (closedDay(v.date))
    e.date = "The clinic is closed on Thursdays. Choose another day.";
  if (!v.type) e.type = "Select a consultation type.";
  if (v.message.length > 500)
    e.message = "Keep the message under 500 characters.";
  return e;
}

const statusPill = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-emerald-100 text-emerald-800",
  Completed: "bg-sky/20 text-navy",
  Cancelled: "bg-red-100 text-red-700",
};

export default function Booking() {
  const [tab, setTab] = useState("book"); // "book" | "track"
  const [v, setV] = useState(empty);
  const [err, setErr] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState(null);

  // Tracking state
  const [trackInput, setTrackInput] = useState("");
  const [tracking, setTracking] = useState(false);
  const [trackResults, setTrackResults] = useState(null);
  const [trackError, setTrackError] = useState("");

  const set = (k) => (e) => {
    setErr((prev) => ({ ...prev, [k]: undefined }));
    setServerError("");
    setV({ ...v, [k]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    const er = validate(v);
    setErr(er);
    setServerError("");
    if (Object.keys(er).length) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErr(data.errors);
        setServerError(data.error || "Could not submit appointment.");
        return;
      }
      setBooking(data.appointment);
      setV(empty);
    } catch {
      setServerError(
        "Unable to reach booking server. Please ensure backend is running or call the clinic."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    const q = trackInput.trim();
    if (!q) {
      setTrackError("Enter your Reference ID (APT-...) or mobile number.");
      return;
    }
    setTracking(true);
    setTrackError("");
    try {
      const param = q.toUpperCase().startsWith("APT-")
        ? `ref=${encodeURIComponent(q)}`
        : `phone=${encodeURIComponent(q)}`;
      const res = await fetch(`/api/appointments/track?${param}`);
      const data = await res.json();
      if (!res.ok) {
        setTrackError(data.error || "Could not look up appointment.");
        return;
      }
      setTrackResults(data.appointments ?? []);
    } catch {
      setTrackError("Unable to reach booking server.");
    } finally {
      setTracking(false);
    }
  };

  const field =
    "mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-royal";

  const Field = ({ k, label, children }) => (
    <div>
      <label htmlFor={k} className="text-sm font-medium text-navy">
        {label}
      </label>
      {children}
      {err[k] && (
        <p id={`${k}-e`} role="alert" className="mt-1 text-xs text-red-600">
          {err[k]}
        </p>
      )}
    </div>
  );

  const aria = (k) => ({
    id: k,
    "aria-invalid": !!err[k],
    "aria-describedby": err[k] ? `${k}-e` : undefined,
  });

  return (
    <Section
      id="appointment"
      eyebrow="Online Serial"
      title="Request an appointment"
      subtitle="Book your consultation online or track an existing booking using your Reference ID or phone number."
      tint
    >
      {/* Mode switcher */}
      <div className="mb-6 inline-flex rounded-full border border-royal/15 bg-white p-1 shadow-sm">
        <button
          type="button"
          onClick={() => setTab("book")}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "book" ? "bg-royal text-white" : "text-navy/70 hover:text-navy"
          }`}
        >
          <CalendarCheck size={16} aria-hidden="true" />
          New Appointment
        </button>
        <button
          type="button"
          onClick={() => setTab("track")}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "track"
              ? "bg-royal text-white"
              : "text-navy/70 hover:text-navy"
          }`}
        >
          <Search size={16} aria-hidden="true" />
          Track Booking
        </button>
      </div>

      {tab === "book" ? (
        booking ? (
          <div
            role="status"
            className="max-w-xl rounded-3xl border border-royal/15 bg-white p-6 shadow-glass sm:p-8"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                size={26}
                className="shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-xl font-semibold text-navy">
                  Appointment Request Confirmed
                </h3>
                <p className="mt-1 text-sm text-navy/70">
                  Save your reference ID below to track status at any time.
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-mist/70 p-4 text-sm">
              <div>
                <dt className="text-xs text-navy/60">Reference ID</dt>
                <dd className="font-bold text-royal">{booking.id}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy/60">Estimated Serial</dt>
                <dd className="font-bold text-navy">#{booking.serial}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy/60">Patient</dt>
                <dd className="font-medium text-navy">{booking.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy/60">Preferred Date</dt>
                <dd className="font-medium text-navy">{booking.date}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy/60">Consultation</dt>
                <dd className="font-medium text-navy">{booking.type}</dd>
              </div>
              <div>
                <dt className="text-xs text-navy/60">Status</dt>
                <dd>
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                    {booking.status}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setTrackInput(booking.id);
                  setBooking(null);
                  setTab("track");
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-royal px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy"
              >
                <ClipboardCheck size={16} />
                Track Status
              </button>
              <button
                type="button"
                onClick={() => setBooking(null)}
                className="cursor-pointer rounded-full border border-royal/25 px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-mist"
              >
                Book Another
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={submit}
            noValidate
            className="grid max-w-3xl gap-5 rounded-3xl border border-white bg-white/85 p-6 shadow-glass backdrop-blur-md md:grid-cols-2 sm:p-8"
          >
            <Field k="name" label="Patient name *">
              <input
                {...aria("name")}
                className={field}
                placeholder="e.g. Nusrat Jahan"
                value={v.name}
                onChange={set("name")}
                autoComplete="name"
              />
            </Field>
            <Field k="phone" label="Mobile number *">
              <input
                {...aria("phone")}
                className={field}
                placeholder="01XXXXXXXXX"
                value={v.phone}
                onChange={set("phone")}
                inputMode="tel"
                autoComplete="tel"
              />
            </Field>
            <Field k="age" label="Patient age (optional)">
              <input
                id="age"
                type="number"
                min="0"
                max="120"
                className={field}
                placeholder="e.g. 34"
                value={v.age}
                onChange={set("age")}
              />
            </Field>
            <Field k="gender" label="Gender (optional)">
              <select
                id="gender"
                className={field}
                value={v.gender}
                onChange={set("gender")}
              >
                <option value="">Select…</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </Field>
            <Field k="date" label="Preferred date * (Closed Thursdays)">
              <input
                {...aria("date")}
                type="date"
                className={field}
                value={v.date}
                onChange={set("date")}
              />
            </Field>
            <Field k="type" label="Consultation type *">
              <select
                {...aria("type")}
                className={field}
                value={v.type}
                onChange={set("type")}
              >
                <option value="">Select…</option>
                {site.consultationTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <div className="md:col-span-2">
              <Field k="message" label="Brief symptoms or notes (optional)">
                <textarea
                  {...aria("message")}
                  rows={3}
                  placeholder="Describe symptoms, previous reports, or questions..."
                  className={field}
                  value={v.message}
                  onChange={set("message")}
                />
              </Field>
            </div>

            {serverError && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700 md:col-span-2"
              >
                {serverError}
              </p>
            )}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-royal px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-navy disabled:opacity-60 sm:text-base"
              >
                {submitting && (
                  <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                )}
                {submitting ? "Submitting..." : "Confirm Appointment Request"}
              </button>
            </div>
          </form>
        )
      ) : (
        <div className="max-w-2xl rounded-3xl border border-white bg-white/85 p-6 shadow-glass backdrop-blur-md sm:p-8">
          <form onSubmit={handleTrack} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={trackInput}
              onChange={(e) => {
                setTrackInput(e.target.value);
                setTrackError("");
              }}
              placeholder="Enter Reference ID (APT-2026-...) or Phone (01XXXXXXXXX)"
              aria-label="Reference ID or Phone number"
              className="flex-1 rounded-xl border border-royal/20 bg-white px-4 py-3 text-sm outline-none focus:border-royal"
            />
            <button
              type="submit"
              disabled={tracking}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy disabled:opacity-60"
            >
              {tracking ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Search size={16} />
              )}
              Search
            </button>
          </form>

          {trackError && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {trackError}
            </p>
          )}

          {trackResults && trackResults.length === 0 && (
            <p className="mt-6 text-sm text-navy/65">
              No appointments found matching &ldquo;{trackInput}&rdquo;.
            </p>
          )}

          {trackResults && trackResults.length > 0 && (
            <div className="mt-6 space-y-3">
              {trackResults.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-royal/15 bg-mist/50 p-4 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-royal">
                      {item.id} • Serial #{item.serial}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        statusPill[item.status] || "bg-slate-100 text-navy"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1.5 font-medium text-navy">
                    {item.name} — {item.type}
                  </p>
                  <p className="text-xs text-navy/65">Date: {item.date}</p>
                  {item.doctorNotes && (
                    <p className="mt-2 rounded-lg bg-white p-2.5 text-xs text-navy/80">
                      <span className="font-semibold">Clinic Note:</span>{" "}
                      {item.doctorNotes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
