
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sai Aditya Urumu PortfolioStudio",
    description: "Sai Aditya Urumu PortfolioStudio",
}

function layout({children} : {children: React.ReactNode}) {
  return (
    <html lang='en'>
        <body>
            {children}
        </body>
    </html>
  )
}

export default layout;