import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { leadSchema } from "@/lib/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dados inválidos", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const sql = getDb();
    const {
      name,
      whatsapp,
      neighborhood,
      route,
      plan,
      attention,
      score,
      notes,
    } = parsed.data;

    const rows = await sql`
      INSERT INTO leads (
        name,
        whatsapp,
        neighborhood,
        route,
        plan,
        attention,
        score,
        notes
      )
      VALUES (
        ${name},
        ${whatsapp},
        ${neighborhood},
        ${route},
        ${plan},
        ${attention || null},
        ${score || null},
        ${notes || null}
      )
      RETURNING id
    `;

    return NextResponse.json(
      { success: true, id: rows[0].id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao salvar lead:", error);
    return NextResponse.json(
      { error: "Erro interno ao processar cadastro" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const sql = getDb();
    const rows = await sql`SELECT COUNT(*)::int AS count FROM leads`;

    return NextResponse.json({ count: rows[0].count });
  } catch (error) {
    console.error("Erro ao contar leads:", error);
    return NextResponse.json({ count: 0 });
  }
}
