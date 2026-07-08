import { ProfileForm } from "@/components/profile/profile-form";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-lg">
      <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 text-xs text-accent">
        Profile
      </span>
      <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
        Your defaults
      </h1>
      <p className="mt-2 text-sm text-muted">
        Used to pre-fill flight search and personalize AI suggestions.
      </p>

      <div className="mt-8">
        <ProfileForm />
      </div>
    </div>
  );
}
