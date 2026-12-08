import "server-only";

type SupabasePublicConfig = {
  url: string;
  publishableKey: string;
};

type SupabaseSecretConfig = SupabasePublicConfig & {
  secretKey: string;
};

type ResendConfig = {
  apiKey: string;
  fromEmail: string;
  notificationEmail: string;
};

function nonEmpty(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function getSupabasePublicConfig(): SupabasePublicConfig | null {
  const url = nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const publishableKey = nonEmpty(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  if (!url || !publishableKey) return null;

  try {
    const parsed = new URL(url);
    const isLocalHttp =
      parsed.protocol === "http:" &&
      (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost");
    if (parsed.protocol !== "https:" && !isLocalHttp) {
      return null;
    }
  } catch {
    return null;
  }

  return { url, publishableKey };
}

export function getSupabaseSecretConfig(): SupabaseSecretConfig | null {
  const publicConfig = getSupabasePublicConfig();
  const secretKey = nonEmpty(process.env.SUPABASE_SECRET_KEY);
  if (!publicConfig || !secretKey) return null;
  return { ...publicConfig, secretKey };
}

export function getResendConfig(): ResendConfig | null {
  const apiKey = nonEmpty(process.env.RESEND_API_KEY);
  const fromEmail = nonEmpty(process.env.RESEND_FROM_EMAIL);
  const notificationEmail = nonEmpty(process.env.ENQUIRY_NOTIFICATION_EMAIL);
  if (!apiKey || !fromEmail || !notificationEmail) return null;
  return { apiKey, fromEmail, notificationEmail };
}

export function getRateLimitSalt() {
  const salt = nonEmpty(process.env.RATE_LIMIT_SALT);
  return salt && salt.length >= 32 ? salt : null;
}
