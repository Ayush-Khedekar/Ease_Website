import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { wallet, email, name } = await req.json();
    console.log(wallet, email);

    if (!email || !wallet || !name) {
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

    const message = `
  <div style="font-family: Arial, sans-serif; color: #333;">
    <p>Dear User,</p>
    <p>🎉 Congratulations! Your wallet has been successfully topped up.</p>
    <h2 style="color: green;">₹${wallet} added ✅</h2>
    <p>Your new wallet balance is now updated and ready to use.</p>
    <p>💡 You can use it to book flights, make payments, or enjoy exclusive offers.</p>
    <hr style="border: none; border-top: 1px solid #ccc;" />
    <p style="font-size: 0.9em; color: #666;">If you did not authorize this transaction, please contact our support immediately.</p>
    <p>From: <strong>${process.env.EMAIL_USER}</strong></p>
  </div>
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
      subject: `New Message from ${name}`,
      text: message,
      html: `<p>${message}</p> \n <p> From : ${process.env.EMAIL_USER} to : ${email}</p>`,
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
