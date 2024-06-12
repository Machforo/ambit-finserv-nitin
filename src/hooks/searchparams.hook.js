import { useSearchParams as useNextSearchParams } from 'next/navigation';

// Custom hook to handle suspense with useSearchParams
const useSuspenseSearchParams = (param) => {
  const searchParams = useNextSearchParams();
  return searchParams.get(param);
};

export default useSuspenseSearchParams;
