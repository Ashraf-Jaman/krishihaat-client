import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { createMongoDbClient } from "./mongodb";

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

const normalizeOrigin = (value: string) => value.trim().replace(/\/+$/, "");

const vercelOrigins = [
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_URL,
]
  .map((host) => host?.trim())
  .filter((host): host is string => Boolean(host))
  .map((host) => (host.startsWith("http") ? normalizeOrigin(host) : `https://${host}`));

const trustedOrigins = Array.from(
  new Set(
    [
      "http://localhost:3000",
      "https://krishihaat.vercel.app",
      process.env.BETTER_AUTH_URL
        ? normalizeOrigin(process.env.BETTER_AUTH_URL)
        : "",
      ...vercelOrigins,
    ].filter(Boolean)
  )
);

function createAuth() {
  const { client, dbName } = createMongoDbClient();
  const auth = betterAuth({
    database: mongodbAdapter(client.db(dbName), { client }),
    trustedOrigins,
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
    },
    ...(googleClientId && googleClientSecret
      ? {
          socialProviders: {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          },
        }
      : {}),
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "user",
          input: true,
        },
        phone: {
          type: "string",
          required: false,
          defaultValue: "",
          input: true,
        },
        district: {
          type: "string",
          required: false,
          defaultValue: "",
          input: true,
        },
        address: {
          type: "string",
          required: false,
          defaultValue: "",
          input: true,
        },
        farmName: {
          type: "string",
          required: false,
          defaultValue: "",
          input: true,
        },
        isVerified: {
          type: "boolean",
          required: false,
          defaultValue: false,
          input: false,
        },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const requestedRole =
              user.role === "operator" ? "operator" : "user";

            return {
              data: {
                ...user,
                image: user.image || "/images/default-avatar.svg",
                role: requestedRole,
                farmName:
                  requestedRole === "operator" && typeof user.farmName === "string"
                    ? user.farmName.trim()
                    : "",
                isVerified: false,
              },
            };
          },
        },
      },
    },
    session: {
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },
    plugins: [nextCookies()],
  });

  return { auth, client };
}

export type Auth = ReturnType<typeof createAuth>["auth"];

const globalForAuth = globalThis as unknown as {
  __krishihaatAuth?: ReturnType<typeof createAuth>;
};

/**
 * Returns the cached Better Auth instance. After a failed MongoDB connection the
 * driver closes its topology permanently, so the instance is discarded via
 * resetAuth() and recreated on the next call.
 */
export function getAuth(): Auth {
  if (!globalForAuth.__krishihaatAuth) {
    globalForAuth.__krishihaatAuth = createAuth();
  }
  return globalForAuth.__krishihaatAuth.auth;
}

export function resetAuth(): void {
  const current = globalForAuth.__krishihaatAuth;
  globalForAuth.__krishihaatAuth = undefined;
  if (!current) return;
  // Best effort: the old client's topology may already be closed.
  void current.client.close().catch(() => undefined);
}
