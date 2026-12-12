import { fileURLToPath } from 'node:url';

/**
 * Browser-QA for the advent calendar.
 *
 * Run from the repository root (app on :4200, json-server on :3000):
 *   node ~/.claude/skills/browser-automation/browser.mjs http://localhost:4200 \
 *     --script project-adventskalender/scripts/qa.mjs
 */
export default async function run(page, ui) {
  const result = {};

  await page.waitForSelector('app-door button', { timeout: 15000 });
  result.doors = await page.locator('app-door').count();

  // Start from a clean state.
  const reset = page.locator('.app__reset');
  if (await reset.isEnabled()) {
    await reset.click();
    await page.locator('.confirm__ok').click();
  }
  await page.waitForTimeout(200);

  result.currentDoor = await page.locator('.door--current').getAttribute('aria-label');
  result.progressBefore = await page.locator('.app__subtitle').innerText();

  // Which day is current, and what is its correct answer?
  const day = Number((result.currentDoor.match(/\d+/) ?? [0])[0]);
  const questions = await (await page.request.get('http://localhost:4200/api/questions')).json();
  const question = questions.find((entry) => entry.day === day);
  if (!question) {
    return { ...result, error: `No question found for day ${day}` };
  }

  await page.locator('.door--current').click();
  await page.waitForSelector('.task', { state: 'visible' });
  result.question = await page.locator('.task__question').innerText();

  // Wrong answer first: feedback appears, no reward yet.
  const wrongIndex = (question.correctIndex + 1) % question.options.length;
  await page.locator('app-task-dialog .option').nth(wrongIndex).click();
  await page.waitForFunction(
    () => (document.querySelector('.task__feedback')?.textContent ?? '').trim().length > 0,
    undefined,
    { timeout: 5000 },
  );
  result.wrongFeedback = (await page.locator('.task__feedback').innerText()).trim();
  result.rewardAfterWrong = await page.locator('.reward').count();

  // Correct answer: reward appears.
  await page.locator('app-task-dialog .option').nth(question.correctIndex).click();
  await page.waitForSelector('.reward');
  result.reward = await page.locator('.reward__text').innerText();
  result.confettiPieces = await page.locator('.celebration__piece').count();

  await page.locator('.task__continue').click();
  result.progressAfter = await page.locator('.app__subtitle').innerText();
  // Let the 600ms progress transition settle before measuring.
  await page.waitForTimeout(700);
  result.progressBarWidth = await page
    .locator('.app__progress-fill')
    .evaluate((element) => getComputedStyle(element).width);

  await page.reload();
  await page.waitForSelector('app-door button');
  result.progressAfterReload = await page.locator('.app__subtitle').innerText();

  const screenshotPath = fileURLToPath(new URL('../qa-screenshot.png', import.meta.url));
  await page.screenshot({ path: screenshotPath, fullPage: true });
  result.screenshot = screenshotPath;

  return result;
}
