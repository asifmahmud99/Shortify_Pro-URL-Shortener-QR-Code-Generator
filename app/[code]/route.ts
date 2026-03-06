import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;

  try {
    const res = await fetch(
      `https://ggwselfqfbwckxtwbjpx.supabase.co/functions/v1/redirect/${code}`,
      {
        method: "GET",
        redirect: "manual",
      },
    );

    const originalUrl = res.headers.get("location");

    if (originalUrl) {
      return NextResponse.redirect(originalUrl);
    }

    return NextResponse.json({ error: "URL not found" }, { status: 404 });
  } catch (err) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
