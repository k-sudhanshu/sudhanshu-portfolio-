export function trackEvent(name: string, properties?: Record<string, string>) {
  if (typeof window === "undefined") return;
  // Extend with Vercel Analytics custom events when needed
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", name, properties);
  }
}
