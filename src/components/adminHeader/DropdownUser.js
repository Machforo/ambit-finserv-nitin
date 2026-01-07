import { useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { images } from '@/src/assets/images';
import { useRouter } from 'next/navigation';
import { LoginContext } from '@/src/app/legacy-admin/layout';
import { ACCESS_TOKEN } from '@/src/constants/storageConstants';
import { toast } from 'react-toastify';

const DropdownUser = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { setLoginState } = useContext(LoginContext);
  const router = useRouter();

  const trigger = useRef(null);
  const dropdown = useRef(null);

  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!dropdown.current) return;
      if (
        !dropdownOpen ||
        dropdown.current.contains(target) ||
        trigger.current?.contains(target)
      ) {
        return;
      }
      setDropdownOpen(false);
    };

    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  }, [dropdownOpen]);

  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!dropdownOpen || keyCode !== 27) return;
      setDropdownOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  }, [dropdownOpen]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Failed to logout', error);
    }

    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem('user');
    setLoginState({ isLogin: false, token: '', user: null });
    toast.success('Logged out successfully');
    router.push('/admin');
  };

  return (
    <div className="relative">
      <button
        ref={trigger}
        onClick={() => setDropdownOpen((prev) => !prev)}
        className="flex items-center gap-4 focus:outline-none"
        type="button"
      >
        <span className="hidden text-right lg:block">
          <span className="block text-sm font-medium text-black">Ambit</span>
        </span>

        <span className="h-12 w-12 rounded-full">
          <Image
            width={112}
            height={112}
            src={images.user}
            alt="User"
            className="rounded-full"
          />
        </span>
      </button>

      <div
        ref={dropdown}
        className={`absolute right-0 mt-[18px] min-h-16 flex w-40 flex-col rounded-sm border border-stroke bg-white shadow-default z-[99] ${
          dropdownOpen ? 'block' : 'hidden'
        }`}
      >
        <button
          onClick={handleLogout}
          className="w-full px-4 py-3 text-left text-sm font-medium text-black transition-colors duration-200 hover:text-primary"
          type="button"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default DropdownUser;
