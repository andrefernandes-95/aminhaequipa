import { BrowserRouter, Route, Routes as ReactRouterRoutes, Navigate } from 'react-router-dom';
import { AppRoutes, TeamAppRoutes } from '../../data/constants/app-routes';
import CreateTeamPage from '../../pages/create-team.page';
import CreateUserPage from '../../pages/create-user.page';
import HomePage from '../../pages/home.page';
import LoginPage from '../../pages/login.page';
import MePage from '../../pages/me.page';
import TeamPage from '../../pages/team.page';
import VerifyEmailPage from '../../pages/verify-email.page';
import ProtectedRoute from '../protected-route/protected-route';
import UserDashboard from '../user-dashboard/user-dashboard';
import { getSubdomain } from '../../utils/subdomain.utils';
import TeamLayout from '../team-layout/team-layout';
import TeamDashboard from '../team-dashboard/team-dashboard';
import CustomizeTeamPage from '../../pages/customize-team.page';

export default function Routes() {
  const subdomain = getSubdomain();
  return (
    <BrowserRouter>
      <ReactRouterRoutes>
        {/* If there’s a subdomain, go straight to the team page */}
        {subdomain ? (
          <>
            <Route path="/*" element={<TeamLayout teamSubdomain={subdomain} />}>
              <Route path={TeamAppRoutes.Login.replace('/', '')} element={<LoginPage />} />
              <Route index element={<TeamPage teamSubdomain={subdomain} />} />
              <Route path={TeamAppRoutes.Dashboard.replace('/', '')} element={<TeamDashboard />}>
                <Route
                  path={TeamAppRoutes.CustomizeTeam.replace('/', '')}
                  element={<CustomizeTeamPage />}
                />
              </Route>
            </Route>
          </>
        ) : (
          <>
            {/* Public pages */}
            <Route path={AppRoutes.VerifyEmail} element={<VerifyEmailPage />} />
            <Route path={AppRoutes.Login} element={<LoginPage />} />
            <Route path={AppRoutes.CreateUser} element={<CreateUserPage />} />
            <Route path="/" element={<HomePage />} />

            {/* Protected user pages */}
            <Route element={<ProtectedRoute />}>
              <Route path={AppRoutes.MyAccount} element={<UserDashboard />}>
                <Route path={AppRoutes.CreateTeam} element={<CreateTeamPage />} />
              </Route>
              <Route path={AppRoutes.Me} element={<MePage />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </ReactRouterRoutes>
    </BrowserRouter>
  );
}
