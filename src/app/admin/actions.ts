"use server";

import crypto from "node:crypto";
import { redirect } from "next/navigation";
import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from "@/lib/admin-auth";

const loginAttempts = new Map<string, { count: number; expiresAt: number }>();

export async function loginAdmin(formData: FormData) {
  if (!isAdminAuthConfigured()) {
    redirect("/admin/login?error=config");
  }

  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const now = Date.now();
  const current = loginAttempts.get(username);

  if (!current || current.expiresAt <= now) {
    loginAttempts.set(username, { count: 1, expiresAt: now + 15 * 60 * 1000 });
  } else {
    if (current.count >= 5) {
      redirect("/admin/login?error=limited");
    }
    current.count += 1;
  }

  const configuredUsername = process.env.ADMIN_USERNAME?.trim();
  const usernameMatches =
    typeof configuredUsername === "string" &&
    crypto.timingSafeEqual(
      crypto.createHash("sha256").update(username).digest(),
      crypto.createHash("sha256").update(configuredUsername).digest(),
    );

  if (!usernameMatches || !verifyAdminPassword(password)) {
    redirect("/admin/login?error=invalid");
  }

  await createAdminSession(configuredUsername);
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}
