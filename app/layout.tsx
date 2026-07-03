import "./globals.css";
import type {Metadata} from "next";

export const metadata: Metadata = {
  title: "Fashion Harbor | Discover Your Perfect Look",
  description: "Premium multi-category fashion marketplace for Men, Women, Kids, Streetwear, Luxury, Sportswear, Muslim Fashion & Abayas, Accessories.",
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning>
    <body className="bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 antialiased">
      {children}
    </body>
  </html>
}