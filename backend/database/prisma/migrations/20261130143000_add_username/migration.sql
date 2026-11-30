ALTER TABLE "User" ADD COLUMN "username" VARCHAR(30);

UPDATE "User"
SET "username" = 'user_' || substr(md5("id"), 1, 12)
WHERE "username" IS NULL;

ALTER TABLE "User" ALTER COLUMN "username" SET NOT NULL;

CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

UPDATE "Project" AS project
SET "submittedBy" = "User"."username"
FROM "User"
WHERE lower(project."submittedBy") = lower("User"."email");
