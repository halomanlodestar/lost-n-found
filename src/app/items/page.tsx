/** @format */

import Link from "next/link";
import { getItems, ItemType } from "../actions";
import { ItemCard } from "@/components/ItemCard";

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

  const CATEGORIES = [
    "ELECTRONICS",
    "DOCUMENTS",
    "CLOTHING",
    "ACCESSORY",
    "OTHER",
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Browse Items</h1>
        <div className="flex gap-2">
          <Link
            href="/report/lost"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-indigo-700 bg-indigo-100 hover:bg-indigo-200"
          >
            Report Lost
          </Link>
          <Link
            href="/report/found"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Report Found
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <form className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div>
            <label
              htmlFor="search"
              className="block text-sm font-medium text-gray-700"
            >
              Search
            </label>
            <input
              type="text"
              name="search"
              id="search"
              defaultValue={search}
              placeholder="Keywords..."
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            />
          </div>
          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700"
            >
              Type
            </label>
            <select
              name="type"
              id="type"
              defaultValue={type || ""}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="">All Types</option>
              <option value="LOST">Lost</option>
              <option value="FOUND">Found</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700"
            >
              Category
            </label>
            <select
              name="category"
              id="category"
              defaultValue={category || ""}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-gray-100 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Filter
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((item) => (
          <ItemCard key={item.id} {...item} />
        ))}
        {(!items || items.length === 0) && (
          <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">
              No items found matching your filters.
            </p>
            <Link
              href="/items"
              className="mt-2 inline-block text-indigo-600 hover:text-indigo-500"
            >
              Clear all filters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
