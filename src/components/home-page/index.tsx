import React from 'react';

import {Button} from "@/components/home-page/components/button";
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
          <Link href={"/register"}> signups</Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
