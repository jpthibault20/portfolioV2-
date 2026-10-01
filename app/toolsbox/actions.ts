"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  TOOLBOX_COOKIE,
  TOOLBOX_SESSION_MAX_AGE,
  checkPassword,
  createSessionToken,
  isToolboxConfigured,
} from "@/lib/toolbox-auth";

export type LoginState = { error?: string };

export async function login(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!isToolboxConfigured()) {
    return { error: "Accès non configuré sur le serveur." };
  }

  const password = formData.get("password");
  if (typeof password !== "string" || !checkPassword(password)) {
    // Ralentit les tentatives de force brute.
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { error: "Mot de passe incorrect." };
  }

  const store = await cookies();
  store.set(TOOLBOX_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/toolsbox",
    maxAge: TOOLBOX_SESSION_MAX_AGE,
  });

  redirect("/toolsbox");
}

export async function logout() {
  const store = await cookies();
  store.delete({ name: TOOLBOX_COOKIE, path: "/toolsbox" });
  redirect("/toolsbox");
}
