"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminContext } from "@/lib/auth";
import { enquiryStatuses } from "@/lib/validation/enquiry";

const idSchema = z.uuid();
const statusSchema = z.enum(enquiryStatuses);
const noteSchema = z.string().trim().min(1).max(4000);

export async function updateEnquiryStatus(formData: FormData) {
  const id = idSchema.safeParse(formData.get("id"));
  const status = statusSchema.safeParse(formData.get("status"));
  if (!id.success || !status.success) throw new Error("Invalid status update");

  const { supabase } = await requireAdminContext();
  const { error } = await supabase.from("enquiries").update({ status: status.data }).eq("id", id.data);
  if (error) throw new Error("The enquiry status could not be updated");
  revalidatePath("/admin");
  revalidatePath(`/admin/enquiries/${id.data}`);
}

export async function addEnquiryNote(formData: FormData) {
  const id = idSchema.safeParse(formData.get("id"));
  const body = noteSchema.safeParse(formData.get("body"));
  if (!id.success || !body.success) throw new Error("Enter a valid internal note");

  const { supabase, claims } = await requireAdminContext();
  const { error } = await supabase.from("enquiry_notes").insert({
    enquiry_id: id.data,
    author_id: claims.sub,
    body: body.data,
  });
  if (error) throw new Error("The internal note could not be saved");
  revalidatePath(`/admin/enquiries/${id.data}`);
}
