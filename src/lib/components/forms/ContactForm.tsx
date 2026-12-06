"use client";

import { useId, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import cn from "classnames";
import { useLocale, useTranslations } from "next-intl";
import { Check, Send, Loader2, Clock, ChevronDown } from "lucide-react";
import {
  getContactSchema,
  type ContactFormData,
} from "@/schemas/contact-schema";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { Textarea } from "@/lib/components/ui/textarea";
import { Label } from "@/lib/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import PhoneNumber from "@/lib/components/forms/blocks/PhoneNumber";
import FileUpload from "@/lib/components/forms/blocks/FileUpload";
import type { SubmitState } from "@/types/contact";
import { RESPONSE_HOURS } from "@/config";

const fieldClass =
  "h-auto px-4 py-3 bg-surface border-fg-muted text-fg-primary placeholder:text-fg-muted focus-visible:border-ring focus-visible:ring-ring/40 rounded-lg";

const labelClass = "text-sm font-medium text-fg-secondary";
const errorClass = "text-sm text-destructive-text";

/** collapseOptional: the homepage tucks phone, budget and attachment into a closed "More details" disclosure. */
export default function ContactForm({ collapseOptional = false }: { collapseOptional?: boolean }) {
  const t = useTranslations("pages.homepage.contact");
  const budgetOptions = t.raw("form.budget.options") as {
    value: string;
    label: string;
  }[];

  const locale = useLocale();
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [rateLimitMessage, setRateLimitMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const contactSchema = getContactSchema({
    nameMin: t("form.errors.nameMin"),
    emailInvalid: t("form.errors.emailInvalid"),
    messageMin: t("form.errors.messageMin"),
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitState("loading");
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      if (data.budget) formData.append("budget", data.budget);
      formData.append("message", data.message);
      if (data.phone) formData.append("phone", data.phone);
      if (file) formData.append("attachment", file);

      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      if (res.status === 429) {
        const data = await res.json();
        setRateLimitMessage(data.message ?? t("rateLimited.defaultMessage"));
        setSubmitState("rate_limited");
        return;
      }
      if (!res.ok) throw new Error("Failed to send");
      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <div className="ycb-card rounded-2xl p-6 sm:p-8">
      {submitState === "success" ? (
        <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand flex items-center justify-center">
            <Check className="w-8 h-8 text-brand-fg" />
          </div>
          <h3 className="text-xl font-semibold text-fg-primary">{t("success.title")}</h3>
          <p className="text-fg-muted text-sm max-w-xs">
            {t("success.description", { hours: RESPONSE_HOURS })}
          </p>
          <Button
            variant="link"
            className="text-link"
            onClick={() => setSubmitState("idle")}
          >
            {t("success.sendAnother")}
          </Button>
        </div>
      ) : submitState === "rate_limited" ? (
        <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-contrast/20 border border-line flex items-center justify-center">
            <Clock className="w-8 h-8 text-fg-muted" />
          </div>
          <h3 className="text-xl font-semibold text-fg-primary">
            {t("rateLimited.title")}
          </h3>
          <p className="text-fg-muted text-sm max-w-xs">{rateLimitMessage}</p>
          <Button
            variant="link"
            className="text-link"
            onClick={() => setSubmitState("idle")}
          >
            {t("rateLimited.backToForm")}
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-5"
        >
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={fid("name")} className={labelClass}>
              {t("form.name.label")}
            </Label>
            <Input
              {...register("name")}
              id={fid("name")}
              aria-describedby={errors.name ? fid("name-error") : undefined}
              type="text"
              placeholder={t("form.name.placeholder")}
              aria-invalid={!!errors.name}
              className={fieldClass}
            />
            {errors.name && (
              <p id={fid("name-error")} role="alert" className={errorClass}>
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor={fid("email")} className={labelClass}>
              {t("form.email.label")}
            </Label>
            <Input
              {...register("email")}
              id={fid("email")}
              aria-describedby={errors.email ? fid("email-error") : undefined}
              type="email"
              placeholder={t("form.email.placeholder")}
              aria-invalid={!!errors.email}
              className={fieldClass}
            />
            {errors.email && (
              <p id={fid("email-error")} role="alert" className={errorClass}>
                {errors.email.message}
              </p>
            )}
          </div>

          {collapseOptional ? (
            <>
              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={fid("message")} className={labelClass}>
                  {t("form.message.label")}
                </Label>
                <Textarea
                  {...register("message")}
                  id={fid("message")}
                  aria-describedby={errors.message ? fid("message-error") : undefined}
                  rows={6}
                  placeholder={t("form.message.placeholder")}
                  aria-invalid={!!errors.message}
                  className={cn(fieldClass, "resize-none")}
                />
                {errors.message && (
                  <p id={fid("message-error")} role="alert" className={errorClass}>
                    {errors.message.message}
                  </p>
                )}
              </div>


              {/* Optional details: closed by default, so the form asks for three things first. */}
              <details className="group rounded-xl border border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-fg-primary">{t("form.details.label")}</span>
                    <span className="text-sm text-fg-muted">{t("form.details.hint")}</span>
                  </span>
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="flex flex-col gap-5 px-4 pb-5 pt-2">
                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={fid("phone")} className={labelClass}>
                      {t("form.phone.label")}
                    </Label>
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field }) => (
                        <PhoneNumber
                          id={fid("phone")}
                          defaultCountry={locale === "hu" ? "hu" : "us"}
                          value={field.value ?? ""}
                          onChange={field.onChange}
                          placeholder={t("form.phone.placeholder")}
                        />
                      )}
                    />
                  </div>

                  {/* Budget */}
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={fid("budget")} className={labelClass}>
                      {t("form.budget.label")}
                    </Label>
                    <Controller
                      name="budget"
                      control={control}
                      render={({ field }) => (
                        <Select
                          value={field.value ?? ""}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger id={fid("budget")} className={cn(fieldClass, "w-full")}>
                            <SelectValue placeholder={t("form.budget.placeholder")}>
                              {
                                budgetOptions.find((o) => o.value === field.value)
                                  ?.label
                              }
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            {budgetOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>

                  {/* Attachment */}
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={fid("attachment")} className={labelClass}>
                      {t("form.attachment.label")}
                    </Label>
                    <FileUpload
                      id={fid("attachment")}
                      onChange={setFile}
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      compact
                      labels={{
                        clickToUpload: t("form.attachment.clickToUpload"),
                        dragAndDrop: t("form.attachment.dragAndDrop"),
                      }}
                    />
                  </div>

                </div>
              </details>
            </>
          ) : (
            <>
              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={fid("phone")} className={labelClass}>
                  {t("form.phone.label")}
                </Label>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <PhoneNumber
                      id={fid("phone")}
                      defaultCountry={locale === "hu" ? "hu" : "us"}
                      value={field.value ?? ""}
                      onChange={field.onChange}
                      placeholder={t("form.phone.placeholder")}
                    />
                  )}
                />
              </div>

              {/* Budget */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={fid("budget")} className={labelClass}>
                  {t("form.budget.label")}
                </Label>
                <Controller
                  name="budget"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value ?? ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger id={fid("budget")} className={cn(fieldClass, "w-full")}>
                        <SelectValue placeholder={t("form.budget.placeholder")}>
                          {
                            budgetOptions.find((o) => o.value === field.value)
                              ?.label
                          }
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {budgetOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={fid("message")} className={labelClass}>
                  {t("form.message.label")}
                </Label>
                <Textarea
                  {...register("message")}
                  id={fid("message")}
                  aria-describedby={errors.message ? fid("message-error") : undefined}
                  rows={6}
                  placeholder={t("form.message.placeholder")}
                  aria-invalid={!!errors.message}
                  className={cn(fieldClass, "resize-none")}
                />
                {errors.message && (
                  <p id={fid("message-error")} role="alert" className={errorClass}>
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Attachment */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor={fid("attachment")} className={labelClass}>
                  {t("form.attachment.label")}
                </Label>
                <FileUpload
                  id={fid("attachment")}
                  onChange={setFile}
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  compact
                  labels={{
                    clickToUpload: t("form.attachment.clickToUpload"),
                    dragAndDrop: t("form.attachment.dragAndDrop"),
                  }}
                />
              </div>

            </>
          )}

          {submitState === "error" && (
            <p role="alert" className="text-sm text-destructive-text text-center">
              {t("form.errors.generic")}
            </p>
          )}

          <Button
            type="submit"
            disabled={submitState === "loading"}
            icon={
              submitState === "loading" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )
            }
            iconPosition={submitState === "loading" ? "before" : "after"}
            className="w-full h-auto py-3.5 rounded-full border border-brand-lighter light:border-brand bg-brand hover:bg-brand-dark active:bg-brand-darker text-brand-fg font-medium text-base gap-2"
          >
            {submitState === "loading" ? t("form.sending") : t("form.submit")}
          </Button>

          <p className="text-center text-xs text-fg-muted">
            {t("form.privacyNote")}
          </p>
        </form>
      )}
    </div>
  );
}
