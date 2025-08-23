import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");
    let schools;
    if (search) {
      schools = await prisma.school.findMany({
        where: { name: { contains: search, mode: "insensitive" } },
      });
    } else {
      schools = await prisma.school.findMany();
    }

    return NextResponse.json({ schools });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
