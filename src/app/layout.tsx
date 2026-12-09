import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import Background from '@/components/Background'
import CliTerminal from '@/components/CliTerminal'
import Cursor from '@/components/Cursor'
import { asset } from '@/lib/asset'

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  title: 'Chinnapareddy Vishnu Vardhan Reddy | Java Full Stack Developer',
  description:
    'Portfolio of Chinnapareddy Vishnu Vardhan Reddy — Java Full Stack Developer, Intern at TAP Academy, and B.Tech CSE (Data Science) graduate. 19 repositories, 17+ live deployments including FoodWala & AQI Prediction Dashboard.',
  icons: {
    icon: asset('/profile.jpeg'),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,600;0,700;0,800;0,900;1,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Caveat+Brush&family=Anton&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body>
        <Background />
        <SmoothScroll>{children}</SmoothScroll>
        <CliTerminal />
        <Cursor />
      </body>
    </html>
  )
}
