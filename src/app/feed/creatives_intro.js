import { Typography, Box, Button, Collapse, Divider, Paper, Stack } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "next/link";
import { useState } from "react";

export default function CreativesIntro() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Box>
      <Stack spacing={2} sx={{ mb: 2 }}>
        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: 2,
            borderColor: "primary.main",
            backgroundColor: "#f7fbff",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
            For Artists
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Share your art, grow your visibility, build your personal art feed,
            and receive support from a creative community.
          </Typography>
          <Button component={Link} href="/login" variant="contained" fullWidth>
            Join &amp; Share Your Art
          </Button>
        </Paper>

        <Paper
          variant="outlined"
          sx={{
            p: 2.5,
            borderRadius: 2,
            borderColor: "secondary.main",
            backgroundColor: "#fdf9ff",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.75 }}>
            For Art Lovers
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Discover new artists and creative work, follow your interests, and
            support the art community.
          </Typography>
          <Button component={Link} href="/login" variant="contained" color="secondary" fullWidth>
            Join &amp; Discover Art
          </Button>
        </Paper>
      </Stack>

      <Typography sx={{ mt: 1 }}>
        <strong>
          The Online Community for Artists, Creators & Art Lovers
        </strong>
        <br />
        <br />

        <strong>
          Share Your Art. Connect With Other Artists. Discover Creative Inspiration.
        </strong>

        <br />

        <Divider sx={{my:2}} />

        <strong>

          The Founding Artist $100 Challenge is Live!


        </strong>
          <br/>
Be one of the first 10 artists to earn $100 on our algorithm-free platform and earn &quot;$100 Founding Earner&quot; permanent badge.


      </Typography>

      {/* View More */}
<Button
  onClick={() => setExpanded(!expanded)}
  endIcon={
    <ExpandMoreIcon
      sx={{
        transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
        transition: "0.2s",
      }}
    />
  }
  sx={{
    mt: 1,
    px: 0,
    textTransform: "none",
    fontWeight: 500,
  }}
>
  {expanded ? "View less" : "View more"}
</Button>


      <Collapse in={expanded}>
        <Typography sx={{ mt: 2, textAlign: "left" }}>
                <strong>

Earn a Bronze, Silver, and Gold permanent &quot;Moment&quot; badge, be the first to: <br/>
$25 = Bronze Momentum <br />
$50 = Silver Momentum <br />
$100 = Gold Momentum <br />
          </strong>
<br />
            
            <strong>Get Your Arton </strong><br />
                   A creative home for visual, audio, and written artists to share work,
          connect, and grow.
          <br />
          <strong>Audio Art:</strong> singing, spoken word, music, interviews,
          and more.
          <br />
          <strong>Visual Art:</strong> painting, photography, sketching, drawing,
          sculpture, graphic design, behind-the-scenes videos, dancing,
          stand-up, short films, and more.
          <br />
          <strong>Written Word:</strong> poems, short stories, personal
          narratives, creative writing, and more.
          <br />
          <strong>We are all artists.</strong>
        </Typography>
      </Collapse>
    </Box>
  );
}
