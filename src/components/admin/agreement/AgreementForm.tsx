"use client";

import { createId } from "@/lib/admin/id";
import type {
  AgreementClause,
  AgreementData,
  PaymentScheduleRow,
} from "@/lib/admin/types";

type Props = {
  data: AgreementData;
  onChange: (next: AgreementData) => void;
  onReset: () => void;
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full border border-border bg-card px-3 py-2 text-sm outline-none ring-ring focus:ring-2";

export function AgreementForm({ data, onChange, onReset }: Props) {
  function patch(partial: Partial<AgreementData>) {
    onChange({ ...data, ...partial });
  }

  function updateSchedule(id: string, partial: Partial<PaymentScheduleRow>) {
    patch({
      paymentSchedule: data.paymentSchedule.map((row) =>
        row.id === id ? { ...row, ...partial } : row
      ),
    });
  }

  function updateClause(id: string, partial: Partial<AgreementClause>) {
    patch({
      clauses: data.clauses.map((clause) =>
        clause.id === id ? { ...clause, ...partial } : clause
      ),
    });
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          New Client Agreement
        </h1>
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Reset
        </button>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Cover</h2>
        <Field label="Agreement date">
          <input
            className={inputClass}
            value={data.agreementDate}
            onChange={(e) => patch({ agreementDate: e.target.value })}
            placeholder="DD-MM-YYYY"
          />
        </Field>
        <Field label="Cover intro">
          <textarea
            className={inputClass}
            rows={4}
            value={data.coverIntro}
            onChange={(e) => patch({ coverIntro: e.target.value })}
          />
        </Field>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Provider
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Name">
            <input
              className={inputClass}
              value={data.providerName}
              onChange={(e) => patch({ providerName: e.target.value })}
            />
          </Field>
          <Field label="Email">
            <input
              className={inputClass}
              value={data.providerEmail}
              onChange={(e) => patch({ providerEmail: e.target.value })}
            />
          </Field>
          <Field label="Phone">
            <input
              className={inputClass}
              value={data.providerPhone}
              onChange={(e) => patch({ providerPhone: e.target.value })}
            />
          </Field>
          <Field label="Created by">
            <input
              className={inputClass}
              value={data.createdBy}
              onChange={(e) => patch({ createdBy: e.target.value })}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Buyer</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Name">
            <input
              className={inputClass}
              value={data.buyerName}
              onChange={(e) => patch({ buyerName: e.target.value })}
            />
          </Field>
          <Field label="Business">
            <input
              className={inputClass}
              value={data.buyerBusiness}
              onChange={(e) => patch({ buyerBusiness: e.target.value })}
            />
          </Field>
          <Field label="Address">
            <input
              className={inputClass}
              value={data.buyerAddress}
              onChange={(e) => patch({ buyerAddress: e.target.value })}
            />
          </Field>
          <Field label="Phone">
            <input
              className={inputClass}
              value={data.buyerPhone}
              onChange={(e) => patch({ buyerPhone: e.target.value })}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Prepared for
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Client name">
            <input
              className={inputClass}
              value={data.clientName}
              onChange={(e) => patch({ clientName: e.target.value })}
            />
          </Field>
          <Field label="Business name">
            <input
              className={inputClass}
              value={data.businessName}
              onChange={(e) => patch({ businessName: e.target.value })}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Fees & schedule
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Total fee">
            <input
              className={inputClass}
              value={data.totalFee}
              onChange={(e) => patch({ totalFee: e.target.value })}
              placeholder="60000"
            />
          </Field>
          <Field label="Currency">
            <input
              className={inputClass}
              value={data.currency}
              onChange={(e) => patch({ currency: e.target.value })}
            />
          </Field>
        </div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Payment schedule
          </h3>
          <button
            type="button"
            className="bg-ink px-3 py-1.5 text-xs font-medium text-primary-foreground"
            onClick={() =>
              patch({
                paymentSchedule: [
                  ...data.paymentSchedule,
                  {
                    id: createId("ps"),
                    label: "Milestone",
                    percentage: "",
                    trigger: "",
                  },
                ],
              })
            }
          >
            + Add row
          </button>
        </div>
        {data.paymentSchedule.map((row) => (
          <div key={row.id} className="space-y-2 border border-border p-3">
            <div className="flex justify-end">
              <button
                type="button"
                className="text-xs text-destructive"
                onClick={() =>
                  patch({
                    paymentSchedule: data.paymentSchedule.filter(
                      (item) => item.id !== row.id
                    ),
                  })
                }
              >
                Remove
              </button>
            </div>
            <input
              className={inputClass}
              placeholder="Label"
              value={row.label}
              onChange={(e) => updateSchedule(row.id, { label: e.target.value })}
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                className={inputClass}
                placeholder="Percentage"
                value={row.percentage}
                onChange={(e) =>
                  updateSchedule(row.id, { percentage: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Trigger"
                value={row.trigger}
                onChange={(e) =>
                  updateSchedule(row.id, { trigger: e.target.value })
                }
              />
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Clauses
          </h2>
          <button
            type="button"
            className="bg-ink px-3 py-1.5 text-xs font-medium text-primary-foreground"
            onClick={() =>
              patch({
                clauses: [
                  ...data.clauses,
                  {
                    id: createId("cl"),
                    title: `${data.clauses.length + 1}. NEW CLAUSE`,
                    paragraphs: [""],
                  },
                ],
              })
            }
          >
            + Add clause
          </button>
        </div>
        {data.clauses.map((clause, index) => (
          <div key={clause.id} className="space-y-2 border border-border p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Clause {index + 1}
              </span>
              <button
                type="button"
                className="text-xs text-destructive"
                onClick={() =>
                  patch({
                    clauses: data.clauses.filter((item) => item.id !== clause.id),
                  })
                }
              >
                Remove
              </button>
            </div>
            <input
              className={inputClass}
              value={clause.title}
              onChange={(e) => updateClause(clause.id, { title: e.target.value })}
            />
            <textarea
              className={inputClass}
              rows={6}
              value={clause.paragraphs.join("\n\n")}
              onChange={(e) =>
                updateClause(clause.id, {
                  paragraphs: e.target.value
                    .split(/\n\s*\n/)
                    .map((part) => part.trim())
                    .filter(Boolean),
                })
              }
              placeholder="Separate paragraphs with a blank line"
            />
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Signatures
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Provider signature label">
            <input
              className={inputClass}
              value={data.providerSignatureLabel}
              onChange={(e) =>
                patch({ providerSignatureLabel: e.target.value })
              }
            />
          </Field>
          <Field label="Provider signer title">
            <input
              className={inputClass}
              value={data.providerSignerTitle}
              onChange={(e) => patch({ providerSignerTitle: e.target.value })}
            />
          </Field>
          <Field label="Client representative name">
            <input
              className={inputClass}
              value={data.clientRepresentativeName}
              onChange={(e) =>
                patch({ clientRepresentativeName: e.target.value })
              }
            />
          </Field>
          <Field label="Client representative title">
            <input
              className={inputClass}
              value={data.clientRepresentativeTitle}
              onChange={(e) =>
                patch({ clientRepresentativeTitle: e.target.value })
              }
            />
          </Field>
        </div>
      </section>
    </div>
  );
}
