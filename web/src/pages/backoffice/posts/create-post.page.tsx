import {
  Box,
  Button,
  CircularProgress,
  Stack,
  TextField,
  Typography,
  MenuItem,
  Divider,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { postCategoryHooks } from '../../../data/api/post-categories.api';
import { useEffect, useState } from 'react';
import { slugify } from '../../../data/utils/slugify';
import { TeamAppRoutes } from '../../../data/constants/app-routes';

import { postsHooks } from '../../../data/api/posts.api';
import RichTextEditor from '../../../components/rich-text-editor/rich-text-editor';
import ImageUploads from '../../../components/image-uploads/image-uploads';

const postSchema = z.object({
  title: z.string().min(2, 'Título é obrigatório'),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'Slug inválido'),
  description: z.string().optional(),
  coverImage: z.string().optional(),
  body: z.string().min(10, 'Conteúdo é obrigatório'),
  postCategoryId: z.number().min(1, 'Categoria é obrigatória'),
});

type FormValues = z.infer<typeof postSchema>;

export default function PostFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { data: post, isLoading: loadingPost } = postsHooks.useGet(Number(id));
  const create = postsHooks.useCreate();
  const update = postsHooks.useUpdate();

  const [imageUploadsOpen, setImageUploadsOpen] = useState(false);

  const { data: categories, isLoading: loadingCategories } = postCategoryHooks.useList();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: { title: '', slug: '', body: '', postCategoryId: 0 },
  });

  // Reset form after async fetch
  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        description: post.description,
        coverImage: post.coverImage,
        slug: post.slug,
        body: post.body,
        postCategoryId: post.postCategoryId,
      });
    }
  }, [post, reset]);

  // slug auto-generate
  const titleValue = watch('title');

  useEffect(() => {
    if (titleValue) {
      setValue('slug', slugify(titleValue), { shouldValidate: true });
    }
  }, [titleValue, setValue]);

  const onSubmit = (values: FormValues) => {
    const payload = { ...values };
    if (isEdit) {
      update.mutate(
        { id: Number(id), data: payload },
        { onSuccess: () => navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.Posts}`) },
      );
    } else {
      create.mutate(payload, {
        onSuccess: () => navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.Posts}`),
      });
    }
  };

  const coverImageUrl = watch('coverImage');

  if ((isEdit && loadingPost) || loadingCategories) return <CircularProgress />;

  return (
    <Box>
      <Button
        onClick={() => navigate(`${TeamAppRoutes.Dashboard}/${TeamAppRoutes.Posts}`)}
        sx={{ mb: 2 }}
      >
        ← Voltar à lista
      </Button>

      <Typography variant="h5" gutterBottom mb={2}>
        {isEdit ? 'Editar Post' : 'Criar Post'}
      </Typography>

      <ImageUploads
        open={imageUploadsOpen}
        onClose={() => setImageUploadsOpen(false)}
        onImageSelected={function (url: string): void {
          setValue('coverImage', url);
        }}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <TextField
            label="Título"
            {...register('title')}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <Divider />

          {/* Category Dropdown */}
          <Controller
            name="postCategoryId"
            control={control}
            render={({ field }) => (
              <TextField
                select
                label="Categoria"
                {...field}
                value={field.value ?? 0}
                error={!!errors.postCategoryId}
                helperText={errors.postCategoryId?.message}
              >
                <MenuItem value={0} disabled>
                  Selecione uma categoria
                </MenuItem>

                {categories?.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />

          <Button variant="outlined" component="label" onClick={() => setImageUploadsOpen(true)}>
            Selecionar imagem de cabeçalho
          </Button>

          {coverImageUrl && <img src={coverImageUrl} width="512" />}

          {/* Split Editor + Preview */}
          <Typography variant="subtitle1" mb={1}>
            Corpo do Post
          </Typography>
          <Controller
            name="body"
            control={control}
            render={({ field }) => (
              <RichTextEditor defaultValue={post?.body as string} onChange={field.onChange} />
            )}
          />
          {errors.body && (
            <Typography color="error" variant="caption">
              {errors.body.message}
            </Typography>
          )}

          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? <CircularProgress size={20} /> : 'Guardar'}
          </Button>
        </Stack>
      </form>
    </Box>
  );
}
