import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  CircularProgress,
  Typography,
  Paper,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { useEffect, useState, type ChangeEvent } from 'react';
import { uploadsApi, type Upload } from '../../data/api/uploads.api';

interface Props {
  open: boolean;
  onClose: () => void;
  onImageSelected: (url: string) => void;
}

export default function ImageUploads({ open, onClose, onImageSelected }: Props) {
  const [images, setImages] = useState<Upload[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  // Fetch images from uploadsApi
  const fetchImages = async () => {
    setLoading(true);
    try {
      const data = await uploadsApi.list();
      setImages(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) fetchImages();
  }, [open]);

  // Handle file upload
  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const uploaded = await uploadsApi.upload(file);
      setImages((prev) => [...prev, uploaded]);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        Selecione uma imagem
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 8, top: 8 }} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Button variant="contained" component="label" disabled={uploading} sx={{ mb: 2 }}>
          {uploading ? 'A carregar...' : 'Carregar nova imagem'}
          <input type="file" hidden accept="image/*" onChange={handleUpload} />
        </Button>

        {loading ? (
          <CircularProgress />
        ) : images.length === 0 ? (
          <Typography>Nenhuma imagem encontrada.</Typography>
        ) : (
          <Grid container spacing={2}>
            {images.map((img) => (
              <Grid key={img.id}>
                <Paper
                  onClick={() => setSelected(img.url)}
                  sx={{
                    border: selected === img.url ? '2px solid #1976d2' : '1px solid #ccc',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    aspectRatio: '1 / 1',
                  }}
                >
                  <img
                    src={img.url}
                    alt={img.filename}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          variant="contained"
          disabled={!selected}
          onClick={() => {
            onImageSelected(selected!);
            onClose();
          }}
        >
          Selecionar imagem
        </Button>
      </DialogActions>
    </Dialog>
  );
}
