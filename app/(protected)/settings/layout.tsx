import ProtectedLayout from "@/components/protected-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

const tabs = [
  { name: "My Account", value: "home", path: "/settings/account" },
  { name: "Sites", value: "sites", path: "/settings/sites" },
  { name: "Plan & Billing", value: "billing", path: "/settings/billing" },
  { name: "Team", value: "team", path: "/settings/team" },
  { name: "Roles", value: "roles", path: "/settings/roles" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedLayout>
      <Header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Header>

      <div className="flex min-h-screen w-full p-[40px]">
        <Tabs
          orientation="vertical"
          defaultValue={tabs[0].value}
          className="w-full flex items-start gap-4"
        >
          {/* Sidebar Tabs */}
          <TabsList className="shrink-0 grid grid-cols-1 gap-1 p-0 bg-background w-[225px]">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="data-[state=active]:bg-[#F4F4F5] data-[state=active]:text-[#18181B] justify-start px-3 py-1.5 text-[#18181B] shadow-none"
              >
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Content Area */}
          <div className="max-w-2xl w-full pl-[55px]">
            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="w-full">
                {children}
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </ProtectedLayout>
  );
}
