'use client'

import { useState } from 'react';
import { Button } from '@mui/joy';
import ShareIcon from '@mui/icons-material/Share';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import toast from 'react-hot-toast';

export default function ShareProfileLink({ username, fullWidth = false }) {
  const [copied, setCopied] = useState(false);

  const shareProfile = async () => {
    const shareLink = `${window.location.origin}/users/${encodeURIComponent(username)}`;
    const shareData = {
      title: 'ArtyXpress Artist',
      text: 'View this artist on ArtyXpress',
      url: shareLink,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareLink);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = shareLink;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      toast.success('Artist profile link copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      if (error?.name !== 'AbortError') {
        toast.error('Could not share the profile link');
      }
    }
  };

  return (
    <Button
      variant="outlined"
      color="neutral"
      fullWidth={fullWidth}
      startDecorator={copied ? <ContentCopyIcon /> : <ShareIcon />}
      onClick={shareProfile}
    >
      {copied ? 'Link Copied' : 'Share Artist Link'}
    </Button>
  );
}
