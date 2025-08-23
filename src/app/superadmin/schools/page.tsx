"use client";
import { useEffect, useState } from "react";
import SideBar from "@/app/components/sidebar/page";
import ContentTable from "@/app/components/table/page";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { SuperAdminStore } from "@/store/superadminStore";

const AddSchool = () => {
  const [schoolName, setSchoolName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAdress] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [logo, setLogo] = useState<File | null>(null);
  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState<string>("");

  const { school, addSchool, fetchSchools } = SuperAdminStore();

  useEffect(() => {
    fetchSchools(search);
  }, [search, fetchSchools]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const succes = await addSchool(schoolName, phone, address, state, logo);

    // Reset form
    setSchoolName("");
    setPhone("");
    setAdress("");
    setLogo(null);
    setState("");

    // ✅ Close dialog automatically
    if (succes) {
      setOpen(false);
    }
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith("image/")) {
        toast.error("Please select an image file");
        return;
      }
      setLogo(file); // <-- store actual File
    }
  };

  return (
    <div className="h-screen">
      <div className="flex h-full">
        <SideBar />
        <div className="flex flex-col flex-1 h-full p-2 px-4">
          <h1 className="text-center font-bold text-2xl ">
            School Information
          </h1>
          <div className="flex gap-2 justify-between mt-5 ">
            <Input
              type="text"
              placeholder="Enter School Name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-[70%] h-[40px] focus:outline-none focus:border-none focus:ring-2 focus:ring-green-500"
            />
            <Dialog open={open} onOpenChange={setOpen}>
              <form>
                <DialogTrigger asChild>
                  <Button className="bg-green-400 hover:bg-green-600 text-white w-[150px] rounded-lg text-md h-[40px]">
                    Add School
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[1000px]">
                  <DialogHeader>
                    <DialogTitle>Add School</DialogTitle>
                    <DialogDescription>
                      Add School Information. Click save when you&apos;re done.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid gap-4">
                    {/* School Name */}
                    <div className="grid gap-2">
                      <Label htmlFor="name">School Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter school name"
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                      />
                    </div>

                    {/* Phone */}
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        placeholder="e.g. 03001234567"
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    {/* Address */}
                    <div className="grid gap-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        name="address"
                        value={address}
                        placeholder="Enter school address"
                        onChange={(e) => setAdress(e.target.value)}
                      />
                    </div>

                    {/* State */}
                    <div className="grid gap-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        placeholder="e.g. Sindh, Punjab"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                      />
                    </div>

                    {/* Logo */}
                    <div className="grid gap-2">
                      <Label htmlFor="logo">Logo (Image)</Label>
                      <Input
                        id="logo"
                        name="logo"
                        type="file"
                        accept="image/*"
                        onChange={handleUpload}
                      />
                    </div>
                  </div>

                  <DialogFooter className="mt-4">
                    <DialogClose asChild>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() => {
                          setSchoolName("");
                          setPhone("");
                          setAdress("");
                          setLogo(null);
                          setState("");
                        }}
                      >
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button
                      size="lg"
                      type="submit"
                      className="bg-green-500 hover:bg-green-600"
                      onClick={(e) => {
                        handleSubmit(e);
                      }}
                    >
                      Save
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </form>
            </Dialog>

            <Button className="bg-blue-400 hover:bg-blue-600 text-white w-[150px] rounded-lg text-md h-[40px]">
              Logout
            </Button>
          </div>
          <div className="mt-5">
            <ContentTable data={school} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSchool;
