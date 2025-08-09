import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";

    let name: string | undefined;
    let email: string | undefined;
    let subject: string | undefined;
    let message: string | undefined;
    let priority: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      name = form.get("name")?.toString();
      email = form.get("email")?.toString();
      subject = form.get("subject")?.toString();
      message = form.get("message")?.toString();
      priority = form.get("priority")?.toString();
      // Optional file: form.get("file")
    } else {
      const json = (await request.json()) as unknown;
      if (typeof json === "object" && json !== null) {
        const obj = json as Record<string, unknown>;
        name = typeof obj.name === "string" ? obj.name : undefined;
        email = typeof obj.email === "string" ? obj.email : undefined;
        subject = typeof obj.subject === "string" ? obj.subject : undefined;
        message = typeof obj.message === "string" ? obj.message : undefined;
        priority = typeof obj.priority === "string" ? obj.priority : undefined;
      }
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    console.log("Contact message received:", { name, email, subject, priority });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}