"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Copy } from "lucide-react";
import { useState } from "react";
import { useCreateApiKey } from "@/hooks/api_keys/useCreateApiKey"; // Import the useCreateApiKey hook
import ApiKeysTable from "@/components/api_keys/ApiKeysTable";
import { useParams } from "next/navigation";

export default function ApiKeysPage() {
  const { siteId } = useParams();
  const [newApiKey, setNewApiKey] = useState<string | null>(null);

  // Mutation to create the API key
  const { mutate: createApiKey, isLoading, error } = useCreateApiKey(siteId);

  const handleCreateApiKey = async () => {
    try {
      // Trigger the mutation to create the API key
      const response = await createApiKey();
      if (response && response.raw_token) {
        setNewApiKey(response.raw_token); // Set the new API key's raw token
      }
    } catch (err) {
      console.error("Error creating API key:", err);
    }
  };

  const handleCopy = () => {
    if (newApiKey) {
      navigator.clipboard.writeText(newApiKey);
    }
  };

  if (isLoading) {
    return <div>Loading API keys...</div>;
  }

  if (error) {
    return <div>Error loading API keys: {error.message}</div>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Manage API Keys
        </h1>
        <p className="text-sm leading-[20px] text-[#71717A]">
          HelpSite API can be used to access your site&#39;s HelpSite content
          programmatically from other systems. This API is in Beta, please let
          us know if you have any questions, feature requests, or issues.
        </p>
        <a
          href="https://help.helpsite.com/articles/api-docs"
          className="text-blue-600 text-sm underline"
        >
          Learn more: REST API Documentation
        </a>
      </div>

      <Button
        onClick={handleCreateApiKey}
        className="bg-[#3B82F6] text-white"
        disabled={isLoading} // Disable button while loading
      >
        Create API Key
      </Button>

      {newApiKey && (
        <Alert className="bg-blue-50 border border-blue-400 text-blue-700 flex items-start gap-4">
          <div className="space-y-2 flex-1">
            <AlertDescription className="font-semibold text-[16px] leading-[24px] text-[#1D4ED8]">
              Your new API key has been created. Please copy it now because it
              will not be shown again.
            </AlertDescription>
            <div className="flex items-center justify-between border border-blue-200 rounded-md px-4 py-2">
              <code className="text-sm text-[#1D4ED8]">{newApiKey}</code>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleCopy}
                className="text-blue-700 hover:text-white hover:bg-blue-700"
              >
                <Copy className="w-4 h-4 mr-1" />
                Copy
              </Button>
            </div>
          </div>
        </Alert>
      )}
    </div>
  );
}
