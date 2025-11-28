/** @format */

import Link from "next/link";
import { MapPin, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ItemCardProps {
  id: string;
  type: string;
  title: string;
  description?: string | null;
  category: string;
  location: string;
  date: Date;
  imageUrl?: string | null;
}

export function ItemCard({
  id,
  type,
  title,
  description,
  category,
  location,
  date,
  imageUrl,
}: ItemCardProps) {
  return (
    <Link href={`/items/${id}`} className="block group h-full">
      <Card className="h-full overflow-hidden hover:shadow-md transition-shadow duration-200">
        {imageUrl && (
          <div className="h-48 w-full bg-gray-200 relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <Badge variant={type === "LOST" ? "destructive" : "default"}>
              {type}
            </Badge>
            <span className="text-xs text-muted-foreground">{category}</span>
          </div>
          <h3 className="text-lg font-medium group-hover:text-primary truncate">
            {title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {description || "No description provided."}
          </p>
          <div className="mt-4 flex items-center text-sm text-muted-foreground space-x-4">
            <div className="flex items-center">
              <MapPin className="shrink-0 mr-1.5 h-4 w-4" />
              <span className="truncate max-w-[100px]">{location}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="shrink-0 mr-1.5 h-4 w-4" />
              <span>{new Date(date).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
