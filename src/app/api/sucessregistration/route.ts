import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type OtpEntry = {
  otp: string;
  expiresAt: number;
};

const otpStore: Record<string, OtpEntry> = {};

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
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

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const OTP = otp;

    const message = `
Hi ${email},

Congratulations! Your registration at Ease a Flight Ticket Booking was successful.

Your OTP for verification was: ${OTP}

Thank you for joining us! You can now log in using your email and password.

Best regards,
The EASE Team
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
      subject: `Welcome to Flight Ticket Booking – Registration Successful!`,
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
