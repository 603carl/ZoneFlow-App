"use client";

import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const FormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.enum(["Support", "Sales", "Technical", "General"]),
  message: z.string().min(10, "Message is too short").max(2000, "Message is too long"),
  priority: z.enum(["Low", "Medium", "High"]).default("Low"),
});

// Align type with resolver input
type FormValues = z.input<typeof FormSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { subject: "Support", priority: "Low" },
  });

  async function onSubmit(values: FormValues) {
    try {
      setStatus("loading");
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("email", values.email);
      formData.append("subject", values.subject);
      formData.append("message", values.message);
      formData.append("priority", (values.priority ?? "Low") as string);
      const fileInput = (document.getElementById("file") as HTMLInputElement | null);
      if (fileInput?.files?.[0]) formData.append("file", fileInput.files[0]);

      const res = await fetch("/api/contact", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm">Name</label>
          <input {...register("name")} className="mt-1 w-full h-11 rounded-[var(--radius-md)] border px-3 border-[color-mix(in oklab,var(--foreground) 15%, transparent)] bg-white" />
          {errors.name && <p className="text-xs text-[var(--error)] mt-1">{String(errors.name.message)}</p>}
        </div>
        <div>
          <label className="text-sm">Email</label>
          <input type="email" {...register("email")} className="mt-1 w-full h-11 rounded-[var(--radius-md)] border px-3 border-[color-mix(in oklab,var(--foreground) 15%, transparent)] bg-white" />
          {errors.email && <p className="text-xs text-[var(--error)] mt-1">{String(errors.email.message)}</p>}
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="text-sm">Subject</label>
          <select {...register("subject")} className="mt-1 w-full h-11 rounded-[var(--radius-md)] border px-3 border-[color-mix(in oklab,var(--foreground) 15%, transparent)] bg-white">
            <option>Support</option>
            <option>Sales</option>
            <option>Technical</option>
            <option>General</option>
          </select>
        </div>
        <div>
          <label className="text-sm">Priority</label>
          <select {...register("priority")} className="mt-1 w-full h-11 rounded-[var(--radius-md)] border px-3 border-[color-mix(in oklab,var(--foreground) 15%, transparent)] bg-white">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div>
          <label className="text-sm">Attachment (optional)</label>
          <input id="file" type="file" className="mt-1 w-full h-11 rounded-[var(--radius-md)] border px-3 border-[color-mix(in oklab,var(--foreground) 15%, transparent)] bg-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:bg-[var(--muted)]/70 file:text-[var(--foreground)]" />
        </div>
      </div>
      <div>
        <label className="text-sm">Message</label>
        <textarea {...register("message")} rows={6} maxLength={2000} className="mt-1 w-full rounded-[var(--radius-md)] border px-3 py-2 border-[color-mix(in oklab,var(--foreground) 15%, transparent)] bg-white" />
        {errors.message && <p className="text-xs text-[var(--error)] mt-1">{String(errors.message.message)}</p>}
      </div>
      <div className="flex items-center gap-3">
        <Button disabled={status === "loading"}>{status === "loading" ? "Sending..." : "Submit"}</Button>
        {status === "success" && <span className="text-[var(--success)] text-sm">Message sent! We will reply shortly.</span>}
        {status === "error" && <span className="text-[var(--error)] text-sm">Something went wrong. Please try again.</span>}
      </div>
    </form>
  );
}