import { NextResponse } from "next/server";
import { queryDB } from "@/config/Databse";
import * as authQueries from "@/config/db_manager/auth";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function GET(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { status: false, message: "Unauthorized" },
        { status: 200 }
      );
    }

    let userId: number;
    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      userId = decoded.id;
    } catch {
      return NextResponse.json(
        { status: false, message: "Invalid token" },
        { status: 200 }
      );
    }

    const passwords = await queryDB(authQueries.gettransactionByUserQuery, {
      userid: userId,
    });

    return NextResponse.json({ status: true, data: passwords });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { status: false, message: "Server error" },
      { status: 200 }
    );
  }
}
