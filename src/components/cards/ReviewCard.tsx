import { useState } from "react";
import { Star, BadgeCheck, Flag } from "lucide-react";
import type { Review } from "../../types";
import { Avatar } from "../ui/Avatar";
import { formatDate } from "../../utils/format";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { useToast } from "../../context/ToastContext";
import * as reviewService from "../../services/reviewService";

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={14} className={i <= value ? "fill-marigold-500 text-marigold-500" : "text-line"} />
      ))}
    </span>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  const [reportOpen, setReportOpen] = useState(false);
  const [reported, setReported] = useState(review.reported ?? false);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  const submitReport = async () => {
    setSubmitting(true);
    await reviewService.reportReview(review.id);
    setSubmitting(false);
    setReported(true);
    setReportOpen(false);
    toast.show("Review reported. Our team will look into it.", "info");
  };

  const breakdown: [string, number][] = [
    ["Work quality", review.scores.workQuality],
    ["Punctuality", review.scores.punctuality],
    ["Teamwork", review.scores.teamwork],
    ["Professional behaviour", review.scores.professionalism],
  ];

  return (
    <article className="card p-5">
      <div className="flex items-start gap-3">
        <Avatar name={review.fromName} size={40} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="font-display font-semibold text-ink">{review.fromName}</p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-500">
              <BadgeCheck size={13} />
              Verified event
            </span>
          </div>
          <p className="mt-0.5 text-sm text-ink-soft">{review.eventTitle} · {formatDate(review.createdAt)}</p>
        </div>
        <Stars value={review.scores.overall} />
      </div>

      {review.comment && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{review.comment}</p>}

      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-3 text-sm sm:grid-cols-4">
        {breakdown.map(([label, score]) => (
          <div key={label}>
            <dt className="text-xs text-ink-faint">{label}</dt>
            <dd className="mt-0.5 font-semibold text-ink">{score.toFixed(1)}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex justify-end">
        {reported ? (
          <span className="text-xs text-ink-faint">Reported</span>
        ) : (
          <button onClick={() => setReportOpen(true)} className="inline-flex items-center gap-1.5 text-xs text-ink-faint hover:text-rose-500 transition-colors">
            <Flag size={12} />
            Report review
          </button>
        )}
      </div>

      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Report this review"
        description="Tell us this review breaks the rules and our team will review it. The review stays visible until we decide."
        footer={
          <>
            <Button variant="secondary" onClick={() => setReportOpen(false)}>Cancel</Button>
            <Button variant="danger" loading={submitting} onClick={submitReport}>Report review</Button>
          </>
        }
      >
        <p className="text-sm text-ink-soft">
          Reviews can be reported for abusive language, false claims about what happened at the event, or content unrelated to the work.
        </p>
      </Modal>
    </article>
  );
}
