"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Copy, Loader2Icon, CircleCheck } from "lucide-react";
import React, { useState } from "react";
import { useCreateApiKey } from "@/hooks/api-keys/useCreateApiKey";
import ApiKeysTable from "@/components/api_keys/api-keys-table";
import { useParams } from "next/navigation";
import { useApiKeys } from "@/hooks/api-keys/useApiKeys";
import { LoadingButton } from "@/components/loading-button";
import { useQueryClient } from "@tanstack/react-query";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { ErrorMessage } from "@/components/error-message";

export default function ApiKeysPage() {
  const { siteId } = useParams();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newApiKey, setNewApiKey] = useState<string | null>(null);
  const { data: apiKeys, isLoading } = useApiKeys(siteId);

  const {
    mutateAsync: createApiKey,
    error,
    isPending,
  } = useCreateApiKey(siteId);

  const handleCreateApiKey = async () => {
    try {
      const data = await createApiKey();
      if (data.raw_token) {
        setNewApiKey(data.raw_token);
      }

      queryClient.refetchQueries({
        queryKey: ["site", siteId, "api_keys"],
      });
    } catch (error) {
      // @ts-ignore
      const { errors } = error?.response?.data;
      toast({
        title: "Something went wrong",
        description: renderErrorList(errors),
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  };

  const handleCopy = () => {
    if (newApiKey) {
      navigator.clipboard.writeText(newApiKey);
    }
  };

  if (error) return <ErrorMessage error={error} resource="api keys" />;

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Manage API Keys
        </h1>
        <p className="text-sm leading-[20px] text-[#71717A]">
          HelpSite API can be used to access your site&#39;s HelpSite content
          programmatically from other systems.
        </p>
        <p className="text-sm leading-[20px] text-[#71717A] pb-3">
          This API is in Beta, please{" "}
          <a
            href="mailto:info@helpsite.com?subject=API"
            className="text-[#00F] text-sm"
          >
            let us know
          </a>{" "}
          if you have any questions, feature requests, or issues. Learn more:
          REST API Documentation
        </p>
        <a
          href="https://help.helpsite.com/articles/api-docs"
          className="text-[#00F] text-sm mb-5"
        >
          Learn more: REST API Documentation
        </a>
        <p className="text-sm leading-[20px] text-[#71717A] pt-3">
          For security purposes, API Keys are only shown once, during creation.
        </p>
      </div>

      <LoadingButton
        onClick={handleCreateApiKey}
        className="bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md"
        loading={isLoading}
      >
        Create API Key
      </LoadingButton>

      {isPending && <Loader2Icon className="animate-spin" />}

      {newApiKey && (
        <Alert className="flex items-center justify-between gap-4 border border-[#60A5FA] bg-[#EFF6FF] text-blue-700 rounded-lg p-4 mb-5">
          <div className="flex items-start gap-3 flex-1">
            <CircleCheck
              className="mt-1 text-[#1D4ED8]"
              height={16}
              width={16}
            />
            <AlertDescription className="text-[16px] leading-[24px] font-semibold text-[#1D4ED8]">
              <p className="text-base leading-6 font-medium text-[#1D4ED8] font-sans">
                Your new API key has been created. Please copy it now because{" "}
                <span className="font-semibold text-[#1D4ED8]">
                  it will not be shown again.
                </span>
              </p>
              <code className="block font-sans text-sm font-normal leading-5 text-[#1D4ED8] py-1 rounded">
                {newApiKey}
              </code>
            </AlertDescription>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="secondary"
              onClick={handleCopy}
              className="text-white bg-[#3B82F6] hover:bg-[#2563EB] hover:text-white"
            >
              <Copy className="w-4 h-4 mr-1" />
              Copy
            </Button>
          </div>
        </Alert>
      )}

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <ApiKeysTable redirects={apiKeys} siteId={siteId} />
      )}
    </div>
  );
}
