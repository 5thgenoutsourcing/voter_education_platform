import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const staticOpportunities = [
  {
    id: "vol-001",
    title: "Voter Registration Assistant",
    description: "Help eligible citizens register to vote at IEBC registration centres.",
    organization: "IEBC",
    location: "Various registration centres",
    county: "Nairobi City",
    date: "2026-01-12T08:00:00.000Z",
    url: "https://www.iebc.or.ke",
  },
  {
    id: "vol-002",
    title: "Civic Education Facilitator",
    description: "Conduct community-based civic education sessions in rural areas.",
    organization: "UNDP Kenya",
    location: "Community halls across the county",
    county: "Kakamega",
    date: "2026-02-01T08:00:00.000Z",
    url: "https://www.undp.org/kenya",
  },
  {
    id: "vol-003",
    title: "Peace Ambassador — Elections",
    description: "Join the peace ambassador programme to promote peaceful elections.",
    organization: "National Cohesion and Integration Commission",
    location: "County-wide",
    county: "Nakuru",
    date: "2027-03-01T08:00:00.000Z",
    url: "https://www.ncic.or.ke",
  },
  {
    id: "vol-004",
    title: "Election Day Observer",
    description: "Serve as an accredited domestic election observer on election day.",
    organization: "ELOG — Elections Observation Group",
    location: "Assigned polling stations",
    county: "Mombasa",
    date: "2027-08-10T06:00:00.000Z",
    url: "https://www.elog.or.ke",
  },
  {
    id: "vol-005",
    title: "Voter Education SMS Campaign Volunteer",
    description: "Assist in sending bulk SMS reminders and voter education tips.",
    organization: "Sauti Yetu Initiative",
    location: "Remote / Nairobi office",
    county: "Nairobi City",
    date: "2027-05-01T08:00:00.000Z",
    url: null,
  },
  {
    id: "vol-006",
    title: "Community Baraza Organizer",
    description: "Organize community barazas where citizens can engage with candidates.",
    organization: "Katiba Institute",
    location: "Various wards",
    county: "Kisumu",
    date: "2027-06-01T08:00:00.000Z",
    url: "https://www.katibainstitute.org",
  },
  {
    id: "vol-007",
    title: "Polling Station Accessibility Champion",
    description: "Ensure polling stations are accessible to persons with disabilities.",
    organization: "Kenya National Commission on Human Rights",
    location: "Assigned polling stations",
    county: "Kiambu",
    date: "2027-07-01T08:00:00.000Z",
    url: "https://www.knchr.org",
  },
  {
    id: "vol-008",
    title: "Misinformation Buster",
    description: "Monitor social media for election-related misinformation.",
    organization: "Kura Yangu Sauti Yangu",
    location: "Remote",
    county: "Nairobi City",
    date: "2027-04-01T08:00:00.000Z",
    url: "https://www.kurayangu.or.ke",
  },
  {
    id: "vol-009",
    title: "Youth Voter Mobilization Coordinator",
    description: "Mobilize young people aged 18-35 to register and vote.",
    organization: "Youth Agenda — YAA",
    location: "Universities and youth centres",
    county: "Uasin Gishu",
    date: "2026-03-01T08:00:00.000Z",
    url: "https://www.youthagenda.org",
  },
  {
    id: "vol-010",
    title: "Women's Political Participation Advocate",
    description: "Advocate for women's participation in the electoral process.",
    organization: "FIDA Kenya",
    location: "County-wide",
    county: "Machakos",
    date: "2026-05-01T08:00:00.000Z",
    url: "https://www.fidakenya.org",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const county = searchParams.get("county")?.toLowerCase();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let opportunities: any[] = [];
    try {
      opportunities = await db.volunteerOpportunity.findMany({
        where: county
          ? { county: { equals: county, mode: "insensitive" as const } }
          : undefined,
        orderBy: { date: "asc" as const },
      });
    } catch {
      opportunities = [...staticOpportunities];
    }

    const data = opportunities.length > 0 ? opportunities : staticOpportunities;

    if (county) {
      const filtered = (data as typeof staticOpportunities).filter(
        (o) => o.county.toLowerCase() === county
      );
      return NextResponse.json(filtered);
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(staticOpportunities);
  }
}
