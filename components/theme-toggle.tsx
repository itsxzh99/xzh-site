'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

function readStoredTheme(): Theme | null {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY)
        return value === 'light' || value === 'dark' ? value : null
    } catch {
        return null
    }
}

function systemTheme(): Theme {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeToggle() {
    const [theme, setTheme] = useState<Theme | null>(null)

    useEffect(() => {
        const media = window.matchMedia('(prefers-color-scheme: dark)')

        const syncButton = () => {
            setTheme(readStoredTheme() ?? systemTheme())
        }

        syncButton()

        media.addEventListener('change', syncButton)

        return () => media.removeEventListener('change', syncButton)
    }, [])

    const toggleTheme = () => {
        const current: Theme = theme ?? systemTheme()
        const next: Theme = current === 'dark' ? 'light' : 'dark'

        document.documentElement.dataset.theme = next

        try {
            window.localStorage.setItem(STORAGE_KEY, next)
        } catch {
            // 存储不可用时，本次切换仍然有效，只是不持久化
        }

        setTheme(next)
    }

    return (
        <button
            type="button"
            className="theme-toggle"
            aria-label="切换主题"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
        >
            主题
        </button>
    )
}
