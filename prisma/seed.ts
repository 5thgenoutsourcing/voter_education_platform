import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool } from "@neondatabase/serverless";
import { counties } from "../src/lib/data/counties";
import { parties } from "../src/lib/data/parties";
import { pollingStations } from "../src/lib/data/polling-stations";
import { timeline } from "../src/lib/data/election-timeline";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL not set");

const pool = new Pool({ connectionString });
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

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
