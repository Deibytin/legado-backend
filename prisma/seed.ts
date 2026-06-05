import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Password123", 10);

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

  const team = await prisma.team.upsert({
    where: { id: "11111111-1111-4111-8111-111111111111" },
    update: {},
    create: {
      id: "11111111-1111-4111-8111-111111111111",
      name: "Legado FC",
      city: "Madrid",
      coach: "Coach Legado",
      coachId: coach.id,
    },
  });

  await prisma.player.upsert({
    where: { id: "22222222-2222-4222-8222-222222222222" },
    update: {},
    create: {
      id: "22222222-2222-4222-8222-222222222222",
      name: "Sofia Martinez",
      number: 9,
      position: "Forward",
      birthDate: new Date("2004-05-15"),
      teamId: team.id,
    },
  });

  console.log("Seed completed");
  console.log(`Admin: ${admin.email} / Password123`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
