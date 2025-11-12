"use client";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  AreaChart,
  Bot,
  CookingPot,
  HeartPulse,
  LayoutDashboard,
  Salad,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/meal-plan",
    label: "AI Meal Plan",
    icon: Bot,
  },
  {
    href: "/log-meal",
    label: "Log a Meal",
    icon: CookingPot,
  },
  {
    href: "/foods",
    label: "Food Database",
    icon: Salad,
  },
  {
    href: "/progress",
    label: "Track Progress",
    icon: AreaChart,
  },
];

const bottomLinks = [
  {
    href: "/profile",
    label: "Profile",
    icon: User,
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <SidebarMenu className="flex-1">
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={isActive(link.href)}
              tooltip={{ children: link.label }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarMenu>
        {bottomLinks.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={isActive(link.href)}
              tooltip={{ children: link.label }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
}
