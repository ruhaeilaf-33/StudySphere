import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ title, children }) {
  return (
    <div className="flex bg-[#0F172A] min-h-screen font-sans">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar title={title} />
        <main className="px-5 sm:px-8 py-8 max-w-[1400px]">{children}</main>
      </div>
    </div>
  );
}
