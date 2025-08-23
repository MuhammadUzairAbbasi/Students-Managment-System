import SideBar from "@/app/components/sidebar/page";

const SuperAdminDashboard = () => {
  return (
    <div className="h-screen">
      <div className="flex h-full">
        <SideBar />
        <div className="flex flex-1 justify-center h-full">
          <h1 className="text-center font-bold text-2xl pt-2">
            Welcome Back SuperAdmin Dashboard
          </h1>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
