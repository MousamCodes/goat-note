import { NextResponse } from "next/server";
import { clerkClient } from "@clerk/nextjs/server";

// One shared demo account so recruiters can try Goat Note without signing up.
// It has no password: the server issues a short-lived Clerk sign-in token for
// this one user, and Clerk's <SignIn /> completes the sign-in from ?__clerk_ticket.
const DEMO_EXTERNAL_ID = "goatnote-demo";
const DEMO_EMAIL = "demo@goat-note-theta.vercel.app";

async function getDemoUserId(client) {
  const { data } = await client.users.getUserList({ externalId: [DEMO_EXTERNAL_ID], limit: 1 });
  if (data.length) return data[0].id;
  const user = await client.users.createUser({
    externalId: DEMO_EXTERNAL_ID,
    emailAddress: [DEMO_EMAIL],
    firstName: "Demo",
    lastName: "Student",
    skipPasswordRequirement: true,
  });
  return user.id;
}

export async function GET(request) {
  try {
    const client = await clerkClient();
    const userId = await getDemoUserId(client);
    const { token } = await client.signInTokens.createSignInToken({ userId, expiresInSeconds: 120 });
    const url = new URL("/sign-in", request.url);
    url.searchParams.set("__clerk_ticket", token);
    return NextResponse.redirect(url);
  } catch (error) {
    console.error("Demo sign-in failed:", error?.errors?.[0]?.code ?? error?.message ?? error);
    return NextResponse.redirect(new URL("/sign-in?demo=unavailable", request.url));
  }
}
