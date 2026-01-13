import { useNavigate } from 'react-router-dom';
import {
  BackofficeCrudPage,
  type ColumnDef,
} from '../../../components/backoffice-crud-page/backoffice-crud-page';
import { TeamAppRoutes } from '../../../data/constants/app-routes';
import { postsHooks } from '../../../data/api/posts.api';
export default function PostsPage() {
  const { data, isLoading } = postsHooks.useList();
  const remove = postsHooks.useDelete();

  const navigate = useNavigate();

  const columns: ColumnDef<any>[] = [
    { key: 'title', label: 'Título' },
    {
      key: 'postCategoryId',
      label: 'Categoria',
      render(item) {
        return item.postCategory.name;
      },
    },
  ];

  return (
    <BackofficeCrudPage
      title="Notícias"
      items={data}
      isLoading={isLoading}
      onCreate={() => {
        navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.CreatePost}`);
      }}
      onEdit={(item) => {
        navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.Posts}/${item.id}/edit`);
      }}
      onDelete={(id) => remove.mutate(id)}
      columns={columns}
    />
  );
}
