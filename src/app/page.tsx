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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <h1 className="text-5xl font-serif font-bold tracking-tight text-primary sm:text-6xl md:text-7xl leading-tight">
            Lost something? <br />
            <span className="text-foreground">Found something?</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
            Connect with your community to recover lost items or return found
            ones. A simple way to bring things back to where they belong.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8"
            >
              <Link href="/report/lost">I Lost Something</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 rounded-full px-8"
            >
              <Link href="/report/found">I Found Something</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-64 sm:h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-secondary/10">
          {/* Placeholder for a hero image or abstract design */}
          <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <span className="text-9xl font-serif text-primary/10 select-none">
              L&F
            </span>
          </div>
        </div>
      </div>

      {/* Latest Lost Items */}
      <section className="py-12">
        <div className="flex items-end justify-between mb-8 border-b border-border pb-4">
          <div>
            <span className="text-sm font-medium text-primary tracking-wider uppercase">
              Urgent
            </span>
            <h2 className="text-3xl font-serif font-bold text-foreground mt-1">
              Latest Lost Items
            </h2>
          </div>
          <Button
            asChild
            variant="link"
            className="text-primary hover:text-primary/80"
          >
            <Link href="/items?type=LOST">View all &rarr;</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {lostItems?.slice(0, 3).map((item) => (
            <ItemCard key={item.id} {...item} />
          ))}
          {(!lostItems || lostItems.length === 0) && (
            <p className="text-muted-foreground col-span-full text-center py-12 bg-card rounded-xl border border-dashed border-border">
              No lost items reported recently.
            </p>
          )}
        </div>
      </section>

      {/* Latest Found Items */}
      <section className="py-12">
        <div className="flex items-end justify-between mb-8 border-b border-border pb-4">
          <div>
            <span className="text-sm font-medium text-secondary tracking-wider uppercase">
              Community
            </span>
            <h2 className="text-3xl font-serif font-bold text-foreground mt-1">
              Latest Found Items
            </h2>
          </div>
          <Button
            asChild
            variant="link"
            className="text-primary hover:text-primary/80"
          >
            <Link href="/items?type=FOUND">View all &rarr;</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {foundItems?.slice(0, 3).map((item) => (
            <ItemCard key={item.id} {...item} />
          ))}
          {(!foundItems || foundItems.length === 0) && (
            <p className="text-muted-foreground col-span-full text-center py-12 bg-card rounded-xl border border-dashed border-border">
              No found items reported recently.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
