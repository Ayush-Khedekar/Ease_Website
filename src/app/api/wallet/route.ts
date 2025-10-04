import { NextResponse } from "next/server";
import { queryDB } from "@/config/Databse";
import * as authQueries from "@/config/db_manager/auth";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { walletamount } = body;
    console.log(walletamount);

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
      userId = decoded.id;
    } catch {
      return NextResponse.json(
        { status: false, message: "Invalid token" },
        { status: 401 }
      );
    }

    const existingWallet = await queryDB(authQueries.getWalletByUserId, {
      userid: userId
    })

    if(existingWallet.entries.length > 0){
      await queryDB(authQueries.insertWalletAmount, {
        walletamount: walletamount,
        userid: userId,
      });
    }else{
      await queryDB(authQueries.updateWalletByUserId, {
        walletamount: walletamount,
        userid: userId,
      });
    }


    return NextResponse.json({
      status: true,
      message: "Wallet amount inserted successfully",
    });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json(
      { status: false, message: "Server error" },
      { status: 500 }
    );
  }
}
