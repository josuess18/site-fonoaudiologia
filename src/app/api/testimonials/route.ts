import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validators";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const all = url.searchParams.get("all") === "true";
  const session = await getSession();

  const where = all && session ? undefined : { approved: true };
  const testimonials = await prisma.testimonial.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ testimonials });
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Dados inválidos", details: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const testimonial = await prisma.testimonial.create({
    data: { ...parsed.data, approved: false },
  });
  return NextResponse.json({ testimonial }, { status: 201 });
}
