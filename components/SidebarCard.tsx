"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface Category {
  id: number;
  title: string;
  articles_count: number;
}

interface SidebarCardProps {
  categories?: Category[];
  site_articles_count?: number;
  setStatus: (status: string) => void;
  status?: string;
  visibility?: string;
  setVisibility: (visibility: string) => void;
}

export default function SidebarCard({
  categories = [],
  site_articles_count = 0,
  setStatus,
  status,
  visibility,
  setVisibility,
}: SidebarCardProps) {
  return (
    <Card className="w-72 rounded-md border border-[#E4E4E7] bg-white shadow-none">
      {/* Categories */}
      <CardHeader>
        <CardTitle className="overflow-hidden text-[#18181B] text-ellipsis font-sans text-sm font-medium leading-none ">
          Categories
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-2">
          <span className="overflow-hidden text-[#3F3F46] text-ellipsis font-sans text-sm font-normal leading-none">
            All Articles
          </span>
          <span className="overflow-hidden text-[#3F3F46] text-ellipsis font-sans text-sm font-normal leading-none">
            {site_articles_count}
          </span>
        </div>
        <SidebarMenu>
          {categories.map((category) => (
            <SidebarMenuItem key={category.id}>
              <SidebarMenuButton>
                {category.title}
                <span className="ml-auto px-2 py-0.5 text-xs font-semibold bg-gray-200 text-gray-700 rounded-full">
                  {category.articles_count}
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {/* Create Category Button */}
        <Button className="w-full mt-4 flex gap-2 bg-white text-black border border-gray-300 shadow-sm hover:bg-gray-100">
          <Plus className="h-4 w-4" /> Create a category
        </Button>
      </CardContent>

      {/* Status Filter */}
      <CardHeader>
        <CardTitle className="overflow-hidden text-[#18181B] text-sm font-medium leading-none">
          Status
        </CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          defaultValue={status}
          onValueChange={(value) => setStatus(value)}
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

      {/* Visibility */}
      <CardHeader>
        <CardTitle className="overflow-hidden text-[#18181B] text-sm font-medium leading-none">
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
              <span className="text-[#18181B] text-sm font-medium leading-none">
                All
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value="public_visibility"
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium leading-none">
                Standard
              </span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem
                value="internal_visibility"
                className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
              />
              <span className="text-[#18181B] text-sm font-medium leading-none">
                Internal
              </span>
            </label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
