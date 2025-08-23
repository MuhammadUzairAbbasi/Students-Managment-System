import { create } from "zustand";
import { toast } from "sonner";

interface School {
  id: string; // lowercase
  name: string;
  phone: string;
  address: string;
  state: string;
  logo: string;
}

interface Admin {
  id: string;
  name: string;
  email: string;
  schoolId?: string | null;
  school?: { id: string; name: string };
}

interface SuperAdminStore {
  school: School[];
  admin: Admin[];
  isSchoolAdding: boolean;
  isAdminAdding: boolean;
  addSchool: (
    schoolName: string, // lowercase
    phone: string,
    address: string,
    state: string,
    logo: File | null
  ) => Promise<boolean>;
  fetchSchools: (search: string | null) => Promise<void>;
  addAdmin: (
    name: string,
    email: string,
    password: string,
    schoolId: string
  ) => Promise<boolean>;
  fetchAdmins: (search: string | null) => Promise<void>;
}

export const SuperAdminStore = create<SuperAdminStore>()((set) => ({
  school: [],
  admin: [],
  isSchoolAdding: false,
  isAdminAdding: false,
  addSchool: async (schoolName, phone, address, state, logo) => {
    try {
      set({ isSchoolAdding: true });
      const formData = new FormData();
      formData.append("schoolName", schoolName);
      formData.append("phone", phone);
      formData.append("address", address);
      formData.append("state", state);
      if (logo) {
        formData.append("logo", logo);
      }

      const res = await fetch("/api/superadmin/addschool", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        toast.error(error.message);
        return false;
      }
      //   const data = await res.json();
      toast.success("School Added Succesfully");
      return true;
    } catch (error) {
      console.log("Error while Adding School", error);
      toast.error("Something went wrong. Please try again.");
      return false;
    } finally {
      set({ isSchoolAdding: false });
    }
  },
  fetchSchools: async (search) => {
    try {
      const url = search
        ? `/api/superadmin/fetchSchools?search=${encodeURIComponent(search)}`
        : `/api/superadmin/fetchSchools`;

      const res = await fetch(url, { method: "GET", credentials: "include" });
      const data = await res.json();
      //   console.log(data);

      set({ school: data.schools });
    } catch (error) {
      console.log("Error while Fetching School", error);
      toast.error("Something went wrong. Please try again.");
    }
  },
  addAdmin: async (name, email, password, schoolId) => {
    try {
      set({ isAdminAdding: true });
      const res = await fetch("/api/superadmin/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, schoolId }),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        toast.error(error.message);
        return false;
      }
      //   const data=await res.json()
      toast.success("Admin Added Succesfully");
      return true;
    } catch (error) {
      console.log("Error while Adding Admin", error);
      toast.error("Something went wrong. Please try again.");
      return false;
    } finally {
      set({ isAdminAdding: false });
    }
  },
  fetchAdmins: async (search) => {
    try {
      const url = search
        ? `/api/superadmin/admin?search=${encodeURIComponent(search)}`
        : "/api/superadmin/admin";

      const res = await fetch(url, { method: "GET" });
      const data = await res.json();

      set({ admin: data.admins });
    } catch (error) {
      console.log("Error while Fetching Admin", error);
      toast.error("Something went wrong. Please try again.");
    }
  },
}));
