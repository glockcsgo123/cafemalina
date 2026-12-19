import type { Metadata } from "next";
import { readMenu } from "@/lib/data/db";
import { categories, type MenuItem } from "@/lib/data/menu";
import { GuestMenu } from "@/components/menu/GuestMenu";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Меню Cafe Malina",
  description: "Меню кафе Cafe Malina",
  robots: { index: false, follow: false },
};

export default function GuestMenuPage() {
  const items = readMenu() as MenuItem[];
  const visibleCategories = categories
    .filter((category) => category.id !== "popular")
    .map((category) => ({
      ...category,
      items: items.filter((item) => item.category === category.id),
    }))
    .filter((category) => category.items.length > 0);

  return <GuestMenu categories={visibleCategories} />;
}
