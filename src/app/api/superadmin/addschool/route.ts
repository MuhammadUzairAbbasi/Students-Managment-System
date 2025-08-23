import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const schoolName = formData.get("schoolName") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;
    const state = formData.get("state") as string;
    const logo = formData.get("logo") as File | null; // file comes here

    if (!schoolName || !phone || !address || !state) {
      console.log(schoolName, phone, address, state);

      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const phoneRegex = /^03[0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
      //   toast.error();
      return NextResponse.json(
        {
          message: "Invalid phone number. Format: 03XXXXXXXXX",
        },
        { status: 400 }
      );
    }

    let logourl: string | null = null;

    // ✅ Upload logo to Cloudinary if provided
    if (logo) {
      const bytes = await logo.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const base64Logo = `data:${logo.type};base64,${buffer.toString(
        "base64"
      )}`;

      const uploadResult = await cloudinary.uploader.upload(base64Logo, {
        folder: "School_Logos",
      });

      logourl = uploadResult.secure_url; // ✅ Save secure URL
    }

    const newSchool = await prisma.school.create({
      data: {
        name: schoolName,
        phone,
        address,
        state,
        logo: logourl,
      },
    });

    return NextResponse.json(
      { message: "New School Created", school: newSchool },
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
