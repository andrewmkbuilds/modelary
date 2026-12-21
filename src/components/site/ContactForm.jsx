import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { submitContactMessage } from "@/lib/server-fns";

const topics = ["General", "Support", "Press"];

const fieldClass =
  "w-full rounded-[10px] border border-hairline bg-white px-4 py-3 text-[15px] text-navy placeholder:text-slateink transition-colors focus:border-navy/30 focus:outline-none";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General", message: "" });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError("");
    try {
      await submitContactMessage({ data: form });
      setState("done");
    } catch (err) {
      setState("idle");
      setError("Your message didn't send. Please try again in a moment.");
    }
  }

  if (state === "done") {
    return (
      <div
        role="status"
        className="rounded-[20px] border border-hairline bg-white p-8 text-center shadow-card"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ice text-navy">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-[24px] font-semibold tracking-[-0.03em] text-navy">
          Message received
        </h3>
        <p className="mx-auto mt-2 max-w-[34ch] text-[15px] leading-[1.65] text-slateink">
          Thanks for writing to us. We read every message and will reply to the address you gave.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[20px] border border-hairline bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slateink">
            Name
          </label>
          <input
            id="name"
            required
            autoComplete="name"
            maxLength={80}
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slateink">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            maxLength={140}
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="topic" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slateink">
          Topic
        </label>
        <select id="topic" value={form.topic} onChange={update("topic")} className={fieldClass}>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slateink">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={6}
          minLength={5}
          maxLength={2000}
          value={form.message}
          onChange={update("message")}
          placeholder="What would you like to tell us?"
          className={`${fieldClass} resize-none`}
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[13.5px] text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-[10px] bg-navy px-6 py-3.5 font-display text-[15px] font-medium text-white transition-opacity disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
        {state === "sending" ? "Sending" : "Send message"}
      </button>
      <p className="mt-3 text-[12.5px] leading-[1.6] text-slateink">
        We only use your details to reply to this message.
      </p>
    </form>
  );
}