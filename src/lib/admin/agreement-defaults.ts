import { createId } from "@/lib/admin/id";
import type { AgreementData } from "@/lib/admin/types";

export function createDefaultAgreement(): AgreementData {
  return {
    agreementDate: "DD-MM-YYYY",
    coverIntro:
      "This agreement outlines the professional terms, project scope, and legal conditions governing the development and design services provided by Devity Technologies. It establishes a collaborative framework to ensure successful project delivery and mutual protection.",
    providerName: "Devity Technologies",
    providerEmail: "info@devitytechnologies.com",
    providerPhone: "0321-6554330",
    buyerName: "",
    buyerBusiness: "",
    buyerAddress: "",
    buyerPhone: "",
    createdBy: "Devity Technologies",
    clientName: "",
    businessName: "",
    totalFee: "",
    currency: "PKR",
    paymentSchedule: [
      {
        id: createId("ps"),
        label: "Deposit",
        percentage: "30%",
        trigger: "due upon signing prior to project kick-off.",
      },
      {
        id: createId("ps"),
        label: "Milestone 1",
        percentage: "40%",
        trigger: "due upon approval of UI/UX Designs / Beta Version.",
      },
      {
        id: createId("ps"),
        label: "Final Milestone",
        percentage: "30%",
        trigger: "due upon final approval, prior to deployment/handover.",
      },
    ],
    clauses: [
      {
        id: createId("cl"),
        title: "1. SCOPE OF WORK & CLIENT RESPONSIBILITIES:",
        paragraphs: [
          'Devity Technologies agrees to perform the development and design services outlined in "Exhibit A: Scope of Work" attached to this document. Any additional features or modifications requested outside of Exhibit A will require a separate, mutually signed Change Order.',
          "Project Timeline & Deliverables: The project commencement date, expected completion date, complete deliverables list, and specific revision limits are strictly governed by Exhibit A.",
          "Client Review & Deemed Approval: The Client is responsible for providing timely feedback, business information, and required assets. If the Client does not provide feedback or requested materials within 7 business days of a sub-milestone submission, the deliverable shall be automatically deemed approved, and Devity Technologies reserves the right to adjust the overall project timeline accordingly.",
        ],
      },
      {
        id: createId("cl"),
        title: "2. FEES AND PAYMENT",
        paragraphs: [
          // Fee + schedule are injected dynamically in the PDF from form fields.
          "Invoices & Late Payments: Invoices are due within 3 days of receipt. Work will only be started upon transfer of the initial deposit. Late payments shall incur a fee of 2% per month, and project work may be suspended entirely by Devity Technologies until all outstanding payments are received.",
          "Refund Policy: The initial deposit is strictly non-refundable once project work has commenced.",
        ],
      },
      {
        id: createId("cl"),
        title: "3. INTELLECTUAL PROPERTY",
        paragraphs: [
          "Conditional Transfer of Rights: Ownership of the final custom deliverables transfers to the Client only after final and full payment has been received by Devity Technologies. Until full payment is cleared, all intellectual property rights, titles, and interests remain exclusively with Devity Technologies.",
          "Pre-Existing Materials: Devity Technologies retains all rights to its pre-existing materials, developer tools, software modules, and generic boilerplate code used during development.",
        ],
      },
      {
        id: createId("cl"),
        title: "4. ACCEPTANCE TESTING",
        paragraphs: [
          "The Client shall have 7 business days after the delivery of any major milestone or final product deployment to test and formally accept the deliverables. Failure to report material defects in writing to Devity Technologies during this 7-day period shall legally constitute final acceptance of the work.",
        ],
      },
      {
        id: createId("cl"),
        title: "5. WARRANTY & SUPPORT",
        paragraphs: [
          "Devity Technologies provides a 30-day warranty period starting on the day of final product delivery. During this window, any critical bugs or deviations from the Scope of Work will be repaired at no additional cost. This warranty does not cover issues caused by third-party platform changes, server environment shifts, or external client modifications.",
        ],
      },
      {
        id: createId("cl"),
        title: "6. CONFIDENTIALITY",
        paragraphs: [
          "Both parties agree to keep strictly confidential any proprietary, technical, financial, or business information received during the course of the project. Neither party shall disclose or use this information for any purpose outside the scope of this project without explicit written consent.",
        ],
      },
      {
        id: createId("cl"),
        title: "7. LIMITATION OF LIABILITY & FORCE MAJEURE",
        paragraphs: [
          "In no event shall Devity Technologies be liable for any lost profits, data loss, or incidental damages. Devity Technologies' total liability under this agreement shall not exceed the total aggregate cash fee paid by the Client to the Provider.",
          "Neither party shall be liable for any failure or delay in performance due to circumstances beyond their reasonable control, including acts of God, network outages, war, or government restrictions.",
        ],
      },
      {
        id: createId("cl"),
        title: "8. TERMINATION",
        paragraphs: [
          "Either party may terminate this agreement with 14 days written notice. Upon termination, the Client shall immediately pay Devity Technologies for all completed work, milestones reached, and operational expenses incurred up to the effective termination date.",
          "Status of Unfinished Work: Upon termination, all unfinished work, source code, staging builds, graphics, and access credentials remain the exclusive property of Devity Technologies. No intellectual property rights or software packages will be handed over to the Client for incomplete milestones, and the initial deposit remains non-refundable.",
        ],
      },
      {
        id: createId("cl"),
        title: "9. GOVERNING LAW & JURISDICTION.",
        paragraphs: [
          "Governing Law: This Agreement shall be governed by and construed in accordance with the laws of Pakistan.",
          "Dispute Resolution: Any dispute, controversy, or claim arising out of or relating to this agreement shall be subject to the exclusive jurisdiction of the courts of Lahore, Pakistan.",
        ],
      },
    ],
    providerSignatureLabel: "FOR DEVITY TECHNOLOGIES:",
    providerSignerTitle: "FOUNDER OR CEO",
    clientRepresentativeName: "",
    clientRepresentativeTitle: "",
  };
}
