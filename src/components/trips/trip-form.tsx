"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/auth/form-field";
import { AirportAutocomplete } from "@/components/ui/airport-autocomplete";
import type { TripInput } from "@/lib/trips/types";
import { validateTripInput } from "@/lib/trips/validation";

export function TripForm({
  initialValue,
  submitLabel,
  onSubmit,
  onDelete,
}: {
  initialValue?: TripInput;
  submitLabel: string;
  onSubmit: (input: TripInput) => Promise<void>;
  onDelete?: () => Promise<void>;
}) {
  const [values, setValues] = useState<TripInput>(
    initialValue ?? {
      name: "",
      origin: "",
      startDate: "",
      endDate: "",
      travelers: 1,
    },
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof TripInput, string>>
  >({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  function update<K extends keyof TripInput>(key: K, value: TripInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validateTripInput(values);
    setErrors(validationErrors);
    setFormError(null);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch {
      setFormError("Something went wrong saving this trip. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!onDelete) return;
    setIsDeleting(true);
    try {
      await onDelete();
    } catch {
      setFormError("Couldn't delete this trip. Try again.");
      setIsDeleting(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      <FormField
        id="name"
        label="Trip name"
        placeholder="Lisbon long weekend"
        value={values.name}
        onChange={(e) => update("name", e.target.value)}
        error={errors.name}
        disabled={isSubmitting || isDeleting}
      />

      <AirportAutocomplete
        id="origin"
        label="Origin"
        placeholder="Istanbul (IST)"
        value={values.origin}
        onChange={(v) => update("origin", v)}
        error={errors.origin}
        disabled={isSubmitting || isDeleting}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormField
          id="startDate"
          label="Start date"
          type="date"
          value={values.startDate}
          onChange={(e) => update("startDate", e.target.value)}
          error={errors.startDate}
          disabled={isSubmitting || isDeleting}
        />
        <FormField
          id="endDate"
          label="End date"
          type="date"
          value={values.endDate}
          onChange={(e) => update("endDate", e.target.value)}
          error={errors.endDate}
          disabled={isSubmitting || isDeleting}
        />
      </div>

      <FormField
        id="travelers"
        label="Travelers"
        type="number"
        min={1}
        value={values.travelers}
        onChange={(e) => update("travelers", Number(e.target.value))}
        error={errors.travelers}
        disabled={isSubmitting || isDeleting}
      />

      {formError && (
        <p role="alert" className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
          {formError}
        </p>
      )}

      <div className="flex items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting || isDeleting}
          className="flex-1 rounded-md bg-accent px-3.5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving…" : submitLabel}
        </button>

        {onDelete && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isSubmitting || isDeleting}
            className="rounded-md border border-border px-3.5 py-2.5 text-sm font-medium text-danger transition-colors hover:border-danger disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? "Deleting…" : "Delete"}
          </button>
        )}
      </div>
    </form>
  );
}
