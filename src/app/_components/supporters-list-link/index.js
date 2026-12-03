import FavoriteIcon from '@mui/icons-material/Favorite';
import Button from '@mui/joy/Button';
import Link from 'next/link';

export default function SupportersListLink() {
  return (
    <Link href="/admin/supporters" style={{ display: 'block', textDecoration: 'none' }}>
      <Button
        fullWidth
        variant="solid"
        color="primary"
        startDecorator={<FavoriteIcon />}
        sx={{
          minHeight: 48,
          borderRadius: 2,
          background: 'linear-gradient(135deg, #7c3aed 0%, #db2777 100%)',
          boxShadow: '0 8px 20px rgba(124, 58, 237, 0.24)',
          fontWeight: 700,
          textTransform: 'none',
          '&:hover': {
            background: 'linear-gradient(135deg, #6d28d9 0%, #be185d 100%)',
            boxShadow: '0 10px 24px rgba(124, 58, 237, 0.34)',
            transform: 'translateY(-1px)',
          },
        }}
      >
        Special Thanks to Our Tippers
      </Button>
    </Link>
  );
}
