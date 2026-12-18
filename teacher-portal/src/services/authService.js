import { account } from "./appwrite";

export async function getCurrentTeacher() {
  try {
    return await account.get();
  } catch {
    return null; // not logged in
  }
}

export async function loginTeacher(email, password) {
  // clear any leftover session first, otherwise Appwrite rejects the login
  try {
    await account.deleteSession({ sessionId: "current" });
  } catch {
    /* no active session */
  }
  await account.createEmailPasswordSession({ email, password });
  return account.get();
}

export async function logoutTeacher() {
  try {
    await account.deleteSession({ sessionId: "current" });
  } catch {
    /* already logged out */
  }
}