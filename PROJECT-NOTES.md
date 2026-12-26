# Tuhfa project notes (handoff)

Written 2026-12-02 from the shared project's memory, its finished threads, and this repo's git history.
**Read this whole file before doing any work on Tuhfa.** It holds the owner's rules, every decision, what was built, and what was declined, so nothing has to be asked twice.

- Site: https://alfirdows.github.io/tuhfa/
- Repo: https://github.com/alfirdows/tuhfa (renamed from `tuhfa-` on 2026-12-08; owner said nobody had the old link, so no forwarding page. Old names `alfirdows/tuhfa-` and `fastaqim/tuhfa-` still redirect for git; old github.io Pages links do NOT redirect)
- Sister site (built the same way, different project): 99 Names of Allah, https://alfirdows.github.io/99-names-of-Allah/ , repo `alfirdows/99-names-of-Allah`.
- The full git history before 2026-10-28 was squashed into commit `2ee1259`; older details below come from project memory.

---

## 1. Who this is for and how to work with the owner

- Free, sadaqa jariya sites for memorizing Islamic texts. **Everything free forever.** Only free resources or one-time purchases, never subscriptions.
- The owner is not technical and uses **only an iPhone (Safari)**. Give phone-only, simple steps. Test with Playwright's iPhone device profile (it catches overflow that a plain 390px test misses).
- Users are men and women, many **older people who never play video games**: every feature must be very simple, explained, with one spot to look at, slow by default, plain words (no gamer jargon), a short first-time guide.
- Replies: very short, simple, direct. **Show (pictures, before/after images, cards) rather than describe.** One question at a time, one recommendation.
- **Full design authority (2026-12-01):** for design, spacing, font and polish, do not ask for approval. Act as a top senior designer, pick the best free option, publish, then show before/after pictures.
- **Still ask first for:** anything legal or risky, religious content or wording, removing a feature, and big NEW features (plan first, build when the owner says go; any clear yes counts, don't ask twice).
- **Queue rule:** the owner sends many asks at once. Keep a queue, do one build at a time, say what is queued.
- **Settings steps rule:** when the owner must change a setting (e.g. Allowed domains), give the exact text to paste in one code block, one item per line, plus numbered taps. Always give ONE complete list that replaces the whole box.
- Resolve a thread as soon as its work is finished.
- **Hard safety rule (2026-10-28):** for anything that could get the owner in trouble (copying, licences, credit, copyright, privacy, legal), warn them and refuse the risky part **even if they say yes without reading** ("don't listen to me in this case"). Do a safe version and say why.

## 2. Absolute content rules (all sites, all languages)

- **No drawn, AI-made or cartoon humans or animals** (characters, avatars, icons). Use objects: lantern, 8-point star, rosette, arch, lamp, book, orb.
- **No women** in images, video or voice.
- **Male voice only**, natural and human-sounding, in every language. **Never the phone's built-in voices** (speechSynthesis) for any language.
- **No music or instruments.** Short simple sound taps only (e.g. the game coin "plip").
- **No six-pointed star / hexagram** anywhere (icons, seals, ornaments, game, certificate). Use the 8-point Islamic star, rosette, arabesque, lantern.
- **No religious symbols** of any kind: crescent, praying hands, amulets, evil eye, other faiths' symbols. No Quran marks (۞ etc.) in non-Quran text.
- **Religious content must be quoted from named scholars, never Claude's own words.** Qur'an with Quran.com links; hadith sahih or hasan only, with sunnah.com links. If a source can't be reached, say so instead of writing it.
- Game questions and previews must use the poem's exact text, never made-up lines.
- **Neutral wording (2026-11-01):** no masculine or feminine lines about the learner (use اكتمل… / تمّ… / ممتاز, not أحسنت / أتممت / أكملت). Standard imperatives (اضغط، راجع) are fine. No Bismillah / استعن بالله pop-ups (the matn's own basmala stays).
- **Originality rule:** every design, label, icon, name and feature wording is made for these sites. Never copy another app's code, labels, name, logo, artwork or distinctive look. Warn the owner whenever a request gets close to copying. Use own Islamic/classical wording (e.g. خطأ / سقط / زيادة, مراجعة التسميع).
- **Copyright rule (owner, 2026-12-24, overrides older decisions):** nothing owned by someone else goes on the site unless it is clearly public domain, clearly free-licensed for this use, or there is written permission. No reciter recordings without permission, no scanned/shared PDFs, no quotes from books still in copyright (name the book and page and link to it instead). Every font, library and voice is listed in `CREDITS.txt`; add to it whenever something is added.
- **Credits:** one quiet line in Settings only, never on study screens.
- **No personal info** on the study site, except the optional account (section 10). Progress and recordings stay on the device until the learner deletes them.

## 3. Standing build rules

- **Shared-features rule:** every feature, fix or style change goes to BOTH Tuhfa and 99 Names (and every future site), in every language, without being asked twice. All text lives in the translation tables; new languages = add a block + a `data-lg` button. (If Tuhfa now lives in its own project, tell the owner when a change should also go to 99 Names.)
- **Tidy, don't remove:** reorganize buttons; never remove a button or feature unless the owner explicitly asks.
- **Bump the offline cache on every change:** `sw.js` `CACHE` (now `tuhfa-v80`), and `run.js?v=N` in index.html whenever run.js changes (now v=7). sw.js fetches navigations with `cache:"no-cache"` so phones update quickly. Tell the owner to fully close and reopen the site.
- Deploy: GitHub Pages from `main`, root. `.nojekyll` present. Previous threads pushed to `main` directly (rebase first). From the cloud: push via the repo's remote URL (`fastaqim/tuhfa-` worked before the rename) (the `alfirdows/*` URL is refused by the proxy); github.io itself is not reachable from the cloud, so ask the owner to check on the iPhone.
- **Visitor count:** GoatCounter (account set in `GOAT` in index.html), private, nothing shown to visitors. Automated visits never count (`navigator.webdriver`, headless/playwright/bot user agents, localhost/file). Private Visits panel in Settings, unlocked per device by an owner hash link (see code). Needs "Allow adding visitor counts" ticked in GoatCounter.
- **LICENSE:** all rights reserved (commit `8521e54`), shared publicly only so the site runs.

## 4. House style ("previous rules": Tuhfa is the reference site)

- One self-contained `index.html` (data inline), `run.js` (game), `sw.js`, `manifest.webmanifest`, icons, sitemap/robots, CSP meta, SEO + schema.org meta, PWA offline.
- Arabic/English, default from browser language; **both عربي and English always visible** in the header, current one highlighted.
- **Header (live 2026-11-11):** menu button (start side) + centred book name (subtitle: al-Jamzuri) + compact ع|EN switch (end side). Learner name only in Settings. Menu drawer: language, Settings, Progress, dark mode. On phones the book name is centred on its own line.
- **Fonts (self-hosted, OFL):** Arabic interface = IBM Plex Sans Arabic. Poem verses, Quran, hadith = Scheherazade New (closest to the printed book). Amiri for gold Arabic titles/kickers (Plex joins looked "cut"). **Never letter-spacing on Arabic text** (it breaks letter joins).
- Look: modern minimal, mostly white / light grey (limestone pages), one soft green accent, cards 1px border + 16px radius + soft shadow, pill buttons 44px, six equal tabs with icon over label and thin underline.
- **Calm spacing (2026-12-02):** shared CSS block "Calm spacing (2026-12-02)" at the end of the style: 22px phone margins, bigger gaps, hero facts 2×2 on phones, no Arabic letter-spacing.
- **Compact bars (2026-11-01):** on phones ≤600px the poem reading tools and the bottom play bar each stay ONE row; the rest is behind ⋯ More (nothing removed). Title shortens to "Tuḥfat al-Aṭfāl" on phones ≤430px; play bar shows verse + full reciter name on one line.
- Dark mode: Settings → Appearance (Like my phone / Light / Dark); every dark `@media` block has a `[data-theme=dark]` twin.

## 5. What Tuhfa has (features and how they work)

Sections: Home, Poem (read), Memorize, Games (Practice), Quiz, Progress, Settings.

**Poem / read:** all 61 verses with tashkeel; tap a word for its meaning; English translation and transliteration; footer note that meanings follow the classical commentaries incl. the author's *Fatḥ al-Aqfāl*, to review with a teacher. Print / Save as PDF works on iPhone.

**Audio (Shaykh Saʿd al-Ghāmidī recording, `audio/ghamdi.mp3`, map `GHAMDI`):**
- Play/Pause + square Stop; Stop keeps the verse so Play restarts it.
- Play starts from the page/verse on screen, not verse 1; after a pause it continues unless you moved page.
- The Shaykh's spoken chapter titles (`GHAMDI.heads`) play before a chapter's first verse; timings re-done with faster-whisper (no title before الخاتمة).
- Repeat, Speed, Keep going (تابع), Your turn (دورك: pause about one verse long after each play), Loop chapter (كرّر الباب).
- Only one sound at a time across the whole site.
- English audio is OFF (`EN_AUDIO=false`) until pre-made MP3s with a natural man's voice exist.

**Memorize / Recite (hands-free, own design):**
- One mode: words said while hidden = memorized (green), shown or peeked = read (blue), red = mistake. Peek button, hint lamp (first letters).
- Mic starts ONLY when a mic button is tapped. On iPhone, voice recording is not run during speech recognition.
- Slim top row: [Recite from any verse] [Start · range / Continue]. The mic finds your place in the whole poem (unique match of up to 8 heard words) and carries on into the next chapters. Chapter titles are optional; said aloud they turn green with a tick, never a mistake.
- Follow rules (2026-11-08): follow to another verse only after the reader reads it 3 separate times; words the current verse also has never cause a jump; jumps show "ارجع إلى حيث كنت". Scroll slowly, always keep the previous verse visible, never a blank screen. Each half-verse on one line (font shrinks for that half only).
- Accuracy: wrong word = soft beep + shake, 3rd try marks it and moves on; kind matching (letter groups folded, و/ف/ب/ك/ل/ال stripped, split/merged words, cut words like كررنه→كرر), catch-up for continuous reading, watchdog restarts recognition. Live "heard" pill shows the last words heard; after 8s of nothing, help (enable Dictation, allow mic in Safari, open in Safari). Pauses after 30s of silence.
- Controls: floating dock (show/hide words, big mic, Review, Stop), 3 small round helpers (word back, skip word, this verse again). Tools sheet (⋯) holds everything else.
- Mistakes review: one card at a time, expected vs heard, types خطأ/سقط/زيادة, delete a mistake, past history, play own recording, "سمّع أخطاءك". End of chapter: "Continue to next chapter" or "Done". Results show "From memory %" and a Quick check (3 questions).
- No "Strict" mode (mishearings would mark correct words wrong).

**Games (Practice):** Race of the Memorizers / سباق الحُفّاظ (shared `run.js`, identical on all sites: 3 lanes, tap sides/swipe, no on-screen arrow buttons, coins, answer gates with the next word of a verse, hearts, shop with player shapes and path styles, 8 calm levels, soft water-drop coin sound is the only sound, toggle in game menu, slow by default). Also Word drop, Flash cards, Quick choice, Build the line, Find the pair. Coins come from points (`addXP`).

**Quiz:** includes "Missing word" (one word of a half-verse; choices from other verses).

**Progress and study extras:** points/levels, streak, weak-spots heat grid (مواضع الضعف), Memory path (one stone per chapter), 9 Honors (milestones; icons lantern, book, 8-point star, rosette, arch, lamp), weekly goal (easy/medium/fast/custom/one chapter; weeks start Sunday) and weekly summary, Today's plan (ورد اليوم: new + near + far review), daily reminder via static Calendar `.ics` files in `remind/` (no push, no server).

**Certificate:** شهادة إتمام التدريب / Certificate of Practice Completion, formal landscape A4, gold border, corner medallions, lantern, site QR code, date; one language = page language; "not an ijāzah" note; no stars at all.

**Deleting:** nothing is removed at once. Recordings/mistakes/learners go to "Recently deleted" for 24 hours with Undo; multi-select delete; recording delete keeps tap-again confirm. Recordings never auto-expire.

**Storage keys:** `tuhfa2.p` (per-learner data via `ps`), `tuhfa2.settings`; recordings in IndexedDB.

## 6. Decisions and declined ideas (don't re-propose unless the owner asks)

- **Harakat checking:** tested open whisper models on the correct Ghāmidī recitation; only about a third of words matched and it turned words into Quran words. NOT shipped. "Listen and compare" was offered and declined. Free iPhone recognition gives words without harakat, so the site checks words only.
- **flashy hero/animations:** owner dropped all of it (2026-10-28).
- **Bright, colourful game look / tiles / lantern player / on-screen arrows:** rejected; calm redesign kept.
- **Ideas skipped:** leaderboard (needs accounts), video lesson links (can't verify teachers), AI explanations (scholars only).
- **Native app:** not worth it ($99/yr, needs a Mac).
- **Voices:** never clone a famous person or reciter (a request to clone a well-known reciter was declined); never the owner's own voice; ElevenLabs audio is not used as a clone prompt. Accepted direction for any computer voice: free/open model (Chatterbox MIT, F5-TTS, XTTS non-commercial) with a free male reference voice (CC BY/CC0), names read in waqf, sun letters assimilated, clean cuts. Ayahs: real reciter only.
- **Strict recite mode, auto-starting mic:** removed at the owner's request.
- **Link between Tuhfa and 99 Names:** owner said keep it.

## 7. Sources and licences

- Text: متن تحفة الأطفال والغلمان في تجويد القرآن, Sulaymān al-Jamzūrī (public domain).
- Recitation: Shaykh Saʿd al-Ghāmidī, `audio/ghamdi.mp3`. Taken off 2026-12-24, put back 2026-12-25: the owner states it is used with permission (no written copy on file).
- Fonts (all SIL OFL, self-hosted in `fonts/` with licence texts): IBM Plex Sans Arabic and Scheherazade New (official unmodified files; do not subset them, their names are reserved for the originals), Amiri.
- Visitor count: GoatCounter (free).
- Tap-to-hear Quran ayahs (sister site): Ibrahim Al-Akhdar (Hafs), qurancomplex.gov.sa; don't use Quran.com word-by-word audio.
- Cloud "Allowed domains" list used before: `huggingface.co *.huggingface.co hf.co *.hf.co shamela.ws *.shamela.ws dorar.net *.dorar.net qurancomplex.gov.sa *.qurancomplex.gov.sa everyayah.com *.everyayah.com quran.com *.quran.com *.qurancdn.com` (+ `apps.apple.com` was suggested once).

## 8. Open and suggested items

Open (needs a check or the owner):
1. **Honors uses a crescent icon** (`id:"d3", ic:"crescent"`). This breaks the no-religious-symbols rule; replace it (e.g. lamp or arch).
2. CLOSED 2026-12-25: the owner states the Ghāmidī recording is used with permission. Worth keeping a written copy.
3. **Word meanings / English translation / transliteration source:** the site says they follow the classical commentaries. Under the sourcing rule they should be quotes from named scholars; check how they were written and label or replace if they are Claude's own wording.
4. English audio stays off until natural male MP3s exist.
5. The 2026-12-02 design pass (calm spacing, Arabic joins, roomier Recite) is live; the owner still had to check it on the iPhone.

Suggested (owner has NOT asked; label as suggested and wait for a yes):
- **Backup / restore file** (99 Names has it; Tuhfa doesn't) so progress can move between phones. Note: deleting the Home Screen app deletes its progress.
- A teacher/student portal like 99 Names' `/teacher/` was planned for Tuhfa "after 99 Names is finished" (accounts allowed ONLY in the portal; fairness, privacy, never delete students, hide instead; sisters' and brothers' classes separate with matching Arabic wording). Not started.

## 9. Sister site (99 Names) for reference only

Same house style and shared code (run.js, recite engine, audio controls AUP, certificate, Recently deleted, calm spacing). 99-Names-only items (its PDF, al-Sa'di meanings, Chatterbox voice, teacher portal on Supabase, review-plan PDF) stay in the 99 Names project.

## 10. Optional account (Firebase, since 2026-12-26)

- Strictly opt-in. The site works fully without it, and nothing contacts Google until someone opens an account. Free Spark plan, no card.
- One Firebase project serves Tuhfa and 99 Names. Each site has its own sign-in on the phone and its own Firestore collection (`tuhfa_sync`, `asma_sync`), one document per person: `data`, `rev`, `at`.
- `cloud.js` (talks to Firebase) is IDENTICAL in both repos, like run.js: change both and bump `cloud.js?v=N`. `account.js` holds the screens. The three public values in `CFG` at the top come from the Firebase console; while they are empty the account doors stay hidden.
- `firestore.rules` is what must be published in the console (own document only, fixed fields, size limit). It is the only thing protecting the data, so test any change with the Firestore emulator.
- Google sign-in is a full-page trip to Google and back with scope `openid email`, so Google never sends a name or photo. The two site addresses must be listed as redirect URIs on the "Web client (auto created by Google Service)". Don't switch to Firebase's pop-up or redirect: the first asks for the profile, the second fails in iPhone Safari outside Firebase Hosting.
- "Delete my account" asks for the password (or Google) again, then erases both sites' copies and the account.
- `vendor/firebase-13.5.1.js` is built from the official npm package (Apache 2.0); the exact parts are listed at the top of cloud.js.
- No "forgot password" screen yet (suggested).
