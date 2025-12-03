"use server";

import { sessionOptions, SessionData, defaultSession } from "@/lib";
import { getIronSession, IronSession } from "iron-session";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

let username = "kevin";

export const getSession = async () => {
  const reqCookies = await cookies();

  const cookieStore = {
    get: (name: string) => {
      const c = reqCookies.get(name);
      return c ? { name: c.name, value: c.value } : undefined;
    },
    set: (nameOrOptions: any, value?: string, cookie?: any) => {
      if (typeof nameOrOptions === "string") {
        reqCookies.set(nameOrOptions, value as string, cookie as any);
      } else {
        reqCookies.set(nameOrOptions as any);
      }
    },
  } as unknown as Parameters<typeof getIronSession>[0];

  const session = (await getIronSession(cookieStore as any, sessionOptions)) as unknown as IronSession<SessionData>;

  if (!session.isLoggedIn) {
    session.isLoggedIn = defaultSession.isLoggedIn;
  }

  // Ensure per-session flags have sensible defaults (do NOT use globals)
  if (session.isPro === undefined) {
    session.isPro = defaultSession.isPro;
  }
  if (session.isBlocked === undefined) {
    session.isBlocked = defaultSession.isBlocked;
  }

  return session;
};

export const login = async (
  prevState: { error: undefined | string },
  formData: FormData
) => {
  const session = await getSession();

  const formUsername = formData.get("username") as string;
  const formPassword = formData.get("password") as string;

  // CHECK USER IN THE DB
  // const user = await db.getUser({username,password})

  if (formUsername !== username) {
    return { error: "Wrong Credentials!" };
  }

  session.userId = "1";
  session.username = formUsername;
  // New login: keep user's prior isPro if present, otherwise default (non-premium)
  session.isPro = session.isPro ?? defaultSession.isPro;
  session.isLoggedIn = true;

  await session.save();
  redirect("/");
};

export const logout = async () => {
  const session = await getSession();
  session.destroy();
  redirect("/");
};

export const changePremium = async () => {
  const session = await getSession();
  // Toggle only the current session's premium flag
  session.isPro = !session.isPro;
  await session.save();
  revalidatePath("/profile");
};

export const changeUsername = async (formData: FormData) => {
  const session = await getSession();

  const newUsername = formData.get("username") as string;

  username = newUsername;

  session.username = username;
  await session.save();
  revalidatePath("/profile");
};