"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { submitForm } from "@/lib/forms";

const schema = z.object({
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email"),
});
type Values = z.infer<typeof schema>;

export function NewsletterForm() {
  const inputId = useId();
  const errorId = useId();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: Values) => {
    const result = await submitForm("newsletter", values);
    if (result.ok) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setMessage(result.error);
    }
  };

  if (status === "success") {
    return (
      <p
        role="status"
        className="flex items-start gap-2 rounded-card bg-white/10 p-3 text-sm text-white"
      >
        <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
        Thank you for subscribing! You&apos;ll hear about new launches and export updates.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex overflow-hidden rounded-full bg-white p-1 focus-within:ring-2 focus-within:ring-gold">
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? errorId : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted"
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-gold px-4 py-2 disabled:opacity-70"
          aria-label="Subscribe"
        >
          {isSubmitting ? "…" : <Send aria-hidden className="h-4 w-4" />}
        </button>
      </div>
      {errors.email && (
        <p id={errorId} role="alert" className="mt-2 text-xs text-gold-light">
          {errors.email.message}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-2 text-xs text-gold-light">
          {message}
        </p>
      )}
    </form>
  );
}
