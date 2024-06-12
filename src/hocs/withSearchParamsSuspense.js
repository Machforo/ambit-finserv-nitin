import React, { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import useSuspenseSearchParams from '../hooks/searchparams.hook';

const withSearchParamsSuspense = (WrappedComponent) => {
  const WithSearchParamsSuspense = (props) => {
    const router = useRouter();
    const { pathname } = router;
    
    const shouldWrapInSuspense = pathname === '/career/Description';
    const id = useSuspenseSearchParams('id');
    console.log(pathname,shouldWrapInSuspense,"setLog")
    return shouldWrapInSuspense ? (
      <Suspense fallback={<div>Loading...</div>}>
        <WrappedComponent {...props} />
      </Suspense>
    ) : <Suspense fallback={<div>Loading...</div>}><WrappedComponent {...props} /></Suspense>
  };

  return WithSearchParamsSuspense;
};

export default withSearchParamsSuspense;
