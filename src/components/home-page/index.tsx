import React from 'react';

import {Button} from "@/components/home-page/components/button";
import {Button2} from "@/components/home-page/components/button2";

import Link from "next/link";

// Props for HomePage component
interface HomePageProps {
  token: string | null;
  storeName?: string;
}

/**
 * HomePage component
 */
const HomePage: React.FC<HomePageProps> = ({ token, storeName }) => {
  if (!token) {
    return (
      <div className="max-w-[1200px] mx-auto p-6 bg-background min-h-[100vh]">
        <div className="text-center p-20 bg-muted rounded-xl border border-dashed">
          <h3 className="text-lg font-semibold mb-2">Authentication Required</h3>
          <p className="text-muted-foreground">Please authenticate to use app actions.</p>
        </div>
      </div>
    );
  }

    return (
    <div className="max-w-[1200px] mx-auto p-6 bg-background min-h-[100vh]">
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">Welcome!</h2>
          <Button token={token} storeName={storeName}/>
          <Button2 token={token} storeName={storeName}/>
          <Link href={"/register"}> signups</Link>
          <button style={{display:"block"}}> <a href={"https://www.instagram.com/oauth/authorize?force_reauth=true&client_id=2303145510101594&redirect_uri=https://redle.onrender.com/&response_type=code&scope=instagram_business_basic%2Cinstagram_business_manage_messages%2Cinstagram_business_manage_comments%2Cinstagram_business_content_publish%2Cinstagram_business_manage_insights"}> </a> Instagrama giriş yap </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
