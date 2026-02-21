import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  const { email, otp } = await request.json()

  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (
    !user ||
    user.resetOtp !== otp ||
    !user.resetOtpExpiry ||
    user.resetOtpExpiry < new Date()
  ) {
    return NextResponse.json(
      { message: "Invalid or expired OTP" },
      { status: 400 }
    )
  }

  return NextResponse.json({ message: "OTP verified" })
}