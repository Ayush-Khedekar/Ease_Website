import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type OtpEntry = {
  otp: string;
  expiresAt: number;
};

const otpStore: Record<string, OtpEntry> = {};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, otp } = body;

    if (!email || !otp) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Missing EMAIL_USER or EMAIL_PASS in .env.local");
      return NextResponse.json(
        { message: "Server misconfiguration" },
        { status: 500 }
      );
    }

    otpStore[email] = { otp, expiresAt: Date.now() + 5 * 60 * 1000 };
    const message = `
      <p>Dear User,</p>
      <p>Your OTP code for adding balance in wallet is:</p>
      <h2 style="color: blue;">${otp}</h2>
      <p>This code is valid for 5 minutes.</p>
      <p>If you did not request this, please ignore this email.</p>
      <hr />
      <p>From: ${process.env.EMAIL_USER}</p>
    `;

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: `<${email}>`,
      subject: `New Message from ${email}`,
      text: message,
      html: `<p>${message}</p> \n <p> From : ${process.env.EMAIL_USER} to : ${email} </p>`,
    });

    return NextResponse.json({ message: "Email sent successfully!" });
  } catch (error: any) {
    console.error("Error sending email:", error.message);
    return NextResponse.json(
      { message: "Error sending email: " + error.message },
      { status: 500 }
    );
  }
}
