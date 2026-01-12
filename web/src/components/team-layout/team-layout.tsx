import { Outlet } from 'react-router-dom';

interface Props {
  teamSubdomain: string;
}

export default function TeamLayout({ teamSubdomain }: Props) {
  return (
    <div>
      <main>
        <Outlet /> {/* renders nested pages like /dashboard */}
      </main>
    </div>
  );
}
