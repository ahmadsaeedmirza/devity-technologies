import { createId } from "@/lib/admin/id";
import type { InvoiceData } from "@/lib/admin/types";

export function createDefaultInvoice(): InvoiceData {
  return {
    invoiceDate: new Date().toISOString().slice(0, 10),
    invoiceNumber: "",
    billedToName: "Ahmed Shehzad",
    billedToBusiness:
      "SpecsWear (Servaid Pharmacy Eastern Ave Bahria Town - Lahore)",
    billedToPhone: "0309-0411166",
    providerName: "DEVITY TECHNOLOGIES",
    providerEmail: "info@devitytechnologies.com",
    providerPhone1: "0301-3863973",
    providerPhone2: "0321-6554330",
    currency: "PKR",
    lineItems: [
      {
        id: createId("li"),
        title: "WEBSITE",
        description: "Complete Web Solution",
        quantity: "PRODUCT X 1",
        price: 35000,
      },
      {
        id: createId("li"),
        title: "ADMIN PANEL",
        description: "Admin Panel For Management",
        quantity: "PRODUCT X 1",
        price: 20000,
      },
      {
        id: createId("li"),
        title: "HOSTING & MAINTENANCE",
        description: "Monthly Web Hosting & Maintenance",
        quantity: "MONTHLY CHARGES",
        price: 5000,
      },
    ],
    paymentMethods: [
      {
        id: createId("pm"),
        label: "BANK TRANSFER",
        detail: "please contact us to get account information",
      },
      {
        id: createId("pm"),
        label: "CASH",
        detail: "",
      },
    ],
    agreementFooter:
      "All payments are due in strict accordance with the terms and conditions outlined in the mutually executed Client Agreement. Thank you for your business!",
    website: "www.devitytechnologies.com",
  };
}

export function calcInvoiceTotal(data: InvoiceData): number {
  return data.lineItems.reduce((sum, item) => {
    const price = Number(item.price);
    return sum + (Number.isFinite(price) ? price : 0);
  }, 0);
}

export function formatMoney(amount: number, currency: string): string {
  const rounded = Math.round(amount);
  const formatted = rounded.toLocaleString("en-US");
  return `${currency} ${formatted}`;
}
