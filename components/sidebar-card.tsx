"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ChevronRight } from "lucide-react";
import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import Image from "next/image";
import Link from "next/link";

interface Category {
  id: number;
  title: string;
  articles_count: number;
  subcategories?: Category[];
}

interface SidebarCardProps {
  categories?: Category[];
  site_articles_count?: number;
  setStatus: (status: string) => void;
  status?: string;
  visibility?: string;
  setVisibility: (visibility: string) => void;
  setCategoryId: (categoryId: number | null) => void;
  siteId: any;
}

export default function SidebarCard({
  categories = [],
  site_articles_count = 0,
  setStatus,
  status,
  visibility,
  setVisibility,
  setCategoryId,
  siteId,
}: SidebarCardProps) {
  return (
    <Card className="w-full rounded-md border border-[#E4E4E7] bg-white shadow-none h-[752px]">
      {/* Categories */}
      <CardHeader>
        <CardTitle className="overflow-hidden text-[#18181B] text-sm font-medium leading-none flex justify-between">
          Categories
          <Link
            href={`/sites/${siteId}/categories`}
            className="flex items-center justify-between gap-2 hover:underline"
          >
            <Image
              src="/images/icons/external-link.svg"
              alt="HelpSite Logo"
              width={20}
              height={20}
            />
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-2 transition-colors">
          <span
            className="overflow-hidden text-[#3F3F46] text-sm font-normal cursor-pointer"
            onClick={() => setCategoryId(null)}
          >
            All Articles
          </span>
          <span className="text-[12px] leading-[16px] font-medium text-[#3F3F46]">
            {site_articles_count}
          </span>
        </div>
        <div className="max-h-[320px] overflow-y-auto pr-2">
          <SidebarMenu>
            {categories.map((category: Category) => (
              <SidebarMenuItem key={category.id}>
                {category.subcategories && category.subcategories.length > 0 ? (
                  <Collapsible className="group/collapsible">
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        tooltip={category.title}
                        className="p-0 hover:bg-transparent hover:text-inherit"
                        onClick={() => setCategoryId(category.id)}
                      >
                        <ChevronRight className="transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        <span>{category.title}</span>
                        <span className="ml-auto text-[12px] leading-[16px] font-medium text-[#3F3F46]">
                          {category.articles_count}
                        </span>
                      </SidebarMenuButton>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {category.subcategories.map((subcategory) => (
                          <SidebarMenuSubItem key={subcategory.id}>
                            <SidebarMenuSubButton
                              asChild
                              onClick={() => setCategoryId(subcategory.id)}
                              className="hover:bg-transparent hover:text-inherit"
                            >
                              <a href="#">
                                <span>{subcategory.title}</span>
                                <span className="ml-auto text-[12px] leading-[16px] font-medium text-[#3F3F46]">
                                  {subcategory.articles_count}
                                </span>
                              </a>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <SidebarMenuButton
                    tooltip={category.title}
                    className="p-0 hover:bg-transparent hover:text-inherit"
                    onClick={() => setCategoryId(category.id)}
                  >
                    <span>{category.title}</span>
                    <span className="ml-auto text-[12px] leading-[16px] font-medium text-[#3F3F46]">
                      {category.articles_count}
                    </span>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>

        <Link href={`/sites/${siteId}/categories`} passHref>
          <Button className="w-full mt-4 flex gap-2 bg-white text-black border border-gray-300 shadow-sm hover:bg-gray-100">
            <Plus className="h-4 w-4" /> Create a category
          </Button>
        </Link>
      </CardContent>

      <CardHeader className="py-2 px-6">
        <CardTitle className="text-[#18181B] text-sm font-medium leading-none">
          Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          defaultValue={status}
          onValueChange={(value) => setStatus(value)}
          className="pb-0"
        >
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value=""
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium leading-none">
                All
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value="draft"
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium leading-none">
                Draft
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value="published"
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium leading-none">
                Published
              </span>
            </label>
          </div>
        </RadioGroup>
      </CardContent>

      <CardHeader className="py-2 px-6">
        <CardTitle className="text-[#18181B] text-sm font-medium leading-none">
          Visibility
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          defaultValue={visibility}
          onValueChange={(value) => setVisibility(value)}
        >
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value=""
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium">All</span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value="public_visibility"
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium">
                Standard
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value="internal_visibility"
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium">
                Internal
              </span>
            </label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
