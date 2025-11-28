/** @format */

import { ItemForm } from "@/components/ItemForm";

export default function ReportLostPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Report a Lost Item
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Help us help you find your lost item by providing the details below.
        </p>
      </div>
      <ItemForm type="LOST" />
    </div>
  );
}
