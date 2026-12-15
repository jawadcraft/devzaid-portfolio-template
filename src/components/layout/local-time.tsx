import { siteConfig } from "@/data/site";

export function LocalTime({ label = "Lahore" }: { label?: string }) {
  return (
    <span>
      {label} · {siteConfig.location.timezoneLabel}
    </span>
  );
}
