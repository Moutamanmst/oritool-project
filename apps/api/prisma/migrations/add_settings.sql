-- CreateTable
CREATE TABLE IF NOT EXISTS "Settings" (
    "id" TEXT NOT NULL,
    "logoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);

-- Insert default settings if not exists
INSERT INTO "Settings" ("id", "logoUrl", "createdAt", "updatedAt")
SELECT 'main', NULL, NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Settings" WHERE "id" = 'main');

