'use client'

import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import Avatar from '@mui/material/Avatar';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import { Divider, Box, Button, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useState, useEffect } from 'react';
import { getRequest } from '@/app/_components/file_upload';
import Header from '@/app/_components/_header';
import { useRouter } from 'next/navigation';

export default function SearchResults({ params }) {
  const [loading, setIsLoading] = useState(true)
  const [artistResults, setArtistResults] = useState([])
  const [postResults, setPostResults] = useState([])
  const [searchTerm, setSearchTerm] = useState(decodeURIComponent(params.query || ''))
  const router = useRouter()
  const query = decodeURIComponent(params.query || '')

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setIsLoading(true)
        const data = await getRequest('/api/search?query=' + encodeURIComponent(query))
        setArtistResults(data?.artists || data?.suggestions || [])
        setPostResults(data?.posts || [])
      } catch (error) {
        console.error(error)
        setArtistResults([])
        setPostResults([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchSearchResults()
  }, [query])

  const handleArtistClick = (username) => {
    router.push(`/users/${encodeURIComponent(username)}`)
  }

  const handlePostClick = (postId) => {
    router.push(`/posts/${encodeURIComponent(postId)}`)
  }

  const handleSearch = () => {
    const trimmed = searchTerm.trim()
    if (!trimmed) return
    router.push(`/search/${encodeURIComponent(trimmed)}`)
  }

  return (
    <>
      <Header />
      <Container sx={{ marginTop: '30px' }} maxWidth="md">
        <Paper sx={{ paddingTop: '10px', paddingBottom: '20px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 3, pt: 2, pb: 1 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                flex: 1,
                border: '1px solid #dfe6f1',
                backgroundColor: '#f5f7fb',
                borderRadius: '999px',
                px: 1.5,
                py: 0.7
              }}
            >
              <SearchIcon sx={{ color: '#6b7280', fontSize: 18, mr: 1 }} />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch()
                }}
                placeholder="search ..."
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '0.95rem',
                  color: '#111827',
                  width: '100%',
                  minWidth: 0
                }}
              />
            </Box>
            <Button
              variant="contained"
              onClick={handleSearch}
              sx={{ borderRadius: '999px', background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)', textTransform: 'none', px: 2.5 }}
            >
              Search
            </Button>
          </Box>

          {loading ? (
            <div style={{ textAlign: 'center' }}>Loading</div>
          ) : (
            <>
              <div>
                <h4 style={{ textAlign: 'center' }}>Search Results for <i>{query}</i></h4>
              </div>
              <Divider />
              <div style={{ padding: '30px' }}>
                <Typography variant="h5" sx={{ mb: 2 }}>Artists</Typography>
                {artistResults.length === 0 ? (
                  <Typography sx={{ textAlign: 'center', color: '#666', mb: 3 }}>
                    No artists found for this search.
                  </Typography>
                ) : (
                  <Grid container spacing={2} sx={{ mb: 4 }}>
                    {artistResults.map((artist) => (
                      <Grid item xs={12} sm={6} md={4} key={artist.username}>
                        <Card>
                          <CardActionArea onClick={() => handleArtistClick(artist.username)}>
                            <CardHeader
                              avatar={
                                <Avatar
                                  src={artist.profile_pic_src || undefined}
                                  alt={artist.name || artist.username}
                                  aria-label="artist-profile"
                                >
                                  {!artist.profile_pic_src && (artist.name || artist.username || 'A').charAt(0).toUpperCase()}
                                </Avatar>
                              }
                              title={artist.name || artist.username}
                              subheader={`@${artist.username}`}
                            />
                          </CardActionArea>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                )}

                <Typography variant="h5" sx={{ mb: 2 }}>Posts</Typography>
                {postResults.length === 0 ? (
                  <Typography sx={{ textAlign: 'center', color: '#666' }}>
                    No posts found for this search.
                  </Typography>
                ) : (
                  <Grid container spacing={2}>
                    {postResults.map((post) => (
                      <Grid item xs={12} sm={6} md={4} key={post.id}>
                        <Card>
                          <CardActionArea onClick={() => handlePostClick(post.id)}>
                            {post.thumbnail && (
                              <CardMedia
                                component="img"
                                height="180"
                                image={post.thumbnail}
                                alt=""
                              />
                            )}
                            <CardContent>
                              <Typography
                                variant="body1"
                                sx={{
                                  mb: 1,
                                  display: '-webkit-box',
                                  WebkitBoxOrient: 'vertical',
                                  WebkitLineClamp: 2,
                                  overflow: 'hidden'
                                }}
                              >
                                {post.caption || 'Untitled post'}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                By {post.posted_by_name || post.username}
                              </Typography>
                            </CardContent>
                          </CardActionArea>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </div>
            </>
          )}
        </Paper>
      </Container>
    </>
  );
}