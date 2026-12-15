import test, { expect } from '@playwright/test'

test('375px 下导航横排且页面没有横向滚动', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')

    const nav = page.getByRole('navigation', { name: '主导航' })
    await expect(nav.getByRole('link')).toHaveCount(3)

    const tops = await nav
        .getByRole('link')
        .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().top))

    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(1)

    const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )

    expect(overflows).toBe(false)
})
