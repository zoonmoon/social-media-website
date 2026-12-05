'use client';

import { Fragment, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Container,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Skeleton,
  Typography,
} from '@mui/material';
import Header from '@/app/_components/_header';
import { SupportSiteButton } from '@/app/_components/modals/support-site';
import Link from 'next/link';

export default function SupportersPage() {
  const [supporters, setSupporters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSupporters() {
      try {
        const response = await fetch('/api/admin/supporters');
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.msg || 'Could not load Tippers List');
        }
        setSupporters(result.supporters);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadSupporters();
  }, []);

  return (
    <>
      <Header />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper sx={{ mb: 3, p: 2, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Tippers List
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <SupportSiteButton type="featured_button" />
          </Box>
        </Paper>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {isLoading ? (
          <Paper sx={{ p: 2 }}>
            {[1, 2, 3, 4, 5].map((row) => (
              <Skeleton key={row} height={48} />
            ))}
          </Paper>
        ) : (
          <Paper>
            {supporters.length > 0 ? (
              <List disablePadding>
                {supporters.map((supporter, index) => (
                  <Fragment key={supporter.username}>
                    <ListItem sx={{ px: 2.5, py: 1.5 }}>
                      <ListItemText
                        primary={supporter.name}
                        secondary={
                          <Link
                            href={`/users/${encodeURIComponent(supporter.username)}`}
                            style={{ color: '#2563eb', textDecoration: 'none' }}
                          >
                            @{supporter.username}
                          </Link>
                        }
                        primaryTypographyProps={{ fontWeight: 600 }}
                      />
                    </ListItem>
                    {index < supporters.length - 1 && <Divider component="li" />}
                  </Fragment>
                ))}
              </List>
            ) : (
              <Typography color="text.secondary" sx={{ p: 3, textAlign: 'center' }}>
                No recorded supporters yet.
              </Typography>
            )}
          </Paper>
        )}
      </Container>
    </>
  );
}
