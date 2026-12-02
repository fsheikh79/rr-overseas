"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { submitForm } from "@/lib/forms";
import { SelectField, TextareaField, TextField } from "./Field";

const SUBJECTS = [
  "Wholesale / bulk order",
  "Private label",
  "Samples",
  "Shipping & documents",
  "Partnership",
  "Something else",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\+?[\d\s()-]{7,20}$/.test(v), "Please enter a valid phone number"),
  company: z.string().trim(),
  subject: z.string().min(1, "Please choose a subject"),
  message: z.string().trim().min(20, "Please write at least 20 characters").max(2000),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; message?: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { phone: "", company: "", subject: "" },
  });

  const onSubmit = async (values: Values) => {
    const res = await submitForm("contact", values);
    if (res.ok) {
      setStatus({ ok: true });
      reset();
    } else {
      setStatus({ ok: false, message: res.error });
    }
  };

  if (status?.ok) {
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <CheckCircle2 aria-hidden className="h-14 w-14 text-leaf" />
        <h3 className="mt-4 text-2xl">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted">
          Thank you for reaching out. We reply within one business day, usually sooner.
        </p>
        <button type="button" onClick={() => setStatus(null)} className="btn-green mt-6">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
      <TextField
        label="Full name"
        required
        autoComplete="name"
        registration={register("name")}
        error={errors.name?.message}
      />
      <TextField
        label="Email"
        required
        type="email"
        autoComplete="email"
        registration={register("email")}
        error={errors.email?.message}
      />
      <TextField
        label="Phone / WhatsApp"
        type="tel"
        autoComplete="tel"
        registration={register("phone")}
        error={errors.phone?.message}
      />
      <TextField
        label="Company"
        autoComplete="organization"
        registration={register("company")}
        error={errors.company?.message}
      />
      <SelectField
        className="sm:col-span-2"
        label="Subject"
        required
        placeholder="What can we help with?"
        options={SUBJECTS.map((s) => ({ value: s, label: s }))}
        registration={register("subject")}
        error={errors.subject?.message}
      />
      <TextareaField
        className="sm:col-span-2"
        label="Message"
        required
        rows={5}
        registration={register("message")}
        error={errors.message?.message}
      />
      {status && !status.ok && (
        <p role="alert" className="rounded-card bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
          {status.message}
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-gold px-8 py-3 disabled:opacity-70"
        >
          {isSubmitting ? "Sending…" : "Send message"} <Send aria-hidden className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
