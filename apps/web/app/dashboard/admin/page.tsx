import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdminDashboardPage() {
  return <DashboardShell expectedRole="ADMIN" />;
}
