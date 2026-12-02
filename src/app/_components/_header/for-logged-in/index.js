import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, IconButton, Typography, Menu, MenuItem, Container, Drawer, List, ListItem, ListItemText, useMediaQuery, Box } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MenuIcon from '@mui/icons-material/Menu';
import { useTheme } from '@mui/material/styles';
import Link from 'next/link'; // Import Link from Next.js
import { useRouter } from 'next/navigation';
import { Button } from '@mui/joy';
import { SupportSiteButton } from '../../modals/support-site';
import CircleNotificationsIcon from '@mui/icons-material/CircleNotifications';
import SearchIcon from '@mui/icons-material/Search';

import CircleIcon from '@mui/icons-material/Circle';
const Header = () => {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [hasAnyUnread, setHasAnyUnread] = useState(false)
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Check for mobile screen size

  const [isAdmin, setIsAdmin] = useState(false) 

  async function fetchNoti(){
    const notis = await fetch('/api/notifications')
    const notisJson  = await notis.json()
    const unreadNotis = notisJson?.notifications?.filter(n => n.is_read == 0)
    setIsAdmin(notisJson.is_admin)
    setHasAnyUnread(unreadNotis?.length > 0)
  }

  useEffect( () => {

    fetchNoti()

  }, [])

  const handleArtistSearch = () => {
    const q = searchTerm.trim();
    if (!q) return;
    setMobileSearchOpen(false);
    router.push(`/search/${encodeURIComponent(q)}`);
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };

  const logOut = () => {
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = "/feed"
  };

  const drawerItems = (
    <List>
      <ListItem button>
        <Link href="/feed" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Feed" />
        </Link>
      </ListItem>

      <ListItem button>
        <Link href="/settings" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Settings" />
        </Link>
      </ListItem>

      <ListItem button>
        <Link href="/blogs-v2/earn-money-online-here-creatives" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Earn Income" />
        </Link>
      </ListItem>

      <ListItem button>
        <Link href="/landing-pages" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Pages" />
        </Link>
      </ListItem>


      {
        isAdmin && (
        <ListItem button>
          <Link href="/admin" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
            <ListItemText primary="Admin Portal" />
          </Link>
        </ListItem>
        )
      }

      <ListItem button>
        <Link href="/artists-of-months" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Artists of the Months" />
        </Link>
      </ListItem>

      
      <ListItem button>
        <Link href="/blogs-v2" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Blogs" />
        </Link>
      </ListItem>
      
      <ListItem button>
        <Link href="/landing-pages/about-us" style={{ textDecoration: 'none', width: '100%', color: 'inherit' }}>
          <ListItemText primary="About us" />
        </Link>
      </ListItem>
      <ListItem button>
        <Link href="/landing-pages/who-we-are" style={{ textDecoration: 'none', width: '100%', color: 'inherit' }}>
          <ListItemText primary="Who We Are" />
        </Link>
      </ListItem>
      <ListItem button>
        <Link href="/landing-pages/how-artyxpress-works" style={{ textDecoration: 'none', width: '100%', color: 'inherit' }}>
          <ListItemText primary="How ArtyXpress Works" />
        </Link>
      </ListItem>
      <ListItem button>
        <Link href="/pages/contact-us" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Contact us" />
        </Link>
      </ListItem>
      <SupportSiteButton  type={'list_item'}/>

      <ListItem button>
        <Link href="/pages/be-the-one" style={{ textDecoration: 'none',width: '100%', color: 'inherit' }}>
          <ListItemText primary="Be the One" />
        </Link>
      </ListItem>

      <ListItem button>
        <Link href="/pages/faq" style={{ textDecoration: 'none',width: '100%', color: 'inherit' }}>
          <ListItemText primary="FAQs" />
        </Link>
      </ListItem>

      <ListItem button>
        <Link href="/landing-pages/privacy-policy" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Privacy Policy" />
        </Link>
      </ListItem>


      <ListItem button>
        <Link href="/landing-pages/terms-of-use" style={{ textDecoration: 'none',width: '100%',  color: 'inherit' }}>
          <ListItemText primary="Terms of Use" />
        </Link>
      </ListItem>

      <ListItem button onClick={logOut}>
        <Link href="#" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItemText primary="Log Out" />
        </Link>
      </ListItem>

      <hr style={{opacity: 0.3}} /> 


      <ListItem button>
        <Link href="#" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItemText primary="&copy; 2025 Beaver Entertainment LLC. All rights reserved." />
        </Link>
      </ListItem>
    </List>
  );

  return (
    <AppBar position="sticky" color="transparent" sx={{ 
        boxShadow: 'none', 
        paddingTop:'15px', 
        paddingBottom:'10px' 
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Logo on the left */}
        



        {
          isMobile && (
            <Typography  variant="h6" noWrap sx={{ minWidth:'250px', flexGrow: 1, position: 'relative', display: 'inline-block' }}>
              <a href="/feed" style={{ textDecoration: 'none', color: 'inherit', position: 'relative', display: 'inline-block' }}>
                <img src="/site-assets/artyxpress-logo.png" width="150" height="auto" alt="Logo" />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 10,
                    right: -30,
                    bgcolor: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                    color: 'white',
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    px: 0.8,
                    py: '2px',
                    borderRadius: '9999px',
                    boxShadow: 1,
                  }}
                >
                  Beta
                </Box>
              </a>
            </Typography>

          )
        }


        {
          !isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 'auto', ml: 1, width: '360px', minWidth: '240px', zIndex: 2 }}>
              <Box
                component="div"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid #dfe6f1',
                  backgroundColor: '#f5f7fb',
                  borderRadius: '999px',
                  px: 1.5,
                  py: 0.75,
                  width: '100%',
                  minWidth: 0,
                  boxShadow: 'inset 0 1px 2px rgba(15, 23, 42, 0.04)'
                }}
              >
                <SearchIcon sx={{ color: '#6b7280', fontSize: 18, mr: 1 }} />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleArtistSearch();
                  }}
                  placeholder="search ..."
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    fontSize: '0.9rem',
                    color: '#111827',
                    width: '100%',
                    minWidth: 0
                  }}
                />
              </Box>
              <Button
                variant={'solid'}
                onClick={handleArtistSearch}
                sx={{ minWidth: '110px', borderRadius: '999px', whiteSpace: 'nowrap' }}
              >
                Search
              </Button>
            </Box>
          )
        }



        {
          (!isMobile) && (

              <Typography  variant="h6" noWrap sx={{ 
                left: '50%',
                transform:'translateX(-50%)',
                position: 'absolute',
                minWidth:'400px',
                display:'flex',
                justifyContent:'center' 
              }}
              >
                <a href="/feed" style={{ textDecoration: 'none', color: 'inherit', position: 'relative', display: 'inline-block' }}>
                  <img src="/site-assets/artyxpress-logo.png" style={{width:'200px'}} height="auto" alt="Logo" />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 10,
                      right: -30,
                      bgcolor: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                      background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                      color: 'white',
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      px: 0.8,
                      py: '2px',
                      borderRadius: '9999px',
                      boxShadow: 1,
                    }}
                  >
                    Beta
                  </Box>
                </a>
              </Typography>

          )
        }

        {/* Menu items in the center (only shown on larger screens) */}
        { (!isMobile && isMobile) && (
          <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Link href="/feed" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Feed
              </Button>
            </Link>    

            <Link href="/blogs-v2/earn-money-online-here-creatives" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Earn Income
              </Button>
            </Link>    



                  {/* {
                    isAdmin && (
      

            <Link href="/admin" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Admin Portal
              </Button>
            </Link>

                    )
                  } */}

            <Link href="/settings" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Settings
              </Button>
            </Link>
            <Link href="/landing-pages/about-us" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                About us
              </Button>
            </Link>
            <Link href="/landing-pages/who-we-are" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Who We Are
              </Button>
            </Link>
            <Link href="/landing-pages/how-artyxpress-works" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                How ArtyXpress Works
              </Button>
            </Link>
            <Link href="/pages/contact-us" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Contact us
              </Button>
            </Link>
            <SupportSiteButton  type={'button'}/>
            <Link href="/pages/be-the-one" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                Be the One
              </Button>
            </Link>


            <Link href="/pages/faq" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Button variant="plain" sx={{ margin: '0 10px' }}>
                FAQs
              </Button>
            </Link>

          </Container>
        )}

        {/* Hamburger menu for mobile */}
        {(
          <div style={{display:'flex', gap:'8px', alignItems:'center', position: 'relative'}}>
            {isMobile && (
              <>
                <IconButton
                  aria-label="Open artist search"
                  onClick={() => setMobileSearchOpen((prev) => !prev)}
                  size="large"
                  sx={{ bgcolor: '#f3f6fb', border: '1px solid #dfe6f1' }}
                >
                  <SearchIcon fontSize="medium" />
                </IconButton>

                {mobileSearchOpen && (
                  <Box sx={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, left: '0px', zIndex: 20, bgcolor: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.12)', p: 1.25 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', flex: 1, border: '1px solid #dfe6f1', backgroundColor: '#f5f7fb', borderRadius: '999px', px: 1.25, py: 0.75 }}>
                        <SearchIcon sx={{ color: '#6b7280', fontSize: 18, mr: 0.5 }} />
                        <input
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleArtistSearch();
                          }}
                          placeholder="search ..."
                          style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            fontSize: '0.85rem',
                            color: '#111827',
                            width: '100%',
                            minWidth: 0
                          }}
                        />
                      </Box>
                      <Button variant={'solid'} onClick={handleArtistSearch} sx={{ minWidth: '90px', borderRadius: '999px', whiteSpace: 'nowrap' }}>
                        Search
                      </Button>
                    </Box>
                  </Box>
                )}
              </>
            )}
            <Link href='/notifications'>
            <IconButton
            variant="plain"
            edge="end"
            size={'large'}
            sx={{position:'relative'}}
          >
            <CircleNotificationsIcon fontSize={'large'} color={hasAnyUnread ? 'error' : ''} />
            {
              hasAnyUnread ? <>
                          <div style={{position:'absolute', color:'red', right: '0px', top: 0}}>
              <CircleIcon fontSize={'small'} />
            </div>
              </> : <></>
            }

          </IconButton>
          </Link>

          <IconButton
          variant="plain"
          size={'large'}
          onClick={() => toggleDrawer(true)}
          edge="end"
        >
          <AccountCircleIcon fontSize={'large'} />
        </IconButton>
          </div>



        )}

        {/* Account icon (no Link here, it's still clickable for the menu) */}
        {/* <IconButton variant="plain" onClick={handleMenuClick} className='account-icon' edge="end">
          <AccountCircleIcon />
        </IconButton> */}

        {/* Menu for account actions */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          MenuListProps={{
            'aria-labelledby': 'user-menu-button',
          }}
        >
            {/*}
          <Link href="/profile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <MenuItem onClick={handleMenuClose}>My Profile</MenuItem>
          </Link>
          <Link href="/account-settings" style={{ textDecoration: 'none', color: 'inherit' }}>
            <MenuItem onClick={handleMenuClose}>Account Settings</MenuItem>
          </Link>
          {*/}
          <MenuItem onClick={logOut}>Logout</MenuItem>
        </Menu>

        {/* Drawer for mobile menu */}
        <Drawer anchor="right" PaperProps={{sx:{width:250}}} open={drawerOpen} onClose={() => toggleDrawer(false)}>
          {drawerItems}
        </Drawer>
      </Toolbar>
    </AppBar>
  );
};

export default Header;