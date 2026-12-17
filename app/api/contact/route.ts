import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    if (!name?.trim() || !email?.trim() || !message?.trim()) return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
    if (name.length > 100 || email.length > 200 || message.length > 5000) return NextResponse.json({ error: "Message is too long." }, { status: 400 });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return NextResponse.json({ error: "Contact storage is not configured yet. Please email me directly." }, { status: 503 });
    const db = createClient(url, key); const { error } = await db.from("messages").insert({ name, email, message });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 500 }); }
}
