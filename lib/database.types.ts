import type { EnquiryStatus } from "@/lib/validation/enquiry";

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type EnquiryRow = {
  id: string;
  project_type: string;
  goals: string;
  features: string[];
  feature_details: string;
  budget: string;
  timescale: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  consent: boolean;
  status: EnquiryStatus;
  source: string;
  created_at: string;
  updated_at: string;
};

export type EnquiryNoteRow = {
  id: string;
  enquiry_id: string;
  author_id: string;
  body: string;
  created_at: string;
  updated_at: string;
};

export type EnquiryStatusHistoryRow = {
  id: string;
  enquiry_id: string;
  from_status: EnquiryStatus | null;
  to_status: EnquiryStatus;
  changed_by: string | null;
  created_at: string;
};

type TableDefinition<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      enquiries: TableDefinition<
        EnquiryRow,
        Omit<EnquiryRow, "id" | "created_at" | "updated_at" | "status" | "source"> & {
          id?: string;
          status?: EnquiryStatus;
          source?: string;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<EnquiryRow, "id" | "created_at">>
      >;
      enquiry_notes: TableDefinition<
        EnquiryNoteRow,
        Omit<EnquiryNoteRow, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        },
        Partial<Omit<EnquiryNoteRow, "id" | "enquiry_id" | "author_id" | "created_at">>
      >;
      enquiry_status_history: TableDefinition<
        EnquiryStatusHistoryRow,
        Omit<EnquiryStatusHistoryRow, "id" | "created_at"> & { id?: string; created_at?: string },
        never
      >;
    };
    Views: Record<string, never>;
    Functions: {
      consume_enquiry_rate_limit: {
        Args: { p_key: string; p_max: number; p_window_seconds: number };
        Returns: Array<{ allowed: boolean; retry_after_seconds: number }>;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
