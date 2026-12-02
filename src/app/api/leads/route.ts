import { NextResponse } from "next/server";
import { createLead, listLeads, updateLeadStatus } from "@/lib/leads";
import type { LeadPayload } from "@/lib/idx/types";

const LEAD_TYPES: LeadPayload["type"][] = [
  "contact",
  "valuation",
  "viewing",
  "newsletter",
  "relocation",
];

const LEAD_STATUSES: NonNullable<LeadPayload["status"]>[] = [
  "new",
  "contacted",
  "qualified",
  "closed",
];

export async function GET() {
  return NextResponse.json({ leads: listLeads(), mode: "demo" });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;
    if (!body.name?.trim() || !body.email?.trim() || !body.type || !body.sourcePage) {
      return NextResponse.json(
        { error: "Name, email, type, and sourcePage are required." },
        { status: 400 }
      );
    }

    if (!LEAD_TYPES.includes(body.type)) {
      return NextResponse.json({ error: "Invalid lead type." }, { status: 400 });
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email);
    if (!emailOk) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }

    const lead = createLead({
      type: body.type,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone?.trim(),
      message: body.message?.trim(),
      propertyId: body.propertyId,
      propertyAddress: body.propertyAddress?.trim(),
      preferredDate: body.preferredDate,
      sourcePage: body.sourcePage,
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save lead." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: LeadPayload["status"];
    };
    if (!body.id || !body.status) {
      return NextResponse.json(
        { error: "id and status are required." },
        { status: 400 }
      );
    }
    if (!LEAD_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }
    const lead = updateLeadStatus(body.id, body.status);
    if (!lead) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
    return NextResponse.json({ lead });
  } catch {
    return NextResponse.json({ error: "Unable to update lead." }, { status: 500 });
  }
}
