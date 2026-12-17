import Link from 'next/link'
import { SiteNav } from './site-nav'
import { ThemeToggle } from './theme-toggle'
export function SiteHeader() {
    return (
        <header className="site-header">
            <div className="site-header__row">
                {/* TODO：首页链接 + SiteNav；第 0007 讲再加入主题按钮 */}
                <Link href="/" className="site-header__brand">
                    itsxzh
                </Link>
                <SiteNav />
                <ThemeToggle />
            </div>
        </header>
    )
}
