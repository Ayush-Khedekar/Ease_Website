import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      wallet,
      email,
      name,
      currentFlightPrice,
      price,
      image,
      duration,
      departure,
      arrival,
      destination,
      source,
      airline,
    } = body;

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
  <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; background: #f9f9f9;">
    <p>Dear <strong>${name}</strong>,</p>

    <p>✈️ <strong>Congratulations!</strong> Your flight has been successfully booked.</p>

    <h2 style="color: #2e8b57;">Booking Confirmed ✅</h2>

    <p>Here are your flight details:</p>

    <table style="width: 100%; border-collapse: collapse; margin-top: 10px; margin-bottom: 10px;">
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd;"><strong>Airline:</strong></td>
        <td style="padding: 8px; border: 1px solid #ddd;">${airline}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd;"><strong>From:</strong></td>
        <td style="padding: 8px; border: 1px solid #ddd;">${source} (${departure})</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd;"><strong>To:</strong></td>
        <td style="padding: 8px; border: 1px solid #ddd;">${destination} (${arrival})</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd;"><strong>Duration:</strong></td>
        <td style="padding: 8px; border: 1px solid #ddd;">${duration}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd;"><strong>Price Paid:</strong></td>
        <td style="padding: 8px; border: 1px solid #ddd; color: #2e8b57;"><strong>₹${price}</strong></td>
      </tr>
    </table>

    ${
      image
        ? `<img src="${image}" alt="Flight Image" style="width: 100%; border-radius: 8px; margin-top: 10px;" />`
        : ""
    }

    <p>💡 Your wallet balance after this booking: <strong>₹${wallet}</strong></p>s

    <hr style="border: none; border-top: 1px solid #ccc;" />

    <p style="font-size: 0.9em; color: #666;">If you did not make this booking, please contact our support immediately.</p>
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
