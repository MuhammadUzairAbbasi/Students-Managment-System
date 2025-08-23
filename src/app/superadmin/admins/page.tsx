"use client";
import { ReactEventHandler, useEffect, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { SuperAdminStore } from "@/store/superadminStore";

const AddAdmin = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [selectedSchool, setSelectedSchool] = useState<string>("");

  const [search, setSearch] = useState<string>("");
  const [open, setOpen] = useState(false);

  const { school, admin, fetchAdmins, addAdmin, fetchSchools } =
    SuperAdminStore();

  useEffect(() => {
    fetchSchools(null);
  }, [addAdmin]);

  useEffect(() => {
    fetchAdmins(search);
  }, [search, fetchSchools]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const sucess = await addAdmin(name, email, password, selectedSchool);

    // Reset form
    setName("");
    setEmail("");
    setPassword("");
    setSelectedSchool("");

    // ✅ Close dialog automatically
    if (sucess) {
      setOpen(false);
    }
  };

  return (
    <div className="h-screen">
      <div className="flex h-full">
        <SideBar />
        <div className="flex flex-col flex-1 h-full p-2 px-4">
          <h1 className="text-center font-bold text-2xl ">
            Admins Information
          </h1>
          <div className="flex gap-2 justify-between mt-5 ">
            <Input
              type="text"
              placeholder="Enter Admin Name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-[70%] h-[40px] focus:outline-none focus:border-none focus:ring-2 focus:ring-green-500"
            />
            <Dialog open={open} onOpenChange={setOpen}>
              <form>
                <DialogTrigger asChild>
                  <Button className="bg-green-400 hover:bg-green-600 text-white w-[150px] rounded-lg text-md h-[40px]">
                    Add Admin
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[1000px]">
                  <DialogHeader>
                    <DialogTitle>Add Admin</DialogTitle>
                    <DialogDescription>
                      Add Admin Information. Click save when you&apos;re done.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid gap-4">
                    {/* Admin Name */}
                    <div className="grid gap-2">
                      <Label htmlFor="name">Admin Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter Admin name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    {/* Phone */}
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={email}
                        placeholder="e.g. 123@gmail.com"
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    {/* Address */}
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        name="password"
                        value={password}
                        placeholder="Enter Password"
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>

                    {/* State */}
                    <div className="grid gap-2">
                      <Select
                        onValueChange={(value) => {
                          setSelectedSchool(value); // save school id
                          console.log("Selected School ID:", value);
                        }}
                      >
                        <SelectTrigger className="w-[250px]">
                          <SelectValue placeholder="Select School for Admin" />
                        </SelectTrigger>
                        <SelectContent>
                          {school && school.length > 0 ? (
                            school.map((school) => (
                              <SelectItem key={school.id} value={school.id}>
                                {school.name}
                              </SelectItem>
                            ))
                          ) : (
                            <SelectItem value="null">No School</SelectItem>
                          )}
                        </SelectContent>
                      </Select>

                      {/* Hidden field or debug info */}
                      {selectedSchool && (
                        <p className="text-sm text-gray-600">
                          Selected School ID: {selectedSchool}
                        </p>
                      )}
                    </div>
                  </div>

                  <DialogFooter className="mt-4">
                    <DialogClose asChild>
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() => {
                          setName("");
                          setEmail("");
                          setPassword("");
                          setSelectedSchool("");
                        }}
                      >
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button
                      size="lg"
                      // type="submit"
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
            <ContentTable data={admin} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAdmin;
