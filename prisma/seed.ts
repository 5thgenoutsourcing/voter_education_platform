import { PrismaClient } from "@prisma/client";
import { counties } from "../src/lib/data/counties";
import { parties } from "../src/lib/data/parties";
import { pollingStations } from "../src/lib/data/polling-stations";
import { timeline } from "../src/lib/data/election-timeline";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  for (const county of counties) {
    await prisma.county.upsert({
      where: { slug: county.slug },
      update: county,
      create: county,
    });
  }
  console.log(`Seeded ${counties.length} counties`);

  let partyCount = 0;
  for (const party of parties) {
    await prisma.party.upsert({
      where: { slug: party.slug },
      update: party,
      create: party,
    });
    partyCount++;
  }
  console.log(`Seeded ${partyCount} parties`);

  let stationCount = 0;
  for (const station of pollingStations) {
    if (stationCount >= 500) break;
    await prisma.pollingStation.upsert({
      where: { id: station.id },
      update: station,
      create: station,
    });
    stationCount++;
  }
  console.log(`Seeded ${stationCount} polling stations`);

  let eventCount = 0;
  for (const event of timeline) {
    await prisma.electionEvent.upsert({
      where: { id: event.id },
      update: {
        title: event.title,
        description: event.description,
        date: new Date(event.date),
        type: event.type,
        location: event.location || null,
        county: event.county || null,
      },
      create: {
        id: event.id,
        title: event.title,
        description: event.description,
        date: new Date(event.date),
        type: event.type,
        location: event.location || null,
        county: event.county || null,
      },
    });
    eventCount++;
  }
  console.log(`Seeded ${eventCount} election events`);

  const volunteerOpportunities = [
    {
      title: "Voter Registration Drive — Nairobi",
      description: "Help register new voters at IEBC registration centers across Nairobi County.",
      organization: "IEBC",
      location: "Various locations, Nairobi",
      county: "Nairobi",
      date: new Date("2026-08-15"),
      url: "https://www.iebc.or.ke",
    },
    {
      title: "Election Observer Training",
      description: "Become a certified election observer. Training on polling station procedures and reporting.",
      organization: "ELOG Kenya",
      location: "Kenyatta International Convention Centre",
      county: "Nairobi",
      date: new Date("2027-01-20"),
      url: "https://elog.or.ke",
    },
    {
      title: "Civic Education Workshop — Mombasa",
      description: "Workshop on voter rights and the electoral process for community leaders.",
      organization: "Transparency International Kenya",
      location: "Mombasa County Hall",
      county: "Mombasa",
      date: new Date("2026-11-10"),
      url: "https://tikenya.org",
    },
    {
      title: "Youth Voter Mobilization — Kisumu",
      description: "Engage young voters and educate them on the importance of participation.",
      organization: "Siasa Place",
      location: "Kisumu Youth Centre",
      county: "Kisumu",
      date: new Date("2027-03-05"),
      url: null,
    },
    {
      title: "Polling Station Assistant",
      description: "Volunteer as a polling station assistant on election day.",
      organization: "IEBC",
      location: "All Counties",
      county: "All Counties",
      date: new Date("2027-08-10"),
      url: "https://www.iebc.or.ke",
    },
    {
      title: "Peace Campaign — Nakuru",
      description: "Join the peace campaign promoting non-violent elections in Nakuru County.",
      organization: "National Cohesion and Integration Commission",
      location: "Nakuru Town Hall",
      county: "Nakuru",
      date: new Date("2027-06-15"),
      url: "https://www.ncic.go.ke",
    },
  ];

  for (const opp of volunteerOpportunities) {
    await prisma.volunteerOpportunity.create({ data: opp });
  }
  console.log(`Seeded ${volunteerOpportunities.length} volunteer opportunities`);

  console.log("Database seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
