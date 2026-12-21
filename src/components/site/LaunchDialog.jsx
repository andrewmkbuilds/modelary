import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { submitContactMessage } from "@/lib/server-fns";

export default function LaunchDialog({ open, onOpenChange }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError("");
    try {
      await submitContactMessage({
        data: {
          email,
          topic: "Launch notification",
          message: "Notify me when Modelary is available on iOS and Android.",
        },
      });
      setState("done");
    } catch (err) {
      setState("idle");
      setError("That didn't go through. Please check your email and try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[440px] rounded-[20px] border-hairline bg-white p-7">
        {state === "done" ? (
          <div className="py-2 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ice text-navy">
              <Check className="h-5 w-5" />
            </span>
            <DialogTitle className="mt-5 font-display text-[24px] font-semibold tracking-[-0.03em] text-navy">
              You're on the list
            </DialogTitle>
            <DialogDescription className="mt-2 text-[15px] leading-[1.6] text-slateink">
              We'll email you once Modelary is live on the App Store and Google Play. Nothing else.
            </DialogDescription>
          </div>
        ) : (
          <>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slateink">
              Launching soon
            </span>
            <DialogTitle className="mt-3 font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-navy">
              Modelary is coming to iOS &amp; Android
            </DialogTitle>
            <DialogDescription className="mt-2.5 text-[15px] leading-[1.6] text-slateink">
              Leave your email and we'll tell you the moment it's available.
            </DialogDescription>

            <form onSubmit={handleSubmit} className="mt-6">
              <label htmlFor="launch-email" className="sr-only">
                Email address
              </label>
              <input
                id="launch-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={140}
                className="w-full rounded-[10px] border border-hairline bg-studio px-4 py-3 text-[15px] text-navy placeholder:text-slateink focus:border-navy/30 focus:outline-none"
              />
              {error && (
                <p role="alert" className="mt-2 text-[13px] text-red-600">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={state === "sending"}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-[10px] bg-navy px-5 py-3.5 font-display text-[15px] font-medium text-white transition-opacity disabled:opacity-60"
              >
                {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                {state === "sending" ? "Adding you" : "Notify me"}
              </button>
              <p className="mt-3 text-center text-[12px] leading-[1.5] text-slateink">
                One message at launch. See our{" "}
                <Link to="/privacy" className="underline decoration-hairline underline-offset-2">
                  privacy policy
                </Link>
                .
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}