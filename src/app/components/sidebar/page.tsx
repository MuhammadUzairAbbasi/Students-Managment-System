"use client";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FaSchool, FaUserTie } from "react-icons/fa6";
import { MdSpaceDashboard } from "react-icons/md";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthStore from "@/store/authStore";

const SideBar = React.memo(() => {
  const pathname = usePathname();
  const { user } = AuthStore();
  return (
    <aside className="bg-[#152259] text-white p-4">
      <div className="flex flex-col space-y-2 justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-3">
          <Avatar className="w-[100px] h-[100px]">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>SA</AvatarFallback>
          </Avatar>
          <p className="font-bold text-md">{user?.name || "SuperAdmin"} </p>
        </div>
        <div className="flex flex-col  mt-3 gap-3">
          <Link href={"/superadmin/dashboard"} prefetch>
            <Button
              variant={
                pathname == "/superadmin/dashboard" ? "secondary" : "ghost"
              }
              className="w-[120px] flex justify-start"
            >
              <MdSpaceDashboard /> Dashboard
            </Button>
          </Link>

          <Link href={"/superadmin/schools"} prefetch>
            <Button
              variant={
                pathname == "/superadmin/schools" ? "secondary" : "ghost"
              }
              className="w-[120px] flex justify-start"
            >
              <FaSchool /> Schools
            </Button>
          </Link>

          <Link href={"/superadmin/admins"} prefetch>
            <Button
              variant={pathname == "/superadmin/admins" ? "secondary" : "ghost"}
              className="w-[120px] flex justify-start"
            >
              <FaUserTie /> Admin
            </Button>
          </Link>
        </div>
      </div>
    </aside>
  );
});

export default SideBar;
