import { Link } from "@tanstack/react-router";
import { Calendar, MapPin } from "lucide-react";
import type { Issue } from "@/data/types";
import { formatDate } from "@/lib/filters";
import { CategoryBadge, StatusBadge } from "./Badges";

export function IssueCard({ issue }: { issue: Issue }) {
  return (
    <Link
      to="/isu/$id"
      params={{ id: issue.id }}
      className="card-lift group flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft focus-visible:outline-2 focus-visible:outline-ring"
    >
      <div className="flex flex-wrap items-center gap-2">
        <CategoryBadge c={issue.category} />
        <StatusBadge s={issue.status} />
      </div>
      <h3 className="text-lg font-bold leading-snug group-hover:text-brand-red">{issue.headline}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{issue.summary}</p>
      <div className="mt-auto flex flex-col gap-1 pt-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{issue.locationLabel}</span>
        <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />Peristiwa: {formatDate(issue.eventDate)}</span>
      </div>
    </Link>
  );
}
