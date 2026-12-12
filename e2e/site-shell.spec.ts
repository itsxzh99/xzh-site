import test, { expect } from '@playwright/test'

test('首页提供页头、主导航、唯一的main和页脚', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('navigation', { name: '主导航' })).toBeVisible()
    await expect(page.getByRole('main')).toHaveCount(1)
    await expect(page.getByRole('contentinfo')).toBeVisible()

    const nav = page.getByRole('navigation', { name: '主导航' })
    await expect(nav.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects/')
    await expect(nav.getByRole('link', { name: 'Writing' })).toHaveAttribute('href', '/writing/')
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about/')

    await expect(page.getByRole('contentinfo')).toContainText('© 2026 itsxzh · RSS · GitHub')
})

test('第一次 Tab 落在跳到正文链接，激活后焦点进入 main', async ({ page }) => {
    await page.goto('/')

    await page.keyboard.press('Tab')

    const skipLink = page.getByRole('link', { name: '跳转正文' })
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeVisible()

    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#main-content$/)
    await expect(page.getByRole('main')).toBeFocused()
})
