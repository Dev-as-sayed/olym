/*
  Warnings:

  - Changed the type of `provider` on the `Payment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "receiverPhone" TEXT,
ADD COLUMN     "reference" TEXT,
ADD COLUMN     "senderPhone" TEXT,
DROP COLUMN "provider",
ADD COLUMN     "provider" "PaymentMethod" NOT NULL;

-- DropEnum
DROP TYPE "PaymentProvider";
