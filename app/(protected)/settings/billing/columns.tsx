"use client";

import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<never>[] = [
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "invoice_amount",
    header: "Invoice Amount",
  },
  {
    accessorKey: "plan",
    header: "Plan",
  },
  {
    accessorKey: "sent_to",
    header: "Sent to",
  },
];
