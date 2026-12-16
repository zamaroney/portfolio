

import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('homepage displays the correct title and introduction', async ({ page }) => {
  await expect(page).toHaveTitle(
    'Zachary Maroney | SDET & QA Automation Engineer'
  )

  await expect(
    page.getByRole('heading', { name: 'Building quality into every release.' })
  ).toBeVisible()

  await expect(
    page.getByText('QUALITY ENGINEERING PORTFOLIO')
  ).toBeVisible()
})

test('all portfolio sections are displayed', async ({ page }) => {
  await expect(page.locator('#about')).toBeVisible()
  await expect(page.locator('#experience')).toBeVisible()
  await expect(page.locator('#skills')).toBeVisible()
  await expect(page.locator('#testing')).toBeVisible()
  await expect(page.locator('#education')).toBeVisible()
  await expect(page.locator('#contact')).toBeVisible()
})


const navigationSections = [
  { name: 'About', id: 'about', heading: 'About Me' },
  { name: 'Experience', id: 'experience', heading: 'Professional Experience' },
  { name: 'Skills', id: 'skills', heading: 'Technical Skills' },
  { name: 'Testing Expertise', id: 'testing', heading: 'Testing Expertise' },
  { name: 'Education', id: 'education', heading: 'Education & Certifications' },
  { name: 'Contact', id: 'contact', heading: "Let's Connect" },
]

for (const section of navigationSections) {
  test(`navigation reaches ${section.name}`, async ({ page }) => {
    await page.getByRole('navigation')
      .getByRole('link', { name: section.name, exact: true })
      .click()

    await expect(page).toHaveURL(new RegExp(`#${section.id}$`))

    await expect(
      page.locator(`#${section.id}`).getByRole('heading', {
        name: section.heading,
      })
    ).toBeVisible()
  })
}


test('mobile navigation opens and closes correctly', async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844,
  })

  const menuButton = page.getByRole('button', {
    name: 'Open navigation menu',
  })

  const navigationLinks = page.locator('#navbar-links')

  await expect(navigationLinks).toBeHidden()

  await menuButton.click()

  await expect(navigationLinks).toBeVisible()

  await expect(
    page.getByRole('button', { name: 'Close navigation menu' })
  ).toHaveAttribute('aria-expanded', 'true')

  await navigationLinks.getByRole('link', {
    name: 'About',
  }).click()

  await expect(page).toHaveURL(/#about$/)

  await expect(navigationLinks).toBeHidden()
})


test('professional experience displays employer and clients', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Cognizant' }))
    .toBeVisible()

  await expect(page.getByText('Client: Panera Bread'))
    .toBeVisible()

  await expect(
    page.getByText(/Health Care Service Corporation/)
  ).toBeVisible()
})

test('technical skills display important SDET technologies', async ({ page }) => {
  await expect(page.locator('#skills')).toContainText('Java')
  await expect(page.locator('#skills')).toContainText('Selenium WebDriver')
  await expect(page.locator('#skills')).toContainText('Postman')
  await expect(page.locator('#skills')).toContainText('BrowserStack')
})

test('education and certification information is displayed', async ({ page }) => {
  await expect(page.locator('#education'))
    .toContainText('Florida Gulf Coast University')

  await expect(page.locator('#education'))
    .toContainText('Azure Fundamentals')

  await expect(page.locator('#education'))
    .toContainText('Magna Cum Laude')
})

test('contact links have valid destinations', async ({ page }) => {
  const emailLink = page.getByRole('link', { name: 'Email Me' })
  const linkedInLink = page.getByRole('link', { name: 'LinkedIn' })
  const githubLink = page.getByRole('link', { name: 'GitHub' })

  await expect(emailLink).toHaveAttribute('href', /^mailto:/)
  await expect(linkedInLink).toHaveAttribute('href', /^https:\/\//)
  await expect(githubLink).toHaveAttribute('href', /^https:\/\//)
})

