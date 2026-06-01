import { NextResponse } from "next/server";
// Purane imports ko hatakar ye likho:
import connectDB from "../../../lib/mongodb";
import User from "../../../lib/models/User";
export async function POST(req: Request) {
  await connectDB();
  const { email, password } = await req.json();

  const user = await User.findOne({ email });
  
  // Yahan password verify karo (hash wala logic yahan aayega)
  if (user && user.password === password) {
    return NextResponse.json({ 
      message: "Login successful", 
      role: user.role // Ye role tumhein frontend mein bhejega
    });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}