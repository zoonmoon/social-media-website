'use client'
import React, { useState } from 'react';
import { Dialog, useMediaQuery, useTheme , DialogContent, DialogTitle, IconButton, Box, Stack, Divider, Typography, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

import { Button as BtnJoy, Button } from '@mui/joy';
import CloseIcon from '@mui/icons-material/Close';

// Modal component
import {
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  TextField,
} from '@mui/material';
import toast from 'react-hot-toast';
import SupportSitePaypalButton from '../../_support-site-btn';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import WarningIcon from '@mui/icons-material/Warning';
import RecommendIcon from '@mui/icons-material/Recommend';

const supportDialogPaperSx = {
  borderRadius: '24px',
  width: 'calc(100% - 32px)',
  m: { xs: 1, sm: 2 },
  boxShadow: '0 24px 80px rgba(15, 23, 42, 0.24)',
};

const SupportModal = ({ open, handleClose }) => {
  const [selectedOption, setSelectedOption] = useState('coffee'); // Default selection
  const [customAmount, setCustomAmount] = useState('');
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false) 
  const [isPaymentFailure, setIsPaymentFailure] = useState(false) 

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
    if (event.target.value !== 'custom') {
      setCustomAmount(''); // Clear custom amount if a predefined option is selected
    }
  };

  const handleCustomAmountChange = (event) => {
    setSelectedOption('custom'); // Set to custom if the field is being typed in
    let amount = parseFloat(event.target.value)
    if(amount < 1){
        amount = 1
    }
    setCustomAmount(amount);
  };


  const [isContinueClicked, setIsContinueClicked] = useState(false)

  const returnFinalAmount =() => {
    let amount;
    
    if (selectedOption === 'custom') {
      amount = parseFloat(customAmount) || 0; // Default to 0 if invalid
    } else if (selectedOption === 'coffee') {
      amount = 5;
    } else if (selectedOption === 'dinner') {
      amount = 20;
    }else if (selectedOption === 'dinner2') {
      amount = 50;
    }else if (selectedOption === 'suit') {
      amount = 100;
    }
    return amount
  }

  const handleSubmit = () => {
    
    const amount = returnFinalAmount()

    if(amount < 1){
        toast('Amount less than $5')
        return
    }

    setIsContinueClicked(true)

  };

  const handleSuccess =() => setIsPaymentSuccess(true)
  const handleFailure = (err) => {
    setIsPaymentFailure(true) 
  }

  if(isPaymentFailure){
    return(
      <Dialog
        open={open}
        onClose={()=>{}}
        aria-labelledby="share-dialog-title"
        maxWidth="sm"
        PaperProps={{ sx: { ...supportDialogPaperSx, maxWidth: '420px' } }}
        sx={{
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
        }}
      >
        <IconButton onClick={handleClose} sx={closeButtonSx} aria-label="close">
          <CloseIcon />
        </IconButton>
        <DialogContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack direction="column" gap={2} alignItems="center">
            <WarningIcon sx={{ width: 72, height: 72, color: 'error.main' }} />
            <Typography id="share-dialog-title" variant="h5" sx={{ textAlign: 'center', fontWeight: 700 }}>
              Payment Failed
            </Typography>
            <Divider flexItem />
            <Typography sx={{ textAlign: 'center' }}>
              Please try again later
            </Typography>
          </Stack>
        </DialogContent>
      </Dialog>
    )
  }

  if(isPaymentSuccess){
    return(
      <Dialog
        open={open}
        onClose={()=>{}}
        aria-labelledby="share-dialog-title"
        maxWidth="sm"
        PaperProps={{ sx: { ...supportDialogPaperSx, maxWidth: '420px' } }}
        sx={{
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
        }}
      >
        <IconButton onClick={handleClose} sx={closeButtonSx} aria-label="close">
          <CloseIcon />
        </IconButton>
        <DialogContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack direction="column" gap={2} alignItems="center">
            <CheckCircleRoundedIcon sx={{ width: 72, height: 72, color: 'success.main' }} />
            <Typography id="share-dialog-title" variant="h5" sx={{ textAlign: 'center', fontWeight: 700 }}>
              Payment Successful
            </Typography>
            <Divider flexItem />
            <Typography sx={{ textAlign: 'center' }}>
              Thanks for supporting us.
            </Typography>
          </Stack>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog
      open={open}
      onClose={()=>{}}
      aria-labelledby="share-dialog-title"
      maxWidth="sm"
      PaperProps={{
        sx: {
          ...supportDialogPaperSx,
          maxWidth: '640px',
          maxHeight: 'min(760px, calc(100dvh - 32px))',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        },
      }}
      sx={{
        backdropFilter: 'blur(10px)',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
      }}
    >
      <IconButton onClick={handleClose} sx={closeButtonSx} aria-label="close">
        <CloseIcon />
      </IconButton>

      <DialogTitle
        id="share-dialog-title"
        sx={{
          textAlign: 'center',
          fontWeight: 700,
          fontSize: { xs: '1.25rem', sm: '1.5rem' },
          lineHeight: 1.3,
          px: { xs: 3, sm: 7 },
          pt: { xs: 5, sm: 4 },
          pb: 1,
        }}
      >
          Help Keep Creativity Thriving!
      </DialogTitle>

      <DialogContent sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0, px: { xs: 2, sm: 3 }, pt: 0, pb: 2 }}>
        <Box sx={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', px: 0.5, pb: 1 }}>
          <Typography color="text.secondary" sx={{ mb: 2, textAlign: 'center', lineHeight: 1.6 }}>
            Your support helps our independent arts community grow.
          </Typography>
          <Typography variant="subtitle2" sx={{ mb: 1.25, fontWeight: 700 }}>
            Choose an amount
          </Typography>
          <FormControl component="fieldset" fullWidth>
            <RadioGroup
              value={selectedOption}
              onChange={handleOptionChange}
              sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 1.25 }}
            >
            <FormControlLabel
              value="coffee"
              control={<Radio />}
              label={<SupportOptionLabel title="$5 – Show Your Support" description="Help keep ArtyXpress going." />}
              sx={amountOptionSx(selectedOption === 'coffee')}
            />
            <FormControlLabel
              value="dinner"
              control={<Radio />}
              label={<SupportOptionLabel title="$20 – Support Our Community" description="Help cover hosting and maintenance." />}
              sx={amountOptionSx(selectedOption === 'dinner')}
            />
            <FormControlLabel
              value="dinner2"
              control={<Radio />}
              label={<SupportOptionLabel title="$50 – Help Us Grow" description="Support improvements and outreach." />}
              sx={amountOptionSx(selectedOption === 'dinner2')}
            />
            <FormControlLabel
              value="suit"
              control={<Radio />}
              label={<SupportOptionLabel title="$100 – Champion the Arts" description="Help build a stronger creative community." />}
              sx={amountOptionSx(selectedOption === 'suit')}
            />
            <FormControlLabel
              value="custom"
              control={<Radio />}
              label={
                <Box sx={{ display: 'flex', alignItems: { xs: 'stretch', sm: 'center' }, justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, width: '100%' }}>
                  <SupportOptionLabel title="Custom Amount – Give Your Way" description="Every contribution makes a difference!" />
                  <TextField
                    variant="outlined"
                    type="number"
                    size="small"
                    placeholder="$"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    sx={{ width: { xs: '100%', sm: 140 } }}
                  />
                </Box>
              }
              sx={{ ...amountOptionSx(selectedOption === 'custom'), gridColumn: { sm: '1 / -1' } }}
            />
            </RadioGroup>
          </FormControl>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, textAlign: 'center', lineHeight: 1.5 }}>
            Contributions support ArtyXpress. To support individual artists, use Tip Artist.
          </Typography>
        </Box>
        <Box sx={{ flexShrink: 0, pt: 2, bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider' }}>
            {
                !isContinueClicked || returnFinalAmount() < 1 ? (
                    <BtnJoy
                      disabled={returnFinalAmount() < 1}
                      variant="solid"
                      size="lg"
                      fullWidth
                      onClick={handleSubmit}
                      sx={{
                        minHeight: 54,
                        borderRadius: '14px',
                        fontSize: '1rem',
                        fontWeight: 700,
                        boxShadow: '0 6px 16px rgba(37, 99, 235, 0.28)',
                        '&:not(:disabled)': {
                          background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #1d4ed8 0%, #6d28d9 100%)',
                            boxShadow: '0 8px 20px rgba(37, 99, 235, 0.36)',
                          },
                        },
                      }}
                    >
                        Continue
                    </BtnJoy>
                ): (
                    <>
                        <Stack direction="column" gap={2}>
                            <Divider>Support with ${returnFinalAmount()}</Divider>
                            <SupportSitePaypalButton 
                              handleFailure={handleFailure} 
                              handleSuccess={handleSuccess} 
                              amount={returnFinalAmount()}
                            />
                        </Stack>
                    </>
                )
            }

        </Box>
      </DialogContent>
    </Dialog>
  );
};

const SupportOptionLabel = ({ title, description }) => (
  <Box sx={{ py: 0.25, minWidth: 0 }}>
    <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.4 }}>
      {title}
    </Typography>
    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25, lineHeight: 1.45 }}>
      {description}
    </Typography>
  </Box>
);

const amountOptionSx = (isSelected) => ({
  alignItems: 'flex-start',
  m: 0,
  minWidth: 0,
  p: 1.5,
  border: '1px solid',
  borderColor: isSelected ? 'primary.main' : 'divider',
  borderRadius: 2,
  backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.07)' : 'background.paper',
  transition: 'border-color 150ms ease, background-color 150ms ease',
  '&:hover': {
    borderColor: 'primary.main',
    backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.1)' : 'action.hover',
  },
  '& .MuiRadio-root': { pt: 0.25 },
  '& .MuiFormControlLabel-label': { flex: 1, minWidth: 0 },
});

const closeButtonSx = {
  position: 'absolute',
  top: 12,
  right: 12,
  zIndex: 1,
  backgroundColor: 'rgba(15, 23, 42, 0.06)',
  '&:hover': { backgroundColor: 'rgba(15, 23, 42, 0.12)' },
};


import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Link from 'next/link';

export const SupportSiteButton = ({  type }) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Check for mobile screen

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      {
        type === 'list_item' ? (
<ListItem onClick={handleOpen} disablePadding>
  <ListItemButton>
    <ListItemText 
      primary="Support Site"
      primaryTypographyProps={{
        sx: {
          background: 'linear-gradient(to right, #009CFF, #FF8C00, #00C851)', // Blue → Orange → Green
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold'
        }
      }} 
    />
  </ListItemButton>
</ListItem>


        ) : 
        
  type === "featured_button" ? (
    <Button
      variant="solid"
      size="lg"
      startDecorator={<FavoriteBorderIcon />}
      onClick={handleOpen}
      sx={{
        px: 4,
        borderRadius: '999px',
        background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 55%, #db2777 100%)',
        boxShadow: '0 8px 20px rgba(124, 58, 237, 0.3)',
        fontSize: '1rem',
        fontWeight: 700,
        textTransform: 'none',
        '&:hover': {
          background: 'linear-gradient(135deg, #1d4ed8 0%, #6d28d9 55%, #be185d 100%)',
          boxShadow: '0 10px 24px rgba(124, 58, 237, 0.38)',
          transform: 'translateY(-1px)',
        },
      }}
    >
      Support Site
    </Button>
  )
  :
          type === "button" ? (
            <>
              <Link onClick={handleOpen}  style={{ textDecoration: 'none', color: 'black' }} href={'#'}>
                <Button variant={'outlined'} sx={{ margin: '0 10px' }}>
                  Support Site
                </Button>
              </Link>
            </>
          ) 
          :
          (
            <Link 
              style={{
                textDecoration: 'none',
                margin: '5px 15px', // Slight margin adjustment for better spacing
                color: 'inherit', // Ensure text color is consistent with parent.
              }} 
              href={'#'} 
              onClick={handleOpen} 
              disablePadding
            >
              <Typography variant={'body2'}>Support Site</Typography>
            </Link>
        )
      }
      <SupportModal open={open} handleClose={handleClose} />
    </>
  );
};