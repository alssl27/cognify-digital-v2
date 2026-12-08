export type ConsentChoice = "analytics" | "necessary";

export const consentCookieName = "cognify_consent";

export function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const value = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${consentCookieName}=`))
    ?.split("=")[1];
  return value === "analytics" || value === "necessary" ? value : null;
}

export function saveConsent(choice: ConsentChoice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${consentCookieName}=${choice}; Max-Age=15552000; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent("cognify:consent-change", { detail: choice }));
}
