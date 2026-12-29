import jwt from "jsonwebtoken";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET() {
  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.email) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const secret =
    process.env.JWT_SECRET?.trim() ||
    process.env.BETTER_AUTH_SECRET?.trim() ||
    "krishihaat-dev-jwt-secret-change-in-prod";

  const user = session.user as {
    id: string;
    email: string;
    role?: string;
  };

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role || "user",
    },
    secret,
    { expiresIn: "7d" }
  );

  return NextResponse.json({ success: true, token });
}
