import { NextResponse } from "next/server";
import { getAppUrl, getLanUrls } from "@/lib/app-url";

export async function GET() {
  return NextResponse.json({
    appUrl: getAppUrl(),
    lanUrls: getLanUrls()
  });
}
