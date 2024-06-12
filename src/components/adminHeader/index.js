'use client';
import Link from 'next/link';
import DropdownUser from './DropdownUser';
import Image from 'next/image';
import { HiOutlineMenuAlt2 } from 'react-icons/hi';
import { RxCross2 } from 'react-icons/rx';
import { images } from '@/src/assets/images';

const AdminHeader = ({ sidebarOpen, setSidebarOpen = () => {} }) => {
  return (
    <header className="sticky top-0 z-50 flex w-full bg-white drop-shadow-1 shadow-md">
      <div className="flex flex-grow items-center justify-between lg:justify-end px-4 py-4 shadow-2 md:px-6 2xl:px-11">
        <div className="flex items-center gap-2 sm:gap-4 lg:hidden">
          {/* <!-- Hamburger Toggle BTN --> */}
          <button
            aria-controls="sidebar"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen(!sidebarOpen);
            }}
            className="z-99999 block rounded-sm border border-stroke bg-white p-1.5 shadow-sm dark:border-strokedark  lg:hidden"
          >
            {!sidebarOpen ? (
              <HiOutlineMenuAlt2 size={24} />
            ) : (
              <RxCross2 size={24} />
            )}
          </button>
          {/* <!-- Hamburger Toggle BTN --> */}

          <Link className="block flex-shrink-0 lg:hidden" href="/">
            <Image width={200} src={images.Logo} alt="Logo" />
          </Link>
        </div>

        <div className="flex items-center gap-3 2xsm:gap-7">
          <DropdownUser />
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
