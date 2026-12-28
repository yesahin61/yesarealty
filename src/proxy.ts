import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

const AUTH_REALM = "YESA Realty Admin";

function safeEquals(value: string, expected: string): boolean {
  const valueBuffer = Buffer.from(value);
  const expectedBuffer = Buffer.from(expected);

  return (
    valueBuffer.length === expectedBuffer.length
    && timingSafeEqual(valueBuffer, expectedBuffer)
  );
}

function unauthorizedResponse(): NextResponse {
  return new NextResponse("Bu alan için giriş yapmanız gerekiyor.", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${AUTH_REALM}", charset="UTF-8"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export function proxy(request: NextRequest): NextResponse {
  // The local development server is intended for the site owner on their own machine.
  // Production and other non-development deployments always require credentials.
  if (process.env.NODE_ENV === "development") {
    return NextResponse.next();
  }

  const expectedUser = process.env.YESA_ADMIN_USER;
  const expectedPassword = process.env.YESA_ADMIN_PASSWORD;

  // Fail closed: never expose admin or preview pages in a deployment without secrets.
  if (!expectedUser || !expectedPassword) {
    return new NextResponse(
      "Yönetim ve portföy ön izleme alanı güvenlik ayarları yapılana kadar kapalıdır.",
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      },
    );
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) {
    return unauthorizedResponse();
  }

  const encodedCredentials = authorization.slice("Basic ".length).trim();
  const decodedCredentials = Buffer.from(encodedCredentials, "base64").toString("utf8");
  const separator = decodedCredentials.indexOf(":");

  if (separator < 0) {
    return unauthorizedResponse();
  }

  const providedUser = decodedCredentials.slice(0, separator);
  const providedPassword = decodedCredentials.slice(separator + 1);
  const validUser = safeEquals(providedUser, expectedUser);
  const validPassword = safeEquals(providedPassword, expectedPassword);

  if (!validUser || !validPassword) {
    return unauthorizedResponse();
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/yonetim", "/yonetim/:path*", "/portfoy/oncesleme/:path*"],
};
