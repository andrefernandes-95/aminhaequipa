import { useNavigate } from 'react-router-dom';
import {
  BackofficeCrudPage,
  type ColumnDef,
} from '../../../components/backoffice-crud-page/backoffice-crud-page';
import { TeamAppRoutes } from '../../../data/constants/app-routes';
import { useGetTeamBySubdomain } from '../../../hooks/useGetTeamBySubdomain';
import { getSubdomain } from '../../../utils/subdomain.utils';
import { postCategoryHooks } from '../../../data/api/post-categories.api';

export default function PostCategoriesPage() {
  const { data, isLoading } = postCategoryHooks.useList();
  const remove = postCategoryHooks.useDelete();

  const navigate = useNavigate();

  const columns: ColumnDef<any>[] = [
    { key: 'name', label: 'Nome' },
    { key: 'slug', label: 'Slug' },
  ];
  return (
    <BackofficeCrudPage
      title="Categorias de Posts"
      items={data}
      isLoading={isLoading}
      onCreate={() => {
        navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.CreatePostCategories}`);
      }}
      onEdit={(item) => {
        navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.PostCategories}/${item.id}/edit`);
      }}
      onDelete={(id) => remove.mutate(id)}
      columns={columns}
    />
  );
}
