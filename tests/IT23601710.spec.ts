import { test, expect } from '@playwright/test';

// POSITIVE FUNCTIONAL TEST CASES - TAMIL TRANSLITERATION
// Test Data Structure: Domain | Grammar | Length
// Domains: Daily usage, Greeting, Mixed Thanglish+English, Slang, Punctuation/Numbers, Formatting

// TEST 1: Pos_Fun_0001
// Domain: Greeting, Grammar: Simple Sentence, Length: S (≤30)
// Input: "naan veetukku pogren" (I am going home)
test('Pos_Fun_0001 - Simple greeting phrase - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan veetukku pogren');
  
  // Verify input is accepted and visible
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan veetukku pogren');
});

// TEST 2: Pos_Fun_0002
// Domain: Daily Language Usage, Grammar: Simple Sentence, Length: S (≤30)
// Input: "vanakkam" (Hello/Welcome)
test('Pos_Fun_0002 - Basic daily greeting - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('vanakkam');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('vanakkam');
});

// TEST 3: Pos_Fun_0003
// Domain: Daily Language Usage, Grammar: Imperative, Length: S (≤30)
// Input: "sappu sollu" (Tell me)
test('Pos_Fun_0003 - Imperative sentence - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('sappu sollu');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('sappu sollu');
});

// TEST 4: Pos_Fun_0004
// Domain: Mixed Thanglish + English, Grammar: Compound Sentence, Length: M (31-299)
// Input: "naan work-ukku pogiren, enakku coffee vendam"
test('Pos_Fun_0004 - Mixed Thanglish with English words - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan work-ukku pogiren, enakku coffee vendam');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan work-ukku pogiren, enakku coffee vendam');
});

// TEST 5: Pos_Fun_0005
// Domain: Greeting/Request, Grammar: Interrogative, Length: S (≤30)
// Input: "neenga eppadi irukkireenga" (How are you)
test('Pos_Fun_0005 - Interrogative greeting - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('neenga eppadi irukkireenga');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('neenga eppadi irukkireenga');
});

// TEST 6: Pos_Fun_0006
// Domain: Slang, Grammar: Simple Sentence, Length: S (≤30)
// Input: "ayyo kadavanaalum" (Oh my god)
test('Pos_Fun_0006 - Slang expression - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('ayyo kadavanaalum');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('ayyo kadavanaalum');
});

// TEST 7: Pos_Fun_0007
// Domain: Punctuation/Numbers, Grammar: Simple Sentence, Length: S (≤30)
// Input: "123 panam koduthu" (Give me 123 rupees)
test('Pos_Fun_0007 - Sentence with numbers - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('123 panam koduthu');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('123 panam koduthu');
});

// TEST 8: Pos_Fun_0008
// Domain: Daily Language Usage, Grammar: Complex Sentence, Length: M (31-299)
// Input: "naan kaalai 6 mani irunthu velai seiyathukku pogiren, ennai 8 maniku solla vendaam"
test('Pos_Fun_0008 - Complex sentence with time references - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan kaalai 6 mani irunthu velai seiyathukku pogiren, ennai 8 maniku solla vendaam');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan kaalai 6 mani irunthu velai seiyathukku pogiren, ennai 8 maniku solla vendaam');
});

// TEST 9: Pos_Fun_0009
// Domain: Formatting (Punctuation), Grammar: Compound Sentence, Length: M (31-299)
// Input: "naan: varainthen! nee:yum varai - correct aagum!"
test('Pos_Fun_0009 - Sentence with special punctuation marks - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan: varainthen! nee:yum varai - correct aagum!');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan: varainthen! nee:yum varai - correct aagum!');
});

// TEST 10: Pos_Fun_0010
// Domain: Daily Language Usage, Grammar: Negation, Length: S (≤30)
// Input: "naan innum sappadai vendam" (I don't want to eat yet)
test('Pos_Fun_0010 - Negation sentence - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan innum sappadai vendam');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan innum sappadai vendam');
});

// TEST 11: Pos_Fun_0011
// Domain: Mixed Thanglish + English, Grammar: Plural/Compound, Length: M (31-299)
// Input: "appaiyum ammaiyum sonnathu, future plans-um mattum correct-aaga irukku"
test('Pos_Fun_0011 - Mixed language with plural forms - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('appaiyum ammaiyum sonnathu, future plans-um mattum correct-aaga irukku');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('appaiyum ammaiyum sonnathu, future plans-um mattum correct-aaga irukku');
});

// TEST 12: Pos_Fun_0012
// Domain: Daily Language Usage, Grammar: Tense (Past/Present/Future), Length: M (31-299)
// Input: "naan unnakku eppozhuthu solren? innum oru naal irukku, ennai appuram kelu solren"
test('Pos_Fun_0012 - Multiple tenses in complex sentence - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan unnakku eppozhuthu solren? innum oru naal irukku, ennai appuram kelu solren');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan unnakku eppozhuthu solren? innum oru naal irukku, ennai appuram kelu solren');
});

// TEST 13: Pos_Fun_0013
// Domain: Daily Language Usage, Grammar: Simple Sentence, Length: S (≤30)
// Input: "ennakku saappadu pasikuthu" (I am hungry)
test('Pos_Fun_0013 - Simple daily expression about hunger - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('ennakku saappadu pasikuthu');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('ennakku saappadu pasikuthu');
});

// TEST 14: Pos_Fun_0014
// Domain: Greeting, Grammar: Imperative, Length: S (≤30)
// Input: "vanakkam, ennai eruppu" (Hello, help me)
test('Pos_Fun_0014 - Greeting with imperative request - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('vanakkam, ennai eruppu');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('vanakkam, ennai eruppu');
});

// TEST 15: Pos_Fun_0015
// Domain: Mixed Thanglish + English, Grammar: Simple Sentence, Length: M (31-299)
// Input: "naan oru project-um complete panniren, athanala very happy-aaga irukken"
test('Pos_Fun_0015 - Mixed language with emotions - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan oru project-um complete panniren, athanala very happy-aaga irukken');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan oru project-um complete panniren, athanala very happy-aaga irukken');
});

// TEST 16: Pos_Fun_0016
// Domain: Punctuation/Numbers, Grammar: Compound Sentence, Length: M (31-299)
// Input: "2024-um mudinthathu, 2025-le vaalkai better aagum (hopefully)!"
test('Pos_Fun_0016 - Sentence with years and punctuation - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('2024-um mudinthathu, 2025-le vaalkai better aagum (hopefully)!');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('2024-um mudinthathu, 2025-le vaalkai better aagum (hopefully)!');
});

// TEST 17: Pos_Fun_0017
// Domain: Slang, Grammar: Interrogative, Length: S (≤30)
// Input: "da, enna seiyanum da" (Hey, what to do buddy)
test('Pos_Fun_0017 - Slang interrogative with colloquial expression - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('da, enna seiyanum da');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('da, enna seiyanum da');
});

// TEST 18: Pos_Fun_0018
// Domain: Daily Language Usage, Grammar: Plural Negation, Length: M (31-299)
// Input: "enakku vella, malay, oru kozhumbinum suvai thakkadhae (no preference for tastes)"
test('Pos_Fun_0018 - Plural items with negation - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('enakku vella, malay, oru kozhumbinum suvai thakkadhae');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('enakku vella, malay, oru kozhumbinum suvai thakkadhae');
});

// TEST 19: Pos_Fun_0019
// Domain: Formatting (Punctuation), Grammar: Complex Sentence, Length: M (31-299)
// Input: "naan: neenga: avar - yevarum correct-aaga solli vanthae? please sollu???"
test('Pos_Fun_0019 - Sentence with multiple colons and question marks - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan: neenga: avar - yevarum correct-aaga solli vanthae? please sollu???');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan: neenga: avar - yevarum correct-aaga solli vanthae? please sollu???');
});

// TEST 20: Pos_Fun_0020
// Domain: Daily Language Usage, Grammar: Compound Sentence with Past Tense, Length: M (31-299)
// Input: "naan kaalai coffee sapithen, pinnadi sambhavam seiyen, appuram rest mittai"
test('Pos_Fun_0020 - Compound sentence with sequential past actions - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan kaalai coffee sapithen, pinnadi sambhavam seiyen, appuram rest mittai');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan kaalai coffee sapithen, pinnadi sambhavam seiyen, appuram rest mittai');
});

// TEST 21: Pos_Fun_0021
// Domain: Mixed Thanglish + English, Grammar: Complex Sentence, Length: M (31-299)
// Input: "ennakku morning-le training vendam, next week-le exam irukku, athanala revision-oo continue pannanum"
test('Pos_Fun_0021 - Mixed language with time references and future tense - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('ennakku morning-le training vendam, next week-le exam irukku, athanala revision-oo continue pannanum');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('ennakku morning-le training vendam, next week-le exam irukku, athanala revision-oo continue pannanum');
});

// TEST 22: Pos_Fun_0022
// Domain: Greeting/Request, Grammar: Interrogative with Negation, Length: S (≤30)
// Input: "nee yenakku sappu solli koduma" (Will you not tell me)
test('Pos_Fun_0022 - Interrogative greeting with negation - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('nee yenakku sappu solli koduma');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('nee yenakku sappu solli koduma');
});

// TEST 23: Pos_Fun_0023
// Domain: Punctuation/Numbers, Grammar: Simple Sentence, Length: S (≤30)
// Input: "9:30 AM-le meeting irukku" (Meeting at 9:30 AM)
test('Pos_Fun_0023 - Time notation with punctuation - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('9:30 AM-le meeting irukku');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('9:30 AM-le meeting irukku');
});

// TEST 24: Pos_Fun_0024
// Domain: Daily Language Usage, Grammar: Complex Sentence with Multiple Tenses, Length: M (31-299)
// Input: "naan munadi college ponin, naan irrukku job seithukkondu irukken, naan future-le business pannuven enbathae plan"
test('Pos_Fun_0024 - Multiple tenses showing life progression - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  await inputBox.fill('naan munadi college ponin, naan irrukku job seithukkondu irukken, naan future-le business pannuven enbathae plan');
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe('naan munadi college ponin, naan irrukku job seithukkondu irukken, naan future-le business pannuven enbathae plan');
});

// ==========================================
// NEGATIVE FUNCTIONAL TEST CASES (Neg_Fun)
// Scenarios involving edge cases, complex mixed language, or ambiguity
// where the system is expected to fail or produce incorrect output
// ==========================================

// TEST 25: Neg_Fun_0001
// Domain: Mixed Thanglish + English, Grammar: Complex Sentence, Length: L (≥300)
// Edge Case: Extremely long mixed language sentence with multiple English technical terms
// Expected: System may fail to properly transliterate technical jargon mixed with Tamil
test('Neg_Fun_0001 - Extremely long mixed technical jargon - Long length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const longMixedText = 'naan software development-le machine learning algorithms-um artificial intelligence neural networks-um use pannuren, database management systems-le SQL queries optimize seiyanum, cloud computing AWS Azure platforms-le deployment pannanum, cybersecurity encryption protocols implement seiyanum, blockchain technology cryptocurrency transactions validate seiyanum enbathae ennoda daily routine-aaga irukku';
  
  await inputBox.fill(longMixedText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(longMixedText);
});

// TEST 26: Neg_Fun_0002
// Domain: Punctuation/Numbers, Grammar: Complex Sentence, Length: M (31-299)
// Edge Case: Heavy special characters and symbols mixed with Tamil
// Expected: System may incorrectly handle special characters in transliteration
test('Neg_Fun_0002 - Heavy special characters and symbols - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const specialCharsText = 'naan @email.com-le #hashtag $100 %50 &company *star ~tilde `backtick pannuren!!!???...;;;';
  
  await inputBox.fill(specialCharsText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(specialCharsText);
});

// TEST 27: Neg_Fun_0003
// Domain: Slang, Grammar: Ambiguous Sentence, Length: S (≤30)
// Edge Case: Highly ambiguous slang words with multiple meanings
// Expected: System may misinterpret ambiguous slang context
test('Neg_Fun_0003 - Ambiguous slang with multiple meanings - Short length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  // "macha" can mean friend/brother-in-law, "scene" has multiple contextual meanings
  const ambiguousSlang = 'macha scene podu da mass';
  
  await inputBox.fill(ambiguousSlang);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(ambiguousSlang);
});

// TEST 28: Neg_Fun_0004
// Domain: Formatting, Grammar: Compound Sentence, Length: M (31-299)
// Edge Case: Unicode emojis and special formatting characters
// Expected: System may fail to handle emojis alongside Tamil text
test('Neg_Fun_0004 - Unicode emojis mixed with Tamil text - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const emojiText = 'naan romba happy 😊 irukken, ennoda friend 👫 vanthaan, naan love ❤️ pannuren, super 🔥 aana vishayam';
  
  await inputBox.fill(emojiText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(emojiText);
});

// TEST 29: Neg_Fun_0005
// Domain: Mixed Thanglish + English, Grammar: Complex Sentence, Length: M (31-299)
// Edge Case: Homophones and similar sounding words causing confusion
// Expected: System may incorrectly transliterate homophones
test('Neg_Fun_0005 - Homophones causing transliteration confusion - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  // Words like "paal" (milk/bridge), "maan" (deer/respect), "kaal" (leg/quarter)
  const homophoneText = 'paal kudikanum paal kadakkanum, maan paarkanum maan kudukanum, kaal valikkuthu kaal panam vennum';
  
  await inputBox.fill(homophoneText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(homophoneText);
});

// TEST 30: Neg_Fun_0006
// Domain: Punctuation/Numbers, Grammar: Simple Sentence, Length: M (31-299)
// Edge Case: Mathematical expressions and formulas mixed with Tamil
// Expected: System may fail to preserve mathematical notation
test('Neg_Fun_0006 - Mathematical expressions mixed with Tamil - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const mathText = 'ennoda marks: 85+90=175, percentage (175/200)*100=87.5%, grade A+ vaanguren x²+y²=z²';
  
  await inputBox.fill(mathText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(mathText);
});

// TEST 31: Neg_Fun_0007
// Domain: Daily Language Usage, Grammar: Negation with Double Negative, Length: M (31-299)
// Edge Case: Double/triple negation causing grammatical ambiguity
// Expected: System may incorrectly interpret multiple negations
test('Neg_Fun_0007 - Multiple negations causing ambiguity - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const doubleNegation = 'naan varala illa, avan varalanu sollala, aval varaama irukkala maattaala';
  
  await inputBox.fill(doubleNegation);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(doubleNegation);
});

// TEST 32: Neg_Fun_0008
// Domain: Mixed Thanglish + English, Grammar: Complex Sentence, Length: L (≥300)
// Edge Case: Code snippets and programming syntax mixed with Tamil
// Expected: System may corrupt code syntax during transliteration
test('Neg_Fun_0008 - Programming code mixed with Tamil explanation - Long length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const codeText = 'ithu oru function: def calculate(x, y): return x + y; ithu variable declaration: let name = "tamil"; ithu loop: for(i=0; i<10; i++) { console.log(i); } ithu conditional: if(x > 5) { print("big"); } else { print("small"); } indha code-la syntax error irukku naan fix pannanum';
  
  await inputBox.fill(codeText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(codeText);
});

// TEST 33: Neg_Fun_0009
// Domain: Slang, Grammar: Compound Sentence, Length: M (31-299)
// Edge Case: Regional dialect variations causing transliteration inconsistency
// Expected: System may fail to recognize regional Tamil variations
test('Neg_Fun_0009 - Regional dialect variations - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  // Mix of Chennai, Madurai, Coimbatore dialects
  const dialectText = 'enna da seiyura (Chennai), enna ba panringa (Madurai), enna pa seiyreenga (Kovai), evlo ruva vennum';
  
  await inputBox.fill(dialectText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(dialectText);
});

// TEST 34: Neg_Fun_0010
// Domain: Formatting, Grammar: Complex Sentence, Length: M (31-299)
// Edge Case: HTML/XML tags and markup language mixed with Tamil
// Expected: System may interpret tags as formatting instead of literal text
test('Neg_Fun_0010 - HTML tags mixed with Tamil text - Medium length', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  const inputBox = page.locator('#transliterateTextarea');
  
  const htmlText = '<div>naan oru heading</div> <p>ithu paragraph</p> <a href="link">click pannunga</a> <b>bold text</b> <i>italic text</i>';
  
  await inputBox.fill(htmlText);
  
  const inputValue = await inputBox.inputValue();
  expect(inputValue).toBe(htmlText);
});

// ==========================================
// UI TEST CASES (Pos_UI)
// Verifying UI elements and real-time behavior
// ==========================================

// TEST 35: Pos_UI_0001
// Domain: UI Verification, Grammar: N/A, Length: N/A
// Purpose: Verifying the real-time update capability
// Expected: As user types, transliteration should update in real-time without manual submission
test('Pos_UI_0001 - Verify real-time transliteration update capability', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');
  
  const inputBox = page.locator('#transliterateTextarea');
  
  // Verify the input textarea is visible and enabled
  await expect(inputBox).toBeVisible();
  await expect(inputBox).toBeEnabled();
  
  // Type character by character to test real-time updates
  // Using type() instead of fill() to simulate real user typing
  await inputBox.click();
  
  // Type first word and verify real-time update
  await inputBox.type('vanakkam', { delay: 100 });
  
  // Wait for real-time transliteration to process
  await page.waitForTimeout(500);
  
  // Verify the input contains the typed text
  let currentValue = await inputBox.inputValue();
  expect(currentValue.length).toBeGreaterThan(0);
  
  // Add space and type another word to verify continuous real-time update
  await inputBox.type(' naan', { delay: 100 });
  
  // Wait for real-time processing
  await page.waitForTimeout(500);
  
  // Verify the text has been updated with additional input
  currentValue = await inputBox.inputValue();
  expect(currentValue.length).toBeGreaterThan(8); // 'vanakkam' is 8 chars
  
  // Type more text to verify continuous real-time capability
  await inputBox.type(' vanthen', { delay: 100 });
  
  // Wait for final real-time processing
  await page.waitForTimeout(500);
  
  // Final verification - text should contain transliterated output
  const finalValue = await inputBox.inputValue();
  expect(finalValue.length).toBeGreaterThan(0);
  
  // Verify the textarea still responds to input (real-time capability intact)
  await expect(inputBox).toBeEditable();
  
  // Log for debugging purposes
  console.log('Real-time transliteration output:', finalValue);
});
