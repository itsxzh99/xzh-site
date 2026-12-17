import './globals.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
    title: 'itsxzh',
    description: '开发者，写代码也写字',
}

const themeInit = `(function () {
    try {
        var theme = localStorage.getItem('theme')
        if (theme === 'light' || theme === 'dark') {
            document.documentElement.dataset.theme = theme
        }
    } catch (e) {    
    }
})
()`

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="zh-CN" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeInit }} />
            </head>
            <body>
                <a className="skip-link" href="#main-content">
                    跳转正文
                </a>
                <div className="site-shell">
                    <SiteHeader />
                    <main id="main-content" tabIndex={-1}>
                        {children}
                    </main>
                    <SiteFooter />
                </div>
            </body>
        </html>
    )
}
