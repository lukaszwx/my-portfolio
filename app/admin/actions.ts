"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Transforma "Next.js, Node.js, Prisma" (texto digitado no form) em array,
// já que o Prisma espera String[] pros campos tech e labels
function toArray(value: FormDataEntryValue | null): string[] {
  if (!value) return [];
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function createProject(formData: FormData) {
  await prisma.project.create({
    data: {
      displayIndex: String(formData.get("displayIndex") ?? ""),
      title: String(formData.get("title") ?? ""),
      subtitle: String(formData.get("subtitle") ?? ""),
      labels: toArray(formData.get("labels")),
      description: String(formData.get("description") ?? ""),
      tech: toArray(formData.get("tech")),
      imagePath: (formData.get("imagePath") as string) || null,
      demoUrl: (formData.get("demoUrl") as string) || null,
      codeUrl: (formData.get("codeUrl") as string) || null,
      order: Number(formData.get("order") ?? 0),
      featured: formData.get("featured") === "on",
    },
  });

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateProject(id: string, formData: FormData) {
  await prisma.project.update({
    where: { id },
    data: {
      displayIndex: String(formData.get("displayIndex") ?? ""),
      title: String(formData.get("title") ?? ""),
      subtitle: String(formData.get("subtitle") ?? ""),
      labels: toArray(formData.get("labels")),
      description: String(formData.get("description") ?? ""),
      tech: toArray(formData.get("tech")),
      imagePath: (formData.get("imagePath") as string) || null,
      demoUrl: (formData.get("demoUrl") as string) || null,
      codeUrl: (formData.get("codeUrl") as string) || null,
      order: Number(formData.get("order") ?? 0),
      featured: formData.get("featured") === "on",
    },
  });

  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin");
}