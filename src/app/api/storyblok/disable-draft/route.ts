import { cookies, draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { getSafeReturnTo } from "@/lib/safe-return-to";

const DRAFT_COOKIE_NAME = "__prerender_bypass";

const GET = async (request: Request) => {
  const draftCookie = (await cookies()).get(DRAFT_COOKIE_NAME);
  if (!draftCookie?.value) {
    return NextResponse.json({ error: "Not in draft mode" }, { status: 401 });
  }

  const draft = await draftMode();
  draft.disable();

  const requestUrl = new URL(request.url);
  const returnTo = getSafeReturnTo(
    requestUrl.searchParams.get("returnTo"),
    requestUrl.origin,
  );
  const response = NextResponse.redirect(new URL(returnTo, request.url));

  response.cookies.delete(DRAFT_COOKIE_NAME);
  response.cookies.set({
    name: DRAFT_COOKIE_NAME,
    value: "",
    maxAge: 0,
    httpOnly: true,
    secure: true,
    sameSite: "none",
    partitioned: true,
    path: "/",
  });

  return response;
};

export { GET };
