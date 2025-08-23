"use client";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Switch } from "@/components/ui/switch";

interface School {
  name: string;
  phone: string;
  address: string;
  state: string;
  logo?: string;
}

interface Admin {
  name: string;
  email: string;
  schoolId?: string | null;
  school?: { id: string; name: string };
}

const ContentTable = ({ data }: { data: School[] | Admin[] }) => {
  const pathname = usePathname();

  return (
    <Table>
      {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
      <TableHeader>
        {pathname == "/superadmin/schools" && (
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>State</TableHead>
            <TableHead>Logo</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Updated At</TableHead>
          </TableRow>
        )}
        {pathname == "/superadmin/admins" && (
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>School Id</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Updated At</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        )}
      </TableHeader>
      <TableBody>
        {data &&
          pathname == "/superadmin/schools" &&
          data.map((school: any) => (
            <TableRow key={school.id} className="h-[70px]">
              <TableCell className="font-medium">{school.name}</TableCell>
              <TableCell>{school.phone}</TableCell>
              <TableCell>{school.address}</TableCell>
              <TableCell>{school.state}</TableCell>
              <TableCell>
                <Image
                  src={school.logo}
                  width={70}
                  height={70}
                  alt="School Logo"
                />
              </TableCell>
              <TableCell>
                {new Date(school.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell>
                {new Date(school.updatedAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        {data &&
          pathname == "/superadmin/admins" &&
          data.map((admin: any) => (
            <TableRow key={admin.id} className="h-[70px]">
              <TableCell className="font-medium">{admin.name}</TableCell>
              <TableCell>{admin.email}</TableCell>
              <TableCell>{admin.role}</TableCell>
              <TableCell>{admin.schoolId}</TableCell>
              <TableCell>
                {new Date(admin.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell>
                {new Date(admin.updatedAt).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-center">
                <Switch id="Active" checked={admin.active} />
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
};

export default ContentTable;
