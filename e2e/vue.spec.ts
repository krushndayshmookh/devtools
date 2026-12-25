import { test, expect } from '@playwright/test'

test('home lists the tools', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Small tools for front-end work')
  await expect(page.getByRole('link', { name: /^Gradients/ }).first()).toBeVisible()
})

test('a gradient link restores the gradient, direction and format', async ({ page }) => {
  await page.goto('/gradients?g=sunset&d=to-top&f=tailwind')
  await expect(page.locator('pre')).toHaveText('bg-[linear-gradient(to_top,#ff5f6d,#ffc371)]')
  await expect(page.getByRole('radio', { name: 'Sunset' })).toHaveAttribute('aria-checked', 'true')
})
