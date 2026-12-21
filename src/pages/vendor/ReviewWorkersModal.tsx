import { useState } from "react";
import { Star } from "lucide-react";
import { Modal } from "../../components/ui/Modal";
import { Button } from "../../components/ui/Button";
import { Avatar } from "../../components/ui/Avatar";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { useToast } from "../../context/ToastContext";
import * as reviewService from "../../services/reviewService";
import type { WorkerProfile, CateringEvent, ReviewScores } from "../../types";
import { cn } from "../../utils/cn";

const CRITERIA: { key: keyof ReviewScores; label: string }[] = [
  { key: "overall", label: "Overall" },
  { key: "workQuality", label: "Work quality" },
  { key: "punctuality", label: "Punctuality" },
  { key: "teamwork", label: "Teamwork" },
  { key: "professionalism", label: "Professional behaviour" },
];

function StarPicker({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-ink-soft">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" onClick={() => onChange(i)} aria-label={`${label}: ${i} of 5`} className="rounded p-0.5">
            <Star size={19} className={cn("transition-colors", i <= value ? "fill-marigold-500 text-marigold-500" : "text-line hover:text-marigold-100")} />
          </button>
        ))}
      </div>
    </div>
  );
}

interface Props {
  open: boolean;
  onClose: () => void;
  onFinished: () => void;
  event: CateringEvent;
  workers: WorkerProfile[];
  vendorId: string;
  vendorName: string;
}

export function ReviewWorkersModal({ open, onClose, onFinished, event, workers, vendorId, vendorName }: Props) {
  const toast = useToast();
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [scores, setScores] = useState<ReviewScores>({ overall: 5, workQuality: 5, punctuality: 5, teamwork: 5, professionalism: 5 });
  const [comment, setComment] = useState("");

  const worker = workers[index];
  const isLast = index === workers.length - 1;

  const reset = () => {
    setScores({ overall: 5, workQuality: 5, punctuality: 5, teamwork: 5, professionalism: 5 });
    setComment("");
  };

  const submit = async () => {
    if (!worker) return;
    setSaving(true);
    await reviewService.submitReview({
      eventId: event.id,
      eventTitle: event.title,
      fromId: vendorId,
      fromName: vendorName,
      toId: worker.id,
      scores,
      comment: comment.trim() || undefined,
    });
    setSaving(false);
    if (isLast) {
      toast.show(`Reviews submitted for ${workers.length} worker${workers.length > 1 ? "s" : ""}.`);
      onFinished();
    } else {
      setIndex((i) => i + 1);
      reset();
    }
  };

  if (!worker) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="md"
      title="Review your crew"
      description={`Worker ${index + 1} of ${workers.length} · ${event.title}`}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Finish later</Button>
          <Button loading={saving} onClick={submit}>{isLast ? "Submit and close event" : "Submit and next worker"}</Button>
        </>
      }
    >
      <ProgressBar progress={(index + 1) / workers.length} className="mb-5" />

      <div className="flex items-center gap-3">
        <Avatar name={worker.name} size={44} />
        <div>
          <p className="font-display font-bold">{worker.name}</p>
          <p className="text-sm text-ink-soft">Level {worker.level} · {worker.eventsCompleted} events completed</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-line pt-5">
        {CRITERIA.map(({ key, label }) => (
          <StarPicker key={key} label={label} value={scores[key]} onChange={(v) => setScores((s) => ({ ...s, [key]: v }))} />
        ))}
      </div>

      <div className="mt-5">
        <label htmlFor="review-comment" className="label">Written review <span className="font-normal text-ink-faint">· optional</span></label>
        <textarea
          id="review-comment"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="input resize-none"
          placeholder="What stood out about how they worked this event?"
        />
        <p className="mt-1.5 text-xs text-ink-faint">
          This review is permanent and visible on the worker's profile. They can't edit or remove it.
        </p>
      </div>
    </Modal>
  );
}
