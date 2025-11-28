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
      <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-none bg-card shadow-sm group-hover:-translate-y-1">
        {imageUrl && (
          <div className="h-56 w-full bg-muted relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 left-3">
              <Badge
                variant={type === "LOST" ? "destructive" : "secondary"}
                className="font-medium tracking-wide shadow-sm"
              >
                {type}
              </Badge>
            </div>
          </div>
        )}
        <CardContent className="p-6">
          {!imageUrl && (
            <div className="mb-4">
              <Badge
                variant={type === "LOST" ? "destructive" : "secondary"}
                className="font-medium tracking-wide"
              >
                {type}
              </Badge>
            </div>
          )}
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-primary uppercase tracking-wider">
              {category}
            </span>
          </div>
          <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors truncate">
            {title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {description || "No description provided."}
          </p>
          <div className="mt-6 flex items-center text-sm text-muted-foreground space-x-4 border-t border-border pt-4">
            <div className="flex items-center">
              <MapPin className="shrink-0 mr-1.5 h-4 w-4 text-primary/70" />
              <span className="truncate max-w-[100px]">{location}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="shrink-0 mr-1.5 h-4 w-4 text-primary/70" />
              <span>{new Date(date).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
