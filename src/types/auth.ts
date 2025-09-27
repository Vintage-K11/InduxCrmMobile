export interface Tenant {
  id: string;
  companyName: string;
  logoUrl?: string;
  status?: string;
  modules?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  userType: "admin" | "employee";
  phone?: string;
  jobTitle?: string;
  department?: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  tenant: Tenant;
  message?: string;
}
