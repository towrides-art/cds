import { revalidatePath } from "next/cache";

export async function POST(request) {
  if (
    request.nextUrl.searchParams.get("secret") !==
    process.env.SANITY_REVALIDATE_TOKEN
  ) {
    return new Response("Invalid token", {
      status: 401,
    });
  }

  revalidatePath("/blog");

  return Response.json({ revalidated: true, now: Date.now() });
}
