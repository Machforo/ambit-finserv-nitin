'use client';
import React, { useContext, useState } from 'react';
import SimpleInput from '@/src/components/simpleInput';
import Image from 'next/image';
import { images } from '@/src/assets/images';
import styles from './loginPage.module.scss';
import { toast } from 'react-toastify';
import { ACCESS_TOKEN } from '@/src/constants/storageConstants';
import { LoginContext } from './layout';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { SET_USER_DETAILS } from '@/src/redux/commonActions';

const LoginPage = () => {
  const { setLoginState } = useContext(LoginContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Dismiss any existing toasts to prevent stale errors showing up on dashboard
      toast.dismiss();

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const result = await response.json();

      if (response.status === 429) {
        toast.error(result?.message || 'Please try again after 10 minutes you have entered incorrect password for maximum number of times');
        return;
      }

      if (response.status === 401) {
        if (result?.attemptsRemaining !== undefined) {
          toast.error(`Entered incorrect password ${result.attemptsRemaining} attempts remaining`);
        } else {
          toast.error(result?.message || 'Invalid username or password');
        }
        return;
      }

      if (!response.ok || !result?.success) {
        toast.error(result?.message ?? 'Invalid credentials');
        return;
      }

      setLoginState({
        isLogin: true,
        token: result.token,
        user: result.user ?? null,
      });

      dispatch({ type: SET_USER_DETAILS, payload: result?.user });
      localStorage.setItem(ACCESS_TOKEN, JSON.stringify(result.token));
      if (result?.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
      }

      toast.success('Logged in successfully');

      const role = result?.user?.role;
      switch (role) {
        case 'affiliate_marketing':
          router.push('/admin/affiliateMarketing');
          break;
        case 'eauction_user':
          router.push('/admin/e-auction');
          break;
        case 'mandate_user':
          router.push('/admin/LoanDetails');
          break;
        case 'career_user':
          router.push('/admin/resume');
          break;
        case 'qr_code_access':
          router.push('/admin/qrCodes');
          break;
        case 'loan_application_access':
          router.push('/admin/LoanApplication');
          break;
        default:
          router.push('/admin/DashboardAmeneties');
          break;
      }
    } catch (error) {
      console.error('Admin login error', error);
      toast.error('Unable to login at the moment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles['mainContainer']}>
      <div className={styles['login-container']}>
        <Image src={images.AmbitFinvestLogo} alt="Logo" className="logo" />
        <form className={styles['formContainer']} onSubmit={handleFormSubmit}>
          <SimpleInput
            label="Email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <SimpleInput
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            className={styles['button']}
            type="submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
