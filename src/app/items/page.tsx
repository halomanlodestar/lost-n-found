/** @format */

import { getItems, ItemType } from "../actions";
import { ItemsClient } from "@/components/ItemsClient";

export default async function ItemsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; search?: string; category?: string }>;
}) {
  const params = await searchParams;
  const type = (params.type as ItemType) || undefined;
  const search = params.search || undefined;
  const category = params.category || undefined;

  const { items } = await getItems({ type, search, category });

  return <ItemsClient initialItems={items || []} />;
}
