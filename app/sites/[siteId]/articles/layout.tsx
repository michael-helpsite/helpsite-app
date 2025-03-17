import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export const metadata = {
  title: "Articles | HelpSite",
  description: "Sign in to your HelpSite account",
};

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b w-full transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Articles</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        {/* Main Content */}
        <div>{children}</div>

        {/* Sidebar Footer */}
        <footer className="flex justify-between items-center px-4 py-3 border-t border-l bg-[#FBFCFE] text-[#737373] text-[12px] leading-[20px] font-public-sans">
          {/* Left Section */}
          <div className="flex items-center gap-2">
            <span>© 2025 HelpSite Technologies LLC</span>
            <span className="text-xs font-medium">Version 00.000.000</span>
          </div>

          {/* Right Section */}
          <div className="flex gap-4">
            <a
              href="https://twitter.com/helpsiteio"
              className="hover:underline"
            >
              @helpsiteio
            </a>
            <a href="#" className="hover:underline">
              Feedback
            </a>
            <a href="#" className="hover:underline">
              Help & Support
            </a>
            <a href="#" className="hover:underline">
              Terms & Privacy
            </a>
          </div>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
