/** @format */

import Link from "next/link";
import { getItems } from "./actions";
import { ItemCard } from "@/components/ItemCard";
import { Button } from "@/components/ui/button";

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
          <Button
            asChild
            size="lg"
            className="bg-white text-indigo-700 hover:bg-indigo-50"
          >
            <Link href="/report/lost">I Lost Something</Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-indigo-500 text-white hover:bg-indigo-600 border-transparent"
          >
            <Link href="/report/found">I Found Something</Link>
          </Button>
        </div>
      </div>

      {/* Latest Lost Items */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Latest Lost Items
          </h2>
          <Button
            asChild
            variant="link"
            className="text-indigo-600 hover:text-indigo-500"
          >
            <Link href="/items?type=LOST">View all &rarr;</Link>
          </Button>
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
          <Button
            asChild
            variant="link"
            className="text-indigo-600 hover:text-indigo-500"
          >
            <Link href="/items?type=FOUND">View all &rarr;</Link>
          </Button>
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
