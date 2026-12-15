import test, { expect } from '@playwright/test'

test('首页可以访问并显示站点名', async ({ page }) => {
    const consoleErrors: string[] = []

    page.on('console', (msg) => {
        if (msg.type() === 'error') {
            consoleErrors.push(msg.text())
        }
    })

    const response = await page.goto('/')
    expect(response?.ok()).toBeTruthy()
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('itsxzh')
    expect(consoleErrors).toEqual([])
})

test('首页显示身份、身份链接和两个空状态', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByText('developer & builder & writer')).toBeVisible()
    await expect(page.getByRole('heading', { level: 2, name: 'Featured Projects' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 2, name: 'Latest Posts' })).toBeVisible()

    await expect(page.getByText('暂无精选Project')).toBeVisible()
    await expect(page.getByText('暂无精选Post')).toBeVisible()

    const main = page.getByRole('main')
    await expect(main.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
        'href',
        'https://github.com/itsxzh99',
    )
    await expect(main.getByRole('link', { name: 'Email' })).toHaveAttribute(
        'href',
        'mailto:xzh990520@gmail.com',
    )
    await expect(main.getByRole('link', { name: 'RSS' })).toHaveAttribute('href', '/rss.xml')
})
