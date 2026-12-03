-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "displayIndex" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT NOT NULL,
    "labels" TEXT[],
    "description" TEXT NOT NULL,
    "tech" TEXT[],
    "imagePath" TEXT,
    "demoUrl" TEXT,
    "codeUrl" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);
