import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { site } from "../data/site";
import { Section } from "./Sections";
const empty = { name: "", phone: "", date: "", type: "", message: "" };
const closedDay = (iso) => new Date(iso + "T00:00").getDay() === 4; // Thursday
function validate(v) {
  const e = {};
  if (v.name.trim().length < 3) e.name = "Enter the patient’s full name.";
  if (!/^(\+?880|0)1[3-9]\d{8}$/.test(v.phone.replace(/[\s-]/g, "")))
    e.phone = "Enter a valid Bangladesh mobile number, e.g. 01XXXXXXXXX.";
  if (!v.date) e.date = "Choose a preferred date.";
  else if (new Date(v.date + "T00:00") < new Date(new Date().toDateString()))
    e.date = "Choose today or a later date.";
  else if (closedDay(v.date))
    e.date = "The clinic is closed on Thursdays. Choose another day.";
  if (!v.type) e.type = "Select a consultation type.";
  if (v.message.length > 500)
    e.message = "Keep the message under 500 characters.";
  return e;
}
export default function Booking() {
  const [v, setV] = useState(empty),
    [err, setErr] = useState({}),
    [sent, setSent] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = validate(v);
    setErr(er);
    if (Object.keys(er).length) return;
    const body = `Name: ${v.name}\nPhone: ${v.phone}\nPreferred date: ${v.date}\nType: ${v.type}\nMessage: ${v.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Appointment request: " + v.name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setV(empty);
  };
  const field =
    "mt-1 w-full rounded-xl border border-royal/20 bg-white px-4 py-3 focus:border-royal";
  const F = ({ k, label, children }) => (
    <div>
      <label htmlFor={k} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {err[k] && (
        <p id={`${k}-e`} role="alert" className="mt-1 text-sm text-red-600">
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
    <Section id="appointment" title="Request an appointment" tint>
      {sent ? (
        <div
          role="status"
          className="flex max-w-xl items-start gap-3 rounded-3xl bg-white p-6 shadow-glass"
        >
          <CheckCircle2 className="text-royal" aria-hidden="true" />
          <p>
            Your email app has opened with the request. Send it to complete the
            request. The appointment is confirmed only after the clinic replies.
          </p>
        </div>
      ) : (
        <form
          onSubmit={submit}
          noValidate
          className="grid max-w-2xl gap-5 rounded-3xl border border-white bg-white/70 p-6 shadow-glass backdrop-blur-md md:grid-cols-2"
        >
          <F k="name" label="Patient name">
            <input
              {...aria("name")}
              className={field}
              value={v.name}
              onChange={set("name")}
              autoComplete="name"
            />
          </F>
          <F k="phone" label="Phone number">
            <input
              {...aria("phone")}
              className={field}
              value={v.phone}
              onChange={set("phone")}
              inputMode="tel"
              autoComplete="tel"
            />
          </F>
          <F k="date" label="Preferred date">
            <input
              {...aria("date")}
              type="date"
              className={field}
              value={v.date}
              onChange={set("date")}
            />
          </F>
          <F k="type" label="Consultation type">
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
          </F>
          <div className="md:col-span-2">
            <F k="message" label="Message (optional)">
              <textarea
                {...aria("message")}
                rows={4}
                className={field}
                value={v.message}
                onChange={set("message")}
              />
            </F>
          </div>
          <button className="rounded-full bg-royal px-8 py-3 font-semibold text-white transition hover:bg-navy md:col-span-2 md:w-fit">
            Send request
          </button>
        </form>
      )}
    </Section>
  );
}
