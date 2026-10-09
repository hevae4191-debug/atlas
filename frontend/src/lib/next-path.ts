const ALLOWED = ["/espace-client", "/espace-freelance", "/freelances"];

export function safeNext(value: string | null, fallback = "/espace-client") {
  return value && ALLOWED.includes(value) ? value : fallback;
}