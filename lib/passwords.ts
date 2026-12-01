export function passwordError(password: string, confirmation: string) {
  if (password.length < 8) return "Usa al menos 8 caracteres para tu contraseña.";
  if (password !== confirmation) return "Las contraseñas no coinciden.";
  return null;
}

export const recoveryCookie = "sexkul-password-recovery";
