'use client';
import { useState,useEffect } from 'react';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Sidebar from '@/src/components/Sidebar';
import AdminHeader from '@/src/components/adminHeader';

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
      const handleWheel = (e) => {
        if (
          document.activeElement.type === 'number' &&
          document.activeElement === e.target
        ) {
          e.preventDefault();
        }
      };
  
      window.addEventListener('wheel', handleWheel, { passive: false });
  
      return () => {
        window.removeEventListener('wheel', handleWheel);
      };
    }, []);

  return (
    <>
      <ToastContainer />
      <div suppressHydrationWarning={true}>
        <div className="w-full">
          <div className="flex h-screen overflow-hidden">
            {/* <!-- ===== Sidebar Start ===== --> */}
            <Sidebar
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />
            {/* <!-- ===== Sidebar End ===== --> */}

            {/* <!-- ===== Content Area Start ===== --> */}
            <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
              {/* <!-- ===== Header Start ===== --> */}
              <AdminHeader
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
              />
              {/* <!-- ===== Header End ===== --> */}

              {/* <!-- ===== Main Content Start ===== --> */}
              <main>
                <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
                  {children}
                </div>
              </main>
              {/* <!-- ===== Main Content End ===== --> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
