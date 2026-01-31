import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://www.swifttranslator.com/';

// ---------------- HELPER FUNCTION ----------------
async function translate(page: Page, text: string): Promise<string> {
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

  const singlishInput = page.locator('textarea[placeholder*="Singlish"]');
  const sinhalaOutput = page.locator('.card:has(.panel-title:text("Sinhala")) .whitespace-pre-wrap');

  await singlishInput.waitFor({ state: 'visible', timeout: 30000 });
  await singlishInput.fill('');
  await singlishInput.type(text, { delay: 30 });

  // Wait until output updates
  await expect(sinhalaOutput).not.toBeEmpty({ timeout: 30000 });

  return (await sinhalaOutput.innerText()).trim();
}

// ---------------- TEST SUITE ----------------

test.describe('Singlish → Sinhala Transliteration Tests', () => {

  // ---------------- Positive Functional ----------------

  test('Pos_Fun_0001: Convert simple daily sentence', async ({ page }) => {
    const output = await translate(page, 'mata nidhimathayi');
    expect(output).toBe('මට නිදිමතයි');
  });

  test('Pos_Fun_0002: Convert compound sentence', async ({ page }) => {
    const output = await translate(page, 'mama gedhara yanavaa, haebaeyi mulin kadeeta yanna ooni.');
    expect(output).toBe('මම ගෙදර යනවා, හැබැයි මුලින් කඩේට යන්න ඕනි.');
  });

  test('Pos_Fun_0003: Convert a polite request', async ({ page }) => {
    const output = await translate(page, 'mata paadama kiyalaa dhenna puLuvandha?');
    expect(output).toBe('මට පාඩම කියලා දෙන්න පුළුවන්ද?');
  });

  test('Pos_Fun_0004: Convert complex sentence', async ({ page }) => {
    const output = await translate(page, 'oyath enavaa nam mama adha panthi yanavaa.');
    expect(output).toBe('ඔයත් එනවා නම් මම අද පන්ති යනවා.');
  });

  test('Pos_Fun_0005: Convert the interrogative sentence', async ({ page }) => {
    const output = await translate(page, 'oyaa hoDHIn innavaa needha ?');
    expect(output).toBe('ඔයා හොඳින් ඉන්නවා නේද ?');
  });

  test('Pos_Fun_0006: Convert the response sentence', async ({ page }) => {
    const output = await translate(page, 'mama hoDHIn innavaa.');
    expect(output).toBe('මම හොඳින් ඉන්නවා.');
  });

  test('Pos_Fun_0007: Convert present tense sentence', async ({ page }) => {
    const output = await translate(page, 'mama kanna yanavaa.');
    expect(output).toBe('මම කන්න යනවා.');
  });

  test('Pos_Fun_0008: Convert Mixed Singlish + English sentence', async ({ page }) => {
    const output = await translate(page, 'mata adha thiyena online panthiyee link eka evanna puLuvandha ?.');
    expect(output).toBe('මට අද තියෙන online පන්තියේ link එක එවන්න පුළුවන්ද ?.');
  });

  test('Pos_Fun_0009: Convert imperative sentence', async ({ page }) => {
    const output = await translate(page, 'ikmanata enna');
    expect(output).toBe('ඉක්මනට එන්න');
  });

  test('Pos_Fun_0010: Convert informal phrase', async ({ page }) => {
    const output = await translate(page, 'ehema karapan');
    expect(output).toContain('එහෙම කරපන්');
  });

  test('Pos_Fun_0011: Convert repeated word expression', async ({ page }) => {
    const output = await translate(page, 'hari hari');
    expect(output).toContain('හරි හරි');
  });

  test('Pos_Fun_0012: Convert past tense sentence', async ({ page }) => {
    const output = await translate(page, 'mama iiyee gedhara giyaa');
    expect(output).toContain('මම ඊයේ ගෙදර ගියා');
  });

  test('Pos_Fun_0013: Convert future tense sentence', async ({ page }) => {
    const output = await translate(page, 'mama heta enavaa');
    expect(output).toContain('මම හෙට එනවා');
  });

  test('Pos_Fun_0014: Convert the singular pronoun sentence', async ({ page }) => {
    const output = await translate(page, 'eyaa gedhara giyaa');
    expect(output).toContain('එයා ගෙදර ගියා');
  });

  test('Pos_Fun_0015: Convert a plural pronoun sentence', async ({ page }) => {
    const output = await translate(page, 'api gamanak yamu');
    expect(output).toContain('අපි ගමනක් යමු');
  });

  test('Pos_Fun_0016: Convert mixed Singlish + English sentence', async ({ page }) => {
    const output = await translate(page, 'mama Zoom meeting ekak attend karanavaa');
    expect(output).toBe('මම Zoom meeting එකක් attend කරනවා');
  });

  test('Pos_Fun_0017: Convert sentence with place name', async ({ page }) => {
    const output = await translate(page, 'api trip eka Kandy valata yamudha?');
    expect(output).toContain('අපි trip එක Kandy වලට යමුද?');
  });

  test('Pos_Fun_0018: Convert sentence with abbreviations', async ({ page }) => {
    const output = await translate(page, 'mata OTP eka SMS valin avaa.');
    expect(output).toBe('මට OTP එක SMS වලින් අවා.');
  });

  test('Pos_Fun_0019: Convert sentence with punctuation', async ({ page }) => {
    const output = await translate(page, 'navaththapan!');
    expect(output).toBe('නවත්තපන්!');
  });

  test('Pos_Fun_0020: Convert sentence with currency and date', async ({ page }) => {
    const output = await translate(page, 'mama Rs. 5000 gevalaa 25/12/2025 gedhara aavaa.');
    expect(output).toContain('මම Rs. 5000 ගෙවලා 25/12/2025 ගෙදර ආවා.');
  });

  test('Pos_Fun_0021: Convert multi-line input', async ({ page }) => {
    const output = await translate(page, 'mama gedhara yanavaa                  oyaa enavadha maath ekka yanna?');
    expect(output).toContain('මම ගෙදර යනවා                                            ඔයා එනවද මාත් එක්ක යන්න?');
  });

  test('Pos_Fun_0022: Convert sentences with time formats and containing places and common English words', async ({ page }) => {
    const output = await translate(page, 'mama 7.30 AM train ekee thamayi office ekata aavee');
    expect(output).toContain('මම 7.30 AM train එකේ තමයි office එකට ආවේ');
  });

  test('Pos_Fun_0023: Convert informal phrase', async ({ page }) => {
    const output = await translate(page, 'adoo kohomadha machan?');
    expect(output).toContain('අඩෝ කොහොමද මචන්?');
  });

  test('Pos_Fun_0024: Convert greeting', async ({ page }) => {
    const output = await translate(page, 'aayuboovan!');
    expect(output).toContain('ආයුබෝවන්!');
  });

  // ---------------- Negative Functional ----------------

  test('Neg_Fun_0001: Heavy typo input', async ({ page }) => {
    const output = await translate(page, 'mata Iphone ekak thiyenavaa.');
    expect(output).not.toBe('මට Iphone එකක් තියෙනවා.');
  });

  test('Neg_Fun_0002: Joined long sentence', async ({ page }) => {
    const output = await translate(page, 'maage email eka ayesha001@gmail.com');
    expect(output).not.toBe('මාගෙ email එක ayesha001@gmail.com');
  });

  test('Neg_Fun_0003: Slang-heavy input', async ({ page }) => {
    const output = await translate(page, 'mama https://www.swifttranslator.com/ use karala translate karaa');
    expect(output).toContain(' මම https://www.swifttranslator.com use කරල translate කරා');
  });

  test('Neg_Fun_0004: Shorthand input', async ({ page }) => {
    const output = await translate(page, 'mama Oppo phone ekak gaththa');
    expect(output).not.toBe('මම Oppo phone එකක් ගත්ත ');
  });

  test('Neg_Fun_0005: Simple sentence', async ({ page }) => {
    const output = await translate(page, 'maage yaluvek imesha.jpg kiyala file ekak evvaa');
    expect(output).toContain('මාගෙ යලුවෙක් imesha.jpg කියල file එකක් එව්වා');
  });

  test('Neg_Fun_0006: Excessive punctuation', async ({ page }) => {
    const output = await translate(page, 'eya Abans ekee vaeda karanavaa.');
    expect(output).toContain('එය Abans එකේ වැඩ කරනවා');
  });

  test('Neg_Fun_0007: Joined words without spaces', async ({ page }) => {
    const output = await translate(page, 'ehaa gedhara malli kasun@gmail.com kiyana email eka use karala mata message ekak dhala thibbaa');
    expect(output).toContain('එහා ගෙදර මල්ලි kasun@gmail.com කියන email එක use කරල මට message එකක් දල තිබ්බා');
  });

  test('Neg_Fun_0008: Invalid special characters', async ({ page }) => {
    const output = await translate(page, 'mee image eka png format ekata hadhanna');
    expect(output).toContain('මේ image එක png format එකට හදන්න');
  });

  test('Neg_Fun_0009: Incorrect word order', async ({ page }) => {
    const output = await translate(page, 'mama rataval gana visthara hevvaa mee site eka use karalaa https://www.google.com/searchq=ride&sca_esv=d38753b02egyLTIuMTEuMcgHnQGACAA&sclient=gws-wiz-serp');
    expect(output).toContain('මම රටවල් ගන විස්තර හෙව්වා මේ site එක use කරලා https://www.google.com/searchq=ride&sca_esv=d38753b02egyLTIuMTEuMcgHnQGACAA&sclient=gws-wiz-serp');
  });

  test('Neg_Fun_0010: Heavy spelling mistakes in input', async ({ page }) => {
    const output = await translate(page, 'akkalaa Riverstone giyaa');
    expect(output).toContain('අක්කලා Riverstone ගියා');
  });

  // ---------------- UI Test ----------------

  test('Pos_UI_0001: Real-time update', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    const inputBox = page.locator('textarea[placeholder*="Singlish"]');
    const outputBox = page.locator('.card:has(.panel-title:text("Sinhala")) .whitespace-pre-wrap');

    await inputBox.waitFor({ state: 'visible', timeout: 60000 });

    await inputBox.type('api pansal yanavaa', { delay: 100 });

    await expect(outputBox).not.toBeEmpty({ timeout: 60000 });

    const output = await outputBox.textContent();
    expect(output?.trim()).toBe('අපි පන්සල් යනවා');
  });

});
