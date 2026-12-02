"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, FileUp, Pencil, Plus, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useFieldArray, useForm, useWatch, type FieldPath } from "react-hook-form";
import { z } from "zod";
import { getCountries, getProductBySlug, getProducts } from "@/lib/data";
import { submitForm } from "@/lib/forms";
import { cn } from "@/lib/utils";
import { SelectField, TextareaField, TextField } from "./Field";

const BUSINESS_TYPES = [
  "Distributor / importer",
  "Retail chain",
  "Salon & spa",
  "Private label brand",
  "E-commerce seller",
  "Other",
];
const PACKAGING = [
  "Standard retail packs",
  "Private label (your brand)",
  "Bulk / industrial packs",
  "Custom gift boxes",
];
const MAX_FILES = 3;
const MAX_FILE_MB = 5;
const ACCEPT = ".pdf,.jpg,.jpeg,.png,.docx,.xlsx";

const schema = z.object({
  company: z.string().trim().min(2, "Please enter your company name"),
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a valid phone number, e.g. +971 50 123 4567"),
  country: z.string().min(1, "Please choose your country"),
  businessType: z.string().min(1, "Please choose your business type"),
  items: z
    .array(
      z.object({
        productId: z.string().min(1, "Please choose a product"),
        variantId: z.string(),
        quantity: z
          .number({ error: "Please enter a quantity" })
          .int("Please enter a whole number")
          .positive("Quantity must be at least 1"),
      }),
    )
    .min(1, "Add at least one product"),
  packaging: z.array(z.string()).min(1, "Choose at least one packaging option"),
  samples: z.boolean(),
  message: z.string().trim().min(10, "Please tell us a little more (10+ characters)").max(2000),
  consent: z.literal(true, { error: "Please agree so we can reply to you" }),
});
type Values = z.infer<typeof schema>;

const STEPS: { title: string; fields: FieldPath<Values>[] }[] = [
  { title: "Company", fields: ["company", "name", "email", "phone", "country", "businessType"] },
  { title: "Products", fields: ["items", "packaging", "samples"] },
  { title: "Message", fields: ["message", "consent"] },
  { title: "Review", fields: [] },
];

/** Reads ?product=slug&variant=id&qty=n&samples=1 to pre-fill the first item. */
function useDefaults(): Partial<Values> {
  const params = useSearchParams();
  const product = getProductBySlug(params.get("product") ?? "");
  const variant = product?.variants.find((v) => v.id === params.get("variant"));
  const qty = Number(params.get("qty"));
  return {
    items: [
      {
        productId: product?.id ?? "",
        variantId: variant?.id ?? "",
        quantity: Number.isInteger(qty) && qty > 0 ? qty : (product?.moq ?? 500),
      },
    ],
    packaging: ["Standard retail packs"],
    samples: params.get("samples") === "1",
    country: "",
    businessType: "",
  };
}

export function QuoteForm() {
  const defaults = useDefaults();
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [result, setResult] = useState<{ ok: boolean; message?: string; ref?: string } | null>(
    null,
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const fileInputId = useId();
  const firstRender = useRef(true);

  const {
    register,
    control,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });

  // Move focus to the new step's heading so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const next = async () => {
    if (await trigger(STEPS[step].fields, { shouldFocus: true })) setStep((s) => s + 1);
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = incoming.find((f) => f.size > MAX_FILE_MB * 1024 * 1024);
    if (tooBig) return setFileError(`${tooBig.name} is larger than ${MAX_FILE_MB} MB.`);
    const merged = [...files, ...incoming].slice(0, MAX_FILES);
    setFileError(
      files.length + incoming.length > MAX_FILES ? `You can attach up to ${MAX_FILES} files.` : "",
    );
    setFiles(merged);
  };

  const onSubmit = async (values: Values) => {
    const products = getProducts();
    const res = await submitForm("quote", {
      ...values,
      items: values.items.map((i) => {
        const p = products.find((x) => x.id === i.productId);
        return `${p?.name ?? i.productId} (${p?.variants.find((v) => v.id === i.variantId)?.label ?? "any size"}) × ${i.quantity}`;
      }),
      packaging: values.packaging.join(", "),
      attachments: files.map((f) => f.name).join(", ") || "none",
    });
    setResult(
      res.ok
        ? { ok: true, ref: `Q-${Date.now().toString(36).toUpperCase().slice(-6)}` }
        : { ok: false, message: res.error },
    );
  };

  if (result?.ok) {
    return (
      <div
        role="status"
        className="mx-auto max-w-xl rounded-card bg-white p-8 text-center shadow-soft sm:p-10"
      >
        <CheckCircle2 aria-hidden className="mx-auto h-14 w-14 text-leaf" />
        <h2 className="mt-4 text-3xl">Quote request received</h2>
        <p className="mt-2 text-muted">
          Thank you, {getValues("name").split(" ")[0]}. Our export team will reply to{" "}
          <strong className="text-forest">{getValues("email")}</strong> within one business day.
        </p>
        <p className="mt-5 inline-block rounded-card border border-gold/40 bg-pale px-5 py-2 text-sm">
          Reference <strong className="font-heading text-lg text-forest">{result.ref}</strong>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="btn-green">
            Browse products
          </Link>
          <Link href="/" className="btn-gold">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const values = getValues();
  const countryOptions = [
    ...getCountries()
      .map((c) => ({ value: c.code, label: c.name }))
      .sort((a, b) => a.label.localeCompare(b.label)),
    { value: "OTHER", label: "Other country" },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <ProgressSteps step={step} onJump={(i) => i < step && setStep(i)} />

      <form
        onSubmit={(e) => {
          // Enter on an earlier step moves forward instead of sending.
          if (step < STEPS.length - 1) {
            e.preventDefault();
            void next();
            return;
          }
          void handleSubmit(onSubmit)(e);
        }}
        noValidate
        className="mt-8 rounded-card bg-white p-5 shadow-soft sm:p-8"
        aria-labelledby="quote-step-title"
      >
        <h2 id="quote-step-title" ref={headingRef} tabIndex={-1} className="text-2xl outline-none">
          {["Your company", "Products & packaging", "Your message", "Review & send"][step]}
        </h2>
        <p className="mt-1 text-sm text-muted">
          Step {step + 1} of {STEPS.length}
        </p>

        <div className="mt-6">
          {step === 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Company name"
                required
                autoComplete="organization"
                registration={register("company")}
                error={errors.company?.message}
              />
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
                required
                type="tel"
                autoComplete="tel"
                registration={register("phone")}
                error={errors.phone?.message}
              />
              <SelectField
                label="Country"
                required
                placeholder="Choose a country"
                options={countryOptions}
                registration={register("country")}
                error={errors.country?.message}
              />
              <SelectField
                label="Business type"
                required
                placeholder="Choose one"
                options={BUSINESS_TYPES.map((t) => ({ value: t, label: t }))}
                registration={register("businessType")}
                error={errors.businessType?.message}
              />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-forest">
                  Products and quantities
                </legend>
                <ul className="space-y-3">
                  {fields.map((field, i) => {
                    const product = getProducts().find((p) => p.id === items?.[i]?.productId);
                    const itemErrors = errors.items?.[i];
                    return (
                      <li
                        key={field.id}
                        className="grid gap-3 rounded-card border border-gold/30 bg-cream p-3 sm:grid-cols-[1.6fr_1fr_0.8fr_auto] sm:items-end"
                      >
                        <SelectField
                          label={`Product ${i + 1}`}
                          required
                          placeholder="Choose a product"
                          options={getProducts().map((p) => ({ value: p.id, label: p.name }))}
                          registration={register(`items.${i}.productId`)}
                          error={itemErrors?.productId?.message}
                        />
                        <SelectField
                          label="Size"
                          placeholder="Any size"
                          options={(product?.variants ?? []).map((v) => ({
                            value: v.id,
                            label: v.label,
                          }))}
                          registration={register(`items.${i}.variantId`)}
                          disabled={!product}
                        />
                        <TextField
                          label="Quantity"
                          required
                          type="number"
                          min={1}
                          inputMode="numeric"
                          hint={
                            product
                              ? `MOQ ${product.moq.toLocaleString("en-IN")} ${product.moqUnit}`
                              : undefined
                          }
                          registration={register(`items.${i}.quantity`, { valueAsNumber: true })}
                          error={itemErrors?.quantity?.message}
                        />
                        <button
                          type="button"
                          onClick={() => remove(i)}
                          disabled={fields.length === 1}
                          className="flex h-10 w-10 items-center justify-center self-end rounded-full text-muted hover:bg-pale hover:text-forest disabled:opacity-30 sm:mb-0.5"
                          aria-label={`Remove product ${i + 1}`}
                        >
                          <Trash2 aria-hidden className="h-4 w-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {errors.items?.root?.message && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                    {errors.items.root.message}
                  </p>
                )}
                {fields.length < 10 && (
                  <button
                    type="button"
                    onClick={() => append({ productId: "", variantId: "", quantity: 500 })}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-forest/30 px-4 py-2 text-sm font-semibold text-forest hover:border-forest"
                  >
                    <Plus aria-hidden className="h-4 w-4" /> Add another product
                  </button>
                )}
              </fieldset>

              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-forest">
                  Packaging{" "}
                  <span aria-hidden className="text-gold-ink">
                    *
                  </span>
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PACKAGING.map((option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center gap-2.5 rounded-card border border-gold/30 px-3 py-2.5 text-sm has-checked:border-forest has-checked:bg-pale has-focus-visible:ring-2 has-focus-visible:ring-gold"
                    >
                      <input
                        type="checkbox"
                        value={option}
                        className="h-4 w-4 accent-forest"
                        {...register("packaging")}
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {errors.packaging?.message && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                    {errors.packaging.message}
                  </p>
                )}
              </fieldset>

              <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-forest"
                  {...register("samples")}
                />
                <span>
                  <strong className="text-forest">Send me samples first</strong>
                  <span className="block text-xs text-muted">
                    Paid samples, refunded against your first bulk order.
                  </span>
                </span>
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <TextareaField
                label="Message"
                required
                rows={6}
                placeholder="Target market, label requirements, delivery port, timelines…"
                registration={register("message")}
                error={errors.message?.message}
              />

              <div>
                <p className="mb-1.5 text-sm font-semibold text-forest">
                  Attachments <span className="font-normal text-muted">(optional)</span>
                </p>
                <label
                  htmlFor={fileInputId}
                  className="flex cursor-pointer flex-col items-center gap-2 rounded-card border-2 border-dashed border-gold/50 bg-cream px-4 py-6 text-center text-sm hover:border-forest has-focus-visible:ring-2 has-focus-visible:ring-gold"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    addFiles(e.dataTransfer.files);
                  }}
                >
                  <FileUp aria-hidden className="h-7 w-7 text-gold-ink" />
                  <span className="font-semibold text-forest">Choose files or drag them here</span>
                  <span className="text-xs text-muted">
                    Artwork, specs or price lists · PDF, JPG, PNG, DOCX, XLSX · up to {MAX_FILES}{" "}
                    files, {MAX_FILE_MB} MB each
                  </span>
                  <input
                    id={fileInputId}
                    type="file"
                    multiple
                    accept={ACCEPT}
                    className="sr-only"
                    onChange={(e) => {
                      addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
                {fileError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                    {fileError}
                  </p>
                )}
                {files.length > 0 && (
                  <ul className="mt-3 space-y-2" aria-label="Attached files">
                    {files.map((f, i) => (
                      <li
                        key={`${f.name}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-lg bg-pale px-3 py-2 text-sm"
                      >
                        <span className="truncate">
                          {f.name}{" "}
                          <span className="text-xs text-muted">
                            ({(f.size / 1024).toFixed(0)} KB)
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setFiles(files.filter((_, j) => j !== i))}
                          className="rounded-full p-1 text-muted hover:text-forest"
                          aria-label={`Remove ${f.name}`}
                        >
                          <X aria-hidden className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-xs text-muted">
                  Demo: file names are listed with your request; files are not uploaded.
                </p>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-forest"
                  aria-invalid={errors.consent ? "true" : "false"}
                  {...register("consent")}
                />
                <span>
                  I agree that RR Overseas may contact me about this request.
                  <span aria-hidden className="text-gold-ink">
                    {" "}
                    *
                  </span>
                </span>
              </label>
              {errors.consent?.message && (
                <p role="alert" className="-mt-3 text-xs font-medium text-red-700">
                  {errors.consent.message}
                </p>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <ReviewBlock title="Company" onEdit={() => setStep(0)}>
                <p>
                  <strong className="text-forest">{values.company}</strong> ({values.businessType})
                </p>
                <p>
                  {values.name} · {values.email} · {values.phone}
                </p>
                <p>{countryOptions.find((c) => c.value === values.country)?.label}</p>
              </ReviewBlock>
              <ReviewBlock title="Products & packaging" onEdit={() => setStep(1)}>
                <ul className="list-inside list-disc">
                  {values.items.map((item, i) => {
                    const p = getProducts().find((x) => x.id === item.productId);
                    const v = p?.variants.find((x) => x.id === item.variantId);
                    return (
                      <li key={i}>
                        {p?.name} ({v?.label ?? "any size"}) ×{" "}
                        {item.quantity.toLocaleString("en-IN")}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-1">Packaging: {values.packaging.join(", ")}</p>
                {values.samples && <p>Samples requested first</p>}
              </ReviewBlock>
              <ReviewBlock title="Message" onEdit={() => setStep(2)}>
                <p className="whitespace-pre-line">{values.message}</p>
                <p className="mt-1 text-xs text-muted">
                  Attachments: {files.length ? files.map((f) => f.name).join(", ") : "none"}
                </p>
              </ReviewBlock>
              {result && !result.ok && (
                <p role="alert" className="rounded-card bg-red-50 p-3 text-sm text-red-700">
                  {result.message}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-gold/30 pt-5">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-forest hover:bg-pale"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" /> Back
            </button>
          ) : (
            <span />
          )}
          {step < STEPS.length - 1 ? (
            <button key="continue" type="button" onClick={next} className="btn-green">
              Continue <ArrowRight aria-hidden className="h-4 w-4" />
            </button>
          ) : (
            <button
              key="submit"
              type="submit"
              disabled={isSubmitting}
              className="btn-gold px-8 disabled:opacity-70"
            >
              {isSubmitting ? "Sending…" : "Send quote request"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function ProgressSteps({ step, onJump }: { step: number; onJump: (i: number) => void }) {
  return (
    <nav aria-label="Quote form progress">
      <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-forest/10">
        <div
          className="h-full origin-left rounded-full bg-gold-btn transition-transform duration-500"
          style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
        />
      </div>
      <ol className="mt-4 grid grid-cols-4 gap-2">
        {STEPS.map((s, i) => {
          const done = i < step;
          return (
            <li key={s.title} aria-current={i === step ? "step" : undefined}>
              <button
                type="button"
                onClick={() => onJump(i)}
                disabled={!done}
                className="flex w-full flex-col items-center gap-1.5 text-center text-xs sm:text-sm"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 font-semibold",
                    i === step && "border-gold bg-gold-btn text-white",
                    done && "border-forest bg-forest text-white",
                    i > step && "border-forest/20 bg-white text-muted",
                  )}
                >
                  {done ? <CheckCircle2 aria-hidden className="h-4 w-4" /> : i + 1}
                </span>
                <span className={i === step ? "font-semibold text-forest" : "text-muted"}>
                  {s.title}
                  {done && <span className="sr-only"> (completed, go back)</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ReviewBlock({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-card border border-gold/30 bg-cream p-4 text-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-base">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gold-ink hover:underline"
        >
          <Pencil aria-hidden className="h-3 w-3" /> Edit <span className="sr-only">{title}</span>
        </button>
      </div>
      {children}
    </section>
  );
}
