'use client';
import usePostQuery from '@/src/hooks/postQuery.hook';
import React, { useRef } from 'react';
import apiUrls from '@/src/apis/urls';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import SimpleInput from '@/src/components/simpleInput';
import Button from '@/src/components/button';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';

const schema = yup.object({
  email: yup.string().email('Invalid Email').required('email is required'),
  old_password: yup
    .string()
    .min(6, 'At least 6 character is required ')
    .required('old password is required'),
  new_password: yup
    .string()
    .min(6, 'At least 6 character is required ')
    .required('newpassword is required'),
});

const PasswordUpdate = () => {
  const router = useRouter();

  const { postQuery, loading } = usePostQuery();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      old_password: '',
      new_password: '',
    },
  });

  const submitHandler = (e) => {
    e.preventDefault();

    postQuery({
      url: apiUrls?.auth?.updatePassword,
      postData: {
        old_password: getValues('old_password'),
        new_password: getValues('new_password'),
      },
      onSuccess: (result) => {
        toast.success('PassWord Updated Successfully');
        router.push('/admin/testimonial');
      },
    });
  };

  return (
    <div
      class="container mx-auto mt-16 p-6 bg-white rounded shadow-md max-w-md  lg:mx-auto "
      style={{ boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px' }}
    >
      <form id="passwordChangeForm" onSubmit={handleSubmit(submitHandler)}>
        <div class="mb-4">
          <SimpleInput
            label="Email :"
            name="email"
            errors={errors?.email?.message}
            value={getValues('email')}
            inputProps={register('email')}
          />
        </div>

        <div class="mb-4">
          <SimpleInput
            type="password"
            label="Old Password :"
            name="old_password"
            errors={errors?.old_password?.message}
            value={getValues('old_password')}
            inputProps={register('old_password')}
          />
        </div>

        <div class="mb-4">
          <SimpleInput
            label="New Password :"
            name="new_password"
            errors={errors?.old_password?.message}
            value={getValues('new_password')}
            inputProps={register('new_password')}
          />
        </div>

        <div class="flex justify-center">
          <Button
            title="Change Password"
            type="submit"
            classNames="!bg-[#34495e] hover:!bg-[#2c3e50]"
          />
        </div>
      </form>
    </div>
  );
};
export default PasswordUpdate;
