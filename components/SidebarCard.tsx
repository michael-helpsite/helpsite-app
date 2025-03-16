"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ChevronRight } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface Category {
  id: number;
  title: string;
}

interface SidebarCardProps {
  categories?: Category[];
  site_articles_count?: number;
}

export default function SidebarCard({
  categories = [],
  site_articles_count = 0,
}: SidebarCardProps) {
  const [openCategories, setOpenCategories] = useState<{
    [key: number]: boolean;
  }>(Object.fromEntries(categories.map((category) => [category.id, false])));

  const toggleCategory = (id: number) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Card className="w-72 p-4">
      {/* Categories */}
      <CardHeader>
        <CardTitle>Categories</CardTitle>
      </CardHeader>
      <CardContent>
        {/* All Articles Count */}
        <div className="flex justify-between items-center mb-2">
          <span>All Articles</span>
          <span className="font-semibold">{site_articles_count}</span>
        </div>

        {/* Sidebar Menu for Categories */}
        <SidebarMenu>
          {categories.map((category) => (
            <SidebarMenuItem key={category.id}>
              <SidebarMenuButton
                isActive={openCategories[category.id]}
                onClick={() => toggleCategory(category.id)}
              >
                {category.title}
                <span className="ml-auto px-2 py-0.5 text-xs font-semibold bg-gray-200 text-gray-700 rounded-full">
                  {category.articles_count}
                </span>
              </SidebarMenuButton>
              {openCategories[category.id] && (
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <span>Example Subcategory</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {/* Create Category Button */}
        <Button className="w-full mt-4 flex gap-2">
          <Plus className="h-4 w-4" /> Create a category
        </Button>
      </CardContent>

      {/* Status */}
      <CardHeader>
        <CardTitle>Status</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup defaultValue="all">
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <RadioGroupItem value="all" /> <span>All</span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem value="draft" /> <span>Draft</span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem value="published" /> <span>Published</span>
            </label>
          </div>
        </RadioGroup>
      </CardContent>

      {/* Visibility */}
      <CardHeader>
        <CardTitle>Visibility</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup defaultValue="all">
          <div className="flex flex-col space-y-2">
            <label className="flex items-center space-x-2">
              <RadioGroupItem value="all" /> <span>All</span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem value="standard" /> <span>Standard</span>
            </label>
            <label className="flex items-center space-x-2">
              <RadioGroupItem value="internal" /> <span>Internal</span>
            </label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
