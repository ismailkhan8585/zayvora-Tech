/*
  Warnings:

  - You are about to drop the column `icon` on the `ChildService` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ChildService" DROP COLUMN "icon";

-- AlterTable
ALTER TABLE "Service" ALTER COLUMN "icon" DROP NOT NULL;
