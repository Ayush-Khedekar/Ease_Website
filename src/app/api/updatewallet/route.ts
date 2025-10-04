import { NextResponse } from "next/server";
import { queryDB } from "@/config/Databse";
import * as walletQueries from "@/config/db_manager/auth";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { status: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    let userId: number;
    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      userId = decoded.id || decoded.userId;
      if (!userId) throw new Error("User ID not found in token");
    } catch {
      return NextResponse.json(
        { status: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    const { newBalance } = await req.json();

    if (
      newBalance === undefined ||
      newBalance === null ||
      isNaN(Number(newBalance))
    ) {
      return NextResponse.json(
        { status: false, message: "Invalid new balance" },
        { status: 400 }
      );
    }

    await queryDB(walletQueries.updateWalletByUserId, {
      userid: userId,
      walletamount: Number(newBalance),
    });

    return NextResponse.json({
      status: true,
      message: "Wallet updated successfully",
      data: { wallet: Number(newBalance) },
    });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { status: false, message: "Server error" },
      { status: 500 }
    );
  }
}
