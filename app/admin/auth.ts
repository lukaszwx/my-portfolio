"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "node:crypto";

// Cookie httpOnly que marca a sessão como autenticada. Guardamos um hash da
// senha (não a senha em texto puro) como valor, só pra ter algo verificável
// que não vaza a senha caso o cookie seja inspecionado.
const COOKIE_NAME = "admin_session";
const COOKIE_MAX_AGE = 60 * 60 * 8; // 8h

function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

// Comparação em tempo constante pra evitar timing attack na senha.
function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) return false;

  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME)?.value;
  if (!session) return false;

  return safeEqual(session, hashPassword(adminPassword));
}

// Server Action ligada ao <form method="post"> de login. Valida a senha
// contra ADMIN_PASSWORD e, se bater, seta o cookie httpOnly de sessão.
export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || !safeEqual(password, adminPassword)) {
    redirect("/admin");
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, hashPassword(adminPassword), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: COOKIE_MAX_AGE,
  });

  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  redirect("/admin");
}
