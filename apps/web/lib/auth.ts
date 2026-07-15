export const userRoles = [
  "MOTHER",
  "DONOR",
  "MILK_BANK",
  "HOSPITAL",
  "CONSULTANT",
  "NGO",
  "ADMIN",
] as const;

export type UserRole = (typeof userRoles)[number];

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  status: "PENDING" | "UNDER_REVIEW" | "VERIFIED" | "REJECTED" | "SUSPENDED";
  locale: string;
  emailVerifiedAt: string;
}

export const roleLabels: Record<UserRole, string> = {
  MOTHER: "Mother",
  DONOR: "Milk Donor",
  MILK_BANK: "Certified Milk Bank",
  HOSPITAL: "Hospital",
  CONSULTANT: "Lactation Consultant",
  NGO: "NGO",
  ADMIN: "Administrator",
};

export const roleDashboardPaths: Record<UserRole, string> = {
  MOTHER: "/dashboard/mother",
  DONOR: "/dashboard/donor",
  MILK_BANK: "/dashboard/milk-bank",
  HOSPITAL: "/dashboard/hospital",
  CONSULTANT: "/dashboard/consultant",
  NGO: "/dashboard/ngo",
  ADMIN: "/dashboard/admin",
};

export const dashboardPathRoles: Record<string, UserRole> = Object.fromEntries(
  Object.entries(roleDashboardPaths).map(([role, path]) => [path, role]),
) as Record<string, UserRole>;
