'use client';

import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  IconButton,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Header from '@/app/_components/_header';

const numberFormatter = new Intl.NumberFormat('en-US');
const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const metricCards = [
  { key: 'total_members', label: 'Registered Members', format: 'number', note: 'All-time accounts', info: 'Counts all user accounts. The existing schema does not store registration timestamps, so date-range registrations are unavailable.', accent: '#2563eb' },
  { key: 'active_members', label: 'Active Members', format: 'number', note: 'Last 30 days', info: 'Accounts with a post, comment, profile view, or post view in the last 30 days.', accent: '#7c3aed' },
  { key: 'total_artworks', label: 'Artwork Submissions', format: 'number', note: 'All-time posts', info: 'Total number of records in the posts table.', accent: '#db2777' },
  { key: 'artworks_last_30_days', label: 'Recent Artworks', format: 'number', note: 'Last 30 days', info: 'Posts submitted during the last 30 days.', accent: '#ea580c' },
  { key: 'active_artists', label: 'Active Artists', format: 'number', note: 'Posted in last 30 days', info: 'Distinct members who submitted at least one post in the last 30 days.', accent: '#16a34a' },
  { key: 'unique_viewers', label: 'Unique Signed-in Viewers', format: 'number', note: 'Tracked profile/post views', info: 'Distinct signed-in accounts in profile-view or post-view records. Anonymous visitor traffic is not tracked by the current schema.', accent: '#0891b2' },
  { key: 'returning_viewers', label: 'Repeat Signed-in Viewers', format: 'number', note: 'More than one tracked view', info: 'Signed-in accounts with more than one tracked profile or post view across all stored history.', accent: '#4f46e5' },
  { key: 'successful_tips', label: 'Successful Tips', format: 'number', note: 'Recorded artist payouts', info: 'Artist support records marked successful (or with no failure status) with a positive payout amount. Site-support contributions are not stored in these records.', accent: '#ca8a04' },
  { key: 'unique_tippers', label: 'Tippers', format: 'number', note: 'Distinct supporters', info: 'Distinct supporters with a successful recorded artist tip.', accent: '#e11d48' },
  { key: 'unique_recipients', label: 'Artist Recipients', format: 'number', note: 'Distinct artists supported', info: 'Distinct artists who received a successful recorded tip.', accent: '#9333ea' },
  { key: 'estimated_gross_tips', label: 'Estimated Gross Tips', format: 'currency', note: 'Reconstructed from artist payouts', info: 'Estimated original tip totals reconstructed from recorded artist payouts using the existing PayPal payout calculation.', accent: '#0f766e' },
  { key: 'artist_earnings', label: 'Artist Earnings', format: 'currency', note: 'Recorded payout amounts', info: 'Sum of successful artist payout amounts recorded in supports.', accent: '#15803d' },
  { key: 'artyxpress_commission', label: 'ArtyXpress Commission', format: 'currency', note: 'Estimated 15% tip commission', info: 'Estimated 15% commission on reconstructed gross artist-tip amounts. This excludes unrecorded site-support contributions.', accent: '#7e22ce' },
  { key: 'estimated_paypal_and_payout_fees', label: 'Estimated PayPal & Payout Fees', format: 'currency', note: 'Estimated from payout formula', info: 'Estimated from the PayPal percentage and fixed payment/payout fees used by the current artist tip flow.', accent: '#475569' },
];

const chartDefinitions = [
  { key: 'artworks', title: 'Artwork Submissions', description: 'Daily posts submitted', format: 'number', color: '#7c3aed' },
  { key: 'views', title: 'Signed-in Views', description: 'Daily profile and post views', format: 'number', color: '#0891b2' },
  { key: 'artistEarnings', title: 'Artist Earnings', description: 'Daily recorded artist payouts', format: 'currency', color: '#16a34a' },
];

function formatMetric(value, format) {
  const numericValue = Number(value || 0);
  return format === 'currency'
    ? currencyFormatter.format(numericValue)
    : numberFormatter.format(numericValue);
}

function TrendChart({ title, description, data, format, color }) {
  const width = 560;
  const height = 190;
  const chartTop = 12;
  const chartBottom = 148;
  const chartHeight = chartBottom - chartTop;
  const maxValue = Math.max(1, ...data.map((point) => point.value));
  const slotWidth = width / Math.max(data.length, 1);
  const barWidth = Math.min(20, slotWidth * 0.58);

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        border: '1px solid #e8edf5',
        borderRadius: 3,
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>{title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{description} · 14 days</Typography>
        <Box sx={{ width: '100%', overflow: 'hidden' }}>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            width="100%"
            role="img"
            aria-label={`${title} over the last 14 days`}
          >
            {[0, 1, 2, 3].map((line) => {
              const y = chartTop + (chartHeight / 3) * line;
              return <line key={line} x1="30" x2={width} y1={y} y2={y} stroke="#e9eef5" strokeWidth="1" />;
            })}
            {data.map((point, index) => {
              const barHeight = (point.value / maxValue) * chartHeight;
              const x = index * slotWidth + (slotWidth - barWidth) / 2;
              const y = chartBottom - barHeight;
              const showDate = index % 2 === 0 || index === data.length - 1;
              const dateLabel = new Date(`${point.date}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

              return (
                <g key={point.date}>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={Math.max(barHeight, 2)}
                    rx="5"
                    fill={color}
                    opacity={0.85}
                  >
                    <title>{`${dateLabel}: ${formatMetric(point.value, format)}`}</title>
                  </rect>
                  {showDate && (
                    <text x={x + barWidth / 2} y="176" textAnchor="middle" fill="#64748b" fontSize="10">
                      {dateLabel}
                    </text>
                  )}
                </g>
              );
            })}
            {data.length === 0 && (
              <text x={width / 2} y={chartBottom / 2} textAnchor="middle" fill="#64748b" fontSize="13">
                No activity in this period
              </text>
            )}
          </svg>
        </Box>
      </CardContent>
    </Card>
  );
}

function formatDate(value) {
  return value ? new Date(value).toLocaleString() : '—';
}

export default function AnalyticsPage() {
  const [metrics, setMetrics] = useState(null);
  const [activeMembers, setActiveMembers] = useState([]);
  const [trends, setTrends] = useState({ artworks: [], views: [], artistEarnings: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const response = await fetch('/api/admin/analytics');
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.msg || 'Could not load analytics');
        }
        setMetrics(result.metrics);
        setActiveMembers(result.activeMembers);
        setTrends(result.trends || { artworks: [], views: [], artistEarnings: [] });
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadAnalytics();
  }, []);

  return (
    <>
      <Header />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, padding:'10px', background:'white' }}>
          Analytics
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {isLoading ? (
          <Grid container spacing={2}>
            {metricCards.map((card) => (
              <Grid item xs={6} md={3} key={card.key}>
                <Skeleton variant="rounded" height={118} />
              </Grid>
            ))}
          </Grid>
        ) : metrics ? (
          <>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {metricCards.map((card) => {
                return (
                  <Grid item xs={6} md={3} key={card.key}>
                    <Card
                      sx={{
                        height: '100%',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '1px solid #e8edf5',
                        borderRadius: 3,
                        background: `linear-gradient(145deg, #ffffff 55%, ${card.accent}12 100%)`,
                        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
                        '&:before': {
                          content: '""',
                          position: 'absolute',
                          inset: '0 0 auto',
                          height: 4,
                          background: card.accent,
                        },
                      }}
                    >
                      <CardContent sx={{ p: 2.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
                          <Typography color="text.secondary" variant="body2" sx={{ minHeight: 40, fontWeight: 600 }}>
                            {card.label}
                          </Typography>
                          <Tooltip title={card.info} arrow>
                            <IconButton
                              size="small"
                              aria-label={`About ${card.label}`}
                              sx={{ mt: -0.5, mr: -0.5, color: card.accent }}
                            >
                              <InfoOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, my: 1, letterSpacing: '-0.04em' }}>
                          {formatMetric(metrics[card.key], card.format)}
                        </Typography>
                        <Typography color="text.secondary" variant="caption">
                          {card.note}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>

            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, padding:'10px', background:'white' }}>
              Activity Trends
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {chartDefinitions.map((chart) => (
                <Grid item xs={12} md={4} key={chart.key}>
                  <TrendChart
                    {...chart}
                    data={trends[chart.key] || []}
                  />
                </Grid>
              ))}
            </Grid>

            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, padding:'10px', background:'white' }}>
              Active Members · Last 30 Days
            </Typography>
            <TableContainer component={Card} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Username</TableCell>
                    <TableCell>Recent Activity</TableCell>
                    <TableCell>Posted Artwork</TableCell>
                    <TableCell>Last Active</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {activeMembers.map((member) => (
                    <TableRow key={member.username}>
                      <TableCell>{member.name}</TableCell>
                      <TableCell>@{member.username}</TableCell>
                      <TableCell>{numberFormatter.format(Number(member.recent_activity_count || 0))}</TableCell>
                      <TableCell>{Number(member.posted_artwork) === 1 ? 'Yes' : 'No'}</TableCell>
                      <TableCell>{formatDate(member.last_active_at)}</TableCell>
                    </TableRow>
                  ))}
                  {activeMembers.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center">No active members found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

          </>
        ) : null}
      </Container>
    </>
  );
}
