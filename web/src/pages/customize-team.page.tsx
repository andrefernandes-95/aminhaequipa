import { Box, Typography, TextField, Button, CircularProgress, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { useUpdateTeamBranding } from '../hooks/useUpdateTeamBranding';
import { useGetTeamBySubdomain } from '../hooks/useGetTeamBySubdomain';
import { getSubdomain } from '../utils/subdomain.utils';

export default function CustomizeTeamPage() {
  const subdomain = getSubdomain() as string;
  const { data: team, isLoading } = useGetTeamBySubdomain(subdomain);

  const [teamName, setTeamName] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#24ab21');
  const [heroTitle, setHeroTitle] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroImage, setHeroImage] = useState<File | null>(null);

  const { mutate, isPending } = useUpdateTeamBranding(team?.id as number);

  /** Prefill form */
  useEffect(() => {
    if (!team) return;

    setTeamName(team.name);
    setPrimaryColor(team?.branding?.primaryColor ?? '#24ab21');
    setHeroTitle(team?.branding?.heroTitle ?? '');
    setHeroSubtitle(team?.branding?.heroSubtitle ?? '');
  }, [team]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', teamName);
    formData.append('primaryColor', primaryColor);
    formData.append('heroTitle', heroTitle);
    formData.append('heroSubtitle', heroSubtitle);

    if (heroImage) {
      formData.append('heroImage', heroImage);
    }

    mutate(formData as any);
  };

  if (isLoading) {
    return (
      <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth={600}>
      <Typography variant="h5" gutterBottom>
        Customizar Equipa
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Team Name"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            required
          />

          {/* HEX COLOR (picker + text) */}
          <Box display="flex" gap={2} alignItems="center">
            <TextField
              label="Primary Color (HEX)"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              inputProps={{ pattern: '^#([0-9a-fA-F]{6})$' }}
              helperText="Formato hexadecimal (ex: #24ab21)"
              required
              fullWidth
            />
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              style={{ height: 56, width: 56, border: 'none', background: 'none' }}
            />
          </Box>

          <TextField
            label="Hero Title"
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
          />

          <TextField
            label="Hero Subtitle"
            value={heroSubtitle}
            onChange={(e) => setHeroSubtitle(e.target.value)}
          />

          {/* IMAGE UPLOAD */}
          {Boolean(team?.branding?.heroImageUrl?.length! > 0) && (
            <img src={team?.branding?.heroImageUrl} width="128" />
          )}
          <Button variant="outlined" component="label">
            Upload Hero Image
            <input
              hidden
              type="file"
              accept="image/*"
              onChange={(e) => setHeroImage(e.target.files?.[0] ?? null)}
            />
          </Button>

          {heroImage && <Typography variant="caption">Selected: {heroImage.name}</Typography>}

          <Button type="submit" variant="contained" disabled={isPending}>
            {isPending ? <CircularProgress size={20} /> : 'Save changes'}
          </Button>
        </Stack>
      </form>
    </Box>
  );
}
