/** @format */

import Link from "next/link";
import { getItems } from "./actions";
import { ItemCard } from "@/components/ItemCard";

export default async function Home() {
  const { items: lostItems } = await getItems({ type: "LOST" });
  const { items: foundItems } = await getItems({ type: "FOUND" });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-12 px-4 sm:px-6 lg:px-8 bg-indigo-700 rounded-3xl text-white shadow-xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Lost something? Found something?
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-xl text-indigo-100">
          Connect with your community to recover lost items or return found
          ones.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/report/lost"
            className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50 md:py-4 md:text-lg md:px-10 shadow-sm"
          >
            I Lost Something
          </Link>
          <Link
            href="/report/found"
            className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-500 hover:bg-indigo-600 md:py-4 md:text-lg md:px-10 shadow-sm"
          >
            I Found Something
          </Link>
        </div>
      </div>

      {/* Latest Lost Items */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Latest Lost Items
          </h2>
          <Link
            href="/items?type=LOST"
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lostItems?.slice(0, 3).map((item) => (
            <ItemCard key={item.id} {...item} />
          ))}
          {(!lostItems || lostItems.length === 0) && (
            <p className="text-gray-500 col-span-full text-center py-8 bg-white rounded-lg border border-dashed border-gray-300">
              No lost items reported recently.
            </p>
          )}
        </div>
      </section>

      {/* Latest Found Items */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Latest Found Items
          </h2>
          <Link
            href="/items?type=FOUND"
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {foundItems?.slice(0, 3).map((item) => (
            <ItemCard key={item.id} {...item} />
          ))}
          {(!foundItems || foundItems.length === 0) && (
            <p className="text-gray-500 col-span-full text-center py-8 bg-white rounded-lg border border-dashed border-gray-300">
              No found items reported recently.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
