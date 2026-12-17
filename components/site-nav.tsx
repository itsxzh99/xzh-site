'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
    { label: 'Projects', href: '/projects/' },
    { label: 'Writing', href: '/writing/' },
    { label: 'About', href: '/about/' },
]

export function SiteNav() {
    const pathname = usePathname()

    return (
        <nav className="site-nav" aria-label="主导航">
            <ul className="site-nav__list">
                {navItems.map((item) => {
                    const base = item.href.endsWith('/') ? item.href : `${item.href}/`
                    const current = pathname === item.href || pathname.startsWith(base)

                    return (
                        <li className="site-nav_item" key={item.href}>
                            <Link
                                className="site-nav__link"
                                href={item.href}
                                aria-current={current ? 'page' : undefined}
                                prefetch={false}
                            >
                                {item.label}
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}
