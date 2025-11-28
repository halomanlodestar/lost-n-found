/** @format */

import Link from "next/link";
import { notFound } from "next/navigation";
import { getItem } from "../../actions";
import { MapPin, Calendar, Tag, Phone, User, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default async function ItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { item } = await getItem(id);

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Button asChild variant="ghost" size="sm">
          <Link href="/items">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row justify-between items-start space-y-0">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold">{item.title}</h1>
            <p className="text-sm text-muted-foreground">
              Reported on {new Date(item.createdAt).toLocaleDateString()}
            </p>
          </div>
          <Badge variant={item.type === "LOST" ? "destructive" : "default"}>
            {item.type}
          </Badge>
        </CardHeader>

        {item.imageUrl && (
          <div className="border-t">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-96 object-cover"
            />
          </div>
        )}

        <CardContent className="pt-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-muted-foreground">
                Description
              </dt>
              <dd className="mt-1 text-sm whitespace-pre-wrap">
                {item.description || "No description provided."}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Tag className="h-4 w-4" /> Category
              </dt>
              <dd className="mt-1 text-sm">{item.category}</dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Calendar className="h-4 w-4" /> Date{" "}
                {item.type === "LOST" ? "Lost" : "Found"}
              </dt>
              <dd className="mt-1 text-sm">
                {new Date(item.date).toLocaleDateString()}
              </dd>
            </div>

            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <MapPin className="h-4 w-4" /> Location
              </dt>
              <dd className="mt-1 text-sm">{item.location}</dd>
            </div>

            <div className="sm:col-span-2 border-t pt-6 mt-2">
              <h3 className="text-lg font-medium mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                {item.contactName && (
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <User className="h-4 w-4" /> Name
                    </dt>
                    <dd className="mt-1 text-sm">{item.contactName}</dd>
                  </div>
                )}
                {item.contactNumber && (
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                      <Phone className="h-4 w-4" /> Phone Number
                    </dt>
                    <dd className="mt-1 text-sm">
                      <a
                        href={`tel:${item.contactNumber}`}
                        className="text-primary hover:underline"
                      >
                        {item.contactNumber}
                      </a>
                    </dd>
                  </div>
                )}
                {!item.contactName && !item.contactNumber && (
                  <div className="sm:col-span-2">
                    <p className="text-sm text-muted-foreground italic">
                      No contact information provided.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
