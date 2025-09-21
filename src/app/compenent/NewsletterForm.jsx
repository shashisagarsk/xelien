// "use client" — this component is client-only
"use client";
import React, { useEffect, useRef, useState } from "react";
import { Mail, X, CheckCircle } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // null | "ok" | "error"
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("error");
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setStatus(null), 3500);
      return;
    }

    setStatus("ok");
    setEmail("");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus(null), 3500);
  };

  return (
    <div>
      <form onSubmit={handleSubscribe} className="flex items-center gap-2">
        <label htmlFor="footer-email" className="sr-only">Email address</label>
        <div className="relative flex-1">
          <input
            id="footer-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full bg-gray-900 text-gray-100 placeholder-gray-500 rounded-md px-3 py-2 text-sm border border-gray-800 focus:outline-none focus:ring-1 focus:ring-white/20"
            aria-describedby={status === "error" ? "footer-email-error" : undefined}
            autoComplete="email"
          />
          <Mail size={16} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" aria-hidden="true" />
        </div>

        <button
          type="submit"
          aria-label="Subscribe"
          className="px-3 py-2 bg-white text-black rounded-md cursor-pointer text-sm font-medium hover:opacity-95 transition"
        >
          Join
        </button>
      </form>

      <div className="mt-3 min-h-[22px]">
        {status === "ok" && (
          <div className="inline-flex items-center gap-2 text-sm text-green-300" role="status">
            <CheckCircle size={16} />
            <span>Subscribed — thank you!</span>
          </div>
        )}
        {status === "error" && (
          <div id="footer-email-error" className="inline-flex items-center gap-2 text-sm text-rose-300" role="alert">
            <X size={16} />
            <span>Enter a valid email.</span>
          </div>
        )}
      </div>
    </div>
  );
}
