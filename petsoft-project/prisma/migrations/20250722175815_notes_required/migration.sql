/*
  Warnings:

  - Made the column `notes` on table `Pet` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Pet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "ownerName" TEXT NOT NULL,
    "notes" TEXT NOT NULL
);
INSERT INTO "new_Pet" ("age", "id", "imageUrl", "name", "notes", "ownerName") SELECT "age", "id", "imageUrl", "name", "notes", "ownerName" FROM "Pet";
DROP TABLE "Pet";
ALTER TABLE "new_Pet" RENAME TO "Pet";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
