import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField } from '@mui/material';
import { postCategoryHooks } from '../../../data/api/post-categories.api';
import { useEffect } from 'react';
import { slugify } from '../../../data/utils/slugify';
import { TeamAppRoutes } from '../../../data/constants/app-routes';
import { useGetTeamBySubdomain } from '../../../hooks/useGetTeamBySubdomain';
import { getSubdomain } from '../../../utils/subdomain.utils';

const postCategorySchema = z.object({
  name: z.string().min(2, 'Nome é obrigatório'),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'Slug inválido'),
});

type FormValues = z.infer<typeof postCategorySchema>;

export default function PostCategoryFormPage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const isEdit = !!id;

  const { data: category, isLoading: loadingCategory } = postCategoryHooks.useGet(Number(id));
  const create = postCategoryHooks.useCreate();
  const update = postCategoryHooks.useUpdate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(postCategorySchema),
    defaultValues: category || { name: '', slug: '' },
  });

  const nameValue = watch('name');

  // auto-generate slug
  useEffect(() => {
    if (nameValue) {
      setValue('slug', slugify(nameValue), { shouldValidate: true });
    }
  }, [nameValue, setValue]);

  const onSubmit = (values: FormValues) => {
    const payload = {
      ...values,
    };

    if (isEdit) {
      update.mutate(
        { id: Number(id), data: payload },
        { onSuccess: () => navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.PostCategories}`) },
      );
    } else {
      create.mutate(payload, {
        onSuccess: () => navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.PostCategories}`),
      });
    }
  };

  if (isEdit && loadingCategory) return <CircularProgress />;

  return (
    <Box maxWidth={500}>
      <Button
        onClick={() => navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.PostCategories}`)}
        sx={{ mb: 2 }}
      >
        ← Voltar à lista
      </Button>
      <Typography variant="h5" gutterBottom>
        {isEdit ? 'Editar Categoria' : 'Criar Categoria'}
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <TextField
            label="Nome"
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            {...register('slug')}
            disabled
            error={!!errors.slug}
            helperText={errors.slug?.message ?? 'Gerado automaticamente'}
          />

          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? <CircularProgress size={20} /> : 'Guardar'}
          </Button>
        </Stack>
      </form>
    </Box>
  );
}
