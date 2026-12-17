import { redirect } from "next/navigation";

/**
 * The public site lives here in the full build (migrated from the current
 * static site in a later phase). For now the root sends you to the admin,
 * which is the focus of this delivery.
 */
export default function Home() {
  redirect("/admin");
}
