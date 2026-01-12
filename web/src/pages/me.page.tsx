// src/pages/LoginPage.tsx
import { useLogin } from '../hooks/useLogin';
import { useMe } from '../hooks/useMe';

export default function MePage() {
  const me = useMe();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      Who am I ? {me ? me?.data?.name : ''}
    </div>
  );
}
