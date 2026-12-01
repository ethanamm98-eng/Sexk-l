const topics = ["Talleres y actividades", "Productos y pedidos", "Colaboraciones", "Otra consulta"];

export function validateContact(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const body = value as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)
    || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !topics.includes(subject) || message.length < 10 || message.length > 5000) return null;
  return { name, email, subject, message };
}
