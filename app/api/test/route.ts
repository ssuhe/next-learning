// app/api/hello/route.ts
import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";

const executor = (text: string) =>
  new Promise((resolve) => {
    exec(text, (error, stdout, stderr) => {
      resolve({
        error,
        stdout,
        stderr,
      });
    });
  });

export async function POST(req: NextRequest) {
  const { command } = await req.json();
  const time = new Date().getTime();
  try {
    const result = await executor(command);
    return NextResponse.json({ ok: true, data: result }, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
