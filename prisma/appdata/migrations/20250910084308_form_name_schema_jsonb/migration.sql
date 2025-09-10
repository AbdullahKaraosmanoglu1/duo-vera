/*
  Warnings:

  - You are about to drop the column `title` on the `Form` table. All the data in the column will be lost.
  - Added the required column `name` to the `Form` table without a default value. This is not possible if the table is not empty.
  - Added the required column `schema` to the `Form` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Form" DROP COLUMN "title",
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "schema" JSONB NOT NULL,
ADD COLUMN     "tenantId" TEXT;
