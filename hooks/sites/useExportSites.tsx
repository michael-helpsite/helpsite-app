import api from "@/lib/axios";

export const useExportSites = () => {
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
    } catch (error) {
      console.error("Failed to export sites:", error);
    }
  };

  return { exportCSV };
};
