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
  await page.waitForTimeout(300);

  result.currentDoor = await page.locator('.door--current').getAttribute('aria-label');
  result.progressBefore = await page.locator('.app__subtitle').innerText();

  const questions = await (await page.request.get('http://localhost:4200/api/questions')).json();
  const firstDay = Number((result.currentDoor.match(/\d+/) ?? [0])[0]);
  const firstQuestion = questions.find((entry) => entry.day === firstDay);
  if (!firstQuestion) {
    return { ...result, error: `No question found for day ${firstDay}` };
  }

  await page.locator('.door--current').click();
  await page.waitForSelector('.task', { state: 'visible' });
  result.question = await page.locator('.task__question').innerText();

  // Wrong answer first: feedback appears, no reward yet.
  const wrongIndex = (firstQuestion.correctIndex + 1) % firstQuestion.options.length;
  await page.locator('app-task-dialog .option').nth(wrongIndex).click();
  await page.waitForFunction(
    () => (document.querySelector('.feedback')?.textContent ?? '').trim().length > 0,
    undefined,
    { timeout: 5000 },
  );
  result.wrongFeedback = (await page.locator('.feedback').innerText()).trim();
  result.rewardAfterWrong = await page.locator('.reward').count();

  // Correct answer: reward appears.
  await page.locator('app-task-dialog .option').nth(firstQuestion.correctIndex).click();
  await page.waitForSelector('.reward');
  result.reward = await page.locator('.reward__text').innerText();
  result.confettiPieces = await page.locator('.celebration__piece').count();

  await page.locator('.task__continue').click();
  result.progressAfter = await page.locator('.app__subtitle').innerText();
  await page.waitForTimeout(700);
  result.progressBarWidth = await page
    .locator('.app__progress-fill')
    .evaluate((element) => getComputedStyle(element).width);

  await page.reload();
  await page.waitForSelector('app-door button');
  result.progressAfterReload = await page.locator('.app__subtitle').innerText();

  // Play through every remaining door with the correct answer.
  let played = 0;
  for (let guard = 0; guard < 30; guard++) {
    const current = page.locator('.door--current');
    if ((await current.count()) === 0) {
      break;
    }

    const label = await current.getAttribute('aria-label');
    const day = Number((label.match(/\d+/) ?? [0])[0]);
    const question = questions.find((entry) => entry.day === day);
    if (!question) {
      result.playError = `No question for day ${day}`;
      break;
    }

    await current.click();
    await page.waitForSelector('.task', { state: 'visible' });

    try {
      if (question.type === 'mc') {
        await page.locator('.task .option').nth(question.correctIndex).click();
      } else if (question.type === 'text') {
        await page.locator('.text-task__input').fill(question.answer);
        await page.locator('.text-task__submit').click();
      } else {
        for (const item of question.items) {
          await page
            .locator('.speedclick__item', { hasText: new RegExp(`^${escapeRegExp(item)}$`) })
            .click();
        }
      }

      await page.waitForSelector('.reward', { state: 'visible', timeout: 10000 });
      await page.locator('.task__continue').click({ timeout: 10000 });
      await page.waitForSelector('.task', { state: 'detached', timeout: 10000 });
    } catch (error) {
      result.playError = `Türchen ${day} (${question.type}): ${error.message}`;
      break;
    }
    played++;
  }

  result.solvedInPlaythrough = played;
  result.progressAfterPlaythrough = await page.locator('.app__subtitle').innerText();

  // Day 24 must trigger the finale.
  const finale = page.locator('.finale');
  if (await finale.count()) {
    await finale.waitFor({ state: 'visible', timeout: 5000 });
    // Let the 600ms fade-in finish before the screenshot.
    await page.waitForTimeout(900);
    result.finaleTitle = await page.locator('#finale-title').innerText();
    result.finaleTree = await page.locator('.finale__tree').count();
  } else {
    result.finaleTitle = null;
  }

  const screenshotPath = fileURLToPath(new URL('../qa-screenshot.png', import.meta.url));
  await page.screenshot({ path: screenshotPath, fullPage: false });
  result.screenshot = screenshotPath;

  return result;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
