/** @format */

/** @format */

"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Prisma } from "../generated/client";

export type ItemType = "LOST" | "FOUND";

export interface ItemFormData {
  type: ItemType;
  title: string;
  description?: string;
  category: string;
  location: string;
  date: string; // ISO string from form
  imageUrl?: string;
  contactName?: string;
  contactEmail?: string;
}

export async function createItem(formData: ItemFormData) {
  const { type, title, category, location, date, contactEmail } = formData;

  // Basic Server-side Validation
  if (!title || !type || !category || !location || !date) {
    return { error: "Missing required fields" };
  }

  try {
    const data: Prisma.ItemCreateInput = {
      type,
      title,
      description: formData.description,
      category,
      location,
      date: new Date(date),
      imageUrl: formData.imageUrl,
      contactName: formData.contactName,
      contactEmail: formData.contactEmail,
    };

    const item = await prisma.item.create({
      data,
    });

    revalidatePath("/");
    revalidatePath("/items");
    return { success: true, item };
  } catch (error) {
    console.error("Failed to create item:", error);
    return { error: "Failed to create report" };
  }
}

export async function getItems(filter?: {
  type?: ItemType;
  search?: string;
  category?: string;
}) {
  try {
    const where: Prisma.ItemWhereInput = {};

    if (filter?.type) {
      where.type = filter.type;
    }

    if (filter?.category) {
      where.category = filter.category;
    }

    if (filter?.search) {
      where.OR = [
        { title: { contains: filter.search, mode: "insensitive" } },
        { description: { contains: filter.search, mode: "insensitive" } },
      ];
    }

    const items = await prisma.item.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    return { items };
  } catch (error) {
    console.error("Failed to fetch items:", error);
    return { error: "Failed to fetch items" };
  }
}

export async function getItem(id: string) {
  try {
    const item = await prisma.item.findUnique({
      where: { id },
    });
    return { item };
  } catch (error) {
    console.error("Failed to fetch item:", error);
    return { error: "Failed to fetch item" };
  }
}
