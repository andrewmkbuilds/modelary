import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { submitContactMessage } from "@/lib/server-fns";
import { cn } from "@/lib/utils";

const topics = ["General", "Support", "Press"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const baseField =
  "w-full rounded-[12px] border bg-white px-4 py-3 text-[15px] text-navy placeholder:text-slateink transition-colors focus:outline-none";
const okField = "border-hairline focus:border-navy/40";
const badField = "border-red-400 focus:border-red-500";
const labelClass =
  "mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slateink";

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  else if (values.name.trim().length < 2) errors.name = "Your name should be at least 2 characters.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!emailPattern.test(values.email.trim()))
    errors.email = "That email address doesn't look right.";
  if (!values.message.trim()) errors.message = "Please write a message.";
  else if (values.message.trim().length < 5)
    errors.message = "Your message should be at least 5 characters.";
  return errors;
}

const emptyForm = { name: "", email: "", topic: "General", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [state, setState] = useState("idle");
  const [serverError, setServerError] = useState("");
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const update = (key) => (event) => {
    const value = event.target.value;
    const nextForm = { ...form, [key]: value };
    setForm(nextForm);
    if (touched[key]) {
      const nextErrors = validate(nextForm);
      setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
    }
    setServerError("");
  };

  const blur = (key) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors(validate(form));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (state === "sending") return;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(nextErrors).length > 0) {
      const first = nextErrors.name ? nameRef : nextErrors.email ? emailRef : messageRef;
      first.current?.focus();
      return;
    }
    setState("sending");
    setServerError("");
    try {
      await submitContactMessage({
        data: {
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
        },
      });
      setState("done");
    } catch (err) {
      setState("idle");
      setServerError("Your message didn't send. Please try again in a moment.");
    }
  }

  function reset() {
    setForm(emptyForm);
    setErrors({});
    setTouched({});
    setServerError("");
    setState("idle");
  }

  if (state === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        className="rounded-[24px] border border-hairline bg-white p-8 text-center shadow-card"
      >
        <motion.span
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
          className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ice text-navy"
        >
          <Check className="h-6 w-6" />
        </motion.span>
        <h3 className="mt-5 font-display text-[24px] font-extrabold tracking-[-0.03em] text-navy">
          Message received
        </h3>
        <p className="mx-auto mt-2 max-w-[34ch] text-[15px] leading-[1.65] text-slateink">
          Thanks for writing to us. We read every message and will reply to the address you gave.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center justify-center rounded-[10px] border border-hairline px-5 py-2.5 font-display text-[14px] font-bold text-navy transition-colors hover:bg-studio"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const sending = state === "sending";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-hairline bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            ref={nameRef}
            id="name"
            required
            autoComplete="name"
            maxLength={80}
            value={form.name}
            onChange={update("name")}
            onBlur={blur("name")}
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={touched.name && errors.name ? "name-error" : undefined}
            placeholder="Your name"
            className={cn(baseField, touched.name && errors.name ? badField : okField)}
          />
          {touched.name && errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-[12.5px] text-red-600">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            ref={emailRef}
            id="email"
            type="email"
            required
            autoComplete="email"
            maxLength={140}
            value={form.email}
            onChange={update("email")}
            onBlur={blur("email")}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={touched.email && errors.email ? "email-error" : undefined}
            placeholder="you@example.com"
            className={cn(baseField, touched.email && errors.email ? badField : okField)}
          />
          {touched.email && errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-[12.5px] text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="topic" className={labelClass}>
          Topic
        </label>
        <select
          id="topic"
          value={form.topic}
          onChange={update("topic")}
          className={cn(baseField, okField)}
        >
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          ref={messageRef}
          id="message"
          required
          rows={6}
          minLength={5}
          maxLength={2000}
          value={form.message}
          onChange={update("message")}
          onBlur={blur("message")}
          aria-invalid={Boolean(touched.message && errors.message)}
          aria-describedby={touched.message && errors.message ? "message-error" : undefined}
          placeholder="What would you like to tell us?"
          className={cn(
            baseField,
            "resize-none",
            touched.message && errors.message ? badField : okField
          )}
        />
        {touched.message && errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 text-[12.5px] text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700"
        >
          {serverError}
        </div>
      )}

      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={sending}
        className="btn-shine mt-5 flex w-full items-center justify-center gap-2 rounded-[12px] bg-navy px-6 py-3.5 font-display text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
      >
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {sending ? "Sending" : "Send message"}
      </motion.button>
      <p className="mt-3 text-[12.5px] leading-[1.6] text-slateink">
        We only use your details to reply to this message.
      </p>
    </form>
  );
}