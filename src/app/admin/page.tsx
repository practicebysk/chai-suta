import { redirect } from "next/navigation";

/** /admin → redirect to the dashboard (which itself enforces auth). */
export default function AdminIndex() {
  redirect("/admin/dashboard");
}
