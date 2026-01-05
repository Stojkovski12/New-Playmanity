import { useState } from "react";
import Layout from "../components/Layout";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ToastKind = "success" | "warn" | "error";
type ToastState = { msg: string; kind: ToastKind } | null;

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  function showToast(msg: string, kind: ToastKind = "success") {
    setToast({ msg, kind });
    window.setTimeout(() => setToast(null), 2600);
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      showToast("Please fill in all fields.", "warn");
      return;
    }

    // simple email check (enough for the course)
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Please enter a valid email address.", "warn");
      return;
    }

    setSending(true);
    try {
      // ✅ for now: we simulate sending (modern UX)
      // If you later want, we can add POST /api/contact on backend.
      await new Promise((r) => setTimeout(r, 700));

      showToast("✅ Message sent! We’ll get back to you soon.", "success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setSending(false);
    }
  }

  return (
    <Layout
      title="Contact"
      subtitle="Questions, support, or partnerships — send us a message."
    >
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
          <div
            className={`
              rounded-2xl border border-white/10 bg-black/70 backdrop-blur
              px-5 py-3 text-sm font-semibold text-zinc-100
              shadow-xl shadow-black/40
              ${toast.kind === "success" ? "ring-1 ring-emerald-400/35" : ""}
              ${toast.kind === "warn" ? "ring-1 ring-yellow-400/35" : ""}
              ${toast.kind === "error" ? "ring-1 ring-red-400/35" : ""}
            `}
          >
            {toast.msg}
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
        {/* Left: info card */}
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
          <div className="text-xs text-zinc-400">Playmanity Support</div>
          <h2 className="mt-1 text-2xl font-extrabold">We’re here to help</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            Contact us for order questions, account support, or business inquiries.
            We respond quickly during working hours.
          </p>

          <div className="mt-6 grid gap-3">
            <InfoRow label="Email" value="support@playmanity.com" />
            <InfoRow label="Phone" value="+389 (0) 70 000 000" />
            <InfoRow label="Location" value="Skopje, Macedonia" />
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-zinc-200">
            <div className="font-extrabold">Business hours</div>
            <div className="mt-1 text-zinc-300">
              Mon–Fri: 09:00–17:00 • Sat: 10:00–14:00 • Sun: Closed
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30">
          <form onSubmit={submit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Full name"
                placeholder="Andrej Stojkovski"
                value={form.name}
                onChange={(v) => update("name", v)}
              />
              <Field
                label="Email"
                placeholder="andrej@example.com"
                value={form.email}
                onChange={(v) => update("email", v)}
                type="email"
              />
            </div>

            <Field
              label="Subject"
              placeholder="Order / Support / Partnership"
              value={form.subject}
              onChange={(v) => update("subject", v)}
            />

            <div>
              <label className="text-xs font-semibold text-zinc-300">
                Message
              </label>
              <textarea
                className="
                  mt-1 w-full min-h-[140px] resize-y
                  rounded-2xl border border-white/10 bg-black/40
                  px-4 py-3 text-sm text-zinc-100
                  outline-none
                  focus:border-cyan-400/60 focus:ring-4 focus:ring-cyan-400/10
                "
                placeholder="Write your message…"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
              />
            </div>

            <button
              disabled={sending}
              className="
                mt-2 w-full rounded-2xl
                bg-gradient-to-r from-purple-500 to-cyan-400
                px-4 py-3 text-sm font-extrabold text-black
                shadow-lg shadow-purple-500/20
                transition
                hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30 hover:brightness-110
                active:translate-y-0
                focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/25
                disabled:opacity-60
              "
              type="submit"
            >
              {sending ? "Sending..." : "Send message"}
            </button>

            <div className="text-xs text-zinc-400">
              This form is for demo purposes. (We can connect it to the backend
              API if you want.)
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

/* ---------- small UI helpers ---------- */

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
      <div className="text-xs font-bold text-zinc-400">{label}</div>
      <div className="text-sm font-extrabold text-zinc-100">{value}</div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-zinc-300">{label}</label>
      <input
        type={type}
        className="
          mt-1 w-full rounded-2xl border border-white/10 bg-black/40
          px-4 py-3 text-sm text-zinc-100
          outline-none
          focus:border-purple-500/60 focus:ring-4 focus:ring-purple-500/10
        "
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
