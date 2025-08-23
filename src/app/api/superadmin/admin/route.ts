import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, schoolId } = await req.json();
    if (!name || !email || !password || !schoolId) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }
    const admin = await prisma.user.findUnique({
      where: { email, role: "SCHOOL_ADMIN" },
    });
    if (admin) {
      return NextResponse.json(
        { message: "Admin already exist with this email" },
        { status: 400 }
      );
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newAdmin = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
        schoolId,
        role: "SCHOOL_ADMIN",
        mustChangePassword: true,
      }, 
    });

    return NextResponse.json(
      { message: "New Admin Created", admin: newAdmin },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search");

    let admins;
    if (search) {
      admins = await prisma.user.findMany({
        where: {
          name: { contains: search, mode: "insensitive" },
          role: "SCHOOL_ADMIN",
        },
      });
    } else {
      admins = await prisma.user.findMany({ where: { role: "SCHOOL_ADMIN" } });
    }

    return NextResponse.json({ admins });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
