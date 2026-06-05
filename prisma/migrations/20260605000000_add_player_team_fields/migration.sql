-- AlterTable: add optional fields to teams
ALTER TABLE "teams" ADD COLUMN "city" TEXT;
ALTER TABLE "teams" ADD COLUMN "founded" INTEGER;

-- AlterTable: add optional fields to players
ALTER TABLE "players" ADD COLUMN "number" INTEGER;
ALTER TABLE "players" ADD COLUMN "nationality" TEXT;

-- CreateIndex
CREATE INDEX "teams_name_idx" ON "teams"("name");

-- CreateIndex
CREATE INDEX "teams_coachId_idx" ON "teams"("coachId");

-- CreateIndex
CREATE INDEX "players_teamId_idx" ON "players"("teamId");

-- CreateIndex
CREATE INDEX "players_position_idx" ON "players"("position");
