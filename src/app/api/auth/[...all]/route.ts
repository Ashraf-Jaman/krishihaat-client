import { NextResponse } from "next/server";
import { getAuth, resetAuth } from "@/lib/auth";

function serviceUnavailable(method: string, pathname: string, error?: unknown) {
  console.error(
    `[auth] ${method} ${pathname} failed${error ? ":" : "."}`,
    ...(error ? [error] : [])
  );
  return NextResponse.json(
    {
      message: "Authentication service is temporarily unavailable.",
      code: "AUTH_SERVICE_UNAVAILABLE",
    },
    { status: 500 }
  );
}

async function handle(request: Request): Promise<Response> {
  const { method } = request;
  const pathname = new URL(request.url).pathname;

  // Keep a copy of the body so a failed request can be retried once with a
  // fresh MongoDB client (Better Auth's router returns an empty 500 on
  // unexpected errors such as MongoTopologyClosedError).
  const retryRequest = request.clone();

  try {
    const response = await getAuth().handler(request);
    if (response.status !== 500) return response;

    console.error(
      `[auth] ${method} ${pathname} returned 500; resetting the MongoDB client and retrying once.`
    );
  } catch (error) {
    console.error(
      `[auth] ${method} ${pathname} threw before returning a response; resetting the MongoDB client and retrying once.`,
      error
    );
  }

  resetAuth();
  try {
    const retryResponse = await getAuth().handler(retryRequest);
    if (retryResponse.status !== 500) return retryResponse;
    resetAuth();
    return serviceUnavailable(method, pathname);
  } catch (error) {
    resetAuth();
    return serviceUnavailable(method, pathname, error);
  }
}

export const GET = handle;
export const POST = handle;
