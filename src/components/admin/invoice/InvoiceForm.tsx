"use client";

import { createId } from "@/lib/admin/id";
import {
  calcInvoiceTotal,
  formatMoney,
} from "@/lib/admin/invoice-defaults";
import type { InvoiceData, InvoiceLineItem, PaymentMethod } from "@/lib/admin/types";

type Props = {
  data: InvoiceData;
  onChange: (next: InvoiceData) => void;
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

export function InvoiceForm({ data, onChange, onReset }: Props) {
  const total = calcInvoiceTotal(data);

  function patch(partial: Partial<InvoiceData>) {
    onChange({ ...data, ...partial });
  }

  function updateItem(id: string, partial: Partial<InvoiceLineItem>) {
    patch({
      lineItems: data.lineItems.map((item) =>
        item.id === id ? { ...item, ...partial } : item
      ),
    });
  }

  function moveItem(id: string, direction: -1 | 1) {
    const index = data.lineItems.findIndex((item) => item.id === id);
    if (index < 0) return;
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= data.lineItems.length) return;
    const copy = [...data.lineItems];
    const [row] = copy.splice(index, 1);
    copy.splice(nextIndex, 0, row);
    patch({ lineItems: copy });
  }

  function updatePayment(id: string, partial: Partial<PaymentMethod>) {
    patch({
      paymentMethods: data.paymentMethods.map((item) =>
        item.id === id ? { ...item, ...partial } : item
      ),
    });
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          New Invoice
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
        <h2 className="text-sm font-semibold uppercase tracking-wide">Meta</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Invoice date">
            <input
              type="date"
              className={inputClass}
              value={data.invoiceDate}
              onChange={(e) => patch({ invoiceDate: e.target.value })}
            />
          </Field>
          <Field label="Invoice number (optional)">
            <input
              className={inputClass}
              value={data.invoiceNumber}
              onChange={(e) => patch({ invoiceNumber: e.target.value })}
              placeholder="INV-001"
            />
          </Field>
          <Field label="Currency">
            <input
              className={inputClass}
              value={data.currency}
              onChange={(e) => patch({ currency: e.target.value })}
            />
          </Field>
          <Field label="Website footer">
            <input
              className={inputClass}
              value={data.website}
              onChange={(e) => patch({ website: e.target.value })}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Billed to
        </h2>
        <div className="grid gap-3">
          <Field label="Name">
            <input
              className={inputClass}
              value={data.billedToName}
              onChange={(e) => patch({ billedToName: e.target.value })}
            />
          </Field>
          <Field label="Business / address">
            <textarea
              className={inputClass}
              rows={3}
              value={data.billedToBusiness}
              onChange={(e) => patch({ billedToBusiness: e.target.value })}
            />
          </Field>
          <Field label="Phone">
            <input
              className={inputClass}
              value={data.billedToPhone}
              onChange={(e) => patch({ billedToPhone: e.target.value })}
            />
          </Field>
        </div>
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
          <Field label="Phone 1">
            <input
              className={inputClass}
              value={data.providerPhone1}
              onChange={(e) => patch({ providerPhone1: e.target.value })}
            />
          </Field>
          <Field label="Phone 2">
            <input
              className={inputClass}
              value={data.providerPhone2}
              onChange={(e) => patch({ providerPhone2: e.target.value })}
            />
          </Field>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Line items
          </h2>
          <button
            type="button"
            className="bg-ink px-3 py-1.5 text-xs font-medium text-primary-foreground"
            onClick={() =>
              patch({
                lineItems: [
                  ...data.lineItems,
                  {
                    id: createId("li"),
                    title: "",
                    description: "",
                    quantity: "PRODUCT X 1",
                    price: 0,
                  },
                ],
              })
            }
          >
            + Add row
          </button>
        </div>
        <div className="space-y-4">
          {data.lineItems.map((item, index) => (
            <div
              key={item.id}
              className="space-y-2 border border-border bg-card/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  Row {index + 1}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => moveItem(item.id, -1)}
                    disabled={index === 0}
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => moveItem(item.id, 1)}
                    disabled={index === data.lineItems.length - 1}
                  >
                    Down
                  </button>
                  <button
                    type="button"
                    className="text-xs text-destructive"
                    onClick={() =>
                      patch({
                        lineItems: data.lineItems.filter((row) => row.id !== item.id),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
              <input
                className={inputClass}
                placeholder="Item title"
                value={item.title}
                onChange={(e) => updateItem(item.id, { title: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Description"
                value={item.description}
                onChange={(e) =>
                  updateItem(item.id, { description: e.target.value })
                }
              />
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  className={inputClass}
                  placeholder="Quantity label"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(item.id, { quantity: e.target.value })
                  }
                />
                <input
                  type="number"
                  className={inputClass}
                  placeholder="Price"
                  value={item.price}
                  onChange={(e) =>
                    updateItem(item.id, {
                      price: Number(e.target.value) || 0,
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm font-medium">
          Total: {formatMoney(total, data.currency)}
        </p>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Payment methods
          </h2>
          <button
            type="button"
            className="bg-ink px-3 py-1.5 text-xs font-medium text-primary-foreground"
            onClick={() =>
              patch({
                paymentMethods: [
                  ...data.paymentMethods,
                  { id: createId("pm"), label: "", detail: "" },
                ],
              })
            }
          >
            + Add method
          </button>
        </div>
        {data.paymentMethods.map((method) => (
          <div key={method.id} className="space-y-2 border border-border p-3">
            <div className="flex justify-end">
              <button
                type="button"
                className="text-xs text-destructive"
                onClick={() =>
                  patch({
                    paymentMethods: data.paymentMethods.filter(
                      (row) => row.id !== method.id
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
              value={method.label}
              onChange={(e) =>
                updatePayment(method.id, { label: e.target.value })
              }
            />
            <input
              className={inputClass}
              placeholder="Detail (optional)"
              value={method.detail}
              onChange={(e) =>
                updatePayment(method.id, { detail: e.target.value })
              }
            />
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Agreement footer
        </h2>
        <textarea
          className={inputClass}
          rows={4}
          value={data.agreementFooter}
          onChange={(e) => patch({ agreementFooter: e.target.value })}
        />
      </section>
    </div>
  );
}
