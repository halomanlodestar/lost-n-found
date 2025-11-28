/** @format */

"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ItemCard } from "@/components/ItemCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

interface Item {
  id: string;
  type: string;
  title: string;
  description: string | null;
  category: string;
  location: string;
  date: Date;
  imageUrl: string | null;
  contactName: string | null;
  contactNumber: string | null;
  createdAt: Date;
}

interface ItemsClientProps {
  initialItems: Item[];
}

const CATEGORIES = [
  "ELECTRONICS",
  "DOCUMENTS",
  "CLOTHING",
  "ACCESSORY",
  "OTHER",
];

export function ItemsClient({ initialItems }: ItemsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");

  const handleFilter = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (type) params.set("type", type);
    if (category) params.set("category", category);
    router.push(`/items?${params.toString()}`);
  };

  const handleClear = () => {
    setSearch("");
    setType("");
    setCategory("");
    router.push("/items");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Browse Items</h1>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/report/lost">Report Lost</Link>
          </Button>
          <Button asChild>
            <Link href="/report/found">Report Found</Link>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <Input
                id="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Keywords..."
                onKeyDown={(e) => e.key === "Enter" && handleFilter()}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={type || undefined}
                onValueChange={(value) => setType(value)}
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOST">Lost</SelectItem>
                  <SelectItem value="FOUND">Found</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={category || undefined}
                onValueChange={(value) => setCategory(value)}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end gap-2">
              <Button onClick={handleFilter} className="flex-1">
                Filter
              </Button>
              <Button onClick={handleClear} variant="outline">
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {initialItems?.map((item) => (
          <ItemCard key={item.id} {...item} />
        ))}
        {(!initialItems || initialItems.length === 0) && (
          <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">
              No items found matching your filters.
            </p>
            <Button asChild variant="link" className="mt-2">
              <Link href="/items">Clear all filters</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
