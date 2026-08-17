import { formatCurrency } from "@/lib/format";

interface FundingProgressProps {
  raised: number;
  goal: number;
  percentage: number;
  supporterCount?: number;
  compact?: boolean;
}

export function FundingProgress({
  raised,
  goal,
  percentage,
  supporterCount,
  compact = false,
}: FundingProgressProps) {
  return (
    <div>
      {!compact && (
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Raised
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">
              {formatCurrency(raised)}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Goal
            </p>
            <p className="mt-1 text-sm text-foreground">
              {formatCurrency(goal)}
            </p>
          </div>
        </div>
      )}

      <div
        className="relative h-1.5 w-full bg-border"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percentage}% funded`}
      >
        <div
          className="absolute inset-y-0 left-0 bg-accent transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
        <div
          className="absolute inset-y-0 left-0 bg-accent/30"
          style={{ width: `${Math.min(percentage + 8, 100)}%` }}
        />
      </div>

      {!compact && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
          <span>{percentage}% funded</span>
          {supporterCount !== undefined && (
            <span>{supporterCount} supporters</span>
          )}
        </div>
      )}

      {compact && (
        <p className="mt-3 font-mono text-[11px] tracking-[0.1em] text-foreground">
          {formatCurrency(raised)}{" "}
          <span className="text-muted">raised</span>
        </p>
      )}
    </div>
  );
}
