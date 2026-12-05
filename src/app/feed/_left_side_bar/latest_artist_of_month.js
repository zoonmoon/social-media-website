// 'use client'
// import React, { useEffect, useState } from "react";
// import {
//   Card,
//   CardActionArea,
//   CardContent,
//   CardMedia,
//   Typography,
//   Box,
//   CircularProgress,
// } from "@mui/material";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { Button } from "@mui/joy";
// import  LaunchIcon from '@mui/icons-material/Launch';

// const API = {
//   GET: "/api/artists-of-months",
// };

// export default function LatestArtistOfMonth() {
//   const [artist, setArtist] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const router = useRouter();

//   const fetchLatestArtist = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(API.GET);
//       const data = await res.json();
//       if (data.success && data.data.length > 0) {
//         // Since API sorts DESC, first element is latest
//         setArtist(data.data[0]);
//       }
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchLatestArtist();
//   }, []);

//   if (loading) {
//     return (
//       <Box sx={{ display: "flex", marginTop:'20px', justifyContent: "center", p: 4, background:'white' }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (!artist) {
//     return (
//       <Typography variant="body1" align="center">
//         No featured artists yet.
//       </Typography>
//     );
//   }

//   return (
//     <Card onClick={() => router.push("/artists-of-months")} sx={{ maxWidth: 500,  cursor:'pointer', margin: "15px auto" }}>
        
//         <div>
//             <div style={{textAlign:'center', display:'flex', justifyContent:'center', alignItems:'center', gap:'8px', padding:'10px'}}> 
//                 <Typography >Featured Artists</Typography>
//                 <LaunchIcon/>

//             </div>
//         </div>


//       <CardActionArea onClick={() => router.push("/artists-of-months")}>
//         {artist.image_url && (
//             <div> 
//           <CardMedia
//             component="img"
//             height="150"
            
//             image={artist.image_url}
//             sx={{  objectFit: "cover" }}
//           />
//             </div>

//         )}
//         <CardContent sx={{textAlign:'center'}}>
//           <Link href={'/artists-of-months'}>
//             <Button>View All</Button>
//           </Link>
//         </CardContent>
//       </CardActionArea>
//     </Card>
//   );
// }




'use client'
import React, { useEffect, useState } from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  Box,
  CircularProgress,
  IconButton,
} from "@mui/material";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@mui/joy";
import LaunchIcon from '@mui/icons-material/Launch';
import CloseIcon from '@mui/icons-material/Close';

const API = {
  GET: "/api/artists-of-months",
};

// Helper to get a cookie by name
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

// Helper to set a cookie
function setCookie(name, value, days = 30) {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

export default function LatestArtistOfMonth() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  const fetchLatestArtist = async () => {
    setLoading(true);
    try {
      const res = await fetch(API.GET);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        const latestArtists = data.data.slice(0, 2);
        setArtists(latestArtists);

        // Check cookie
        const dismissedId = getCookie("dismissed_artist_id");
        if (latestArtists.length > 0 && dismissedId === latestArtists[0].id.toString()) {
          setDismissed(true);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    fetchLatestArtist();
  }, []);

  const handleDismiss = () => {
    if (artists.length > 0) {
      setCookie("dismissed_artist_id", artists[0].id.toString(), 30);
      setDismissed(true);
    }
  };


  if (loading) { return ( <Box sx={{ display: "flex", marginTop:'20px', justifyContent: "center", p: 4, background:'white' }}> <CircularProgress /> </Box> ); }
    if (dismissed && isMobile) return null;
  
    if(artists.length === 0) return null;

  return (
    <>
      <Card sx={{ maxWidth: 500, cursor: 'pointer', margin: "15px auto", position: 'relative' }}>
        {isMobile && (
          <IconButton 
            size="small" 
            onClick={handleDismiss} 
            sx={{ position: 'absolute', top: 5, right: 5, zIndex: 2 }}
          >
            <CloseIcon />
          </IconButton>
        )}

        <div onClick={() => router.push("/artists-of-months")} style={{ textAlign: 'center', display: 'flex',  justifyContent: isMobile?'left':'center', alignItems: 'center', gap: '8px', padding: '10px' }}> 
          <Typography variant={'h6'}><strong>Featured Artists</strong></Typography>
          <LaunchIcon />
        </div>

        {artists.map((artist) => (
          <CardActionArea key={artist.id} onClick={() => router.push("/artists-of-months")}>
            {artist.image_url && (
              <CardMedia
                component="img"
                image={artist.image_url}
                alt={artist.title || artist.username || "Featured artist"}
                sx={{ maxHeight: 240, objectFit: "cover" }}
              />
            )}
            <Typography align="center" sx={{ py: 1, fontWeight: 600 }}>
              {artist.title || artist.username}
            </Typography>
          </CardActionArea>
        ))}
        <CardActionArea onClick={() => router.push("/artists-of-months")}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Link href={'/artists-of-months'}>
              <Button className="view-all-customn">View All</Button>
            </Link>
          </CardContent>
        </CardActionArea>
      </Card>
    </>
  );
}
