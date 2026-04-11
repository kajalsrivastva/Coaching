import { redirect } from "next/navigation";

// Admin login is now unified at /login
export default function AdminLoginRedirect() {
  redirect("/login");
}
