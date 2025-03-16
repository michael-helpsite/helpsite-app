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

const categories = [
  {
    title: "General",
    isActive: true,
    items: ["Something", "Another Thing"],
  },
  {
    title: "Customizations",
    isActive: false,
    items: ["Something", "Another Thing"],
  },
];

export default function SidebarCard() {
  const [openCategories, setOpenCategories] = useState<{
    [key: string]: boolean;
  }>(
    Object.fromEntries(
      categories.map((category) => [category.title, category.isActive]),
    ),
  );

  const toggleCategory = (title: string) => {
    setOpenCategories((prev) => ({ ...prev, [title]: !prev[title] }));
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
          <span className="font-semibold">57</span>
        </div>

        {/* Sidebar Menu for Categories */}
        <SidebarMenu>
          {categories.map((category) => (
            <SidebarMenuItem key={category.title}>
              <SidebarMenuButton
                isActive={openCategories[category.title]}
                onClick={() => toggleCategory(category.title)}
              >
                {category.title}
                <ChevronRight
                  className={`ml-auto transition-transform duration-200 ${
                    openCategories[category.title] ? "rotate-90" : ""
                  }`}
                />
              </SidebarMenuButton>
              {openCategories[category.title] && (
                <SidebarMenuSub>
                  {category.items.map((item) => (
                    <SidebarMenuSubItem key={item}>
                      <SidebarMenuSubButton asChild>
                        <span>{item}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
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
