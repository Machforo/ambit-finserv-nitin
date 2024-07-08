'use client';
import React, { useContext, useState } from 'react';
import SimpleInput from '@/src/components/simpleInput';
import Image from 'next/image';
import { images } from '@/src/assets/images';
import styles from './loginPage.module.scss';
import usePostQuery from '@/src/hooks/postQuery.hook';
import { toast } from 'react-toastify';
import apiUrls from '@/src/apis/urls';
import { ACCESS_TOKEN } from '@/src/constants/storageConstants';
import { LoginContext } from './layout';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
  let { setLoginState } = useContext(LoginContext);
  const { postQuery, loading, setLoading } = usePostQuery();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await postQuery({
        url: apiUrls?.auth?.authLogin,
        postData: {
          email: email,
          password: password,
        },
        onSuccess: (result) => {
          if (result.success) {
            setLoginState({
              isLogin: true,
              token: result.token,
            });

            localStorage.setItem(ACCESS_TOKEN, JSON.stringify(result.token));
            localStorage.setItem('user',JSON.stringify(result?.user))
            router.push("/admin/disclosure");
            toast.success('Logged in successfully');
          } else {
            toast.error('Something went wrong');
          }
        },
      });

      console.log('=========================', response);
    } catch (error) {
      toast.error('Please check the input fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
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
    </>
  );
};

export default LoginPage;
