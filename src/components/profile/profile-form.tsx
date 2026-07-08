"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/auth/form-field";
import { getProfile, updateProfile } from "@/lib/profile/profile-service";
import { CURRENCIES, TRAVEL_PREFERENCES } from "@/lib/profile/types";
import type { Profile } from "@/lib/profile/types";
import { validateProfile } from "@/lib/profile/validation";
import { useEffect } from "react";

export function ProfileForm() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<keyof Profile, string>>
  >({});
  const [isSaving, setIsSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    getProfile().then((result) => {
      if (!cancelled) setProfile(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function togglePreference(pref: Profile["preferences"][number]) {
    setProfile((p) =>
      p
        ? {
            ...p,
            preferences: p.preferences.includes(pref)
              ? p.preferences.filter((x) => x !== pref)
              : [...p.preferences, pref],
          }
        : p,
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!profile) return;
    const validationErrors = validateProfile(profile);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSaving(true);
    const saved = await updateProfile({
      ...profile,
      homeAirport: profile.homeAirport.trim().toUpperCase(),
    });
    setProfile(saved);
    setIsSaving(false);
    setSavedAt(Date.now());
  }

  if (!profile) {
    return (
      <div className="h-72 animate-pulse rounded-lg border border-border bg-surface" />
    );
  }

  return (
    <form
      className="space-y-6 rounded-lg border border-border bg-surface p-6"
      onSubmit={handleSubmit}
      noValidate
    >
      <FormField
        id="homeAirport"
        label="Home airport"
        placeholder="IST"
        maxLength={3}
        value={profile.homeAirport}
        onChange={(e) =>
          setProfile({ ...profile, homeAirport: e.target.value.toUpperCase() })
        }
        error={errors.homeAirport}
        disabled={isSaving}
      />
      <p className="-mt-4 text-xs text-muted">
        Used as the default origin in flight search.
      </p>

      <div>
        <label
          htmlFor="baseCurrency"
          className="block text-sm font-medium text-foreground"
        >
          Base currency
        </label>
        <select
          id="baseCurrency"
          value={profile.baseCurrency}
          onChange={(e) =>
            setProfile({
              ...profile,
              baseCurrency: e.target.value as Profile["baseCurrency"],
            })
          }
          disabled={isSaving}
          className="mt-1.5 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
        >
          {CURRENCIES.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-muted">
          Budget totals and flight prices are shown in this currency.
        </p>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-foreground">
          Travel preferences
        </legend>
        <div className="mt-2 space-y-2">
          {TRAVEL_PREFERENCES.map((pref) => (
            <label
              key={pref}
              className="flex items-center gap-2.5 text-sm text-foreground"
            >
              <input
                type="checkbox"
                checked={profile.preferences.includes(pref)}
                onChange={() => togglePreference(pref)}
                disabled={isSaving}
                className="h-4 w-4 rounded border-border accent-[var(--color-accent)]"
              />
              {pref}
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">
          These feed flight search filters and AI itinerary suggestions.
        </p>
      </fieldset>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving…" : "Save profile"}
        </button>
        {savedAt && !isSaving && (
          <span className="text-xs text-muted">Saved</span>
        )}
      </div>
    </form>
  );
}
