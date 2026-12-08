import "server-only";

import { Resend } from "resend";
import type { EnquiryInput } from "@/lib/validation/enquiry";
import { budgets, projectTypes, timescales } from "@/lib/validation/enquiry";
import { getResendConfig } from "@/lib/env";
import { escapeHtml } from "@/lib/html";

function optionLabel<T extends ReadonlyArray<{ value: string; label: string }>>(items: T, value: string) {
  return items.find((item) => item.value === value)?.label ?? value;
}

function safe(value: string | undefined) {
  return escapeHtml(value?.trim() || "Not supplied");
}

export async function sendEnquiryEmails(enquiry: EnquiryInput, reference: string) {
  const config = getResendConfig();
  if (!config) return { configured: false, delivered: false } as const;

  const resend = new Resend(config.apiKey);
  const projectType = optionLabel(projectTypes, enquiry.projectType);
  const budget = optionLabel(budgets, enquiry.budget);
  const timescale = optionLabel(timescales, enquiry.timescale);
  const features = enquiry.features.map((feature) => `<li>${safe(feature)}</li>`).join("");
  const customerReference = reference.slice(0, 8);

  const customerHtml = `
    <div style="font-family:Arial,sans-serif;color:#17131f;line-height:1.65;max-width:620px;margin:auto">
      <p style="color:#7138e8;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Cognify Digital</p>
      <h1 style="font-size:28px;line-height:1.2">Thanks, ${safe(enquiry.name)}. Your enquiry is safely recorded.</h1>
      <p>We have received your ${safe(projectType.toLowerCase())} enquiry and will review the detail before responding.</p>
      <p><strong>Reference:</strong> ${safe(customerReference)}</p>
      <p>This message confirms receipt only. It is not a quote, acceptance of work or confirmed delivery date.</p>
      <hr style="border:0;border-top:1px solid #e6e0ee;margin:28px 0">
      <p style="font-size:13px;color:#655e6e">You received this transactional email because an enquiry was submitted using ${safe(enquiry.email)}.</p>
    </div>`;

  const internalHtml = `
    <div style="font-family:Arial,sans-serif;color:#17131f;line-height:1.55;max-width:700px;margin:auto">
      <p style="color:#7138e8;font-weight:700;text-transform:uppercase">New website enquiry</p>
      <h1 style="font-size:26px">${safe(enquiry.name)}${enquiry.company ? ` — ${safe(enquiry.company)}` : ""}</h1>
      <p><strong>Reference:</strong> ${safe(reference)}<br><strong>Project:</strong> ${safe(projectType)}<br><strong>Budget:</strong> ${safe(budget)}<br><strong>Timescale:</strong> ${safe(timescale)}</p>
      <h2 style="font-size:18px">Goals</h2><p>${safe(enquiry.goals).replaceAll("\n", "<br>")}</p>
      <h2 style="font-size:18px">Features</h2><ul>${features}</ul>
      ${enquiry.featureDetails ? `<p>${safe(enquiry.featureDetails).replaceAll("\n", "<br>")}</p>` : ""}
      <h2 style="font-size:18px">Contact</h2><p>${safe(enquiry.email)}<br>${safe(enquiry.phone)}</p>
      <p><a href="${safe(`${process.env.NEXT_PUBLIC_SITE_URL || "https://www.cognifydigital.uk"}/admin/enquiries/${reference}`)}">Open the private enquiry record</a></p>
    </div>`;

  const [customer, internal] = await Promise.allSettled([
    resend.emails.send({
      from: config.fromEmail,
      to: enquiry.email,
      subject: `We received your Cognify Digital enquiry (${customerReference})`,
      html: customerHtml,
      text: `Thanks, ${enquiry.name}. We received your enquiry. Reference: ${customerReference}. This is a receipt confirmation, not a quote or confirmed delivery date.`,
    }),
    resend.emails.send({
      from: config.fromEmail,
      to: config.notificationEmail,
      replyTo: enquiry.email,
      subject: `New enquiry: ${projectType} — ${enquiry.name}`,
      html: internalHtml,
      text: `New enquiry ${reference}\nName: ${enquiry.name}\nCompany: ${enquiry.company || "Not supplied"}\nEmail: ${enquiry.email}\nProject: ${projectType}\nBudget: ${budget}\nTimescale: ${timescale}\n\nGoals:\n${enquiry.goals}`,
    }),
  ]);

  const delivered = [customer, internal].every(
    (result) => result.status === "fulfilled" && !result.value.error,
  );
  return { configured: true, delivered } as const;
}
