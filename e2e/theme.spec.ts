import test, { expect } from '@playwright/test'

test('没有手动选择时跟随系统：系统深色', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')

    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(25, 25, 25)')
    expect(await page.locator('html').getAttribute('data-theme')).toBeNull()
})

test('没有手动选择时跟随系统：系统浅色', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')

    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 249, 247)')
    expect(await page.locator('html').getAttribute('data-theme')).toBeNull()
})

test('手动切换后写入存储，刷新后保持', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')

    await page.getByRole('button', { name: '切换主题' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(25, 25, 25)')

    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark')

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(25, 25, 25)')
})

test('系统深色时手动选浅色，刷新后仍然是浅色', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')

    await page.getByRole('button', { name: '切换主题' }).click()

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 249, 247)')

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 249, 247)')
})

test('系统浅色但存储为深色时，按钮状态与页面一致且依次点击变浅', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    await page.evaluate(() => localStorage.setItem('theme', 'dark'))

    await page.reload()

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(25, 25, 25)')
    await expect(page.getByRole('button', { name: '切换主题' })).toHaveAttribute(
        'aria-pressed',
        'true',
    )

    await page.getByRole('button', { name: '切换主题' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 249, 247)')
})
