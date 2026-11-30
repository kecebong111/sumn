ALTER TABLE "Project"
ADD COLUMN "submittedById" TEXT;

UPDATE "Project" AS project
SET "submittedById" = "User"."id"
FROM "User"
WHERE project."submittedBy" = "User"."username";

ALTER TABLE "Project"
ADD CONSTRAINT "Project_submittedById_fkey"
FOREIGN KEY ("submittedById") REFERENCES "User"("id")
ON DELETE SET NULL ON UPDATE CASCADE;

CREATE INDEX "Project_submittedById_idx" ON "Project"("submittedById");
