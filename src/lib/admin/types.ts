export type InvoiceLineItem = {
  id: string;
  title: string;
  description: string;
  quantity: string;
  price: number;
};

export type PaymentMethod = {
  id: string;
  label: string;
  detail: string;
};

export type InvoiceData = {
  invoiceDate: string;
  invoiceNumber: string;
  billedToName: string;
  billedToBusiness: string;
  billedToPhone: string;
  providerName: string;
  providerEmail: string;
  providerPhone1: string;
  providerPhone2: string;
  currency: string;
  lineItems: InvoiceLineItem[];
  paymentMethods: PaymentMethod[];
  agreementFooter: string;
  website: string;
};

export type PaymentScheduleRow = {
  id: string;
  label: string;
  percentage: string;
  trigger: string;
};

export type AgreementClause = {
  id: string;
  title: string;
  /** Body paragraphs; each rendered as a bullet */
  paragraphs: string[];
};

export type AgreementData = {
  agreementDate: string;
  coverIntro: string;
  providerName: string;
  providerEmail: string;
  providerPhone: string;
  buyerName: string;
  buyerBusiness: string;
  buyerAddress: string;
  buyerPhone: string;
  createdBy: string;
  clientName: string;
  businessName: string;
  totalFee: string;
  currency: string;
  paymentSchedule: PaymentScheduleRow[];
  clauses: AgreementClause[];
  providerSignatureLabel: string;
  providerSignerTitle: string;
  clientRepresentativeName: string;
  clientRepresentativeTitle: string;
};
