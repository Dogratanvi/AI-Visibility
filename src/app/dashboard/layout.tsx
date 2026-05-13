import { DashboardLayoutWrapper } from "@/components/dashboard/DashboardLayoutWrapper";

export const metadata = {
  title: "Dashboard | AI Visibility",
  description: "Monitor your AI Search Optimization and Traditional SEO performance.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayoutWrapper>{children}</DashboardLayoutWrapper>;
}
