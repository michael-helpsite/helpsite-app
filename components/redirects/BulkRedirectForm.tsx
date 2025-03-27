"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const schema = z.object({
  spreadsheetData: z
    .string()
    .min(1, "Please paste your spreadsheet data.")
    .refine(
      (val) =>
        val
          .trim()
          .split("\n")
          .every((line) => line.split("\t").length === 2),
      {
        message: "Each row must have exactly two columns separated by a tab.",
      },
    ),
});

type BulkRedirectFormValues = z.infer<typeof schema>;

export default function BulkRedirectForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BulkRedirectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      spreadsheetData: "",
    },
  });

  const onSubmit = (values: BulkRedirectFormValues) => {
    const rows = values.spreadsheetData
      .trim()
      .split("\n")
      .map((line) => {
        const [from, to] = line.trim().split("\t");
        return { redirect_from: from.trim(), redirect_to: to.trim() };
      });

    console.log("Parsed redirects:", rows);
    // TODO: Hook into bulk redirect mutation or API
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-2xl mt-6"
    >
      <div className="space-y-1">
        <Label
          htmlFor="spreadsheetData"
          className="text-sm font-medium text-[#18181B] leading-none"
        >
          Paste from spreadsheet
        </Label>
        <p className="text-sm text-[#71717A]">
          Create a spreadsheet with two columns. The first column should be the
          paths (starting with a <code>/</code>) that you want to redirect from.
          The second column should be the paths or URLs to redirect to. Do not
          include any header row. Copy the entire spreadsheet and then paste it
          below.
        </p>
        <Textarea
          id="spreadsheetData"
          placeholder="/old-path	/articles/1234-new-path"
          rows={8}
          {...register("spreadsheetData")}
        />
        {errors.spreadsheetData && (
          <p className="text-sm text-red-500">
            {errors.spreadsheetData.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="bg-[#3B82F6] text-white rounded-md w-fit"
      >
        Bulk Add
      </Button>
    </form>
  );
}
