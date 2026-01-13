import { Outlet, redirect } from 'react-router-dom';
import { useMe } from '../../hooks/useMe';
import { useCanAccessTeamBackoffice } from '../../hooks/useCanAccessTeamBackoffice';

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
