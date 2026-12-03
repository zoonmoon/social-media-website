'use client';

import { GoogleLogin } from '@react-oauth/google';
import toast from "react-hot-toast";
import { pOSTRequest } from '@/app/_components/file_upload';
import { useState } from 'react';
import { Button } from '@mui/joy';
import { useRouter } from 'next/navigation';

export default function GoogleSignInButton() {

  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLoginSuccess = async (response) => {

    try{
      
      // send Post request for verification

      const formData = new FormData();

      formData.append('token', response.credential)

      setIsLoading(true)

      const googleSignInVerificationResponseJSON = await pOSTRequest(formData, '/api/auth/login/google/')


      if(!(googleSignInVerificationResponseJSON.success)){
        throw new Error(googleSignInVerificationResponseJSON.msg)
      }

      if (googleSignInVerificationResponseJSON.isNewUser) {
        localStorage.setItem('artyxpress_welcome_until', String(Date.now() + 24 * 60 * 60 * 1000));
        localStorage.removeItem('artyxpress_welcome_dismissed');
      }
    
      toast("Login successful, redirecting...")

                const params = new URLSearchParams(window.location.search);

        if (params.has("on_login_redirect_to")) {
            const redirectTo = params.get("on_login_redirect_to");
            console.log("Redirect param exists:", redirectTo);
            window.location.href=redirectTo
        }else{
            window.location.href ="/feed"
        }

    

    }catch(error){

      toast("Error logging in - "+ error.message)
      
    }finally{ 

      setIsLoading(false)

    }

  };

  const handleLoginFailure = (error) => {
    console.error('Login Failed:', error);
    // Handle login failure
    toast('Login Failed')
  };

  return (
    <>
      {
        isLoading
        ? (
          <Button style={{minWidth: '250px'}} loading={true}>Logging in</Button>
        ): (
          <GoogleLogin
            theme={'filled_blue'}
            onSuccess={handleLoginSuccess}
            onError={handleLoginFailure}
          />
        )
      }
    </>
  );
}
