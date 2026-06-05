import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Password123", 10);

  // ── Users ────────────────────────────────────────────────────────────────

  const admin = await prisma.user.upsert({
    where: { email: "admin@legado.test" },
    update: {},
    create: {
      name: "Admin Legado",
      email: "admin@legado.test",
      password,
      role: "ADMIN",
    },
  });

  const coach = await prisma.user.upsert({
    where: { email: "coach@legado.test" },
    update: {},
    create: {
      name: "Coach Legado",
      email: "coach@legado.test",
      password,
      role: "COACH",
    },
  });

  const coach2 = await prisma.user.upsert({
    where: { email: "coach2@legado.test" },
    update: {},
    create: {
      name: "Coach Rivera",
      email: "coach2@legado.test",
      password,
      role: "COACH",
    },
  });

  await prisma.user.upsert({
    where: { email: "player@legado.test" },
    update: {},
    create: {
      name: "Player Legado",
      email: "player@legado.test",
      password,
      role: "PLAYER",
    },
  });

  // ── Teams ─────────────────────────────────────────────────────────────────

  const teamA = await prisma.team.upsert({
    where: { id: "11111111-1111-4111-8111-111111111111" },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      name: "Legado FC",
      city: "Buenos Aires",
      founded: 2010,
      coachId: coach.id,
    },
  });

  const teamB = await prisma.team.upsert({
    where: { id: "11111111-1111-4111-8111-222222222222" },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-222222222222",
      name: "Atlético Legado",
      city: "Córdoba",
      founded: 2015,
      coachId: coach2.id,
    },
  });

  const teamC = await prisma.team.upsert({
    where: { id: "11111111-1111-4111-8111-333333333333" },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-333333333333",
      name: "Legado United",
      city: "Rosario",
      founded: 2018,
      coachId: admin.id,
    },
  });

  // ── Players — Legado FC ───────────────────────────────────────────────────

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-111111111111" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-111111111111",
      name: "Sofia Martinez",
      position: "Forward",
      number: 9,
      nationality: "Argentina",
      birthDate: new Date("2004-05-15"),
      teamId: teamA.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-222222222222" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222222",
      name: "Lucas Fernández",
      position: "Midfielder",
      number: 8,
      nationality: "Argentina",
      birthDate: new Date("2001-11-03"),
      teamId: teamA.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-333333333333" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-333333333333",
      name: "Valentina Gómez",
      position: "Goalkeeper",
      number: 1,
      nationality: "Argentina",
      birthDate: new Date("1999-07-22"),
      teamId: teamA.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-444444444444" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-444444444444",
      name: "Mateo Rodríguez",
      position: "Defender",
      number: 4,
      nationality: "Uruguay",
      birthDate: new Date("2002-03-10"),
      teamId: teamA.id,
    },
  });

  // ── Players — Atlético Legado ─────────────────────────────────────────────

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-555555555555" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-555555555555",
      name: "Camila Torres",
      position: "Forward",
      number: 11,
      nationality: "Colombia",
      birthDate: new Date("2003-09-18"),
      teamId: teamB.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-666666666666" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-666666666666",
      name: "Andrés Herrera",
      position: "Midfielder",
      number: 6,
      nationality: "Chile",
      birthDate: new Date("2000-01-25"),
      teamId: teamB.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-777777777777" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-777777777777",
      name: "Isabella Vargas",
      position: "Defender",
      number: 3,
      nationality: "Brasil",
      birthDate: new Date("2005-06-30"),
      teamId: teamB.id,
    },
  });

  // ── Players — Legado United ───────────────────────────────────────────────

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-888888888888" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-888888888888",
      name: "Diego Morales",
      position: "Forward",
      number: 10,
      nationality: "Argentina",
      birthDate: new Date("1998-12-05"),
      teamId: teamC.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-999999999999" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-999999999999",
      name: "Florencia Ríos",
      position: "Midfielder",
      number: 7,
      nationality: "Argentina",
      birthDate: new Date("2006-04-14"),
      teamId: teamC.id,
    },
  });

  console.log("✅ Seed completed");
  console.log(`   Admin  : ${admin.email} / Password123`);
  console.log(`   Coach  : ${coach.email} / Password123`);
  console.log(`   Coach2 : ${coach2.email} / Password123`);
  console.log(`   Teams  : ${teamA.name}, ${teamB.name}, ${teamC.name}`);
  console.log("   Players: 9 players seeded across 3 teams");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
