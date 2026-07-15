-- AlterTable
ALTER TABLE "User"
ADD COLUMN "emailVerifiedAt" TIMESTAMP(3),
ADD COLUMN "emailVerifyHash" TEXT,
ADD COLUMN "emailVerifyExpiry" TIMESTAMP(3),
ADD COLUMN "passwordResetHash" TEXT,
ADD COLUMN "passwordResetExpiry" TIMESTAMP(3);

-- CreateIndex
CREATE UNIQUE INDEX "User_emailVerifyHash_key" ON "User"("emailVerifyHash");

-- CreateIndex
CREATE UNIQUE INDEX "User_passwordResetHash_key" ON "User"("passwordResetHash");
