"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useMemo } from "react";
import { useTable } from "react-table";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

interface ApiKey {
  id: string;
  maskedKey: string;
  createdAt: string;
  createdBy: string;
}

const dummyData: ApiKey[] = [
  {
    id: "1",
    maskedKey: "sk_•••••••••••••••••••••••••••",
    createdAt: dayjs().subtract(7, "hour").toISOString(),
    createdBy: "HelpSite 2",
  },
  {
    id: "2",
    maskedKey: "sk_•••••••••••••••••••••••••••",
    createdAt: dayjs().subtract(2, "day").toISOString(),
    createdBy: "HelpSite 2",
  },
];

export default function ApiKeysTable() {
  const columns = useMemo(
    () => [
      {
        Header: "Key",
        accessor: "maskedKey",
        Cell: ({ value }: any) => <span className="text-sm">{value}</span>,
      },
      {
        Header: "Created",
        accessor: "createdAt",
        Cell: ({ value, row }: any) => (
          <span className="text-sm text-muted-foreground">
            {dayjs(value).fromNow()} by {row.original.createdBy}
          </span>
        ),
      },
      {
        Header: "",
        id: "actions",
        Cell: () => (
          <Button
            size="icon"
            variant="ghost"
            className="hover:bg-red-100 text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        ),
      },
    ],
    [],
  );

  const tableInstance = useTable({
    columns,
    data: dummyData,
  });

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    tableInstance;

  return (
    <div className="mt-6 space-y-4">
      <h2 className="text-base font-medium leading-none text-[#18181B]">
        API Keys ({dummyData.length})
      </h2>
      <Table {...getTableProps()}>
        <TableHeader>
          {headerGroups.map((headerGroup) => (
            <TableRow {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <TableHead {...column.getHeaderProps()}>
                  {column.render("Header")}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody {...getTableBodyProps()}>
          {rows.map((row) => {
            prepareRow(row);
            return (
              <TableRow {...row.getRowProps()}>
                {row.cells.map((cell) => (
                  <TableCell {...cell.getCellProps()}>
                    {cell.render("Cell")}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
