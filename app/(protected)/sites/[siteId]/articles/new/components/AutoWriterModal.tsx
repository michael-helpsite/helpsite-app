"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FlaskConical } from "lucide-react";

export default function AutoWriterModal() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");

  const handleGenerate = () => {
    console.log("Generating article with:", { title, notes });
    // Implement AI logic here
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-white text-[#18181B] border border-[#E4E4E7] rounded-md"
        >
          Auto-Writer
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-[#18181B] text-lg font-semibold leading-none">
            Auto-Writer
          </DialogTitle>
        </DialogHeader>

        {/* Subtitle */}
        <p className="text-[#71717A] text-sm leading-[20px]">
          Use AI to write a first draft of your article
        </p>

        {/* Title Input */}
        <div>
          <label className="text-[#18181B] text-sm font-medium leading-none block">
            Title
          </label>
          <Input
            className="mt-2 rounded-md bg-white border border-[#E4E4E7]"
            placeholder="Enter your article title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Notes Textarea */}
        <div>
          <label className="text-[#18181B] text-sm font-medium leading-none block">
            Make a quick list of any key points or rough notes
          </label>
          <Textarea
            className="mt-2 rounded-md bg-white border border-[#E4E4E7]"
            placeholder={
              "Key point one\nAnother important point\nOne last point"
            }
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* Experimental Notice */}
        <div className="flex items-center gap-2 text-[#71717A] text-xs italic leading-none">
          <FlaskConical className="w-4 h-4" />
          <span>
            This feature is experimental and may be removed at any time. Let us
            know how you like it!
          </span>
        </div>

        {/* Footer */}
        <DialogFooter className="flex justify-between mt-4">
          <Button
            variant="outline"
            className="bg-[#F4F4F5] rounded-md h-10 px-4 text-[#18181B] border border-[#E4E4E7]"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            className="bg-[#3B82F6] text-white rounded-md h-10 px-4"
            onClick={handleGenerate}
          >
            Generate Article
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
