ALTER TABLE "Project"
ADD COLUMN "intent" VARCHAR(30) NOT NULL DEFAULT 'SHOWCASE',
ADD COLUMN "courseCode" VARCHAR(30),
ADD COLUMN "courseName" VARCHAR(160);

CREATE INDEX "Project_courseCode_idx" ON "Project"("courseCode");
CREATE INDEX "Project_intent_idx" ON "Project"("intent");
