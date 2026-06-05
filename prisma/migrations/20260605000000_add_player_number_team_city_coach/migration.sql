-- AlterTable: add city and coach columns to teams
ALTER TABLE "teams" ADD COLUMN "city" TEXT NOT NULL DEFAULT '';
ALTER TABLE "teams" ADD COLUMN "coach" TEXT NOT NULL DEFAULT '';

-- Remove defaults after backfill (columns are now required)
ALTER TABLE "teams" ALTER COLUMN "city" DROP DEFAULT;
ALTER TABLE "teams" ALTER COLUMN "coach" DROP DEFAULT;

-- AlterTable: add number column to players
ALTER TABLE "players" ADD COLUMN "number" INTEGER NOT NULL DEFAULT 0;

-- Remove default after backfill
ALTER TABLE "players" ALTER COLUMN "number" DROP DEFAULT;

-- CreateIndex
CREATE INDEX "teams_coachId_idx" ON "teams"("coachId");

-- CreateIndex
CREATE INDEX "teams_name_idx" ON "teams"("name");

-- CreateIndex
CREATE INDEX "players_teamId_idx" ON "players"("teamId");

-- CreateIndex
CREATE INDEX "players_number_idx" ON "players"("number");
