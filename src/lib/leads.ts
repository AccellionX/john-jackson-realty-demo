import type { LeadPayload } from "@/lib/idx/types";

type LeadStore = typeof globalThis & {
  __jjr_demo_leads__?: LeadPayload[];
};

function store(): LeadPayload[] {
  const g = globalThis as LeadStore;
  if (!g.__jjr_demo_leads__) {
    g.__jjr_demo_leads__ = [
      {
        id: "seed-1",
        type: "valuation",
        name: "Alex Rivera",
        email: "alex.rivera@example.com",
        phone: "(916) 555-0199",
        message: "Curious about pricing for a Folsom home near Empire Ranch.",
        propertyAddress: "Sample address — Folsom, CA",
        sourcePage: "/valuation",
        createdAt: "2026-03-20T15:00:00.000Z",
        status: "new",
      },
      {
        id: "seed-2",
        type: "viewing",
        name: "Jordan Lee",
        email: "jordan.lee@example.com",
        phone: "(415) 555-0172",
        message: "Requesting a weekend viewing while visiting from the Bay Area.",
        propertyId: "demo-001",
        propertyAddress: "2148 Serrano Vista Drive, El Dorado Hills",
        preferredDate: "2026-03-29",
        sourcePage: "/properties/serrano-vista-estate-el-dorado-hills",
        createdAt: "2026-03-21T18:30:00.000Z",
        status: "contacted",
      },
      {
        id: "seed-3",
        type: "relocation",
        name: "Sam Patel",
        email: "sam.patel@example.com",
        message: "Exploring El Dorado Hills vs Folsom for a summer move.",
        sourcePage: "/relocation",
        createdAt: "2026-03-18T12:10:00.000Z",
        status: "qualified",
      },
    ];
  }
  return g.__jjr_demo_leads__;
}

export function listLeads(): LeadPayload[] {
  return [...store()].sort(
    (a, b) =>
      new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()
  );
}

export function createLead(
  payload: Omit<LeadPayload, "id" | "createdAt" | "status">
): LeadPayload {
  const lead: LeadPayload = {
    ...payload,
    id: `lead-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  store().unshift(lead);
  return lead;
}

export function updateLeadStatus(
  id: string,
  status: NonNullable<LeadPayload["status"]>
): LeadPayload | undefined {
  const leads = store();
  const lead = leads.find((l) => l.id === id);
  if (!lead) return undefined;
  lead.status = status;
  return lead;
}
