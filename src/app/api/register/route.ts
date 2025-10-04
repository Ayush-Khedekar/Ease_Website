import { NextResponse } from "next/server";
import { queryDB } from "@/config/Databse";
import * as authQueries from "@/config/db_manager/auth";
import bcrypt from "bcryptjs";
// import { DateTime } from "mssql";

function generateUsername(email: string) {
  const cleanName = email.replace(/[^a-zA-Z]/g, "").toLowerCase();
  return `${cleanName}`;
}

function isValidpassword(password: string) {
  return typeof password === "string" && password.length >= 6;
}

function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidContact(contact: string) {
  const contactRegex = /^[0-9]{10}$/;
  return contactRegex.test(contact);
}

function isValidOTP(OTP: string) {
  const OTPRegex = OTP.length === 4 && /^[0-9]{4}$/.test(OTP);
  return OTPRegex;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { password, email, contact, OTP } = body;

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { status: false, message: "Invalid email format" },
        { status: 200 }
      );
    }
    if (!isValidContact(contact)) {
      return NextResponse.json(
        { status: false, message: "Contact must be 10-15 digits" },
        { status: 200 }
      );
    }
    if (!isValidpassword(password)) {
      return NextResponse.json(
        { status: false, message: "Password must be 6 digits" },
        { status: 200 }
      );
    }
    if (!isValidOTP(OTP)) {
      return NextResponse.json(
        { status: false, message: "OTP must be 4 digits" },
        { status: 200 }
      );
    }

    const existingUser = await queryDB(
      authQueries.checkUserByContactEmailQuery,
      { contact, email }
    );

    if (existingUser.length > 0) {
      return NextResponse.json(
        {
          status: false,
          message: "User with this email or contact already exists",
        },
        { status: 200 }
      );
    }

    const username = generateUsername(email.split("@")[0]);

    await queryDB(authQueries.createUserQuery, {
      email,
      contact,
      username,
      password,
      createdAt: new Date(),
    });

    return NextResponse.json({
      status: true,
      message: "User registered successfully",
      data: { username },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { status: false, message: "Server error" },
      { status: 200 }
    );
  }
}
