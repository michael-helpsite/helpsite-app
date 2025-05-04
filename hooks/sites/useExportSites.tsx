import api from "@/lib/axios";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";

export const useExportSites = () => {
  const { toast } = useToast();
  const exportCSV = async () => {
    try {
      const response = await api.get("/api/v2/sites.csv", {
        responseType: "blob", // Ensures CSV is treated as a file
      });

      // Create a blob and trigger a download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `sites-${new Date().toISOString()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Failed to export sites:",
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  };

  return { exportCSV };
};
