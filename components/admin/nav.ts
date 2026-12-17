import {
  Gauge, Pin, Image, File, MessageSquare, Mail, Inbox, Search, BarChart3,
  Plug, Paintbrush, Users, Shield, Zap, Wrench, Settings, type LucideIcon,
} from "lucide-react";
import type { UserRole } from "@/lib/types";

export interface SubItem { label: string; href: string; }
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  sub?: SubItem[];
  group: number; // separator inserted when the group number changes
  roles?: UserRole[];
  cap?: number; // red badge count
}

export const NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: Gauge, group: 0,
    sub: [{ label: "Home", href: "/admin" }] },

  { label: "Posts", href: "/admin/posts", icon: Pin, group: 1, sub: [
    { label: "All Posts", href: "/admin/posts" },
    { label: "Add New", href: "/admin/posts/new" },
    { label: "Categories", href: "/admin/categories" },
    { label: "Tags", href: "/admin/tags" },
  ] },
  { label: "Media", href: "/admin/media", icon: Image, group: 1 },
  { label: "Pages", href: "/admin/pages", icon: File, group: 1, roles: ["administrator", "editor"] },
  { label: "Comments", href: "/admin/comments", icon: MessageSquare, group: 1 },
  { label: "Newsletter", href: "/admin/newsletter", icon: Mail, group: 1, sub: [
    { label: "Subscribers", href: "/admin/newsletter" },
    { label: "Broadcasts", href: "/admin/newsletter" },
  ] },
  { label: "Forms", href: "/admin/forms", icon: Inbox, group: 1 },

  { label: "SEO Manager", href: "/admin/seo", icon: Search, group: 2, sub: [
    { label: "Overview", href: "/admin/seo" },
    { label: "Redirects", href: "/admin/seo" },
    { label: "Sitemap", href: "/admin/seo" },
    { label: "Schema", href: "/admin/seo" },
  ] },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3, group: 2 },
  { label: "Integrations", href: "/admin/integrations", icon: Plug, group: 2, roles: ["administrator"] },

  { label: "Appearance", href: "/admin/appearance", icon: Paintbrush, group: 3, roles: ["administrator", "editor"], sub: [
    { label: "Homepage", href: "/admin/appearance" },
    { label: "Header & Footer", href: "/admin/appearance" },
    { label: "Navigation Menus", href: "/admin/menus" },
  ] },
  { label: "Users", href: "/admin/users", icon: Users, group: 3, roles: ["administrator"] },
  { label: "Security", href: "/admin/security", icon: Shield, group: 3, roles: ["administrator"] },
  { label: "Performance", href: "/admin/performance", icon: Zap, group: 3, roles: ["administrator", "editor"] },
  { label: "Tools", href: "/admin/tools", icon: Wrench, group: 3, roles: ["administrator", "editor"] },
  { label: "Settings", href: "/admin/settings", icon: Settings, group: 3, roles: ["administrator"] },
];
