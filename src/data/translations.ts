import type { LanguageCode } from "../i18n/languages";
import type { StationTranslation } from "./stations";

/**
 * Per-station, per-language text overrides.
 *
 * For the "nursery" station: `name`, `heroTagline`, and `sectionHeadings`
 * are REAL — extracted directly from the factory's own live site
 * (tea-tourism-guide.netlify.app) on 2026-08-19 by switching its language
 * picker. `sectionBodies` (the long paragraphs) were NOT on that site in
 * any language but English, so they're machine-translated (Claude,
 * 2026-08-18/19) — not reviewed by a native speaker or the factory.
 *
 * For the 5 unverified manufacturing-process stations (withering, rolling,
 * fermentation, drying, packing — see stations.ts): all text is
 * machine-translated generic Ceylon tea-process copy — deliberate
 * supplementary content, same caveat as the English original
 * (`verified: false`).
 *
 * The "plucking", "sorting", and "handmade-factory" stations' English text
 * became real on 2026-08-31 (sourced from on-site video dialogue
 * transcripts — see stations.ts), and "artisanal-tea-grades" (already real
 * since 2026-08-28) was substantially expanded the same day. The new
 * "pruning" and "polytunnel" stations' English text is likewise real,
 * sourced the same way on 2026-09-01. All of these per-language
 * `description`/`keyPoints` strings are still plain machine translations of
 * that text, not reviewed by a native speaker, same caveat as above.
 *
 * Don't treat any of this as print-ready for real visitors until a native
 * speaker has checked it — especially Sinhala/Tamil/Arabic/Chinese/Japanese,
 * and especially the technical nursery vocabulary (pH ranges, product names,
 * measurements).
 *
 * On 2026-09-02, the five densest, most content-heavy stations —
 * "artisanal-tea-grades", "handmade-factory", "tea-center", "packing", and
 * "sorting" — were rewritten in all 10 languages to break up the very long,
 * dash-and-semicolon-heavy sentences that mirrored the English source's
 * transcript-style syntax, which read as stiff/machine-translated even where
 * individual word choices were correct. Rewritten into shorter, more natural
 * sentences with the same facts, same fields, same structure — no content
 * was added, removed, or changed, only how it's phrased. This was scoped
 * deliberately to these five stations (the longest, most transcript-derived
 * prose in the file) rather than every string, to avoid touching text that
 * already read fine and risking introducing new errors. The rest of the
 * file still carries the same not-native-reviewed caveat as above.
 *
 * On 2026-09-09, the same treatment was extended to the next five densest
 * stations — "introduction", "cinnamon", "ginger-turmeric", "coconut-field",
 * and "jaggery-palm" — but scoped more narrowly than the first pass: only
 * each station's single longest, most narrative paragraph (the "About the
 * X" body — for "introduction", its one section body) was rewritten in all
 * 10 languages, since that's where the dash/semicolon-heavy transcript
 * mirroring concentrates. Shorter list-style text (characteristics bullets,
 * tool descriptions, item bodies) was left untouched, both because it
 * already reads as plain short sentences and to keep the change verifiable
 * within one pass. Same method as before: shorter natural sentences, same
 * facts/numbers/structure, nothing added or removed. Still not
 * native-speaker-reviewed. Further stations can get the same treatment on
 * request, working through the density ranking one batch at a time.
 *
 * "unique-fruits" was upgraded from a generic placeholder to `verified: true`
 * on 2026-09-03, sourced from the factory's own dragon fruit microsite
 * (dragon-fruit-atf.netlify.app), and translated into all 10 languages
 * through three different shapes the same day as stations.ts evolved:
 * simple description/keyPoints, then a single rich station with sequential
 * sections, and finally the current `fruits` gallery shape — an intro
 * section plus `fruitNames`/`fruitSectionHeadings`/`fruitSectionBodies`/
 * `fruitItemHeadings`/`fruitItemBodies`, each indexed [fruitIndex][...] to
 * match `StationTranslation`'s new fruit-gallery fields. See stations.ts
 * for the full reasoning.
 *
 * A second fruit, pineapple, was added to the gallery on 2026-09-03 and
 * translated the same way, appending index 1 to fruitNames/
 * fruitSectionHeadings/fruitSectionBodies/fruitItemHeadings/fruitItemBodies.
 * Pineapple's fourth section (a real tea product, unlike dragon fruit)
 * introduced `fruitItemTags`, indexed [fruitIndex][sectionIndex][itemIndex]
 * the same way, for that section's product tags line.
 *
 * A third fruit, Ceylon Olive (Weralu), was added to the gallery on
 * 2026-09-03 and translated the same way, appending index 2 to fruitNames/
 * fruitSectionHeadings/fruitSectionBodies/fruitItemHeadings/fruitItemBodies/
 * fruitItemTags (empty arrays for the tags — no tea product for this crop).
 *
 * A fourth fruit, Papaya, was added the same day, appending index 3 to the
 * same five fields (again empty `fruitItemTags` arrays — no tea product).
 *
 * A fifth fruit, Guava, was added on 2026-09-04, appending index 4 to the
 * same five fields (again empty `fruitItemTags` — no tea product).
 *
 * A sixth fruit, Star Fruit, was added the same day, appending index 5 to
 * the same five fields (again empty `fruitItemTags`). Its third item
 * heading is "Health Benefits" in every language, matching the source
 * site's own wording rather than "Medicinal Properties" like the others.
 *
 * A seventh fruit, Rambutan, was added on 2026-12-02, appending index 6 to
 * the same five fields (again empty `fruitItemTags`). Unlike the earlier
 * fruits, its microsite (rabutan-atf.netlify.app) carries its own text in
 * all 10 of these languages, so each translation here starts from that
 * source text, reshaped to this file's existing per-fruit headings and
 * intro lines and split into shorter sentences in the same naturalized
 * style. Still not native-speaker-reviewed.
 *
 * "organic-cultivation" was converted from description/keyPoints/duration
 * to heroTagline/sectionHeadings/sectionBodies/duration on 2026-09-04 in
 * every language, matching the shape change in stations.ts made to carry
 * a real photo. Each language's old description and keyPoints text was
 * merged into one sectionBodies[0] string — same words, just joined into
 * a single flowing paragraph instead of two separate fields.
 *
 * "introduction" was converted the same way on 2026-09-04, in every
 * language, to carry the user's own Ceylon Tea Symbol photo. Its existing
 * description/keyPoints text was merged unchanged into sectionBodies[0],
 * with a new, more specific sectionHeadings entry about the photo.
 * heroTagline is new short text in every language, machine-translated
 * like the rest of this file — not reviewed by a native speaker.
 * "rolling" and "drying" were briefly converted the same way, in every
 * language, but the roller/dryer photos actually belong to the estate's
 * Handmade Tea Factory rather than the main mechanized line, so on
 * 2026-09-04 both were reverted back to their original plain
 * description/keyPoints shape in every language — the image only ever
 * lives in stations.ts, so no further translations.ts change was needed
 * once "handmade-factory" picked up all three photos instead.
 *
 * "mushroom-hut" was added on 2026-09-04, same session, at the
 * supervisor's request via the user with no source material supplied yet.
 * Machine-translated into all 10 languages the same way as the original
 * placeholder stations, same not-native-reviewed caveat as above — swap in
 * real, estate-specific details (and their translations) once available.
 *
 * "shade-management" was converted from description/keyPoints/duration to
 * heroTagline/sectionHeadings/sectionBodies/duration on 2026-09-07, in
 * every language, matching the shape change in stations.ts made to carry
 * two real photos (a shade-tree signboard and a labelled Albizia). Each
 * language's existing description/keyPoints text was merged unchanged
 * into sectionBodies[0].
 *
 * "pruning" was converted the same way, same day, in every language, to
 * carry two real photos of the estate's own pruning-stage signs. Unlike
 * organic-cultivation/shade-management, this one also gained new content
 * in every language: a translated sentence naming the two cross-cut
 * stages and their signed height ranges (9-12in/22-30cm, then
 * 16-18in/40-45cm), inserted between the existing description and
 * keyPoints text rather than replacing either.
 *
 * "sorting" was converted the same way, same day, in every language, to
 * carry two real tea-grade sign photos (background removed with AI,
 * confirmed by the user as real on-site signage) plus a non-photographic
 * AI-generated grade/yield diagram. No new facts — existing
 * description/keyPoints merged unchanged into sectionBodies[0], with a
 * new translated heroTagline only. One of the two real signs, "Artisanal
 * Tea Grades", is also shown on "artisanal-tea-grades" (see below) — same
 * image, referenced from both stations at the user's request.
 *
 * "artisanal-tea-grades" was converted from plain description/keyPoints
 * to heroTagline/sectionHeadings/sectionBodies on 2026-09-07, in every
 * language, to carry that same "Artisanal Tea Grades" sign photo.
 * Existing description/keyPoints merged unchanged into sectionBodies[0],
 * with a new translated heroTagline only.
 *
 * "polytunnel" was updated on 2026-09-07, in every language, from a
 * user-supplied PDF listing the 12 specific crops planned — replacing the
 * earlier vague "such as bell peppers and tomatoes" — plus a new
 * keyPoints sentence summarizing the drip-vs-mist watering pattern and
 * the harvest-time range (25-35 days for radish up to 90-120 days for
 * leeks). The PDF's full per-crop irrigation table was deliberately left
 * out as internal agronomy detail, not visitor-facing content — see the
 * fuller note near this station in stations.ts. Converted the same day
 * to heroTagline/sectionHeadings/sectionBodies, in every language, to
 * carry a real photo of the estate's own polytunnel interior — kept to
 * the plain single-image defaults (no imagePosition/imageFit override),
 * per the user's request not to change this station's existing layout.
 * Existing description/keyPoints text merged unchanged into
 * sectionBodies[0].
 *
 * "plucking" was converted the same way on 2026-09-07, in every
 * language, to carry two real photos of visitors hand-plucking tea in
 * the estate's own garden. Existing description/keyPoints text merged
 * unchanged into sectionBodies[0]; kept to the plain multi-image default
 * (2-column grid, cover fit).
 *
 * "tea-factory" was converted the same way on 2026-09-07, in every
 * language, to carry two real exterior photos of the estate's own main
 * factory building. Existing description/keyPoints text merged unchanged
 * into sectionBodies[0]; kept to the plain multi-image default.
 *
 * On 2026-09-09, per the user's request to stop keeping tea-cultivar
 * content in two stations, the last 8 entries of NURSERY_REAL's
 * sectionHeadings and NURSERY_BODIES (the "Tea Cultivars" heading plus
 * TRI 3069/3055/4053/2022/2043/4006/3025, matching stations.ts's move)
 * were cut from every language and appended to "clonal-tea"'s own
 * sectionHeadings/sectionBodies arrays instead, in the same order.
 * NURSERY_REAL/NURSERY_BODIES now hold only the first 11 nursery
 * sections (propagation through transplanting) per language; text itself
 * is untouched, only relocated.
 *
 * On 2026-09-15, the user asked for the "machine type" phrasing to be
 * naturalized across the WHOLE file, explicitly rejecting the narrower
 * scoping used in the 2026-09-02/09-09 passes above — "the whole system
 * but not to be change the details, meanings or logic." This is a
 * larger, ongoing, multi-session effort; as of this entry it has been
 * completed for the "withering", "rolling", "fermentation", and "drying"
 * sectionBodies in all 10 languages (si, ta, it, ar, ru, de, es, fr, zh,
 * ja) — these four stations had never received a naturalization pass
 * before and were some of the most dash/semicolon-chained, transcript-
 * mirroring text left in the file. Same method as prior passes: long
 * sentences joined by em-dashes/semicolons split into shorter ones,
 * connective clause-stacking removed, every fact/number/unit/technical
 * term preserved exactly, nothing added or removed. The same pass was
 * then completed for "mushroom-hut" (all 10 languages), "polytunnel"
 * (all 15 sections, all 10 languages, including the crop sections added
 * on 2026-09-07 with their "[Local name] — literal meaning — species"
 * dash chains), and NURSERY_BODIES (the nursery's own 11 sectionBodies,
 * all 10 languages) — this last one is a dense agronomy manual, so only
 * the actual em-dash/semicolon "machine" chains were split; its many
 * already-plain imperative sentences (a style shared with the English
 * source) were left as-is rather than rewritten for its own sake. Also
 * completed: "clonal-tea" (all 10 sectionBodies including the TRI
 * appositive dash chains, all 10 languages), "shade-management" (its
 * single sectionBody, all 10 languages), "organic-cultivation" (checked
 * in all 10 languages — only German actually had a dash chain to split;
 * the rest were already plain sentences with no dash/semicolon
 * mirroring), "pruning" (its single sectionBody, all 10 languages), and
 * "plucking" (its single sectionBody, all 10 languages — Japanese
 * needed no changes, already split into plain sentences), and
 * "tea-factory" (its single sectionBody, all 10 languages), "bee" (its
 * sectionBodies and itemBodies, all 10 languages — mostly just an
 * "Apis mellifera — the honeybee —" appositive dash and a couple of
 * itemBody dash/semicolon chains), and "turmeric" (same shape, all 10
 * languages; also fixed a leftover untranslated English word,
 * "promote", found mid-sentence in the Chinese itemBody while working
 * through it — a genuine translation gap, not a phrasing change).
 * "cinnamon" was also fully naturalized on 2026-09-15 (its sectionBodies
 * and every itemBodies array — Characteristics, the 7 peeling tools,
 * Benefits, and the 2 tea products — all 10 languages), going beyond
 * the single "About the Cinnamon Tree" paragraph the 2026-09-09 pass had
 * covered. "ginger-turmeric" got the same full treatment the same day
 * (sectionBodies plus all three itemBodies arrays — Characteristics,
 * Benefits, and the 2 tea products — all 10 languages), as did
 * "coconut-field" (heroTagline, sectionBodies, and both itemBodies
 * arrays — Characteristics and Uses & Benefits — all 10 languages), and
 * "jaggery-palm" got the same treatment too (sectionBodies and both
 * itemBodies arrays, all 10 languages — Japanese needed no changes,
 * already split into plain sentences). This completes every station
 * that had received the 2026-09-02/09-09 "About the X"-only passes.
 *
 * On 2026-09-15, "unique-fruits" — the largest remaining station, with
 * 6 fruits (Dragon Fruit, Pineapple, Ceylon Olive/Weralu, Papaya,
 * Guava, Star Fruit) each carrying their own intro paragraph,
 * Characteristics list, and Uses & Benefits list — was fully
 * naturalized across all 10 languages: fruitSectionBodies (the
 * "[Scientific name] — the [common name], also known as ... —" style
 * appositive dash chains) and every fruitItemBodies array (the
 * Characteristics lists' trailing "...climate; prefers..." semicolon
 * habitat clause, and the Uses/Benefits lists' "...used for X; also
 * does Y" chains).
 *
 * That 2026-09-15 entry claimed the "naturalize the whole system" request
 * was complete. It was not: the claim rested on this file's own prior
 * changelog entries rather than an independent re-scan, and a large
 * fraction of the file — including stations this comment had marked
 * done in a "Pass 1" — still had heavy dash/semicolon chains untouched.
 * On 2026-09-22, a full independent scan (per-station, per-language,
 * brace-depth-matched block boundaries, counting remaining em-dash/
 * semicolon instances) found roughly 788 real remaining instances and
 * every one was fixed by hand: "tea-center", "artisanal-tea-grades",
 * "sorting", "handmade-factory", "packing", and "introduction" (all
 * wrongly believed complete from the 2026-09-02 pass), plus real
 * residuals in "pahatharata-manufacturing" (never touched before),
 * "drying", "polytunnel", "rolling", "organic-cultivation",
 * "fermentation", "coconut-field", "clonal-tea", "withering",
 * "mushroom-hut", "shade-management", "plucking", "ginger-turmeric",
 * "turmeric", "jaggery-palm", "cinnamon", "bee", "unique-fruits", and
 * "tea-factory". Same method throughout: split long dash/semicolon
 * chains into shorter natural sentences, same facts/numbers/structure,
 * nothing added or removed. A small number of single em-dashes in
 * Russian were deliberately left as-is where they're a genuine
 * idiomatic copula ("X — Y" or "X — это Y", meaning "X is Y", normal
 * Russian punctuation rather than a machine-translation artifact) —
 * these remain in "tea-center", "sorting", "packing",
 * "artisanal-tea-grades", "handmade-factory", "organic-cultivation",
 * "pahatharata-manufacturing", "polytunnel", "clonal-tea",
 * "coconut-field", "mushroom-hut", "shade-management", "cinnamon",
 * "bee", "ginger-turmeric", "turmeric", "jaggery-palm", and
 * "unique-fruits". Verified via `npx tsc -b --force` and a production
 * build before committing. Given the prior false-completion claim,
 * future "is this done?" questions about this file should be answered
 * by re-running the scan, not by trusting this comment.
 */
// Real, verified: name + heroTagline + sectionHeadings, extracted directly
// from the live factory site per language (same order as stations.ts).
// As of 2026-09-09 this only covers the first 11 nursery sections — the
// 8 tea-cultivar sections that used to follow were moved into
// "clonal-tea"'s own translation entries, see the note above.
const NURSERY_REAL: Record<Exclude<LanguageCode, "en">, { name: string; heroTagline: string; sectionHeadings: string[] }> = {
  zh: {
    name: "茶叶苗圃",
    heroTagline: "让我们一步一步了解如何种植健康的茶树。",
    sectionHeadings: ["我们为何在此育苗", "场地选择", "苗圃准备", "苗圃土壤", "填充套管", "扦插准备", "扦插种植", "扦插种植后的护理", "生长时间线", "移植的土地准备", "移植"],
  },
  ja: {
    name: "茶の苗床",
    heroTagline: "健康な茶の木を植える方法を段階的に見ていきましょう。",
    sectionHeadings: ["ここで繁殖を行う理由", "敷地の選定", "苗床の準備", "苗床土", "スリーブの充填", "挿し木の準備", "挿し木を植える", "挿し木後の手入れ", "成長のタイムライン", "移植のための土地の準備", "移植"],
  },
  es: {
    name: "Vivero de Té",
    heroTagline: "Echemos un vistazo paso a paso a cómo plantar una planta de té saludable.",
    sectionHeadings: ["Por Qué Propagamos Aquí", "Selección del Sitio", "Preparación del Vivero", "Suelo del Vivero", "Llenado de mangas", "Preparación de Esquejes", "Plantación de los Esquejes", "Cuidado después de plantar esquejes", "Cronología de Crecimiento", "Preparación del Terreno para el Trasplante", "Trasplante"],
  },
  fr: {
    name: "Pépinière de Thé",
    heroTagline: "Examinons étape par étape comment planter un théier sain.",
    sectionHeadings: ["Pourquoi Nous Propageons Ici", "Sélection du Site", "Préparation de la Pépinière", "Sol de Pépinière", "Remplissage des manchons", "Préparation des Boutures", "Plantation des Boutures", "Soins après la plantation des boutures", "Chronologie de Croissance", "Préparation du Terrain pour le Repiquage", "Repiquage"],
  },
  ru: {
    name: "Чайный питомник",
    heroTagline: "Давайте пошагово рассмотрим, как посадить здоровый чайный куст.",
    sectionHeadings: ["Почему Мы Размножаем Именно Здесь", "Выбор Места", "Подготовка Питомника", "Почва для Питомника", "Заполнение рукавов", "Подготовка Черенков", "Посадка Черенков", "Уход после посадки черенков", "График Роста", "Подготовка Земли для Пересадки", "Пересадка"],
  },
  si: {
    name: "තේ තවාන",
    heroTagline: "නිරෝගී තේ පැළයක් සිටුවන ආකාරය පියවරෙන් පියවර බලමු.",
    sectionHeadings: ["අප මෙහි ප්‍රචාරණය කරන්නේ ඇයි", "ස්ථානය තෝරා ගැනීම", "තවාන සකස් කිරීම", "තවාන් පස", "පොලිතීන් බෑග් පිරවීම", "දඬු කැබලි සකස් කිරීම", "දඬු කැබලි සිටුවීම", "සිටුවීමෙන් පසු රැකවරණය", "වර්ධන කාල රාමුව", "සිටුවීම සඳහා ඉඩම් සකස් කිරීම", "ක්ෂේත්‍රයේ සිටුවීම"],
  },
  ar: {
    name: "مشتل الشاي",
    heroTagline: "دعونا نلقي نظرة خطوة بخطوة على كيفية زراعة نبات شاي صحي.",
    sectionHeadings: ["لماذا نُكاثر هنا", "اختيار الموقع", "إعداد المشتل", "تربة المشتل", "تعبئة أكياس البوليثين", "إعداد العقل", "زراعة العقل", "العناية بعد الزراعة", "الجدول الزمني للنمو", "إعداد الأرض للزراعة", "الزراعة في الحقل"],
  },
  it: {
    name: "Vivaio del Tè",
    heroTagline: "Vediamo passo dopo passo come piantare una pianta di tè sana.",
    sectionHeadings: ["Perché Propaghiamo Qui", "Scelta del Sito", "Preparazione del Vivaio", "Terreno del Vivaio", "Riempimento sacchetti", "Preparazione Talee", "Piantagione delle Talee", "Cura post-piantagione", "Cronologia di Crescita", "Preparazione Terreno", "Trapianto"],
  },
  de: {
    name: "Tee-Baumschule",
    heroTagline: "Lassen Sie uns Schritt für Schritt anschauen, wie man eine gesunde Teepflanze pflanzt.",
    sectionHeadings: ["Warum Wir Hier Vermehren", "Standortwahl", "Vorbereitung der Baumschule", "Boden der Baumschule", "Füllen der Polyethylenbeutel", "Vorbereitung der Stecklinge", "Pflanzen von Stecklingen", "Pflege nach dem Pflanzen", "Wachstumszeitplan", "Landvorbereitung", "Umpflanzen ins Feld"],
  },
  ta: {
    name: "தேயிலை நாற்றுமேடை",
    heroTagline: "ஆரோக்கியமான தேயிலை செடியை எவ்வாறு நடுவது என்பதை படிப்படியாகப் பார்ப்போம்.",
    sectionHeadings: ["நாங்கள் இங்கு ஏன் இனப்பெருக்கம் செய்கிறோம்", "இடத்தைத் தேர்ந்தெடுத்தல்", "நாற்றுமேடை தயாரித்தல்", "நாற்றுமேடை மண்", "பொலிதீன் பைகளை நிரப்புதல்", "தண்டு துண்டுகளைத் தயாரித்தல்", "தண்டு துண்டுகளை நடுதல்", "நடவுக்குப் பிந்தைய பராமரிப்பு", "வளர்ச்சி காலவரிசை", "நிலத்தைத் தயாரித்தல்", "வயல் நடவு"],
  },
};

// Machine-translated (Claude, 2026-08-18) — the live site never had these
// paragraphs in anything but English. Filled in one language at a time.
const NURSERY_BODIES: Partial<Record<Exclude<LanguageCode, "en">, string[]>> = {
  ta: [
    "தேயிலைச் செடிகளை நேரடியாக திறந்த வயல்களில் வளர்ப்பதற்குப் பதிலாக, தோட்டம் இங்கு கட்டுப்படுத்தப்பட்ட நிலைமைகளின் கீழ் சீரான, உயர்தர VP (Vegetatively Propagated) குளோன் நாற்றுகளை இனப்பெருக்கம் செய்கிறது. நிரூபிக்கப்பட்ட தாய்ச் செடியிலிருந்து எடுக்கப்பட்ட ஒற்றை இலை வெட்டு, வேரூன்றி, வயலுக்குத் தேவையான வலிமை பெறும் வரை வளர்க்கப்படுகிறது. இலங்கையின் தேயிலை பாரம்பரியமாக விதைகளிலிருந்து வளர்க்கப்பட்டது, ஆனால் நவீன தோட்டங்கள் இன்று கிட்டத்தட்ட முழுவதுமாக வெட்டுக்களையே பயன்படுத்துகின்றன, ஏனெனில் குளோனிங் ஒரு நிரூபிக்கப்பட்ட தாய்ச் செடியின் சரியான பண்புகளைப் பாதுகாக்கிறது. இந்த நர்சரி இளம் செடிகளுக்கு அளிக்கும் கூடுதல் பராமரிப்பு பலனளிக்கிறது: இங்கிருந்து வெளியேறும் நாற்றுகளில் தோராயமாக 95% நடவு செய்யப்பட்ட பிறகு வெற்றிகரமாக நிலைபெறுகின்றன.",
    "இந்த இடம் நிலவும் காற்றிலிருந்து நன்கு பாதுகாக்கப்பட்டதாக இருக்க வேண்டும், அதே நேரத்தில் வளரும் செடிகள் சூரிய வெப்பத்தால் பயனடையும் வகையில் சூரிய ஒளிக்கு வெளிப்பட்டதாகவும் இருக்க வேண்டும். குளிர் பிரதேசங்களில் அதிகபட்ச சூரிய ஒளியைப் பெறும் இடத்தைத் தேர்ந்தெடுக்க வேண்டும், வெப்ப பிரதேசங்களில் முழு சூரிய வெப்பத்திலிருந்து சிறிதளவு பாதுகாப்பு அவசியம். மழைக்காலங்களில் வெள்ளத்திற்கு உட்படக்கூடிய அல்லது வறண்ட மாதங்களில் உறைபனிக்கு ஆளாகக்கூடிய தாழ்வான பகுதிகளைத் தவிர்க்க வேண்டும். ஒரு நல்ல நீர் ஆதாரத்திற்கு அருகில் இருப்பது அவசியமான நிபந்தனையாகும். அப்பகுதியின் மண் நன்கு நீர் வடியக்கூடியதாகவும் நொறுங்கக்கூடியதாகவும் இருக்க வேண்டும். ஈரப்பதமான வெப்பமண்டலப் பகுதிகளில் நன்கு நீர் வடியும் மண் பொதுவாக சிவப்பு நிறத்தில் இருக்கும். மேல்மண் மற்றும் அடிமண் இரண்டும் pH அளவுக்குச் சோதிக்கப்பட வேண்டும். 4.5 முதல் 5.8 வரையிலான pH ஏற்றுக்கொள்ளத்தக்கது, ஆனால் பொதுவாக ஏற்றுக்கொள்ளப்படும் உகந்த வரம்பு 4.5 முதல் 5.5 வரையாகும்.",
    "ஒரு நாற்றுமேடையை அமைக்க, மண் போக்குவரத்தைக் குறைக்கும் வகையில் பொருத்தமான பெருக்க இடத்திற்கு அருகில் அல்லது அதே இடத்தில் ஒரு இடத்தைத் தேர்ந்தெடுக்கவும். மேடைகள் தயாரிப்பதற்கு தட்டையான அல்லது மெதுவான சரிவுள்ள நிலத்தைத் தேர்ந்தெடுக்கவும். சரிவான நிலம் பயன்படுத்தப்பட்டால், மேடைகள் சமன்கோடுகளுக்கு இணையாக அமைக்கப்பட வேண்டும். ஒவ்வொரு மேடையும் 1.07 மீட்டர் (3.5 அடி) அகலமும், வசதியான நீளமும் கொண்டதாக இருக்க வேண்டும், இருபுறமும் ஒரு அடி பாதை இருக்க வேண்டும். மண்ணை 38 செ.மீ (15 அங்குலம்) ஆழத்திற்குத் தோண்டி, பின்னர் வடிகால் வசதிக்காக 5-7 செ.மீ (2-3 அங்குலம்) கற்கள் மற்றும் சிறு கற்களின் அடுக்கை அடிப்பகுதியில் நிரப்பி, பின்னர் மேடையை நிலமட்டத்திற்கு மேல் 15-23 செ.மீ (6-9 அங்குலம்) உயர்த்த மண்ணை நிரப்ப வேண்டும். எனினும், மணல் மண்ணுக்கு இந்த வடிகால் அடுக்கு தேவையில்லை. நீர் சரியாக ஓடுவதற்கு மேடையின் மேற்பரப்பு வடிகால்களை நோக்கி மெல்லிய சரிவைக் கொண்டிருக்க வேண்டும்.",
    "ஒரு நல்ல மண் ஊடகம் 4.5 முதல் 5.5 வரையிலான pH வரம்பைக் கொண்டிருக்க வேண்டும், பூச்சிகள் மற்றும் நோய்களிலிருந்து விடுபட்டதாக இருக்க வேண்டும், சரியான நீர் தேக்கும் திறனைக் கொண்டிருக்க வேண்டும், நல்ல வடிகாலையும் உறுதி செய்ய வேண்டும். மேலும், அது அதிக வளமானதாக இருக்கக் கூடாது, ஏனெனில் அதிகப்படியான வளம் சமநிலையற்ற செடி வளர்ச்சிக்கும் தரம் குறைவதற்கும் வழிவகுக்கும். பயன்படுத்துவதற்கு முன் எப்போதும் மேல்மண் மற்றும் அடிமண் இரண்டின் pH ஐயும் சோதிக்கவும், 5.5ஐ விட அதிகமான pH கொண்ட மண் பயன்படுத்தப்படாமல் இருப்பதை உறுதி செய்யவும். தேயிலை நாற்றுமேடைகளுக்குப் பொருத்தமான மண் ஊடகங்களில் குவாத்தமாலா அல்லது மானா மண், காட்டு மண், அடிமண் மற்றும் தேயிலை மண் ஆகியவை அடங்கும். இந்த மண் வகைகள் அவற்றின் நல்ல வடிகால், கரிமப் பொருள் அளவு மற்றும் தேயிலை செடிகளுடன் இணக்கத்திற்காகத் தேர்ந்தெடுக்கப்படுகின்றன, இது ஆரோக்கியமான நாற்று வளர்ச்சியை உறுதி செய்கிறது.",
    "தேயிலை நடவுக்கான நாற்றுமேடை பைகளைத் தயாரிக்க, கேஜ் 150 வெளிப்படையான, இரு பக்கமும் திறந்த பாலிதீன் உறைகளைப் பயன்படுத்தவும். நிலையான அளவு உயரம் 23 செ.மீ (9 அங்குலம்) மற்றும் அகலம் 10 செ.மீ (4 அங்குலம்) ஆகும். சரியான வடிகால் உறுதி செய்ய, ஒவ்வொரு உறையின் பக்கவாட்டிலும் 20-30 சிறிய துளைகளைப் போடவும். உறைகளை நிரப்பும்போது, மண் அதிகமாக இறுக்கமாகவோ அல்லது தளர்வாகவோ இல்லாமல் உறுதியாக அடைக்கப்பட்டிருப்பதை உறுதி செய்யவும், மேலும் நிலையான ஈரப்பதத்தை பராமரிக்கவும். நிரப்புவதற்கு முன் மண் உலர்ந்திருந்தால், அது முத்திரையிடப்பட்ட முனைகளிலிருந்து எளிதில் விழுந்துவிடும். உறைகளுக்குள் மண் உலர்ந்து போக அனுமதித்தால், பின்னர் மீண்டும் ஈரப்படுத்துவது மிகவும் கடினமாகிவிடும். நிரப்புவதற்கு முன், மண்ணிலிருந்து அனைத்து வேர்கள், கடினமான மண் கட்டிகள் மற்றும் கற்களை அகற்றவும்.",
    "தேயிலை கிளைநடவுக்கு, 4 வருடங்களுக்கு மேற்பட்ட தாய் புதர்களிலிருந்து, தாழ்வான நாட்டில் 3-4 மாதங்களும் மேட்டு நாட்டில் 6-8 மாதங்களும் வயதுடைய, ஆரோக்கியமான, வலுவாக வளரும் நேரான தளிர்களைத் தேர்ந்தெடுக்கவும். பூ மொட்டுகள் அல்லது பூச்சி மற்றும் நோய் அறிகுறிகளுடன் கூடிய தளிர்களை நிராகரிக்கவும். கடினமான மற்றும் மென்மையான முனைகளை அகற்றி அரை மரமான பகுதியைப் பயன்படுத்தி, ஒரு இலை மற்றும் ஒரு கக்க மொட்டுடன், 1-1.5 அங்குல நீளமுள்ள ஒற்றை முடிச்சு கிளைநடவுகளைத் தயாரிக்கவும். கிளைநடவுகளை நிழலில் எடுத்து, உடனடியாக தண்ணீரில் வைத்து, முடிச்சுக்கு மேலேயும் மொட்டுக்கு அருகில் முடிச்சுக்குக் கீழே 1-1.5 அங்குலத்திலும் மென்மையாகவும் சாய்வாகவும் வெட்ட வேண்டும்.",
    "நடவு செய்வதற்கு முன், மண்ணை மெதுவாக ஈரப்படுத்தி மென்மையாக அழுத்த வேண்டும். கிளைநடவின் தண்டை கட்டைவிரலுக்கும் ஆள்காட்டி விரலுக்கும் இடையில் பிடித்து, இலைக் கக்கம் வரை மண்ணில் நேராகச் செருக வேண்டும். சாய்வு முறை பரிந்துரைக்கப்படவில்லை.",
    "தேயிலை நாற்றுமேடைகளில், நடவு செய்த பிறகு நிழல் அளிப்பது வாடுவதையும் வெயில் எரிச்சலையும் தடுக்கவும் ஈரப்பதத்தைப் பராமரிக்கவும் மிகவும் முக்கியமானது. Gleichenia linearis பயன்படுத்தி குறைந்த நிழல் அளிக்கப்படுகிறது, அதிக நிழலுக்கு 1.8 மீ இரும்பு சட்டகத்தால் ஆதரிக்கப்படும் தேங்காய் நார் பாய்கள் அல்லது செயற்கை வலைகள் பயன்படுத்தப்படுகின்றன, இது அதிக செலவினும் நாற்றுமேடை நடவடிக்கைகளை மேம்படுத்துகிறது. நீர்ப்பாசனம் காலநிலை, மண், செடியின் வயது மற்றும் நிழல் ஆகியவற்றைப் பொறுத்தது, வறண்ட காலநிலையில் அடிக்கடியும் மழைக்காலங்களில் குறைவாகவும் நீர்ப்பாசனம் செய்யப்பட வேண்டும். அதிகப்படியான நீர்ப்பாசனம் பாசி மற்றும் நோய்களை ஏற்படுத்தும். வேர் தொடங்கிய பிறகு, அதாவது தாழ்வான நாட்டில் 6-8 வாரங்களுக்குப் பிறகும் மேட்டு நாட்டில் 10-12 வாரங்களுக்குப் பிறகும், T65 MAP அல்லது T65 DAP பயன்படுத்தி உரமிடல் தொடங்க வேண்டும். மாற்றி நடுவதற்கு முன், வயல் நிலைமைகளுக்குத் தயார்படுத்த 4-6 மாதங்களிலிருந்து படிப்படியாக நீர் மற்றும் நிழலைக் குறைப்பதன் மூலம் செடிகள் கடினப்படுத்தப்படுகின்றன.",
    "வெட்டிலிருந்து வயலுக்குத் தயாரான நாற்று வரை பொதுவாக மூன்று பரந்த நிலைகளைப் பின்பற்றுகிறது. வேரூன்றும் நிலையில், தோராயமாக முதல் 0 முதல் 3 மாதங்களில், வேர்கள் வளரும் போது ஈரப்பதம் இழப்பதைத் தடுக்க வெட்டுக்கள் அதிக ஈரப்பதமுள்ள பாலித்தீன் கூடாரங்கள் அல்லது மூடிகளின் கீழ் வைக்கப்படுகின்றன. வேரூன்றிய பிறகு, செடிகள் இறுக்கமாக்கல் மற்றும் முதிர்ச்சி நிலைக்குள் நுழைகின்றன (சுமார் 3 முதல் 6 மாதங்கள்), அங்கு அவை திறந்த வெளி நிலைமைகளுக்குத் தயார்படுத்த படிப்படியாக சுற்றுப்புற காற்று மற்றும் சூரிய ஒளிக்கு வெளிப்படுத்தப்படுகின்றன. சுமார் 12 முதல் 18 மாதங்களில், நர்சரி செடிகள் பொதுவாக வலுவான வேர் அமைப்பையும் பல இலைகளையும் உருவாக்கியிருக்கும், இது அவற்றை முதன்மை வயல்களில் நடவு செய்யத் தயாராக்குகிறது.",
    "புதிய தேயிலை நடவுக்கு நிலம் தேர்ந்தெடுக்கும்போது, 50 செ.மீக்கு மேல் மண் ஆழமும் 20% க்கும் குறைவான பாறைத்தன்மையும் கொண்ட அலைவுரு, நன்கு வடிகாலமைந்த பகுதிகள் சிறந்தவை, அதேசமயம் செங்குத்தான, தட்டையான, அரிக்கப்பட்ட அல்லது நெல் வயல்கள் அல்லது ஓடைகளுக்கு அருகிலுள்ள பாறை நிறைந்த நிலங்களைத் தவிர்க்க வேண்டும். Poria நோய் தாக்கிய பகுதிகளில் குறிப்பாக, விஞ்ச் இயந்திரங்களைப் பயன்படுத்தி பழைய தாவரங்களை அகற்றுவதன் மூலம் நில தயாரிப்பு தொடங்குகிறது, தொடர்ந்து ஆழமாக உழுதல் மற்றும் நோய்த்தொற்று வேர்களை எரித்தல், ஹெக்டேருக்கு 1250 கிலோ டோலமைட் பயன்படுத்துதல், மிக உயரமான சரிவிலிருந்து தொடங்குதல் ஆகியவை செய்யப்பட வேண்டும். கனமழையின்போது வேலை செய்வதைத் தவிர்த்தல், சிறு பகுதிகளாக நிலத்தைத் தயாரித்தல், அரிப்பைக் குறைக்க உடனடியாக நடவு செய்தல் போன்ற மண் பாதுகாப்பு நடைமுறைகள் பின்பற்றப்பட வேண்டும். வளத்தை மேம்படுத்தவும், பூச்சி மற்றும் நோய்களைக் கட்டுப்படுத்தவும், முந்தைய பயிர்களிலிருந்து நச்சுகளை நீக்கவும், மண் அமைப்பை மேம்படுத்தவும், ஈரப்பதத்தைத் தக்கவைக்க மல்ச் வழங்கவும் 18-24 மாதங்கள் குவாத்தமாலா அல்லது மானா புல் வளர்ப்பதன் மூலம் மண் மறுசீரமைப்பு செய்யப்படுகிறது.",
    "தேயிலை நடவு பருவமழைக் காலத்தின் தொடக்கத்தில் தொடங்க வேண்டும், மறுசீரமைப்புப் புற்களை தரை மட்டத்தில் வெட்டி சமன்கோடு வரிசைகளில் வைத்து, அசல் புல் வரிசைகளுக்கு இடையில் 1.2 மீ x 0.6 மீ இடைவெளியில் தேயிலை நடப்படும். தத்துவார்த்த நடவு அடர்த்தி அதிகமாக இருக்கலாம் என்றாலும், வடிகால்கள், மேடைப்படி நிலங்கள், பாதைகள், சாலைகள் போன்ற நடைமுறை காரணிகள் எண்ணிக்கையைக் குறைக்கின்றன, எனவே ஹெக்டேருக்கு குறைந்தபட்சம் 11,000 செடிகள் (ஏக்கருக்கு 4,500 செடிகள்) அடர்த்தி பராமரிக்கப்பட வேண்டும். சமன்கோடுகளில் 'A' சட்டகம் அல்லது சாலை வரைவி பயன்படுத்தி குறிக்கப்பட்ட நடவு குழிகள் அல்லது அகழிகள், பரிந்துரைக்கப்பட்ட அளவுக்குத் தோண்டப்பட்டு, நடவுக்கு 2-3 வாரங்களுக்கு முன் உரம் அல்லது கரிமப் பொருட்களால் நிரப்பப்பட வேண்டும். 6-12 மாத வயதுடைய ஆரோக்கியமான, வலுவான தேயிலை செடிகள் பயன்படுத்தப்பட வேண்டும், நூற்புழு பரவலான பகுதிகளில் Furadan அல்லது Nemacur போன்ற நூற்புழு மருந்து (துளைக்கு 7 கிராம்) பயன்படுத்தப்பட வேண்டும். நடவு செய்த பிறகு, வெட்டப்பட்ட புற்கள் வரிசைகளுக்கு இடையே மல்ச்சாகப் பயன்படுத்தப்பட வேண்டும், காற்றிலிருந்து செடிகளைத் தாங்க கழிகள் பயன்படுத்தப்பட வேண்டும், மண் அரிப்பைக் குறைக்க Desmodium ovalifolium அல்லது Stylosanthus gracilis போன்ற தாழ்வான படரும் மூடுபயிர்கள் வளர்க்கப்படலாம்.",
  ],
  si: [
    "තේ පැළ සෘජුවම විවෘත කෙත්වල වගා කරනවා වෙනුවට, වතුයාය මෙහි පාලිත තත්ත්වයන් යටතේ ඒකාකාර, උසස් තත්ත්වයේ VP (Vegetatively Propagated) ක්ලෝන පැළ පැතිරවීම සිදු කරයි. සනාථ මව් පඳුරකින් ගත් තනි කොළ කැපුමක් මුල් හැදී, ක්ෂේත්‍රයට තරම් ශක්තිමත් වන තුරු හදාවඩා ගනී. ශ්‍රී ලංකාවේ තේ සාම්ප්‍රදායිකව බීජවලින් වගා කරන ලද නමුත්, නවීන වතුවල අද පාහේ සම්පූර්ණයෙන්ම කැපුම් භාවිතා කරයි, මන්ද ක්ලෝන කිරීම සනාථ මව් පඳුරක නිශ්චිත ලක්ෂණ රඳවා තබා ගන්නා බැවිනි. මෙම නර්සරිය තරුණ පැළවලට දෙන අමතර සැලකිල්ල ප්‍රතිඵල ලබා දෙයි: එයින් පිටවන පැළවලින් 95%ක් පමණ බද්ධ කිරීමෙන් පසු සාර්ථකව ස්ථාපිත වේ.",
    "ස්ථානය පවතින සුළඟින් හොඳින් ආරක්ෂා විය යුතුය. වර්ධනය වන පැළවලට හිරු එළියේ උණුසුමෙන් ප්‍රයෝජන ලැබෙන පරිදි හිරු එළියට නිරාවරණය විය යුතුය. සීතල ප්‍රදේශවල හිරු එළිය උපරිම කරගැනීමට ස්ථානය තෝරාගත යුතු අතර, උණුසුම් ප්‍රදේශවල සම්පූර්ණ හිරු රශ්මියෙන් යම් ආරක්ෂාවක් අත්‍යවශ්‍යය. වැසි කාලවලදී ගංවතුරට ලක්විය හැකි හෝ නියඟ මාසවලදී හිම වැටීමට ලක්විය හැකි පහත් ප්‍රදේශ මගහැරිය යුතුය. හොඳ ජල මූලාශ්‍රයකට ආසන්නව තිබීම අත්‍යවශ්‍ය කොන්දේසියකි. ප්‍රදේශයේ පස හොඳින් ජලය බැහැරවන සහ පහසුවෙන් කැඩෙන ස්වභාවයක් තිබිය යුතුය. තෙත් නිවර්තන කලාපවල හොඳින් ජලය බැහැරවන පස සාමාන්‍යයෙන් රතු පැහැයෙන් යුක්තය. උඩුපස සහ යටිපස යන දෙකෙහිම pH අගය පරීක්ෂා කළ යුතුය. 4.5 සිට 5.8 දක්වා pH අගයක් සුදුසු වන අතර, 4.5 සිට 5.5 දක්වා පරාසය වඩාත් සුදුසු ලෙස පිළිගැනේ.",
    "තවාන ස්ථාපිත කිරීම සඳහා, පස ප්‍රවාහනය අවම කිරීමට සුදුසු ප්‍රවර්ධන ස්ථානයකට ආසන්නව හෝ එහිම ස්ථානයක් තෝරාගන්න. පඳුරු පිළියෙළ කිරීම සඳහා සමතලා හෝ මඳක් බෑවුම් සහිත බිමක් තෝරාගන්න. බෑවුම් සහිත ඉඩමක් භාවිතා කරන්නේ නම්, කන්ටුර් රේඛා ඔස්සේ පඳුරු තැනිය යුතුය. සෑම පඳුරක්ම මීටර් 1.07ක් (අඩි 3.5) පළල විය යුතු අතර, ඕනෑම දිගකින් යුක්තව, දෙපැත්තේම අඩි එකක් පළල මාවතක් තිබිය යුතුය. සෙන්ටිමීටර් 38ක් (අඟල් 15) ගැඹුරට පස කැණීම කර, පසුව ජලය බැහැර කිරීම සඳහා සෙන්ටිමීටර් 5-7ක් (අඟල් 2-3) ගල් සහ කැට තට්ටුවකින් පත්තුව පුරවා, ඉන්පසු පස පුරවා පඳුර බිම් මට්ටමට වඩා සෙන්ටිමීටර් 15-23ක් (අඟල් 6-9) ඉහළට එසවිය යුතුය. කෙසේ වෙතත්, වැලි පස සඳහා මෙම ජලනිකාස තට්ටුව අවශ්‍ය නොවේ. නිසි ජල ප්‍රවාහයක් සඳහා පඳුරේ මතුපිට ජලනිකාස වලට යාබදව මඳ බෑවුමක් තිබිය යුතුය.",
    "හොඳ පස මාධ්‍යයක් 4.5 සිට 5.5 දක්වා pH පරාසයක් තිබිය යුතු අතර, පළිබෝධකයන්ගෙන් සහ රෝගවලින් තොර විය යුතුය, නිසි ජල රඳවා තබා ගැනීමේ හැකියාවක් තිබිය යුතු අතර, හොඳ ජලනිකාසයක් සහතික කළ යුතුය. ඊට අමතරව, එය අධික සාරවත් නොවිය යුතුය, මන්ද අධික සාරවත්බව අසමතුලිත පැළ වර්ධනයකට සහ අඩු තත්ත්වයකට තුඩු දිය හැකිය. භාවිතයට පෙර සැමවිටම උඩුපස සහ යටිපස යන දෙකෙහිම pH පරීක්ෂා කරන්න, 5.5ට වඩා වැඩි pH අගයක් සහිත පසක් භාවිතා නොකරන බව සහතික කරගන්න. තේ තවාන් සඳහා සුදුසු පස මාධ්‍ය අතරට ගෝතමාලා හෝ මානා පස, කැලෑ පස, යටිපස සහ තේ පස ඇතුළත් වේ. මෙම පස් තෝරා ගනු ලබන්නේ ඒවායේ හොඳ ජලනිකාසය, කාබනික අන්තර්ගතය සහ තේ පැළ සමඟ ගැළපීම නිසාය, එය නිරෝගී පැළ වර්ධනයක් සහතික කරයි.",
    "තේ වගාවේ තවාන් බෑග් සකස් කිරීම සඳහා, ගේජ් 150 විනිවිද පෙනෙන, දෙපැත්තම විවෘත පොලිතීන් බෑග් භාවිතා කරන්න. සම්මත ප්‍රමාණය උස සෙන්ටිමීටර් 23ක් (අඟල් 9) සහ පළල සෙන්ටිමීටර් 10කි (අඟල් 4). නිසි ජලනිකාසයක් සහතික කිරීමට, සෑම බෑගයකම දෙපැත්තේ කුඩා සිදුරු 20-30ක් පමණ සිදුරු කරන්න. බෑග් පිරවීමේදී, පස තදින් තලා තිබෙන නමුත් අධික ලෙස තද හෝ ලිහිල් නොවන බවට සහ අඛණ්ඩ තෙතමනයක් පවත්වා ගැනීමට වග බලා ගන්න. පිරවීමට පෙර පස වියළි නම්, එය මුද්‍රා තැබූ කෙළවරවලින් පහසුවෙන් ගැළවී වැටෙනු ඇත. බෑග් තුළ පස වියළීමට ඉඩ දීම පසුව නැවත තෙත් කිරීම ඉතා අපහසු කරයි. පිරවීමට පෙර, පසින් සියලුම මූල, තද පස් කැටි සහ ගල් ඉවත් කරන්න.",
    "තේ දඬු කැබලි සඳහා, වයස අවුරුදු 4කට වැඩි මව් පඳුරුවලින්, පහත් රටේ මාස 3-4ක් සහ ඉහළ රටේ මාස 6-8ක් වයසැති, නිරෝගී හා ක්‍රියාශීලීව වර්ධනය වන කෙළින් අංකුර තෝරාගන්න. මල් අංකුර හෝ පළිබෝධ හා රෝග ලක්ෂණ සහිත අංකුර ප්‍රතික්ෂේප කරන්න. තද සහ මෘදු කෙළවර ඉවත් කරමින් අර්ධ දැව කොටස භාවිතා කර, එක් කොළයක් සහ එක් කිහිලි අංකුරයක් සහිත, අඟල් 1-1.5ක් දිගැති තනි නාට දඬු කැබලි සකස් කරන්න. දඬු කැබලි සෙවණේ ලබාගෙන, වහාම ජලයේ තබා, පැහැදිලි හා ඇල කෝණයකින් කැපිය යුතුය. එනම් නාටයට ඉහළින් සහ අංකුරයට යාබදව නාටයට පහළින් අඟල් 1-1.5ක් තැන.",
    "සිටුවීමට පෙර, පස මඳක් තෙත් කර මෘදු ලෙස තද කළ යුතුය. දඬු කැබැල්ලේ කඳ මාපටැඟිල්ල සහ දබරැඟිල්ල අතර අල්ලාගෙන, කොළ කිහිල්ල දක්වා සිරස්ව පසට ඇතුල් කළ යුතුය. ඇල කිරීමේ ක්‍රමය නිර්දේශ නොකෙරේ.",
    "තේ තවානවල, සිටුවීමෙන් පසු සෙවණ සැපයීම මැලවීම, හිරු පිලුස්සීම වැළැක්වීමට සහ තෙතමනය පවත්වා ගැනීමට ඉතා වැදගත් වේ. අඩු සෙවණ Gleichenia linearis භාවිතයෙන් සපයනු ලබන අතර, ඉහළ සෙවණ සඳහා පොල් තන්තු පැදුරු හෝ මීටර් 1.8ක යකඩ රාමුවකින් සහාය දෙන කෘත්‍රිම දැල් යොදාගනු ලැබේ, එමගින් වියදම වැඩි වුවත් තවාන් කළමනාකරණය වැඩිදියුණු කරයි. ජල සම්පාදනය දේශගුණය, පස, පැළ වයස සහ සෙවණ මත රඳා පවතින අතර, වියළි කාලගුණයේ වැඩි වාරයක් සහ වැසි කාලවලදී අඩුවෙන් ජලය දිය යුතුය. අධික ජල සම්පාදනය පාසි සහ රෝග ඇතිවීමට හේතු විය හැක. පොහොර යෙදීම මූල ආරම්භයෙන් පසු, එනම් පහත් රටේ සති 6-8කට පසුව සහ ඉහළ රටේ සති 10-12කට පසුව, T65 MAP හෝ T65 DAP භාවිතයෙන් ආරම්භ කළ යුතුය. සිටුවීමට පෙර, පැළවල් ක්ෂේත්‍ර තත්ත්වයන්ට සූදානම් කිරීමට මාස 4-6න් පසුව ජලය හා සෙවණ ක්‍රමයෙන් අඩු කිරීමෙන් ශක්තිමත් කරනු ලැබේ.",
    "දඬු කැබැල්ලක සිට ක්ෂේත්‍ර සූදානම් පැළයක් දක්වා පොදුවේ පුළුල් අදියර තුනක් අනුගමනය කරයි. මුල් ඇතිවීමේ අදියරේදී, ආසන්න වශයෙන් පළමු මාස 0 සිට 3 දක්වා, මුල් වර්ධනය වන අතරතුර තෙතමනය නැතිවීම වැළැක්වීමට කැපුම් ඉහළ ආර්ද්‍රතා පොලිතින් කූඩාරම් හෝ ආවරණ යටතේ තබනු ලැබේ. මුල් ඇති වූ පසු, පැළ දැඩි කිරීමේ හා පරිණත වීමේ අදියරකට (මාස 3 සිට 6 දක්වා) ඇතුළු වන අතර, ඒවා ක්‍රමයෙන් විවෘත කෙත් තත්ත්වයන්ට සූදානම් කිරීමට වායුගෝලීය වාතයට හා හිරු එළියට නිරාවරණය කරනු ලැබේ. මාස 12 සිට 18 දක්වා වන විට, නර්සරි පැළ සාමාන්‍යයෙන් ශක්තිමත් මූල පද්ධතියක් හා කොළ කිහිපයක් වර්ධනය කර ඇති අතර, ප්‍රධාන කෙත්වලට බද්ධ කිරීමට සූදානම් වේ.",
    "නව තේ වගාවක් සඳහා ඉඩම් තෝරාගැනීමේදී, පස් ගැඹුර සෙන්ටිමීටර් 50කට වඩා වැඩි සහ ගල් ප්‍රතිශතය 20%ට අඩු, එගිලෙන, හොඳින් ජලය බැහැරවන ප්‍රදේශ වඩාත් සුදුසුය, එහෙත් වී කුඹුරු හෝ ඇල මාර්ග අසල පිහිටි බෑවුම්, සමතලා, ඛාදනයට ලක්වූ හෝ ගල් සහිත ඉඩම් මගහැරිය යුතුය. ඉඩම් සකස් කිරීම ආරම්භ වන්නේ, විශේෂයෙන් Poria රෝගය ආසාදිත ප්‍රදේශවල, විස්තාරක යන්ත්‍ර භාවිතයෙන් පැරණි ශාක වර්ග ඉවත් කිරීමෙන් වන අතර, ඉන් අනතුරුව ගැඹුරු කැණීම සහ ආසාදිත මූල දහනය කිරීම, හෙක්ටයාරයකට කිලෝග්‍රෑම් 1250ක් ලෙස ඩොලමයිට් යෙදීම, උස්ම බෑවුමෙන් ආරම්භ කරමින් සිදු කරනු ලැබේ. අධික වැසි කාලවලදී වැඩ මගහැරීම, කුඩා කොටස්වලින් ඉඩම් සකස් කිරීම සහ ඛාදනය අවම කිරීමට වහාම සිටුවීම වැනි පස සංරක්ෂණ ක්‍රියාමාර්ග අනුගමනය කළ යුතුය. පස ප්‍රතිසංස්කරණය සිදු කරනු ලබන්නේ ගෝතමාලා හෝ මානා තණකොළ මාස 18-24ක් වගා කිරීමෙන් වන අතර, එමගින් සාරවත්බව වැඩි දියුණු කිරීම, පළිබෝධ හා රෝග පාලනය, පෙර භෝගවලින් විෂ ද්‍රව්‍ය ඉවත් කිරීම, පස් ව්‍යුහය වැඩිදියුණු කිරීම සහ තෙතමනය රඳවා ගැනීම සඳහා වසුන් සැපයීම සිදු කරයි.",
    "තේ සිටුවීම ග්‍රීෂ්ම ඍතුවේ මුල් භාගයේදී, ප්‍රතිසංස්කරණ තණකොළ බිම් මට්ටමින් කපා කන්ටුර් රේඛා ඔස්සේ පේළිවලට තැබීමෙන් ආරම්භ විය යුතු අතර, තේ මෙටර් 1.2 x 0.6ක පරතරයකින් මුල් තණකොළ පේළි අතර සිටුවනු ලැබේ. න්‍යායික සිටුවීමේ ඝනත්වය වැඩි විය හැකි වුවත්, ජලනිකාස, ටෙරස්, මාර්ග වැනි ප්‍රායෝගික සාධක ගණන අඩු කරන බැවින්, හෙක්ටයාරයකට පැළ 11,000ක් (අක්කරයකට පැළ 4,500ක්) අවම ඝනත්වයක් පවත්වා ගත යුතුය. කන්ටුර් රේඛා ඔස්සේ 'A' රාමුවක් හෝ මාර්ග සලකුණු කරන උපකරණයක් භාවිතයෙන් සලකුණු කරන ලද සිටුවීමේ වළවල් හෝ අගල්, නිර්දේශිත ප්‍රමාණයට කැණීම කර, සිටුවීමට සති 2-3කට පෙර කොම්පෝස්ට් හෝ කාබනික ද්‍රව්‍ය පුරවා තිබිය යුතුය. මාස 6-12ක් වයසැති නිරෝගී, ශක්තිමත් තේ පැළ භාවිතා කළ යුතු අතර, නෙමටෝඩා ව්‍යාප්ත ප්‍රදේශවල Furadan හෝ Nemacur වැනි නෙමටිසයිඩයක් (වළක් සඳහා ග්‍රෑම් 7) යෙදිය යුතුය. සිටුවීමෙන් පසු, කපන ලද තණකොළ පේළි අතර වසුනක් ලෙස භාවිතා කළ යුතු අතර, සුළඟට එරෙහිව පැළවලට සහාය දීමට කණු භාවිතා කළ යුතු අතර, පස ඛාදනය අඩු කිරීමට Desmodium ovalifolium හෝ Stylosanthus gracilis වැනි පහත් බඳින ආවරණ භෝග වගා කළ හැක.",
  ],
  ar: [
    "بدلاً من زراعة نباتات الشاي مباشرة في الحقول المفتوحة، تُكاثر المزرعة هنا شتلات استنساخ VP (المتكاثرة خضريًا) الموحدة وعالية الجودة في ظل ظروف خاضعة للتحكم. عقلة بورقة واحدة تُؤخذ من شجيرة أم مثبتة الجودة، تُجذَّر وتُربّى حتى تصبح قوية بما يكفي للحقل. كان الشاي في سريلانكا يُزرع تقليديًا من البذور، لكن المزارع الحديثة اليوم تستخدم العقل بشكل حصري تقريبًا، لأن الاستنساخ يحافظ على الصفات الدقيقة للشجيرة الأم المثبتة الجودة. وتؤتي العناية الإضافية التي تقدمها هذه المشتلة للنباتات الصغيرة ثمارها: إذ تترسخ بنجاح نحو 95% من الشتلات التي تغادرها بعد الزراعة.",
    "يجب أن يكون الموقع محميًا جيدًا من الرياح السائدة، مع تعرضه لأشعة الشمس حتى تستفيد النباتات النامية من دفئها. في المناطق الباردة، ينبغي اختيار موقع يزيد من التعرض لأشعة الشمس، بينما في المناطق الحارة يكون بعض التظليل من حرارة الشمس الكاملة أمرًا ضروريًا. يجب تجنب المناطق المنخفضة المعرضة للفيضانات أثناء الأمطار أو لخطر الصقيع خلال الأشهر الجافة. القرب من مصدر مياه جيد شرط أساسي. يجب أن تكون تربة المنطقة جيدة الصرف وسهلة التفتت. عادةً ما تكون التربة جيدة الصرف في المناطق الاستوائية الرطبة ذات لون مائل للحمرة. يجب فحص درجة الحموضة (pH) لكل من التربة السطحية والتربة تحت السطحية. تعتبر درجة الحموضة بين 4.5 و5.8 مقبولة، لكن النطاق الأمثل المتعارف عليه عمومًا هو من 4.5 إلى 5.5.",
    "لإنشاء مشتل، اختر موقعًا قريبًا من موقع تكاثر مناسب أو عليه مباشرة لتقليل نقل التربة. اختر أرضًا مستوية أو منحدرة بلطف لتجهيز الأحواض. في حال استخدام أرض منحدرة، يجب إنشاء الأحواض على طول خطوط الكنتور. يجب أن يكون عرض كل حوض 1.07 متر (3.5 قدم) وبطول مناسب، مع ممر بعرض 30 سم على كل جانب. احفر التربة حتى عمق 38 سم (15 بوصة)، ثم املأ القاع بطبقة من الحصى والحجارة بسمك 5-7 سم (2-3 بوصة) لتحسين الصرف، تليها طبقة تربة لرفع الحوض 15-23 سم (6-9 بوصة) فوق مستوى الأرض. ومع ذلك، لا تُحتاج طبقة الصرف في التربة الرملية. يجب أن يكون سطح الحوض مائلًا قليلًا باتجاه قنوات الصرف لضمان تدفق المياه بشكل جيد.",
    "يجب أن يكون للوسط الزراعي الجيد درجة حموضة تتراوح بين 4.5 و5.5، وأن يكون خاليًا من الآفات والأمراض، وأن يتمتع بقدرة مناسبة على الاحتفاظ بالمياه، ويضمن صرفًا جيدًا. كذلك يجب ألا يكون خصبًا أكثر من اللازم، لأن الخصوبة الزائدة قد تؤدي إلى نمو غير متوازن للنبات وانخفاض الجودة. اختبر دائمًا درجة حموضة كل من التربة السطحية وتحت السطحية قبل الاستخدام، مع التأكد من عدم استخدام تربة تتجاوز درجة حموضتها 5.5. بالنسبة لمشاتل الشاي، تشمل الأوساط الزراعية المناسبة تربة غواتيمالا أو مانا، وتربة الغابات، والتربة تحت السطحية، وتربة مزارع الشاي. تُختار هذه الأتربة لصرفها الجيد ومحتواها العضوي وتوافقها مع نباتات الشاي، مما يضمن نموًا صحيًا للشتلات.",
    "لتحضير أكياس المشتل في زراعة الشاي، استخدم أكمام بولي إيثيلين شفافة مقاس 150، مفتوحة من الجانبين. الحجم القياسي هو 23 سم (9 بوصة) ارتفاعًا و10 سم (4 بوصات) عرضًا. لضمان صرف جيد، اثقب حوالي 20-30 ثقبًا صغيرًا على جانبي كل كم. عند ملء الأكمام، تأكد من رص التربة بإحكام دون أن تكون قاسية جدًا أو رخوة جدًا، مع الحفاظ على رطوبة ثابتة. إذا كانت التربة جافة قبل الملء، فستسقط بسهولة من الأكمام المغلقة عند الطرفين. وإذا تُركت التربة داخل الأكمام لتجف، سيكون من الصعب جدًا ترطيبها مرة أخرى لاحقًا. قبل الملء، أزل جميع الجذور والكتل الترابية الصلبة والحجارة من التربة.",
    "لعقل الشاي، اختر أفرعًا صحية قوية النمو ومنتصبة من شجيرات أمهات يزيد عمرها عن 4 سنوات، بعمر 3-4 أشهر في المناطق المنخفضة و6-8 أشهر في المناطق المرتفعة. استبعد الأفرع التي تحمل براعم زهرية أو علامات آفات وأمراض. استخدم الجزء شبه الخشبي بإزالة الطرفين الصلب واللين، وجهّز عقلًا أحادية العقدة بورقة واحدة وبرعم إبطي واحد بطول 1-1.5 بوصة. يجب أخذ العقل في الظل، ووضعها فورًا في الماء، وقطعها بشكل ناعم ومائل: فوق العقدة مباشرة وبمقدار 1-1.5 بوصة أسفل العقدة بالقرب من البرعم.",
    "قبل الزراعة، يجب ترطيب التربة قليلًا وضغطها برفق. يُمسك ساق العقلة بين الإبهام والسبابة وتُدخل عموديًا في التربة حتى إبط الورقة. لا يُفضل استخدام طريقة الزراعة المائلة.",
    "في مشاتل الشاي، يُعد التظليل بعد الزراعة أمرًا بالغ الأهمية لمنع الذبول وحروق الشمس والحفاظ على الرطوبة. يوفَّر التظليل المنخفض باستخدام نبات Gleichenia linearis، بينما يشمل التظليل المرتفع حصائر ألياف جوز الهند أو الشباك الاصطناعية المدعومة بإطار حديدي ارتفاعه 1.8 متر، مما يحسّن عمليات المشتل رغم التكلفة الأعلى. يعتمد الري على المناخ والتربة وعمر النبات ودرجة التظليل، مع ري أكثر تكرارًا في الطقس الجاف وأقل في فترات الأمطار. يمكن أن يتسبب الري الزائد في نمو الطحالب والأمراض. يجب أن يبدأ التسميد بعد بدء تكوّن الجذور، أي بعد 6-8 أسابيع في المناطق المنخفضة و10-12 أسبوعًا في المناطق المرتفعة، باستخدام T65 MAP أو T65 DAP. قبل الزراعة في الحقل، يتم تصليب النباتات بتقليل الري والتظليل تدريجيًا بدءًا من الشهر 4-6، لتهيئتها لظروف الحقل.",
    "يمر الانتقال من العقلة إلى الشتلة الجاهزة للحقل عمومًا بثلاث مراحل رئيسية. في مرحلة التجذير، أول 0 إلى 3 أشهر تقريبًا، تُحفظ العقل تحت خيام أو أغطية بلاستيكية عالية الرطوبة لمنع فقدان الرطوبة أثناء نمو الجذور. وبعد التجذير، تدخل النباتات مرحلة التصليب والنضج، من حوالي 3 إلى 6 أشهر، حيث تُعرَّض تدريجيًا للهواء الطبيعي وضوء الشمس لتحضيرها لظروف الحقل المفتوح. وبحلول 12 إلى 18 شهرًا تقريبًا، تكون نباتات المشتلة قد كوّنت عادةً نظامًا جذريًا قويًا وأوراقًا متعددة، مما يجعلها جاهزة للزراعة في الحقول الرئيسية.",
    "عند اختيار أرض لزراعة شاي جديدة، تُعد المناطق المتموجة جيدة الصرف ذات عمق تربة يزيد عن 50 سم ونسبة صخور أقل من 20% مثالية، بينما يجب تجنب الأراضي شديدة الانحدار أو المستوية أو المتآكلة أو الصخرية القريبة من حقول الأرز أو الجداول. يبدأ إعداد الأرض بإزالة الغطاء النباتي القديم، خاصة في المناطق المصابة بمرض Poria، باستخدام آلات الرفع، يليه الحرث العميق وحرق الجذور المصابة، وتطبيق الدولوميت بمعدل 1250 كجم/هكتار، بدءًا من أعلى منحدر. يجب اتباع ممارسات حفظ التربة، مثل تجنب العمل أثناء الأمطار الغزيرة، وتجهيز الأرض على شكل قطع صغيرة، والزراعة فورًا للحد من التآكل. يتم إصلاح التربة عن طريق زراعة عشب غواتيمالا أو مانا لمدة 18-24 شهرًا لتحسين الخصوبة، ومكافحة الآفات والأمراض، والتخلص من السموم من المحاصيل السابقة، وتحسين بنية التربة، وتوفير غطاء للاحتفاظ بالرطوبة.",
    "يجب أن تبدأ زراعة الشاي في بداية موسم الرياح الموسمية، بقطع أعشاب الإصلاح عند مستوى الأرض ووضعها على طول الصفوف وفق خطوط الكنتور، مع زراعة الشاي بين صفوف العشب الأصلية بمسافة 1.2 م × 0.6 م. ورغم أن الكثافة النظرية للزراعة قد تكون أعلى، فإن عوامل عملية مثل قنوات الصرف والمدرجات والممرات والطرق تقلل هذا العدد، لذا يجب الحفاظ على كثافة لا تقل عن 11,000 نبتة/هكتار (4,500 نبتة/فدان). يجب حفر حفر أو خنادق الزراعة، المحددة باستخدام إطار على شكل \"A\" أو جهاز تتبع الطرق على طول خطوط الكنتور، بالحجم الموصى به وملؤها بالسماد أو المواد العضوية قبل 2-3 أسابيع من الزراعة. يجب استخدام شتلات شاي صحية وقوية عمرها 6-12 شهرًا، وفي المناطق الموبوءة بالنيماتودا، يجب استخدام مبيد نيماتودا مثل Furadan أو Nemacur (7 جم/حفرة). بعد الزراعة، يجب استخدام قصاصات العشب كغطاء بين الصفوف، واستخدام أوتاد لدعم النباتات ضد الرياح، ويمكن زراعة محاصيل غطاء زاحفة منخفضة مثل Desmodium ovalifolium أو Stylosanthus gracilis للحد من تآكل التربة.",
  ],
  it: [
    "Anziché coltivare le piante di tè direttamente nei campi aperti, la tenuta propaga qui, in condizioni controllate, piantine clone VP (Vegetativamente Propagate) uniformi e di alta qualità. Una talea a foglia singola viene prelevata da una pianta madre selezionata, radicata e cresciuta finché non è abbastanza forte per il campo. Il tè dello Sri Lanka veniva tradizionalmente coltivato da seme, ma le piantagioni moderne oggi usano quasi esclusivamente talee, poiché la clonazione preserva esattamente le caratteristiche di una pianta madre selezionata. La cura extra che questo vivaio dedica alle piante giovani ripaga: circa il 95% delle piantine che escono da qui si stabilisce con successo una volta trapiantato.",
    "Il sito dovrebbe essere ben riparato dal vento prevalente, pur essendo esposto al sole in modo che le piante in crescita possano beneficiare del suo calore. Nelle zone fredde, il sito dovrebbe essere scelto per massimizzare l'esposizione al sole, mentre nelle zone calde è essenziale un certo riparo dal calore intenso del sole. Bisogna evitare le aree basse soggette ad allagamenti durante le piogge o a gelate durante i mesi secchi. La vicinanza a una buona fonte d'acqua è un requisito fondamentale. Il suolo della zona dovrebbe avere un buon drenaggio ed essere friabile. I terreni ben drenati nei tropici umidi sono generalmente di colore rossastro. Sia il terreno superficiale che il sottosuolo dovrebbero essere testati per il pH. Un pH tra 4,5 e 5,8 è accettabile, ma l'intervallo ottimale generalmente riconosciuto è tra 4,5 e 5,5.",
    "Per stabilire un vivaio, scegliere una posizione vicina o all'interno di un sito di propagazione adatto per ridurre al minimo il trasporto del terreno. Selezionare un terreno pianeggiante o leggermente in pendenza per la preparazione delle aiuole. Se si utilizza un terreno in pendenza, le aiuole devono essere costruite seguendo le curve di livello. Ogni aiuola dovrebbe essere larga 1,07 metri (3,5 piedi) e di lunghezza a piacere, con un sentiero di un piede su ciascun lato. Scavare il terreno fino a una profondità di 38 cm (15 pollici), quindi riempire il fondo con uno strato di 5-7 cm (2-3 pollici) di ghiaia e pietre per il drenaggio, seguito da terreno per sollevare l'aiuola di 15-23 cm (6-9 pollici) sopra il livello del suolo. Tuttavia, lo strato di drenaggio non è necessario per i terreni sabbiosi. La superficie dell'aiuola dovrebbe avere una leggera pendenza verso i canali di scolo per un corretto deflusso dell'acqua.",
    "Un buon substrato dovrebbe avere un pH compreso tra 4,5 e 5,5, essere privo di parassiti e malattie, possedere un'adeguata capacità di trattenere l'acqua e garantire un buon drenaggio. Inoltre, non dovrebbe essere troppo fertile, poiché una fertilità eccessiva può portare a una crescita squilibrata delle piante e a una qualità ridotta. Testare sempre il pH sia del terreno superficiale che del sottosuolo prima dell'uso, assicurandosi di non utilizzare terreno con un pH superiore a 5,5. Per i vivai di tè, i substrati adatti includono terra del Guatemala o Mana, terra di giungla, sottosuolo e terra da piantagione di tè. Questi terreni vengono scelti per il loro buon drenaggio, il contenuto organico e la compatibilità con le piante di tè, garantendo una crescita sana delle piantine.",
    "Per preparare i sacchetti da vivaio nella coltivazione del tè, utilizzare manicotti in polietilene trasparente di calibro 150, aperti su entrambi i lati. La dimensione standard è di 23 cm (9 pollici) di altezza e 10 cm (4 pollici) di larghezza. Per garantire un drenaggio adeguato, praticare circa 20-30 piccoli fori sui lati di ciascun manicotto. Durante il riempimento dei manicotti, assicurarsi che il terreno sia compattato saldamente ma non troppo duro o troppo sciolto, e mantenere un'umidità costante. Se il terreno è secco prima del riempimento, cadrà facilmente dai manicotti sigillati. Se si lascia asciugare il terreno all'interno dei manicotti, sarà molto difficile reidratarlo in seguito. Prima del riempimento, rimuovere tutte le radici, le zolle dure e le pietre dal terreno.",
    "Per le talee di tè, selezionare germogli sani, eretti e vigorosi provenienti da piante madri di oltre 4 anni, con un'età di 3-4 mesi nelle zone basse e 6-8 mesi nelle zone alte. Scartare i germogli con boccioli o segni di parassiti e malattie. Utilizzare la parte semi-legnosa rimuovendo le estremità dure e morbide, e preparare talee a nodo singolo con una foglia e una gemma ascellare, lunghe 1-1,5 pollici. Le talee devono essere prelevate all'ombra, poste immediatamente in acqua e tagliate in modo netto e obliquo: appena sopra il nodo e 1-1,5 pollici sotto il nodo vicino alla gemma.",
    "Prima della semina, il terreno dovrebbe essere leggermente inumidito e delicatamente pressato. Lo stelo della talea dovrebbe essere tenuto tra pollice e indice e inserito verticalmente nel terreno fino all'ascella della foglia. Il metodo obliquo non è consigliato.",
    "Nei vivai di tè, l'ombreggiatura dopo la semina è fondamentale per prevenire l'appassimento, le scottature solari e mantenere l'umidità. L'ombra bassa è fornita dalla Gleichenia linearis, mentre l'ombra alta prevede stuoie di cocco o reti sintetiche sostenute da una struttura in ferro di 1,8 m, che migliora la gestione del vivaio nonostante i costi più elevati. L'irrigazione dipende dal clima, dal terreno, dall'età della pianta e dall'ombreggiatura, con annaffiature più frequenti nei periodi secchi e meno frequenti in quelli piovosi. Un'irrigazione eccessiva può causare muschio e malattie. La concimazione dovrebbe iniziare dopo l'inizio della radicazione, cioè 6-8 settimane nelle zone basse e 10-12 settimane nelle zone alte, utilizzando T65 MAP o T65 DAP. Prima del trapianto, le piante vengono irrobustite riducendo gradualmente acqua e ombra a partire dai 4-6 mesi, per prepararle alle condizioni di campo.",
    "Dalla talea alla piantina pronta per il campo si susseguono generalmente tre fasi principali. Nella fase di radicazione, all'incirca i primi 0-3 mesi, le talee vengono tenute sotto teli o coperture in polietilene ad alta umidità per evitare la perdita di umidità mentre le radici si sviluppano. Una volta radicate, le piante entrano in una fase di indurimento e maturazione, intorno ai 3-6 mesi, in cui vengono gradualmente esposte all'aria e alla luce solare ambientali per prepararle alle condizioni di campo aperto. Verso i 12-18 mesi, le piante del vivaio hanno tipicamente sviluppato un solido apparato radicale e più foglie, risultando pronte per il trapianto nei campi principali.",
    "Nella scelta del terreno per una nuova piantagione di tè, sono ideali le aree ondulate e ben drenate, con una profondità del suolo superiore a 50 cm e una pietrosità inferiore al 20%, evitando terreni ripidi, piatti, erosi o pietrosi vicino a risaie o corsi d'acqua. La preparazione del terreno inizia con la rimozione della vecchia vegetazione, in particolare nelle aree infette dalla malattia di Poria, utilizzando verricelli, seguita da una profonda aratura e dalla bruciatura delle radici infette, dall'applicazione di dolomite a 1250 kg/ha, iniziando dal pendio più alto. Devono essere seguite pratiche di conservazione del suolo, come evitare di lavorare durante piogge intense, preparare il terreno in piccoli blocchi e piantare immediatamente per ridurre l'erosione. Il risanamento del suolo si effettua coltivando erba del Guatemala o Mana per 18-24 mesi per migliorare la fertilità, controllare parassiti e malattie, eliminare le tossine delle colture precedenti, migliorare la struttura del suolo e fornire pacciamatura per trattenere l'umidità.",
    "La piantumazione del tè dovrebbe iniziare all'inizio della stagione dei monsoni, tagliando le erbe di risanamento a livello del suolo e disponendole lungo file secondo le curve di livello, con il tè piantato tra le file d'erba originali a una distanza di 1,2 m × 0,6 m. Sebbene la densità teorica delle piante possa essere maggiore, fattori pratici come canali di scolo, terrazze, sentieri e strade ne riducono il numero, quindi si dovrebbe mantenere una densità minima di 11.000 piante/ha (4.500 piante/acro). Le buche o i solchi di semina, contrassegnati con un telaio a \"A\" o un tracciatore stradale lungo le curve di livello, devono essere scavati alla dimensione consigliata e riempiti con compost o materia organica 2-3 settimane prima della semina. Devono essere utilizzate piante di tè sane e vigorose di 6-12 mesi, e nelle aree infestate da nematodi va applicato un nematocida come Furadan o Nemacur (7 g/buca). Dopo la semina, gli sfalci d'erba dovrebbero essere usati come pacciame tra le file, si dovrebbero usare tutori per sostenere le piante contro il vento, e colture di copertura basse e striscianti come Desmodium ovalifolium o Stylosanthus gracilis possono essere coltivate per ridurre l'erosione del suolo.",
  ],
  de: [
    "Statt Teepflanzen direkt im offenen Feld anzubauen, vermehrt das Anwesen hier unter kontrollierten Bedingungen einheitliche, hochwertige VP-(vegetativ vermehrte) Klonsetzlinge. Ein Einblattsteckling von einem bewährten Mutterstrauch wird bewurzelt und aufgezogen, bis er stark genug fürs Feld ist. Sri Lankas Tee wurde traditionell aus Samen gezogen, doch moderne Plantagen verwenden heute fast ausschließlich Stecklinge, da das Klonen die genauen Eigenschaften eines bewährten Mutterstrauchs bewahrt. Die zusätzliche Pflege, die diese Baumschule jungen Pflanzen zukommen lässt, zahlt sich aus: Rund 95 % der Setzlinge, die sie verlassen, wachsen nach dem Umpflanzen erfolgreich an.",
    "Der Standort sollte gut vor dem vorherrschenden Wind geschützt sein und gleichzeitig der Sonne ausgesetzt sein, damit die wachsenden Pflanzen von ihrer Wärme profitieren können. In kalten Gebieten sollte ein Standort gewählt werden, der die Sonneneinstrahlung maximiert, während in heißen Gebieten ein gewisser Schutz vor der vollen Sonnenhitze unerlässlich ist. Tiefliegende Gebiete, die während der Regenzeit überflutungsgefährdet sind oder in den Trockenmonaten von Frost bedroht sind, sollten vermieden werden. Die Nähe zu einer guten Wasserquelle ist Voraussetzung. Der Boden vor Ort sollte gut durchlässig und krümelig sein. Gut durchlässige Böden in den feuchten Tropen sind meist rötlich gefärbt. Sowohl der Ober- als auch der Unterboden sollten auf den pH-Wert getestet werden. Ein pH-Wert zwischen 4,5 und 5,8 ist akzeptabel, wobei der allgemein anerkannte optimale Bereich bei 4,5 bis 5,5 liegt.",
    "Zur Anlage einer Baumschule sollte ein Standort in der Nähe oder direkt an einem geeigneten Vermehrungsort gewählt werden, um den Bodentransport zu minimieren. Für die Beetvorbereitung sollte flaches oder leicht abfallendes Gelände gewählt werden. Bei Hanglage sollten die Beete entlang der Höhenlinien angelegt werden. Jedes Beet sollte 1,07 Meter (3,5 Fuß) breit und beliebig lang sein, mit einem 30 cm breiten Pfad auf jeder Seite. Der Boden wird bis zu einer Tiefe von 38 cm (15 Zoll) ausgehoben, danach wird der Boden mit einer 5–7 cm (2–3 Zoll) dicken Schicht aus Schutt und Steinen zur Entwässerung gefüllt, gefolgt von Erde, um das Beet 15–23 cm (6–9 Zoll) über das Bodenniveau anzuheben. Bei sandigen Böden ist diese Drainageschicht jedoch nicht erforderlich. Die Oberfläche des Beetes sollte ein leichtes Gefälle zu den Abflussrinnen aufweisen, um einen ordnungsgemäßen Wasserabfluss zu gewährleisten.",
    "Ein gutes Substrat sollte einen pH-Wert zwischen 4,5 und 5,5 haben, frei von Schädlingen und Krankheiten sein, eine angemessene Wasserhaltekapazität besitzen und eine gute Drainage gewährleisten. Zudem sollte es nicht zu fruchtbar sein, da übermäßige Fruchtbarkeit zu unausgewogenem Pflanzenwachstum und geringerer Qualität führen kann. Testen Sie vor der Verwendung stets den pH-Wert von Ober- und Unterboden und stellen Sie sicher, dass kein Boden mit einem pH-Wert über 5,5 verwendet wird. Für Tee-Baumschulen eignen sich Guatemala- oder Mana-Erde, Dschungelerde, Unterboden und Teeplantagenerde. Diese Böden werden wegen ihrer guten Drainage, ihres organischen Gehalts und ihrer Verträglichkeit mit Teepflanzen ausgewählt, was ein gesundes Wachstum der Sämlinge gewährleistet.",
    "Zur Vorbereitung der Anzuchtbeutel im Teeanbau werden transparente, an beiden Seiten offene Polyethylenhülsen der Stärke 150 verwendet. Die Standardgröße beträgt 23 cm (9 Zoll) Höhe und 10 cm (4 Zoll) Breite. Um eine ausreichende Drainage zu gewährleisten, sollten etwa 20–30 kleine Löcher an den Seiten jeder Hülse angebracht werden. Beim Befüllen der Hülsen sollte die Erde fest, aber nicht zu hart oder zu locker verdichtet werden, wobei eine gleichmäßige Feuchtigkeit beizubehalten ist. Ist die Erde vor dem Befüllen trocken, fällt sie leicht aus den an den Enden verschlossenen Hülsen heraus. Trocknet die Erde in den Hülsen aus, lässt sie sich später nur sehr schwer wieder befeuchten. Vor dem Befüllen sollten alle Wurzeln, harten Erdklumpen und Steine aus der Erde entfernt werden.",
    "Für Teestecklinge werden gesunde, kräftig wachsende, aufrechte Triebe von über 4 Jahre alten Mutterbüschen ausgewählt, im Tiefland 3–4 Monate und im Hochland 6–8 Monate alt. Triebe mit Blütenknospen oder Anzeichen von Schädlingen und Krankheiten sind auszusortieren. Verwendet wird der halbverholzte Teil, wobei das harte und das weiche Ende entfernt werden. Es werden Einknoten-Stecklinge mit einem Blatt und einer Achselknospe von 1–1,5 Zoll Länge vorbereitet. Die Stecklinge sollten im Schatten geschnitten, sofort in Wasser gelegt und glatt und schräg geschnitten werden: direkt oberhalb des Knotens und 1–1,5 Zoll unterhalb des Knotens nahe der Knospe.",
    "Vor dem Pflanzen sollte der Boden leicht befeuchtet und sanft angedrückt werden. Der Stiel des Stecklings wird zwischen Daumen und Zeigefinger gehalten und senkrecht bis zur Blattachsel in den Boden eingeführt. Die Schrägpflanzung wird nicht empfohlen.",
    "In Tee-Baumschulen ist die Beschattung nach dem Pflanzen entscheidend, um Welken und Sonnenbrand zu verhindern und die Feuchtigkeit zu erhalten. Leichte Beschattung erfolgt mit Gleichenia linearis, während starke Beschattung Kokosmatten oder synthetische Netze umfasst, die von einem 1,8 m hohen Eisenrahmen getragen werden. Trotz höherer Kosten verbessert dies den Baumschulbetrieb. Die Bewässerung richtet sich nach Klima, Boden, Pflanzenalter und Beschattung, mit häufigerer Bewässerung bei trockenem Wetter und selteneren in Regenperioden. Übermäßiges Gießen kann Moos und Krankheiten verursachen. Die Düngung sollte nach Beginn der Wurzelbildung beginnen, also 6–8 Wochen im Tiefland und 10–12 Wochen im Hochland, mit T65 MAP oder T65 DAP. Vor der Verpflanzung werden die Pflanzen abgehärtet, indem Wasser und Beschattung ab dem 4.–6. Monat schrittweise reduziert werden, um sie auf Feldbedingungen vorzubereiten.",
    "Vom Steckling bis zum feldreifen Setzling durchläuft die Pflanze im Allgemeinen drei grobe Phasen. In der Bewurzelungsphase, etwa den ersten 0 bis 3 Monaten, werden die Stecklinge unter Polyethylenzelten oder -abdeckungen mit hoher Luftfeuchtigkeit gehalten, um Feuchtigkeitsverlust zu verhindern, während sich die Wurzeln entwickeln. Sobald sie verwurzelt sind, treten die Pflanzen in eine Abhärtungs- und Reifephase ein (etwa 3 bis 6 Monate), in der sie schrittweise der Umgebungsluft und dem Sonnenlicht ausgesetzt werden, um sie auf Freilandbedingungen vorzubereiten. Nach etwa 12 bis 18 Monaten haben die Baumschulpflanzen typischerweise ein kräftiges Wurzelsystem und mehrere Blätter entwickelt und sind bereit für die Verpflanzung auf die Hauptfelder.",
    "Bei der Auswahl von Land für neue Teeplantagen sind wellige, gut durchlässige Flächen mit einer Bodentiefe von mehr als 50 cm und weniger als 20 % Steinanteil ideal, während steile, flache, erodierte oder steinige Flächen in der Nähe von Reisfeldern oder Bächen vermieden werden sollten. Die Landvorbereitung beginnt mit der Entfernung der alten Vegetation, insbesondere in von der Poria-Krankheit befallenen Gebieten, mittels Seilwinden, gefolgt von tiefem Umgraben und Verbrennen infizierter Wurzeln, dem Ausbringen von Dolomit mit 1250 kg/ha, beginnend am höchsten Hang. Bodenschutzmaßnahmen müssen befolgt werden, wie das Vermeiden von Arbeiten bei starkem Regen, die Vorbereitung des Landes in kleinen Blöcken und sofortiges Pflanzen zur Reduzierung der Erosion. Die Bodensanierung erfolgt durch den Anbau von Guatemala- oder Mana-Gras über 18–24 Monate, um die Fruchtbarkeit zu verbessern, Schädlinge und Krankheiten zu bekämpfen, Toxine aus Vorkulturen zu beseitigen, die Bodenstruktur zu verbessern und Mulch zur Feuchtigkeitsspeicherung bereitzustellen.",
    "Die Teepflanzung sollte zu Beginn der Monsunzeit beginnen, indem Regenerationsgras bodennah geschnitten und entlang der Höhenlinien in Reihen gelegt wird, wobei der Tee zwischen den ursprünglichen Grasreihen mit einem Abstand von 1,2 m × 0,6 m gepflanzt wird. Obwohl die theoretische Pflanzendichte höher sein könnte, verringern praktische Faktoren wie Gräben, Terrassen, Wege und Straßen die Anzahl, sodass eine Mindestdichte von 11.000 Pflanzen/ha (4.500 Pflanzen/Acre) beibehalten werden sollte. Pflanzlöcher oder -gräben, die mit einem A-Rahmen oder Wegmarkierer entlang der Höhenlinien markiert werden, müssen in der empfohlenen Größe ausgehoben und 2–3 Wochen vor der Pflanzung mit Kompost oder organischem Material gefüllt werden. Es sollten gesunde, kräftige, 6–12 Monate alte Teepflanzen verwendet werden, und in nematodenbefallenen Gebieten sollte ein Nematizid wie Furadan oder Nemacur (7 g/Loch) angewendet werden. Nach dem Pflanzen sollten Grasschnittreste als Mulch zwischen den Reihen verwendet werden, Pfähle sollten die Pflanzen gegen Wind stützen, und niedrig kriechende Deckfrüchte wie Desmodium ovalifolium oder Stylosanthus gracilis können zur Verringerung der Bodenerosion angebaut werden.",
  ],
  ru: [
    "Вместо того чтобы выращивать чайные кусты сразу в открытом поле, поместье размножает здесь, в контролируемых условиях, однородные высококачественные клоновые саженцы VP (вегетативно размноженные). Однолистный черенок, взятый с проверенного маточного куста, укореняется и выращивается, пока не станет достаточно крепким для поля. Традиционно чай на Шри-Ланке выращивали из семян, но современные плантации сегодня почти исключительно используют черенки, поскольку клонирование сохраняет точные признаки проверенного материнского куста. Дополнительный уход, который питомник даёт молодым растениям, окупается: примерно 95% саженцев, покидающих его, успешно приживаются после пересадки.",
    "Участок должен быть хорошо защищён от преобладающих ветров и в то же время открыт солнцу, чтобы развивающиеся растения могли получать пользу от его тепла. В холодных районах следует выбирать место с максимальной инсоляцией, тогда как в жарких районах необходима некоторая защита от палящего солнца. Следует избегать низинных участков, подверженных затоплению во время дождей или заморозкам в засушливые месяцы. Обязательным условием является близость к хорошему источнику воды. Почва участка должна хорошо дренироваться и быть рыхлой. Хорошо дренированные почвы во влажных тропиках обычно имеют красноватый оттенок. И верхний, и нижний слои почвы следует проверить на pH. Значение pH от 4,5 до 5,8 допустимо, но оптимальным считается диапазон от 4,5 до 5,5.",
    "При закладке питомника выбирайте место рядом с подходящим участком размножения или непосредственно на нём, чтобы минимизировать перевозку почвы. Для подготовки грядок выбирайте ровный или слегка наклонный участок. При использовании склона грядки следует располагать вдоль горизонталей. Каждая грядка должна быть шириной 1,07 м (3,5 фута) и произвольной длины, с проходом шириной в один фут с каждой стороны. Выкопайте почву на глубину 38 см (15 дюймов), затем заполните дно слоем щебня и камней толщиной 5–7 см (2–3 дюйма) для дренажа, после чего досыпьте почву, чтобы поднять грядку на 15–23 см (6–9 дюймов) над уровнем земли. Однако для песчаных почв дренажный слой не требуется. Поверхность грядки должна иметь небольшой уклон в сторону дренажных канав для нормального стока воды.",
    "Хороший грунт для питомника должен иметь pH в диапазоне от 4,5 до 5,5, быть свободным от вредителей и болезней, обладать надлежащей влагоёмкостью и хорошим дренажем. Кроме того, он не должен быть слишком плодородным, поскольку избыточное плодородие может привести к несбалансированному росту растений и снижению качества. Всегда проверяйте pH верхнего и нижнего слоёв почвы перед использованием, следя за тем, чтобы не использовалась почва с pH выше 5,5. Для чайных питомников подходящими видами грунта являются гватемальская или мана-почва, лесная почва, подпочва и чайная почва. Эти почвы выбираются за хороший дренаж, содержание органики и совместимость с чайными растениями, что обеспечивает здоровый рост саженцев.",
    "Для подготовки пакетов питомника при выращивании чая используйте прозрачные полиэтиленовые рукава калибра 150 с открытыми с двух сторон. Стандартный размер — высота 23 см (9 дюймов) и ширина 10 см (4 дюйма). Для обеспечения надлежащего дренажа проделайте около 20–30 небольших отверстий по бокам каждого рукава. При заполнении рукавов следите за тем, чтобы почва была плотно утрамбована, но не слишком твёрдой или рыхлой, и поддерживайте равномерную влажность. Если почва перед заполнением сухая, она легко высыпется из запечатанных концов рукава. Если почва внутри рукава пересохнет, впоследствии её будет очень трудно снова увлажнить. Перед заполнением удалите из почвы все корни, твёрдые комья и камни.",
    "Для чайных черенков выбирайте здоровые, энергично растущие прямостоячие побеги с материнских кустов старше 4 лет, возрастом 3–4 месяца в низменных районах и 6–8 месяцев в высокогорных. Отбраковывайте побеги с цветочными почками или признаками вредителей и болезней. Используйте полуодревесневшую часть побега, удаляя твёрдый и мягкий концы, и подготавливайте однокоренные черенки с одним листом и одной пазушной почкой длиной 1–1,5 дюйма. Черенки следует срезать в тени, немедленно помещать в воду и делать срез гладким и косым: чуть выше узла и на 1–1,5 дюйма ниже узла возле почки.",
    "Перед посадкой почву следует слегка увлажнить и аккуратно уплотнить. Стебель черенка нужно держать между большим и указательным пальцами и вертикально вставлять в почву до пазухи листа. Наклонный способ посадки не рекомендуется.",
    "В чайных питомниках затенение после посадки крайне важно для предотвращения увядания, солнечных ожогов и поддержания влажности. Лёгкое затенение обеспечивается растением Gleichenia linearis, тогда как для сильного затенения используются кокосовые маты или синтетические сетки на железном каркасе высотой 1,8 м, что улучшает работу питомника, несмотря на более высокую стоимость. Полив зависит от климата, почвы, возраста растений и степени затенения: в засушливую погоду он должен быть более частым, а в дождливые периоды — реже. Избыточный полив может привести к появлению мха и болезней. Внесение удобрений следует начинать после начала укоренения, то есть через 6–8 недель в низменных районах и 10–12 недель в высокогорных, с использованием T65 MAP или T65 DAP. Перед пересадкой растения закаляют, постепенно сокращая полив и затенение начиная с 4–6 месяцев, чтобы подготовить их к полевым условиям.",
    "От черенка до готового к высадке саженца обычно проходит три основных этапа. На этапе укоренения, примерно первые 0–3 месяца, черенки держат под полиэтиленовыми тентами или укрытиями с высокой влажностью, чтобы предотвратить потерю влаги во время развития корней. После укоренения растения вступают в фазу закаливания и созревания (примерно 3–6 месяцев), когда их постепенно приучают к обычному воздуху и солнечному свету, готовя к условиям открытого поля. Примерно к 12–18 месяцам растения питомника обычно формируют крепкую корневую систему и несколько листьев, становясь готовыми к пересадке на основные поля.",
    "При выборе земли под новую чайную плантацию идеальны холмистые, хорошо дренированные участки с глубиной почвы более 50 см и каменистостью менее 20%, тогда как крутых, ровных, эродированных или каменистых участков вблизи рисовых полей или ручьёв следует избегать. Подготовка земли начинается с удаления старой растительности, особенно на участках, поражённых болезнью Poria, с помощью лебёдок, затем проводится глубокое рыхление и сжигание заражённых корней, внесение доломита из расчёта 1250 кг/га, начиная с самого высокого склона. Необходимо соблюдать меры по сохранению почвы: избегать работ во время сильных дождей, готовить землю небольшими участками и сразу же высаживать растения для снижения эрозии. Восстановление почвы проводится путём выращивания гватемальской или мана-травы в течение 18–24 месяцев для повышения плодородия, борьбы с вредителями и болезнями, устранения токсинов от предыдущих культур, улучшения структуры почвы и обеспечения мульчирования для удержания влаги.",
    "Посадку чая следует начинать в начале сезона муссонов, срезая восстановительную траву на уровне земли и укладывая её вдоль рядов по горизонталям, при этом чай высаживается между исходными рядами травы с расстоянием 1,2 м × 0,6 м. Хотя теоретическая плотность посадки может быть выше, практические факторы, такие как дренажные канавы, террасы, дорожки и дороги, уменьшают это число, поэтому следует поддерживать минимальную плотность 11 000 растений/га (4500 растений/акр). Посадочные ямы или траншеи, размеченные с помощью А-образной рамы или дорожного трассировщика вдоль горизонталей, должны быть выкопаны рекомендуемого размера и заполнены компостом или органическим веществом за 2–3 недели до посадки. Следует использовать здоровые, крепкие чайные растения возрастом 6–12 месяцев, а в районах, заражённых нематодами, применять нематицид, такой как Фурадан или Немакур (7 г на лунку). После посадки скошенную траву следует использовать в качестве мульчи между рядами. Для защиты растений от ветра используйте колья, а для снижения эрозии почвы можно выращивать низкорослые почвопокровные культуры, такие как Desmodium ovalifolium или Stylosanthus gracilis.",
  ],
  fr: [
    "Plutôt que de cultiver les théiers directement en pleine terre, le domaine propage ici, dans des conditions contrôlées, des plants clonaux VP (Propagés Végétativement) uniformes et de haute qualité. Une bouture à une feuille est prélevée sur un théier mère éprouvé, enracinée et élevée jusqu'à ce qu'elle soit assez robuste pour le champ. Le thé du Sri Lanka était traditionnellement cultivé à partir de graines, mais les plantations modernes utilisent aujourd'hui presque exclusivement des boutures, car le clonage préserve exactement les caractéristiques d'un théier mère éprouvé. Les soins supplémentaires que cette pépinière apporte aux jeunes plants portent leurs fruits : environ 95 % des plants qui en sortent s'établissent avec succès une fois transplantés.",
    "Le site doit être bien protégé du vent dominant, tout en étant exposé au soleil afin que les jeunes plants bénéficient de sa chaleur. Dans les régions froides, il convient de choisir un emplacement qui maximise l'ensoleillement, tandis que dans les régions chaudes, une certaine protection contre la chaleur intense du soleil est essentielle. Il faut éviter les zones basses sujettes aux inondations pendant les pluies ou au gel pendant les mois secs. La proximité d'une bonne source d'eau est indispensable. Le sol de la région doit être bien drainé et friable. Les sols bien drainés des tropiques humides sont généralement de couleur rougeâtre. La couche supérieure et le sous-sol doivent tous deux être testés pour le pH. Un pH compris entre 4,5 et 5,8 est acceptable, mais la plage optimale généralement admise se situe entre 4,5 et 5,5.",
    "Pour établir une pépinière, choisissez un emplacement proche ou situé sur un site de propagation adapté afin de minimiser le transport de terre. Sélectionnez un terrain plat ou en légère pente pour la préparation des planches. Si un terrain en pente est utilisé, les planches doivent être construites en suivant les courbes de niveau. Chaque planche doit mesurer 1,07 mètre (3,5 pieds) de large et avoir une longueur adaptée, avec une allée de 30 cm de chaque côté. Creusez le sol sur une profondeur de 38 cm (15 pouces), puis remplissez le fond d'une couche de 5 à 7 cm (2 à 3 pouces) de gravats et de pierres pour le drainage, suivie de terre pour surélever la planche de 15 à 23 cm (6 à 9 pouces) au-dessus du niveau du sol. Cependant, la couche de drainage n'est pas nécessaire pour les sols sableux. La surface de la planche doit présenter une légère pente vers les drains pour assurer un bon écoulement de l'eau.",
    "Un bon substrat doit avoir un pH compris entre 4,5 et 5,5, être exempt de nuisibles et de maladies, posséder une bonne capacité de rétention d'eau et assurer un bon drainage. De plus, il ne doit pas être trop fertile, car un excès de fertilité peut entraîner une croissance déséquilibrée et une qualité réduite. Testez toujours le pH de la couche supérieure et du sous-sol avant utilisation, en veillant à ne pas utiliser de sol dont le pH dépasse 5,5. Pour les pépinières de thé, les substrats adaptés comprennent la terre du Guatemala ou de Mana, la terre de jungle, le sous-sol et la terre de plantation de thé. Ces sols sont choisis pour leur bon drainage, leur teneur en matière organique et leur compatibilité avec les plants de thé, garantissant une croissance saine des semis.",
    "Pour préparer les sacs de pépinière dans la culture du thé, utilisez des manchons en polyéthylène transparent de calibre 150, ouverts des deux côtés. La taille standard est de 23 cm (9 pouces) de hauteur et 10 cm (4 pouces) de largeur. Pour assurer un bon drainage, percez environ 20 à 30 petits trous sur les côtés de chaque manchon. Lors du remplissage, veillez à ce que la terre soit tassée fermement, sans être trop dure ni trop meuble, et maintenez une humidité constante. Si la terre est sèche avant le remplissage, elle tombera facilement des manchons scellés. Laisser sécher la terre à l'intérieur des manchons rendra sa réhumidification très difficile par la suite. Avant le remplissage, retirez toutes les racines, mottes dures et pierres de la terre.",
    "Pour les boutures de thé, sélectionnez des pousses saines et vigoureuses, bien droites, provenant de théiers mères âgés de plus de 4 ans, de 3 à 4 mois dans les basses terres et de 6 à 8 mois dans les hautes terres. Rejetez les pousses portant des boutons floraux ou présentant des signes de nuisibles ou de maladies. Utilisez la partie semi-lignifiée en retirant les extrémités dures et tendres, et préparez des boutures à un seul nœud avec une feuille et un bourgeon axillaire, longues de 1 à 1,5 pouce. Les boutures doivent être prélevées à l'ombre, placées immédiatement dans l'eau, et coupées de façon nette et en biais : juste au-dessus du nœud et à 1–1,5 pouce en dessous du nœud, près du bourgeon.",
    "Avant la plantation, le sol doit être légèrement humidifié et légèrement tassé. La tige de la bouture doit être tenue entre le pouce et l'index et insérée verticalement dans le sol jusqu'à l'aisselle de la feuille. La méthode inclinée n'est pas recommandée.",
    "Dans les pépinières de thé, l'ombrage après la plantation est essentiel pour prévenir le flétrissement, les brûlures du soleil et maintenir l'humidité. Un ombrage léger est assuré par le Gleichenia linearis, tandis qu'un ombrage plus dense fait appel à des nattes de coco ou des filets synthétiques soutenus par une structure en fer de 1,8 m, ce qui améliore la gestion de la pépinière malgré un coût plus élevé. L'arrosage dépend du climat, du sol, de l'âge des plants et de l'ombrage, avec un arrosage plus fréquent par temps sec et moins fréquent pendant les périodes pluvieuses. Un arrosage excessif peut provoquer l'apparition de mousse et de maladies. L'application d'engrais doit commencer après l'initiation racinaire, soit 6 à 8 semaines dans les basses terres et 10 à 12 semaines dans les hautes terres, en utilisant du T65 MAP ou du T65 DAP. Avant la transplantation, les plants sont endurcis en réduisant progressivement l'eau et l'ombrage à partir de 4 à 6 mois, afin de les préparer aux conditions de plein champ.",
    "De la bouture au plant prêt pour le champ, on distingue généralement trois grandes étapes. Pendant la phase d'enracinement, environ les 0 à 3 premiers mois, les boutures sont maintenues sous des tentes ou bâches en polyéthylène à forte humidité pour éviter la perte d'humidité pendant le développement des racines. Une fois enracinés, les plants entrent dans une phase d'endurcissement et de maturation, autour de 3 à 6 mois, durant laquelle ils sont progressivement exposés à l'air ambiant et à la lumière du soleil pour les préparer aux conditions de plein champ. Vers 12 à 18 mois, les plants de pépinière ont généralement développé un système racinaire solide et plusieurs feuilles, les rendant prêts à être transplantés dans les champs principaux.",
    "Lors du choix d'un terrain pour une nouvelle plantation de thé, les zones vallonnées et bien drainées, avec une profondeur de sol supérieure à 50 cm et moins de 20 % de rocaille, sont idéales, tandis que les terrains escarpés, plats, érodés ou rocailleux proches des rizières ou des cours d'eau doivent être évités. La préparation du terrain commence par l'élimination de l'ancienne végétation, en particulier dans les zones touchées par la maladie de Poria, à l'aide de treuils, suivie d'un labour profond et du brûlage des racines infectées, de l'application de dolomie à raison de 1250 kg/ha, en commençant par la pente la plus haute. Des pratiques de conservation des sols doivent être respectées, comme éviter de travailler pendant les fortes pluies, préparer le terrain par petits blocs et planter immédiatement pour réduire l'érosion. La réhabilitation du sol se fait en cultivant de l'herbe du Guatemala ou de Mana pendant 18 à 24 mois afin d'améliorer la fertilité, de lutter contre les nuisibles et les maladies, d'éliminer les toxines des cultures précédentes, d'améliorer la structure du sol et de fournir un paillis pour retenir l'humidité.",
    "La plantation du thé doit débuter au début de la saison des moussons, en coupant les herbes de réhabilitation au ras du sol et en les plaçant le long des rangées en courbes de niveau, le thé étant planté entre les rangées d'herbe d'origine, avec un espacement de 1,2 m × 0,6 m. Bien que la densité théorique de plantation puisse être plus élevée, des facteurs pratiques comme les drains, les terrasses, les sentiers et les routes réduisent ce nombre, si bien qu'une densité minimale de 11 000 plants/ha (4 500 plants/acre) doit être maintenue. Les trous ou tranchées de plantation, marqués à l'aide d'un cadre en « A » ou d'un traceur de route le long des courbes de niveau, doivent être creusés à la taille recommandée et remplis de compost ou de matière organique 2 à 3 semaines avant la plantation. Des plants de thé sains et vigoureux âgés de 6 à 12 mois doivent être utilisés, et dans les zones infestées de nématodes, un nématicide tel que le Furadan ou le Nemacur (7 g/trou) doit être appliqué. Après la plantation, les résidus d'herbe coupée doivent servir de paillis entre les rangées, des tuteurs doivent être utilisés pour soutenir les plants contre le vent, et des cultures de couverture rampantes basses comme le Desmodium ovalifolium ou le Stylosanthus gracilis peuvent être cultivées pour réduire l'érosion des sols.",
  ],
  es: [
    "En lugar de cultivar las plantas de té directamente en campo abierto, la finca propaga aquí, en condiciones controladas, plantones clon VP (Propagados Vegetativamente) uniformes y de alta calidad. Un esqueje de una sola hoja se toma de una planta madre probada, enraizado y criado hasta que es lo bastante fuerte para el campo. El té de Sri Lanka se cultivaba tradicionalmente a partir de semillas, pero las plantaciones modernas usan hoy casi exclusivamente esquejes, ya que la clonación preserva exactamente los rasgos de una planta madre probada. El cuidado extra que este vivero brinda a las plantas jóvenes da sus frutos: aproximadamente el 95% de los plantones que salen de aquí logran establecerse con éxito una vez trasplantados.",
    "El emplazamiento debe estar bien protegido del viento predominante y, al mismo tiempo, expuesto al sol para que las plantas en desarrollo se beneficien de su calidez. En zonas frías conviene elegir un lugar que maximice la exposición solar, mientras que en zonas cálidas es esencial cierta protección frente al calor intenso del sol. Deben evitarse las zonas bajas propensas a inundaciones durante las lluvias o a heladas durante los meses secos. Es imprescindible estar cerca de una buena fuente de agua. El suelo de la zona debe tener buen drenaje y ser friable. Los suelos bien drenados en los trópicos húmedos suelen ser de color rojizo. Tanto la capa superior como la subyacente deben analizarse para determinar el pH. Un pH entre 4,5 y 5,8 es aceptable, aunque el rango óptimo generalmente aceptado es de 4,5 a 5,5.",
    "Para establecer un vivero, elija una ubicación cercana o dentro de un sitio de propagación adecuado, a fin de minimizar el transporte de tierra. Seleccione un terreno plano o con pendiente suave para la preparación de los semilleros. Si se utiliza terreno inclinado, los semilleros deben construirse siguiendo las curvas de nivel. Cada semillero debe tener 1,07 metros (3,5 pies) de ancho y una longitud conveniente, con un sendero de un pie a cada lado. Excave el suelo hasta una profundidad de 38 cm (15 pulgadas) y luego rellene el fondo con una capa de 5–7 cm (2–3 pulgadas) de grava y piedras para el drenaje, seguida de tierra hasta elevar el semillero entre 15 y 23 cm (6–9 pulgadas) sobre el nivel del suelo. Sin embargo, esta capa de drenaje no es necesaria en suelos arenosos. La superficie del semillero debe tener una ligera pendiente hacia los desagües para permitir un flujo de agua adecuado.",
    "Un buen sustrato debe tener un pH de entre 4,5 y 5,5, estar libre de plagas y enfermedades, poseer una adecuada capacidad de retención de agua y garantizar un buen drenaje. Además, no debe ser demasiado fértil, ya que el exceso de fertilidad puede provocar un crecimiento desequilibrado y una menor calidad de la planta. Analice siempre el pH tanto de la capa superior como de la subyacente antes de usarlas, asegurándose de no utilizar suelos con un pH superior a 5,5. Para los viveros de té, los sustratos adecuados incluyen tierra de Guatemala o Mana, tierra de bosque, subsuelo y tierra de plantación de té. Estos suelos se eligen por su buen drenaje, contenido orgánico y compatibilidad con las plantas de té, lo que garantiza un crecimiento saludable de las plántulas.",
    "Para preparar las bolsas de vivero en el cultivo de té, utilice mangas de polietileno transparente calibre 150, abiertas por ambos lados. El tamaño estándar es de 23 cm (9 pulgadas) de altura y 10 cm (4 pulgadas) de ancho. Para garantizar un drenaje adecuado, perfore entre 20 y 30 pequeños orificios en los laterales de cada manga. Al llenar las mangas, asegúrese de que la tierra quede compactada firmemente, sin quedar demasiado dura ni demasiado suelta, y mantenga una humedad constante. Si la tierra está seca antes de llenarlas, se caerá fácilmente de las mangas selladas en los extremos. Si se deja secar la tierra dentro de las mangas, será muy difícil volver a humedecerla después. Antes de llenar, retire todas las raíces, terrones duros y piedras de la tierra.",
    "Para los esquejes de té, seleccione brotes erectos, sanos y de crecimiento vigoroso, de arbustos madre de más de 4 años de edad, con 3–4 meses en zonas bajas y 6–8 meses en zonas altas. Descarte los brotes con botones florales o signos de plagas y enfermedades. Utilice la parte semi-leñosa, eliminando los extremos duros y blandos, y prepare esquejes de un solo nudo con una hoja y una yema axilar, de 1–1,5 pulgadas de longitud. Los esquejes deben tomarse a la sombra, colocarse en agua inmediatamente y cortarse de forma suave y en diagonal, justo por encima del nudo y a 1–1,5 pulgadas por debajo del nudo, cerca de la yema.",
    "Antes de plantar, el suelo debe humedecerse ligeramente y presionarse con suavidad. El tallo del esqueje debe sostenerse entre el pulgar y el índice e insertarse verticalmente en el suelo hasta la axila de la hoja. No se recomienda el método inclinado.",
    "En los viveros de té, el sombreado tras la plantación es fundamental para evitar el marchitamiento, las quemaduras solares y mantener la humedad. La sombra baja se proporciona con Gleichenia linearis, mientras que la sombra alta emplea esteras de fibra de coco o mallas sintéticas sostenidas por un marco de hierro de 1,8 m, lo que mejora las operaciones del vivero pese a su mayor costo. El riego depende del clima, el suelo, la edad de la planta y la sombra, siendo más frecuente en épocas secas y menos en épocas lluviosas. El exceso de riego puede provocar musgo y enfermedades. La aplicación de fertilizante debe comenzar tras el inicio del enraizamiento, es decir, 6–8 semanas en zonas bajas y 10–12 semanas en zonas altas, utilizando T65 MAP o T65 DAP. Antes del trasplante, las plantas se endurecen reduciendo gradualmente el riego y la sombra a partir de los 4–6 meses, para prepararlas para las condiciones de campo.",
    "Del esqueje al plantón listo para el campo se suele pasar por tres etapas generales. En la fase de enraizamiento, aproximadamente los primeros 0 a 3 meses, los esquejes se mantienen bajo carpas o cubiertas de polietileno de alta humedad para evitar la pérdida de humedad mientras se desarrollan las raíces. Una vez enraizados, las plantas entran en una fase de endurecimiento y maduración, entre los 3 y 6 meses, en la que se exponen gradualmente al aire ambiente y a la luz solar para prepararlas para las condiciones de campo abierto. Hacia los 12 a 18 meses, las plantas del vivero suelen haber desarrollado un sistema radicular fuerte y varias hojas, quedando listas para el trasplante a los campos principales.",
    "Al seleccionar terreno para nuevas plantaciones de té, son ideales las áreas onduladas y bien drenadas, con una profundidad de suelo superior a 50 cm y menos del 20 % de pedregosidad, evitando terrenos empinados, planos, erosionados o pedregosos cerca de arrozales o arroyos. La preparación del terreno comienza retirando la vegetación antigua, especialmente en zonas afectadas por la enfermedad de Poria, mediante máquinas de cabrestante, seguido de un laboreo profundo y la quema de raíces infectadas, la aplicación de dolomita a razón de 1250 kg/ha, comenzando desde la pendiente más alta. Deben seguirse prácticas de conservación del suelo, como evitar trabajar durante lluvias fuertes, preparar el terreno en bloques pequeños y plantar de inmediato para reducir la erosión. La rehabilitación del suelo se realiza cultivando pasto Guatemala o Mana durante 18–24 meses para mejorar la fertilidad, controlar plagas y enfermedades, eliminar toxinas de cultivos anteriores, mejorar la estructura del suelo y proporcionar cobertura para retener la humedad.",
    "La plantación de té debe comenzar a principios de la temporada de monzones, cortando a ras de suelo los pastos de rehabilitación y colocándolos en hileras siguiendo las curvas de nivel, con el té plantado entre las hileras de pasto originales, con un espaciado de 1,2 m × 0,6 m. Aunque la densidad teórica de plantas podría ser mayor, factores prácticos como desagües, terrazas, senderos y caminos reducen el número, por lo que debe mantenerse una densidad mínima de 11.000 plantas/ha (4.500 plantas/acre). Los hoyos o zanjas de plantación, marcados con un marco en «A» o un trazador de caminos siguiendo las curvas de nivel, deben cavarse con el tamaño recomendado y rellenarse con compost o materia orgánica 2–3 semanas antes de la plantación. Deben usarse plantas de té sanas y vigorosas de 6–12 meses, y en zonas infestadas de nematodos debe aplicarse un nematicida como Furadan o Nemacur (7 g/hoyo). Después de plantar, los recortes de pasto deben usarse como acolchado entre hileras, se deben usar estacas para sostener las plantas contra el viento, y pueden cultivarse cultivos de cobertura rastreros bajos como Desmodium ovalifolium o Stylosanthus gracilis para reducir la erosión del suelo.",
  ],
  ja: [
    "茶樹を直接露地で育てるのではなく、この農園では管理された環境のもとで、均一で高品質なVP（栄養繁殖）クローン苗をここで育てています。実績のある母樹から採取した一葉挿し木を発根させ、畑に出せるほど丈夫になるまで育てます。スリランカの茶は伝統的に種から育てられていましたが、現代のプランテーションでは今日ほぼ挿し木のみが用いられています。クローン化によって、実績のある母樹の特性をそのまま受け継ぐことができるためです。この苗床が若い苗に注ぐ手間は報われており、ここを出る苗のおよそ95％が定植後にうまく根付きます。",
    "苗床の場所は、卓越風から十分に守られている一方で日光が当たり、生育中の苗木が太陽の温かさの恩恵を受けられる場所を選ぶべきです。寒冷地では日照を最大限に確保できる場所を選び、暑い地域では強い日差しを遮る工夫が必要です。雨季に冠水しやすい低地や、乾季に霜害を受けやすい場所は避けてください。良質な水源の近くであることも必須条件です。その土地の土壌は排水性が良く、崩れやすい性質を持つべきです。湿潤な熱帯地域で排水の良い土壌は通常赤みを帯びています。表土・下層土ともにpH（酸性度）を検査する必要があります。pH4.5〜5.8であれば問題ありませんが、一般的には4.5〜5.5が最適とされています。",
    "苗床を設ける際は、土壌の運搬を最小限に抑えるため、適した繁殖場所の近くまたはその場所自体を選びます。畝の準備には平坦地または緩やかな傾斜地を選定してください。傾斜地を利用する場合は、等高線に沿って畝を作ります。各畝の幅は1.07メートル（3.5フィート）とし、長さは任意で、両側に幅30センチ（1フィート）の通路を設けます。土壌を38センチ（15インチ）の深さまで掘り、底部に排水用として5〜7センチ（2〜3インチ）厚の砂利や石を敷き、その上に土を盛って地面より15〜23センチ（6〜9インチ）高くします。ただし、砂質土壌の場合はこの排水層は不要です。畝の表面は排水溝に向けてわずかに傾斜させ、水はけを良くします。",
    "良質な育苗用土壌はpH4.5〜5.5の範囲にあり、病害虫がなく、適切な保水力と排水性を備えている必要があります。また、肥沃すぎると生育のバランスが崩れ、品質低下につながるため、過度な肥沃さは避けるべきです。使用前には必ず表土・下層土のpHを検査し、pH5.5を超える土壌は使用しないようにしてください。茶苗床に適した土壌としては、グアテマラ土またはマナ土、ジャングル土、下層土、茶園土などが挙げられます。これらの土壌は排水性が良く、有機質を含み、茶樹との相性が良いため選ばれており、健全な苗の生育を保証します。",
    "茶苗の育苗袋を準備する際は、150ゲージの透明で両端が開いたポリエチレンスリーブを使用します。標準サイズは高さ23センチ（9インチ）、幅10センチ（4インチ）です。排水性を確保するため、各スリーブの側面に20〜30個の小さな穴を開けます。土を詰める際は、硬すぎず緩すぎない程度にしっかりと詰め、湿り気を均一に保つようにします。詰める前の土が乾燥していると、密封された部分から簡単にこぼれ落ちてしまいます。また、スリーブ内の土が乾燥してしまうと、後から再び湿らせるのが非常に困難になります。詰める前に、根、硬い土塊、石などをすべて取り除いてください。",
    "茶の挿し木には、樹齢4年以上の健全な母樹から、勢いよく直立して伸びる新梢を選びます。低地では樹齢3〜4か月、高地では6〜8か月の枝を用います。花芽が付いているものや病害虫の兆候があるものは除外してください。半木質化した部分を使用し、硬い部分と柔らかい部分の両端を取り除いて、葉1枚と腋芽1つを持つ長さ1〜1.5インチの単節挿し穂を作ります。挿し穂は日陰で採取し、直ちに水に浸け、節のすぐ上と、芽の下1〜1.5インチの位置で滑らかに斜めに切断します。",
    "植え付け前には土壌を軽く湿らせ、軽く押さえておきます。挿し穂の茎を親指と人差し指で挟み、葉腋まで垂直に土中に挿し込みます。斜め挿しの方法は推奨されません。",
    "茶苗床では、植え付け後の遮光が萎凋や日焼けを防ぎ、湿度を保つために非常に重要です。低い遮光にはウラジロ（Gleichenia linearis）を用い、高い遮光にはヤシ繊維マットや合成ネットを1.8メートルの鉄製フレームで支える方法があり、コストは高くなるものの苗床の管理が向上します。灌水は気候、土壌、樹齢、遮光の程度によって異なり、乾燥した時期にはより頻繁に、雨季には控えめに行います。過剰な灌水は苔の発生や病気の原因となります。施肥は発根後、つまり低地では6〜8週間後、高地では10〜12週間後に、T65 MAPまたはT65 DAPを用いて開始します。移植前には、4〜6か月頃から灌水と遮光を徐々に減らし、圃場条件に適応させます。",
    "挿し木から畑に出せる苗になるまで、一般的に大きく3つの段階を経ます。発根期（最初のおよそ0〜3か月）には、根が育つ間の水分蒸発を防ぐため、挿し木は高湿度のポリエチレンテントや覆いの下で管理されます。発根後、苗は硬化・成熟期（およそ3〜6か月）に入り、露地の環境に備えて徐々に外気や日光にさらされます。およそ12〜18か月頃までには、苗床の苗は通常しっかりとした根系と複数の葉を形成しており、本圃への定植の準備が整います。",
    "新規の茶園用地を選定する際は、起伏があり排水が良く、土壌の深さが50センチ以上で岩石含有率が20%未満の土地が理想的で、急傾斜地、平坦地、侵食地、水田や小川に近い岩石の多い土地は避けるべきです。整地はまず、特にPoria病に感染した区域を対象にウィンチ機で古い植生を除去し、続いて深耕を行い、感染した根を焼却し、ドロマイトを1250kg/haの割合で施用し、最も高い斜面から作業を始めます。豪雨時の作業を避ける、小区画に分けて整地する、侵食を減らすためにすぐに植え付けを行うなど、土壌保全対策を遵守する必要があります。土壌の改良は、グアテマラ草またはマナ草を18〜24か月栽培することで行われ、肥沃度の向上、病害虫の防除、前作物からの毒素除去、土壌構造の改善、保水のための被覆材の提供に役立ちます。",
    "茶の植え付けはモンスーン期の初めに、改良用の草を地際で刈り取り、等高線に沿った畝に配置することから始めます。茶は元の草の畝の間に、1.2メートル×0.6メートルの間隔で植えられます。理論上の植栽密度はより高くなる場合がありますが、排水路、テラス、通路、道路といった実際的な要因により本数が減るため、最低でも11,000株/ha（4,500株/エーカー）の密度を維持する必要があります。植え穴または植え溝は、等高線に沿って「A」フレームや道路トレーサーを用いて印を付け、推奨サイズに掘り下げ、植え付けの2〜3週間前に堆肥や有機物を詰めます。健全で樹齢6〜12か月の丈夫な茶苗を使用し、線虫が多い地域ではフラダンやネマキュアなどの殺線虫剤（1穴あたり7g）を施用します。植え付け後は、刈った草を畝間の敷き草として利用し、支柱で苗を風から守り、土壌侵食を減らすためにデスモディウム・オバリフォリウムやスティロサンテス・グラシリスなどの低く這うカバークロップを植えることもあります。",
  ],
  zh: [
    "庄园不直接在露天茶园中种植茶树，而是在这里于受控条件下培育统一、优质的VP（营养繁殖）克隆茶苗。方法是从经过验证的母株上取下单叶插穗，生根培育，直到足够强壮方可移栽田间。斯里兰卡的茶树传统上以种子繁殖，但如今现代茶园几乎完全采用扦插繁殖，因为克隆能精确保留优良母株的性状。苗圃对幼苗的额外呵护也有回报：离开苗圃的茶苗约有95%能在移栽后成功成活。",
    "苗圃场地应能很好地遮挡盛行风，同时又能充分接受阳光照射，使幼苗从阳光的温暖中受益。在气候寒冷的地区应尽量选择向阳的场地，而在炎热地区则需要一定的遮荫以避免强烈日晒。应避免选择雨季容易积水或旱季易受霜冻影响的低洼地带。附近要有良好的水源。当地土壤应具有良好的排水性和疏松性。热带湿润地区排水良好的土壤通常呈红色。表土和底土都应检测酸碱度（pH值），pH值在4.5至5.8之间均可接受，但普遍认为4.5至5.5是最理想的范围。",
    "建立苗圃时，应选择靠近或位于适宜繁殖场地的位置，以减少土壤运输量。苗床应选在平地或缓坡地。若使用坡地，苗床应沿等高线修建。每个苗床宽度应为1.07米（3.5英尺），长度不限，两侧各留一英尺宽的步道。挖掘土壤至38厘米（15英寸）深，底部铺设5-7厘米（2-3英寸）厚的碎石层以利排水，再填土使苗床高出地面15-23厘米（6-9英寸）。但沙质土壤则无需铺设排水层。苗床表面应朝排水沟方向略微倾斜，以利水流通畅。",
    "优质的育苗土壤应具有4.5至5.5的pH值，不含病虫害，具备良好的保水能力和排水性。此外，土壤肥力不宜过高，否则会导致植株生长失衡、品质下降。使用前应始终检测表土和底土的pH值，确保不使用pH值超过5.5的土壤。适合茶树苗圃的土壤包括危地马拉土或马纳土、林地土、底土和茶园土。这些土壤因排水良好、有机质含量适中且与茶树相容而被选用，可确保幼苗健康生长。",
    "制作茶苗育苗袋时，应使用规格为150号的透明双面开口聚乙烯套管。标准尺寸为高23厘米（9英寸）、宽10厘米（4英寸）。为确保排水良好，应在套管两侧打20-30个小孔。填土时应确保土壤压实但不过硬或过松，并保持湿度均匀。若填装前土壤过干，容易从密封处松脱掉出。若套管内土壤变干，之后很难重新湿润。填土前应清除土壤中所有根系、硬土块和石块。",
    "选取茶树插穗时，应从4年以上的健壮母树上选取生长旺盛的直立新梢，低地茶园选3-4个月龄的枝条，高地茶园选6-8个月龄的枝条。应剔除带花蕾或有病虫害迹象的枝条。使用半木质化部位，去除过硬和过嫩的两端，制作带一叶一腋芽、长1-1.5英寸的单节插穗。剪取应在阴凉处进行，剪后立即浸入水中，切口应平滑呈斜面：芽上方紧贴节位，芽下方1-1.5英寸处切断。",
    "种植前应将土壤轻轻湿润并压实。用拇指和食指夹住插穗茎部，垂直插入土壤直至叶腋处。不建议采用斜插法。",
    "在茶苗圃中，种植后的遮荫至关重要，可防止萎蔫和日灼，并维持湿度。低位遮荫使用海金沙（Gleichenia linearis），高位遮荫则使用椰壳纤维网或合成网，配合1.8米高的铁架支撑，虽然成本较高，但能改善苗圃管理效果。浇水频率取决于气候、土壤、植株年龄和遮荫程度，旱季应增加浇水，雨季则减少。浇水过多会导致苔藓滋生和病害。施肥应在生根后开始，即低地茶园为6-8周后，高地茶园为10-12周后，使用T65 MAP或T65 DAP肥料。移栽前，应从4-6个月起逐渐减少浇水和遮荫，以使植株适应大田环境。",
    "从插穗到可移栽的茶苗，一般经历三个主要阶段。生根阶段大约在最初0至3个月，插穗被置于高湿度的塑料棚或覆盖物下，以防止根系发育期间水分流失。生根后，茶苗进入炼苗与成熟阶段（约3至6个月），逐步接触自然空气与阳光，为露天环境做准备。到约12至18个月时，苗圃茶苗通常已形成强健的根系和多片叶子，可以移栽到主茶园。",
    "选择新茶园用地时，应优先选择起伏、排水良好、土层深度超过50厘米且岩石含量低于20%的地块，避免选择陡坡、平地、侵蚀严重或靠近稻田、溪流的多石地块。整地首先使用绞盘机清除旧植被，尤其是感染紫纹羽病的区域，随后深翻并烧毁感染根系，施用白云石粉1250公斤/公顷，并从最高坡处开始作业。必须遵循水土保持措施，如避免在暴雨期间作业、分小块整地并尽快种植以减少水土流失。土壤修复通过种植危地马拉草或马纳草18-24个月来实现，以提高土壤肥力、防治病虫害、消除前作毒素、改善土壤结构并提供覆盖以保持水分。",
    "茶树种植应在季风季节初期开始，先齐地割除修复用草，并沿等高线行摆放，茶苗种植于原有草行之间，株行距为1.2米×0.6米。虽然理论种植密度可能更高，但受排水沟、梯田、道路等实际因素影响，应保持最低种植密度为11,000株/公顷（4,500株/英亩）。种植穴或种植沟应沿等高线用\"A\"字架或道路定线仪标记，按规定尺寸挖掘，并在种植前2-3周填入堆肥或有机质。应使用6-12个月龄、生长健壮的茶苗，在线虫多发区域应施用福拉丹（Furadan）或涕灭威（Nemacur）等杀线虫剂（每穴7克）。种植后应使用割下的草作行间覆盖物，并用支柱支撑幼苗防风，还可种植山蚂蝗或宽叶山蚂蝗等低矮匍匐覆盖作物以减少水土流失。",
  ],
};


// Machine-translated (Claude, 2026-08-18) generic Ceylon tea-process copy —
// same caveat as the English original (see stations.ts `verified: false`).
const PLACEHOLDER_TRANSLATIONS: Partial<Record<Exclude<LanguageCode, "en">, Record<string, StationTranslation>>> = {
  si: {
    plucking: {
      name: "නෙළීම",
      heroTagline: "වතුයායේම උයනේ තේ අතින් නෙළන අමුත්තන්.",
      sectionHeadings: ["නෙළීම"],
      sectionBodies: ["සෑම කොළයක්ම ආරම්භ වන්නේ තේ වත්තෙනි, එහිදී නෙළන්නන් සෑම අංකුරයකින්ම, කම්කරුවන් 'දෙක හමාර' ලෙස හඳුන්වන කොළ දෙක හමාරක් දක්වා, බොහෝ විට කොළ තුන හමාරක් දක්වා, දැඩි ලෙස 'අංකුරය සහ කොළ දෙකක්' යන නීතියට වඩා අතින් නෙළා ගනී. මෙම සියුම් නෙළීමේ ප්‍රමිතිය නිසාය ලංකා තේවලට එහි සියුම් ලක්ෂණය ලැබෙන්නේ. රළු කොළ පඳුරේම තබා යයි. කළු තේ සහ හරිත තේ සඳහා නෙළන කොළ ගණන වෙනස් වේ. යොදාගන්නේ නවතම වර්ධනය පමණි. අතින් නෙළීම පඳුර ආරක්ෂා කරන අතර, රසායනික ද්‍රව්‍ය වැඩිම සාන්ද්‍රණයක් සහිත කොළ තෝරාගනී, එය මෙම තත්ත්ව මට්ටමින් යන්ත්‍ර වලට අනුකරණය කළ නොහැක."],
      duration: "කොළ දිනපතා, වසර පුරාම නෙළනු ලබන අතර, නැවුම්ව තබා ගැනීම සඳහා පැය කිහිපයක් ඇතුළත කර්මාන්තශාලාවට ගෙන යනු ලැබේ.",
    },
    withering: {
      name: "මැලවීම",
      sectionHeadings: ["තට්ටු පැටවීම", "පැය 12 චක්‍රය", "තෙතමනය අහිමි වීම", "මැලවීම වැදගත් වන්නේ ඇයි"],
      sectionBodies: [
        "කෙතින් පැමිණෙන කොළ මුලින්ම දිනපතා අස්වැන්න වාර්තා කිරීමට බර කරනු ලැබේ. පසුව එය අඩි 85ක් දිග, අඩි 6ක් පළල දිගු තට්ටු ඔස්සේ තුනී ලෙස පතුරුවනු ලැබේ. එක් එක් තට්ටුවේ අඟල් 46ක පංකාවක් ආර්පීඑම් 960ක වේගයෙන් ක්‍රියාත්මක වී, වාතය බලෙන් කොළ හරහා යවමින් තෙතමනය ක්‍රමයෙන් ඉවත් කරයි. වතුයාය මෙය හඳුන්වන්නේ 'නවීන' මැලවීමේ ක්‍රියාවලිය ලෙසයි. වර්ග අඩියකට කිලෝග්‍රෑම් 2.5ක් පමණ පැටවීමේ අනුපාතයකදී, එක් තට්ටුවක් කොළ කිලෝග්‍රෑම් 1,250ක් පමණ දරයි.",
        "කොළ තට්ටුවේ පැය 12ක් රැඳී සිටී. එය පැය 4කට වරක් අතින් යටිකුරු කරනු ලබන අතර, එම චක්‍රය තුළ පැය 3ත් 4ත් අතර කාලයක් තට්ටුව යටින් තාපය යොදනු ලැබේ. උදෑසන ඉවත් කිරීමට පෙර කොළ අවසන් වරට ලිහිල් කරනු ලැබේ. මැළවුණු කොළ රෝල් කිරීමට යැවීමට පෙර නැවත බර කරනු ලැබේ.",
        "සෑම කොළ කිලෝග්‍රෑම් 100කින්ම ජලය කිලෝග්‍රෑම් 43ක් පමණ ඉවත් වේ. මෙය වර්ග අඩියක පෙට්ටියක කොළ කිලෝග්‍රෑම් 2.5ක් පරීක්ෂා කිරීමෙන් තහවුරු කරගනී. මේ අනුව කොළය මෘදු හා නම්‍යශීලී වී, පොඩි නොවී රෝල් කිරීමට සූදානම් වන විට එහි තෙතමනය 57% සිට 58% දක්වා පවතී.",
        "මැලවීම කොළය පුරා තෙතමනය සමාන කරයි. එමගින් ස්වාභාවික එන්සයිම වලට, පසුව තේවල සුවඳ හා වර්ණය නිර්මාණය කරන රසායනික වෙනස්කම් ආරම්භ කිරීමට ඉඩ සලසයි.",
      ],
      duration: "මෙම අදියර පූර්ණ පැය 12ක් පුරා ක්‍රියාත්මක වන අතර, කොළ සෑම පැය 4කටම වරක් යටිකුරු කරනු ලැබේ.",
    },
    rolling: {
      name: "රෝල් කිරීම",
      sectionHeadings: ["කොළ ඇඹරී බිඳ දැමීම", "පළමු රෝල් කිරීම", "දෙවන රෝල් කිරීම", "රෝල් කිරීම වැදගත් වන්නේ ඇයි"],
      sectionBodies: [
        "මැලවුණු කොළ රෝල් යන්ත්‍ර හරහා ගමන් කරයි. මෙය කොළයේ සෛල බිත්ති ඇඹරී බිඳ දමා, එහි ගැබ්ව ඇති යුෂ හා තෙල් නිදහස් කර, කොළය කුඩා අංශු බවට කඩා දමයි. මෙහිදී කොළයේ හැඩය සහ තේවල ශක්තිය සකස් වේ.",
        "ආරෝපණ රෝලර් දෙකකින් එකක් වාර්ගික ලෙස මැලවුණු කොළ කිලෝග්‍රෑම් 280ක් ගනී. පළමු රෝල් කිරීම මිනිත්තු 20ක් තුළ ආර්පීඑම් 30ත් 32ත් අතර වේගයෙන් සිදු වේ. ලැබෙන ඩූලි (රෝල් කළ කොළ අංශු) කන්වෙයර් එකක් ඔස්සේ කම්බි දැලකින් සමන්විත රෝල් බ්‍රේකරයකට ගමන් කරයි. එහිදී කුඩාම අංශු 'පළමු ඩූල්' ලෙස පහළට වැටී පැසවීමට යැවේ.",
        "පසුකර නොයන කොළ කන්වෙයර් එක ඔස්සේ ද්විතීයික රෝලර් දෙකකට ගමන් කරයි, මුල් කිලෝග්‍රෑම් 280ට වඩා 12% සිට 14% දක්වා ප්‍රමාණය අඩු කරමින්. දෙවන රෝල් කිරීම ආර්පීඑම් 32දී තවත් මිනිත්තු 20ක් සිදු කෙරේ. ඉන් පසු එම 'දෙවන ඩූල්' පෙරීමකින් තොරව කෙලින්ම පැසවීමට යැවේ.",
        "සෛල බිත්ති බිඳ දැමීම එන්සයිම ඔක්සිජනයට නිරාවරණය කර ඔක්සිකරණය ආරම්භ කරයි. කොළ රෝල් කරන ශක්තිය සහ කාලය අවසන් තේවල ශක්තිය සහ පෙනුම හැඩගස්වයි. කිහිප වතාවක් සිදු කරන රෝල් කිරීම්වලින් පළමුවැන්න මෘදු 'පෙර-සකස් කිරීමේ' රෝල් එකකි. තද ලෙස රෝල් කිරීමට පෙර, කොළයේම යුෂවලින් අඹරන ලද අංශු ආවරණය කිරීම එහි අරමුණයි.",
      ],
      duration: "මිනිත්තු 20 බැගින් රෝල් කිරීම් දෙකක් (මුළු මිනිත්තු 40ක්): පළමුවැන්න ආර්පීඑම් 30ත් 32ත් අතර, දෙවැන්න ආර්පීඑම් 32දී.",
    },
    fermentation: {
      name: "පැසවීම (ඔක්සිකරණය)",
      sectionHeadings: ["කොළ ඔක්සිකරණය කිරීම", "කාමරය පිරිසිදුව තබා ගැනීම", "කොළ පැහැයේ සිට තඹ පැහැයට", "කාලය නිවැරදිව තීරණය කිරීම", "කළු, හරිත, සුදු, සහ ඔලොන්ග් තේ"],
      sectionBodies: [
        "රෝල් කරන ලද කොළ, එනම් පළමු හා දෙවන ඩූල් යන දෙකම, අංශක සෙල්සියස් 25ත් 30ත් අතර උෂ්ණත්වයක් පවත්වන සිසිල්, තෙත් කාමරයක පතුරුවනු ලැබේ. එහිදී පැය 2.5ක් ඔක්සිකරණය වීමට තබන අතර, ප්‍රතික්‍රියාව සිදුවීමට ප්‍රමාණවත් ආර්ද්‍රතාවයක් හියුමිඩියෆයර් එකක් මගින් පවත්වා ගනී.",
        "කාමරය සම්පූර්ණයෙන්ම පිරිසිදුව තිබිය යුතුය: බැක්ටීරියා, එකතැන් වූ ජලය, හෝ පැරණි කොළවලින් තොරව. මන්ද බැක්ටීරියා එන්සයිම ක්‍රියාකාරිත්වය නවත්වා වර්ණය, ශක්තිය, සහ කසාය තත්ත්වය නරක් කරයි.",
        "එම පැය 2.5 තුළ කොළ පැහැති කොළ ක්‍රමයෙන් තඹ පැහැති දුඹුරු පැහැයට හැරේ. මේ අනුව කළු තේ හා සම්බන්ධ වර්ණය, ශරීරය සහ සුවඳ සම්පූර්ණයෙන්ම වර්ධනය වන අතර, එය සිදුවන්නේ මුළුමනින්ම ස්වාභාවික ඔක්සිකරණයෙන් පමණි, කිසිදු පාට හෝ රසායනික ද්‍රව්‍ය එකතු නොකර.",
        "රසය සඳහා වඩාත්ම වැදගත් පියවර මෙයයි. කාලය නිවැරදිව තීරණය කළ යුතුය: ඉතා අඩු නම් තේ තුනී වන අතර, ඉතා වැඩි නම් එය පැතලි හා අහඹු වේ.",
        "මෙතනදී නිපදවන තේ වර්ග වෙන් වන්නේද මෙයිනි. කළු තේ මැලවීම, රෝල් කිරීම, පැසවීම, පසුව පිලුස්සීම යන අනුපිළිවෙලින් යයි. හරිත තේ පැසවීම සම්පූර්ණයෙන්ම මඟහරින අතර (මැලවීම, රෝල් කිරීම, වියලීම පමණි), එය මෘදු බැවින් බොහෝ විට එහි සුමට, ඖෂධීය ලක්ෂණය නිසා පානය කරනු ලැබේ. සුදු තේ මැලවීම සහ පැසවීම යන දෙකම මඟහැර, නැවුම් කොළවල සිට කෙලින්ම වාෂ්ප කිරීම හා වියලීම දක්වා යයි. මෙම කර්මාන්තශාලාව ඔලොන්ග් තේ නිපදවන්නේ නැත. මාර්ගෝපදේශකයා එය විස්තර කරන්නේ කළු තේ වැනිම පැසුණු වර්ගයක් ලෙසින්, යන්ත්‍ර මගින් රෝල් කිරීම වෙනුවට නැවත නැවත වාෂ්ප කිරීම හා අතින් බුරුසු කිරීම මගින් සාදන ලද එකක් ලෙසිනි.",
      ],
      duration: "පළමු හා දෙවන ඩූල් යන දෙකටම පැසවීමට පැය 2.5ක් ගතවන අතර, ඉන් පසු කොළ වියලීමට ගෙන යනු ලැබේ.",
    },
    drying: {
      name: "වියලීම (පිලුස්සීම)",
      sectionHeadings: ["වියලනයට යැවීම", "කොටස් 6, මිනිත්තු 21", "සමතුලිතතාවය නිවැරදිව තබා ගැනීම", "ප්‍රතිඵලය", "නැවුම්බව රඳවා ගැනීම", "තත්ත්වයන්ගේ දාමයක්"],
      sectionBodies: [
        "වියලනයට යැවීමට පෙර, පැසුණු කොළ ලිහිල් කරනු ලැබේ. පසුව එය උණුසුම් වාතාශ්‍රය සහිත වියලනවලින් ගමන් කරයි. දර ගින්නෙන් ජනනය කරන තාපය ප්‍රධාන පංකාවක් මගින් ඇද ගනු ලබන අතර, පිවිසුම් උෂ්ණත්වය සෙල්සියස් 120ත් 130ත් අතර පවත්වා ගනී.",
        "ඇතුළත වියලනය කොටස් 6කට බෙදා ඇත. කොළ ඉහළ තැටියේ සිට මෙම කොටස් හරහා පහළ තැටි වෙත වැටෙන අතර, ඉදිරියට හා පසුපසට කරකැවෙමින් ගමන් කරයි. එය හරියටම මිනිත්තු 21කින් පිටවේ, ඒ වන විටත් පිටවන උෂ්ණත්වය සෙල්සියස් 80ක් පමණ (ෆැරන්හයිට් 140ත් 150ත් අතර) විය යුතුය.",
        "පිවිසුම් උෂ්ණත්වය 120-130°C, පිටවන උෂ්ණත්වය 80°C, හා මිනිත්තු 21යි: වියලනය නිර්මාණය කර ඇත්තේ මෙම එකතුවම පවත්වා ගැනීමටයි. කොළ නිසි ලෙස කළු පාට වීමට හේතු වන්නේද එයයි. පිවිසුම් උෂ්ණත්වය සෙල්සියස් 120ට වඩා අඩු වුවහොත්, කොළ තට්ටුව තුනී කිරීමෙන් පිටවන උෂ්ණත්වය 100°C දක්වා ළඟා වුවද, කොළ නිසි ලෙස වියළී නොයා දුඹුරු පැහැයට හැරේ. එසේ නොව පිවිසුම් උෂ්ණත්වය 150°C දක්වා වැඩි කර පිටවන උෂ්ණත්වය 75°C දක්වා පහත වැටුණහොත්, කොළ වියළී යනවා වෙනුවට තෙතමනයෙන් තෙතබරිත වේ.",
        "නිවැරදි සැකසුම්වලදී පිටවෙන්නේ හුරුපුරුදු කළු, කරකෙළින් තේ කොළයයි. අමුත්තන් වහාම උණුසුම දැනගනී. එය කර්මාන්තශාලා තට්ටුවේ ඇති උණුසුම්ම නැවතුම්වලින් එකකි.",
        "පිලුස්සීම නිවැරදි මොහොතේදීම රසායනික වෙනස්කම් නවත්වයි. එමගින් තෙතමනය 45-50% පමණ සිට 2-3% පමණට අඩු කරන අතර, එය ගබඩා කිරීම හා ප්‍රවාහනය අතරතුර තේ නැවුම්ව තබා ගැනීමට අත්‍යවශ්‍ය වේ.",
        "නමුත් අවසාන තේවල බර හා ගුණාත්මකභාවය තීරණය වන්නේ වියලනය පමණක් නොවේ. එය තත්ත්වයන්ගේ දාමයක් මත රඳා පවතී: හොඳ තත්ත්වයේ කොළ පත්‍ර, නිසි මැලවීම, නිවැරදි නිෂ්පාදන ක්‍රියාවලිය, සාර්ථක පැසවීම (සියල්ලටම වඩා තීරණාත්මක පියවර), සහ අවසානයේ වියලනයේ නිවැරදි සැකසුම.",
      ],
      duration: "කොළ හරියටම මිනිත්තු 21ක් තුළ, තදින් පවත්වාගෙන යන පිවිසුම්-සිට-පිටවීම උෂ්ණත්ව චක්‍රයක් යටතේ වියලනය හරහා ගමන් කරයි.",
    },
    sorting: {
      name: "වර්ග කිරීම හා ශ්‍රේණිගත කිරීම",
      heroTagline: "එක් එක් ශ්‍රේණිය වර්ග කරන ආකාරය දක්වන වතුයායේම තේ ශ්‍රේණි දර්ශන ලකුණු.",
      sectionHeadings: [
        "වර්ග කිරීම හා ශ්‍රේණිගත කිරීම",
        "අංකුරයේ ස්ථානය අනුව ශ්‍රේණිගත කිරීම",
        "ශ්‍රේණිගත කිරීමේ යන්ත්‍රෝපකරණ",
        "ශ්‍රේණිය, වටිනාකම, සහ අපනයනය",
        "වෙළඳපොළ මාර්ක් සහ ශ්‍රේණි නම්",
        "අස්වැන්න සහ නිමැවුම් අනුපාතය",
      ],
      sectionBodies: [
        "හරිත තේ (Green Tea) සහ කළු තේ (Black Tea) දෙකම පටන් ගන්නේ එකම පඳුරෙන් හා එකම කොළවලින්මය. ඒවා සැබවින්ම වෙන් කරන්නේ පැසවීම (ෆර්මන්ටේෂන්/ඔක්සිකරණය) නම් අදියරයි. කළු තේ එය හරහා යන නමුත් හරිත තේ එය මඟ හරියි. මෙම කර්මාන්තශාලාවේ නිෂ්පාදනයෙන් වැඩි හරියක් කළු තේය.",
        "වියළි කොළ ශ්‍රේණිගත කිරීමේ යන්ත්‍රය හරහා යන විට, එය එක් වරකින්ම එහි ආරම්භක අංකුරයේ කුමන කොටසින් ආවාද යන්න අනුව වෙන් කරනු ලැබේ: මෘදු, පහසුවෙන් කැඩෙන තුඩුව සහ ඉහළම කොළ, එනම් එක් එක් අංකුරයෙන් 2%ක් පමණ, FBOPF Extra Special බවට පත් වේ, එය හොඳම හා මිල අධිකම ශ්‍රේණියයි. යටින් තව දුරටත් ඇති කොළ BOP සහ Pekoe වැනි ශක්තිමත් ශ්‍රේණි බවට පත් වේ. වඩාත් මේරු, පහළම කොළ Dust බවට පත් වන අතර, පාවිච්චි කළ නොහැකි නටු හා කැබලි Refuse ලෙස ඉවත් කරනු ලැබේ.",
        "එම ශ්‍රේණිගත කිරීමේ යන්ත්‍රයේ, කොළ සහ මල් වැනි අංශු වෙන් හඳුනාගත හැකි කැමරා පද්ධතියක් සහිත වර්ණ වෙන්කරණයක් ඇතුළත් වන අතර, එයට අයත් නොවන ඕනෑම දෙයක් පෙරා දමයි. ශ්‍රී ලාංකික නිෂ්පාදනය කළු තේ කේන්ද්‍ර කරගෙන ඇති බැවින්, මෙම පියවර මගින් ඉතිරිව ඇති දුඹුරු, පූර්ණ ලෙස පැසවී නොමැති අංශු සහ නටු කැබලි ඉවත් කරනු ලැබේ. විවිධ දැල් ප්‍රමාණයේ පෙරහන්, අඟලකට හතරැස් සිදුරු ගණන අනුව මනිනු ලබන අතර අඟලකට සිදුරු 3ක් තරම් රළු සිට 60ක් තරම් සියුම් දක්වා පරාසයක පවතින, කිහිප වතාවක්ම කොටස් ප්‍රමාණය අනුව කොළ ශ්‍රේණි 21ක් පමණ දක්වා තවදුරටත් වෙන් කරයි. විද්‍යුත් ස්ථිති වෙන්කරණයක් ඉතිරි වන දුඹුරු පැහැති නටු කැබලිවලට රෝලර් මත ආරෝපණයක් ලබා දී ඒවා වෙන් කර ගැනීමට ඉඩ සලසන අතර, විශේෂිත යන්ත්‍ර මගින් Refuse තේ කණ්ඩායමෙන් සම්පූර්ණයෙන්ම ඉවත් කරනු ලැබේ. මෙහි කිසිදු පාටක් හෝ ලක්ෂණයක් තීන්ත හෝ එකතු කළ ද්‍රව්‍ය වලින් නොව, ස්වාභාවික සැකසුමෙන් පමණි.",
        "වටිනාකම රැඳී පවතින්නේ අංකුරයේ ස්ථානය මතය, කොළයේ ප්‍රමාණය මත පමණක් නොවේ. කොළය ඉහළින් හා මෘදු වන තරමට, එහි ශ්‍රේණියත් මිලත් වැඩි වේ. සාමාන්‍යයෙන් රස එකතු කළ තේ බෑග් වල අඩංගු වන්නේ උසස් තත්ත්වයේ කොළ නොව Dust ශ්‍රේණියයි. FBOPF Extra Special වැනි හොඳම ශ්‍රේණි ඒවායේ අපනයන වෙළඳපොළ අගය නිසා දේශීයව විකිණෙන්නේ කලාතුරකිනි.",
        "අංකුරයේ ස්ථානය සහ දැල් ප්‍රමාණයට අමතරව, වර්ග කළ තේ වෙළඳපොළ කාණ්ඩ තුනකට ද වර්ග කරනු ලැබේ: First Mark, Second Mark, සහ Third Mark. මෙහි නිෂ්පාදනය කරන ප්‍රධාන ශ්‍රේණි අතරට OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1, සහ FF Special ඇතුළත් වන අතර, අඩු වටිනාකමැති Off-Grade තේ 1A, BM, BP, FNGS, සහ BT වැනි කාණ්ඩවලට අයත් වේ.",
        "සාමාන්‍යයෙන්, කොළ පත්‍ර කිලෝග්‍රෑම් 100ක් නිමකළ, ඇසුරුම් කළ කළු තේ කිලෝග්‍රෑම් 21.5ක් පමණ ලබා දෙයි, එනම් 21.5%ක් පමණ නිමැවුම් අනුපාතයකි. ඉතිරිය තෙතමන වාෂ්පීකරණයෙන් සහ වර්ග කිරීමේදී ඉවත් කරන Refuse මගින් නැති වේ. සම්මත තේ මණ්ඩල පරීක්ෂණ මාර්ගෝපදේශවලට අනුව, නිමකළ තේ කිලෝග්‍රෑම් 1ක් සඳහා කොළ පත්‍ර කිලෝග්‍රෑම් 4.65ක් පමණ අවශ්‍ය වේ. කර්මාන්තශාලාව අවම වශයෙන් නිමැවුමෙන් 65%ක් ප්‍රධාන ශ්‍රේණිවලින් ලබා ගැනීම, Off-Grade තේ ප්‍රමාණය 20%ට නොඅඩු මට්ටමක තබා ගැනීම, සහ ඉතිරිය Second Mark හා ඊට සමාන කාණ්ඩවලට වැටීම ඉලක්ක කර ගනී.",
      ],
      duration: "වර්ග කිරීම යන්ත්‍ර මත අඛණ්ඩව ක්‍රියාත්මක වන අතර, එක් කණ්ඩායමකට මිනිත්තු 30 සිට 45 දක්වා ගතවේ.",
    },
    packing: {
      name: "පැක් කිරීම",
      heroTagline: "වතුයායේම ඇසුරුම් කිරීමේ ස්ථානයේ අමුත්තන්.",
      sectionHeadings: ["බර කිරීම, රස බැලීම, සහ මුද්‍රා තැබීම", "පැක් කිරීමේ තට්ටුවේ ශ්‍රේණි", "ශ්‍රේණිය අනුව බෑග් බර", "කර්මාන්තශාලාවේ සිට වෙන්දේසියට", "වායු නොගමන් ඇසුරුම වැදගත් වන්නේ ඇයි", "ශ්‍රේණි වෙළඳපොළවලට ගැලපීම"],
      sectionBodies: [
        "ශ්‍රේණිගත කළ තේ බර කරනු ලබන අතර, තත්ත්වය සඳහා රස බලා, ඇලුමිනියම් තීරු කඩදාසියෙන් ආස්තරණය කළ තෙතමන-සුරක්ෂිත ඇසුරුම්වලට මුද්‍රා තබනු ලැබේ. ඒවායේ කර්මාන්තශාලාවේ නම සහ ලාංඡනය, ලියාපදිංචි අංකය, සිලෝන් තේ සංකේතය, සහ ආහාර සුරක්ෂිතතා සහතිකය මුද්‍රණය කර ඇත.",
        "පැක් කිරීමේ ප්‍රදේශයේ නිමකළ ශ්‍රේණි කිහිපයක් එකිනෙකා අසල දක්නට ලැබේ: Dust (බොහෝ දුරට තේ බෑග් සඳහා), OP1, Pekoe, BOP (Broken Orange Pekoe), සහ OP (Orange Pekoe). OP1 සහ OP විශේෂයෙන් අරාබි භාෂාව කතා කරන වෙළඳපොළවල ජනප්‍රිය වන අතර, Pekoe රුසියාවේ සහ ඉරානයේ හොඳින් ප්‍රසිද්ධය. මෙහි නිපදවන දුර්ලභම හා වටිනාම ශ්‍රේණිය SFOPE1 වේ. එය 'Flowery Tippy' ශ්‍රේණියක් ලෙස හඳුන්වන අතර, එයට එම නම ලැබී ඇත්තේ අංකුරයේ ඉහළම කොටසින් ලැබෙන ලා, රිදී වර්ණයේ තුඩු කැබලි අඩංගු වන බැවිනි. එය ශක්තිමත් රසයට වඩා එහි සියුම් ලක්ෂණය නිසා අගය කරනු ලැබේ.",
        "බෑග් වල බරද ශ්‍රේණිය අනුව වෙනස් වේ: නිශ්චිත ප්‍රමාණයේ බෑග් එකකට Dust වැනි තුනී, ඝන ශ්‍රේණියක් (කිලෝග්‍රෑම් 58ක් පමණ) OPE වැනි විශාල, කොළ සහිත ශ්‍රේණියකට (කිලෝග්‍රෑම් 30ක් පමණ) වඩා බෙහෙවින් වැඩියෙන් අඩංගු කරගත හැක.",
        "බොහෝ දුරට, කර්මාන්තශාලාව සිය නිමකළ තේ කොළඹ තේ බ්‍රෝකර් සමාගම්වලට භාර දෙයි, Forbes & Walker, Akbar Brothers, සහ Finlays වැනි නම් සඳහන් කළ හැකි අතර, ඔවුන් එය කොළඹ තේ වෙන්දේසියට ගෙන යයි. එහිදී මිලදී ගන්නන් එය මිලදී ගෙන, බොහෝ විට වැඩිදුර අගය එකතු කිරීමෙන් පසු තමන්ගේම වෙළඳ නාමවලින් අපනයනය කරයි. ඇතුකෝරළ නාමයෙන්ම සෘජු අපනයනයද සිදු වේ, නමුත් එය බොහෝ දුරට විදේශීය ගැනුම්කරුවන්ගේ විශේෂ ඇණවුම් සඳහා පමණි.",
        "වායු නොගමන් ඇසුරුම තේ තෙතමනයෙන් සහ ගඳ සුවඳවලින් ආරක්ෂා කරන අතර, ක්‍රියාවලියේ සෑම පෙර අදියරකදීම ප්‍රවේශමෙන් ගොඩනගන ලද රසය රඳවා ගනී.",
        "විවිධ රටවල් තමන්ගේ තේවලින් විවිධ දේ අපේක්ෂා කරයි. සමහරු ශක්තිමත්, කහට රසැති කෝප්පයක් කැමති අතර, තවත් සමහරු එසේ නොවේ. එබැවින් ශ්‍රේණියක් අංකුරයේ කුමන කොටසින් ලැබෙනවාද යන්න එක් එක් අපනයන වෙළඳපොළේ රුචියට ගැලපෙන පරිදි සකස් වී ඇත. උදාහරණයක් ලෙස, අරාබි භාෂාව කතා කරන වෙළඳපොළවල් තමන්ගේම දේශයේ එදිනෙදා පානය කරන පුරුද්දේ කොටසක් නොවන විශේෂිත ශ්‍රේණි ඉල්ලා සිටියි. සෘජුවම අපනයනය කරනවා වෙනුවට බොහෝ දුරට බ්‍රෝකර්වරුන් හරහා විකිණීම යන්නෙන් අදහස් වන්නේ, ඉදිරි ජාත්‍යන්තර නැව්ගත කිරීම හා වෙළඳ නාම කිරීම සාමාන්‍යයෙන් හසුරුවන්නේ බාහිර මිලදී ගන්නන් බවයි.",
      ],
      duration: "අවසාන කණ්ඩායම ශ්‍රේණිගත කරන දිනයේම පැක් කර නැව්ගත කිරීමට සූදානම් වේ.",
    },
    cinnamon: {
      name: "කුරුඳු වගාව",
      heroTagline: "සුවඳවත් සදාහරිත ගසකින් කර්මාන්තශාලාවේම කුරුඳු තේ දක්වා.",
      sectionHeadings: ["කුරුඳු ගස පිළිබඳ", "ලක්ෂණ", "කුරුඳු පීල කිරීම: මෙවලම් සහ ක්‍රියාවලිය", "ප්‍රතිලාභ", "කුරුඳු තේ නිෂ්පාදන"],
      sectionBodies: [
        "Cinnamomum verum ගස 'සැබෑ කුරුඳු' හෝ සිලෝන් කුරුඳු නමින් විකිණේ. එය ලෝරේසී පවුලට අයත් කුඩා සදාහරිත ගසක් වන අතර, ශ්‍රී ලංකාවට සහ දකුණු ඉන්දියාවට ආවේණිකය. වාණිජමය වශයෙන් වැදගත් වන්නේ ගසේ අභ්‍යන්තර පොත්තයි. එය පීල කර, වියලා, හුරුපුරුදු කුරුඳු දඬු බවට රෝල් කරනු ලැබේ. හොඳින් ජලය බැස යන පසක් සහ නිතිපතා නිවර්තන වර්ෂාපතනයක් ලැබුණහොත්, ගස කොළ සහ අත්‍යවශ්‍ය තෙල් ද ලබා දෙයි. මේවා ලොව පුරා ආහාර පිසීමේදී සහ සාම්ප්‍රදායික වෛද්‍ය විද්‍යාවේ අගය කරනු ලැබේ.",
        "ගස පිළිබඳ කෙටි විස්තරයක්:",
        "පීල කිරීම ආරම්භ කිරීමට පෙර පොත්ත ලිහිල් වීමට නෙළන ලද අංකුර දිනක් පමණ විවේකයට තබනු ලැබේ. මෙය පරම්පරා ගණනාවක් තිස්සේ පීලකරුවන් අතින් අතට හුවමාරු වූ දක්ෂතාවකි. සම්බන්ධ මෙවලම් සරල නමුත් අත්‍යවශ්‍ය වේ:",
        "කුරුඳුවේ වටිනාකම කුස්සියෙන් ඔබ්බට විහිදේ:",
        "කර්මාන්තශාලාව සිය කුරුඳු සියල්ලම අමු කුළුබඩුවක් ලෙස විකිණීම වෙනුවට, එහිම තේ පරාසයේ අගය එකතු කළ අමුද්‍රව්‍යයක් ලෙසද එය භාවිතා කරයි. ස්වාභාවික ශ්‍රී ලාංකික කුරුඳුවලින් සකසන ලද, පිරිසිදු සුවඳවත් අත්දැකීමක් සඳහා උසස් තත්ත්වයේ කුරුඳු තේ මිශ්‍රණ දෙකකට එය මිශ්‍ර කරයි. පුළුල් අර්ථයෙන්, කුරුඳු කර්මාන්තය සාමාන්‍යයෙන් පොත්ත සහ කොළ අනෙකුත් අගය එකතු කළ භාණ්ඩ බවටද පරිවර්තනය කරයි. එනම් ආහාර පිසීම, රූපලාවණ්‍යාගාර, සහ සුවඳ චිකිත්සාව සඳහා පොත්ත හා කොළ තෙල්, බාගත කළ කුරුඳු කුඩු, සහ ආහාර-ශ්‍රේණියේ ඔලියෝරෙසින්.",
      ],
      itemHeadings: [
        [],
        ["උස", "කොළ", "මල්", "ඵලය", "වාසස්ථානය"],
        ["කැත්ත", "ගාන කොකැත්ත", "තලන කොකැත්ත", "පිත්තල දණ්ඩ", "කතුර", "ඇඟිලි කොපුව", "මිනුම් දණ්ඩ"],
        ["ආහාර පිසීමේ භාවිතය", "ඖෂධීය ගුණාංග", "පාරිසරික වැදගත්කම"],
        ["කුරුඳු තේ", "රස එකතු කළ කුරුඳු තේ"],
      ],
      itemBodies: [
        [],
        [
          "මීටර් 10 සිට 15 දක්වා උසැති වේ.",
          "සෙන්ටිමීටර් 7 සිට 18 දක්වා දිග දිලිසෙන ඕවලාකාර කොළ, එක් එක් කොළයේ නහර තුනක් පැහැදිලිව පෙනෙන අතර පොඩිකළ විට කුළුබඩු සුවඳක් නිකුත් කරයි.",
          "කුඩා කොළ-සුදු සිට කහ මල් ලිහිල් සුවඳවත් පොකුරු වලින් සමන්විත වේ.",
          "සෙන්ටිමීටරයක් පමණ දිග තද දම්-කළු පැහැති එක් බීජයක් සහිත කුඩා ඵලයකි.",
          "නිවර්තන සදාහරිත වනාන්තර, උණුසුම් තත්ත්වයන් සහ හොඳින් ජලය බැස යන මැටිමය පස.",
        ],
        [
          "නෙළන ලද අංකුර දිගට කැපීමට සහ සියුම් පීල කිරීමේ වැඩ ආරම්භ වීමට පෙර පොත්ත දිගට පැළීමට භාවිතා කරන විශාල, කොකු හැඩැති පිහියකි.",
          "සැබෑ පීල කිරීම ආරම්භ වීමට පෙර තුනී, රළු පිටත පොත්ත සීරීමට අංකුරය දිගේ අදිනු ලබන කෙටි හැඬලයක් සහිත කොකු මෙවලමකි. 'ගානවා' යන්නෙන් අදහස් වන්නේ 'සීරීම' යන්නයි.",
          "ලිහිල් වූ අභ්‍යන්තර පොත්ත එහි දිග දිගේ කැපීමට සහ ලී කඳෙන් තනි තීරුවක් ලෙස එය එසවීමට භාවිතා කරන කුඩා, වක්‍ර තලයකි. 'තලනවා' යන්නෙන් අදහස් වන්නේ 'පීල කිරීම' යන්නයි.",
          "කැපූ පොත්ත, අංකුරයේ මුළු දිග දිගේ නොකැඩී ලීයෙන් මෘදු ලෙස වෙන් කිරීමට එය යටින් රැගෙන යන සුමට, වටකුරු ලෝහ දණ්ඩකි.",
          "පීල කරන ලද පොත්ත රෝල් කර වියලීමට පෙර ඒකාකාර දිගකට කැපීමට භාවිතා කරයි.",
          "පැය ගණනාවක් තිස්සේ තියුණු පීල කිරීමේ මෙවලම් හැසිරවීමේදී කැපුම්වලින් ආරක්ෂා වීමට ඇඟිලිවල පළඳින ආරක්ෂිත ආවරණයකි.",
          "පොත්ත කැපී රෝල් කිරීමට සූදානම් කරන අතරතුර ඒකාකාර දිග මැනීමට හා සලකුණු කිරීමට භාවිතා කරන ක්‍රමාංකනය කළ දණ්ඩකි.",
        ],
        [
          "රසවත් සහ රස නොවන කෑම වර්ග, පාන වර්ග, සහ බේකින් සඳහා භාවිතා කරයි. සිලෝන් කුරුඳුට බොහෝ වෙළඳපොළවල විකුණන ශක්තිමත්, ඝන පොත්ත සහිත කැසියා වර්ග වලට වඩා මෘදු, සියුම් මිහිරි රසයක් ඇත.",
          "ප්‍රතිඔක්සිකාරක, ප්‍රති-ගිනි අවුලුවන, සහ ප්‍රතිබැක්ටීරීය ගුණාංග ඇති අතර, රුධිර සීනි නියාමනය කිරීමට, ආහාර දිරවීම වැඩි දියුණු කිරීමට, සහ හෘද සෞඛ්‍යය ප්‍රවර්ධනය කිරීමට සාම්ප්‍රදායිකව භාවිතා කරයි. එහි අත්‍යවශ්‍ය තෙලට සාම්ප්‍රදායික වෛද්‍ය විද්‍යාවේ සහ සුවඳ චිකිත්සාවේ දිගු ඉතිහාසයක් ඇත.",
          "ගස් නිවර්තන වනාන්තරවල ජෛව විවිධත්වයට එකතු වන අතර, පරාග කරන්නන් සඳහා පැණි සපයයි, සහ දේශීය ගොවීන්ට කුරුඳු අනෙකුත් බෝග සමඟ තිරසාර ලෙස වගා කිරීමට ඉඩ සලසන කෘෂි-වන ක්‍රම සඳහා සහාය වේ.",
        ],
        [
          "පිරිසිදු සිලෝන් කුරුඳු තුනී තේ කොළ සමඟ ඒකාබද්ධ වී උණුසුම්, සුවපහසු පානයක් සියුම් කුළුබඩු රසයක් සමඟ ලබා දෙයි. ආහාර වේලකට පසුව විවේක ගැනීමට හෝ උදෑසන නැවුම් ආරම්භයක් සඳහා සුදුසුය.",
          "ස්වාභාවික කුරුඳු රසය සහ සුවඳවත් ශාක වලින් සුවිශේෂී ලෙස මිශ්‍ර කර ඇති අතර, රසකාරක බුබුළු, කුළුබඩු, සහ සුවඳ අතර සමගියක් ගෙන දෙයි. කර්මාන්තශාලාවේ සුවිශේෂී මිශ්‍රණයකි.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100% ස්වාභාවික | කෘත්‍රිම රසකාරක නොමැත | පොහොසත් සුවඳ", "ස්වාභාවිකව රසකාරක එකතු කළ | මෘදු සහ නැවුම් | උසස් තත්ත්වය"],
      ],
    },
    "ginger-turmeric": {
      name: "ඉඟුරු වගාව",
      heroTagline: "සුවඳවත් නිවර්තන මුල් කඳකින් කර්මාන්තශාලාවේම ඉඟුරු තේ දක්වා.",
      sectionHeadings: ["ඉඟුරු ශාකය පිළිබඳ", "ලක්ෂණ", "ප්‍රතිලාභ", "ඉඟුරු තේ නිෂ්පාදන"],
      sectionBodies: [
        "ඉඟුරු ශාකය (Zingiber officinale) සින්ජිබරේසී පවුලට අයත් බහුවාර්ෂික පැළෑටියකි. එය ශ්‍රී ලංකාව සහ ඉන්දියාව ඇතුළු නිවර්තන හා අර්ධ නිවර්තන ප්‍රදේශවල පුළුල් ලෙස වගා කෙරේ. වඩාත් වැදගත් වන්නේ එහි භූගත මුල් කඳයි. එය සියවස් ගණනාවක් තිස්සේ කුළුබඩුවක් හා ඖෂධයක් ලෙස භාවිතා වී තිබේ. ඉඟුරු වර්ධනය වන්නේ පෝෂ්‍යදායී, හොඳින් ජලය බැස යන පසක් සහිත උණුසුම් හා තෙත් දේශගුණයන්හිය. බොහෝ සංස්කෘතීන්හි සාම්ප්‍රදායික ආහාර පිසීමේ සහ ශාක ඖෂධවේදයේ එය ප්‍රධාන කාර්යභාරයක් ඉටු කරයි.",
        "ශාකය පිළිබඳ කෙටි විස්තරයක්:",
        "ඉඟුරුවේ වටිනාකම කුස්සියෙන් ඔබ්බට විහිදේ:",
        "කර්මාන්තශාලාව උසස් තත්ත්වයේ ශ්‍රී ලාංකික ඉඟුරුවලින් සකසන ලද, ස්වාභාවිකව කුළුබඩු සහිත සුවපහසු අත්දැකීමක් සඳහා ඉඟුරු තේ මිශ්‍රණ දෙකක් නිෂ්පාදනය කරයි.",
      ],
      itemHeadings: [
        [],
        ["උස", "කොළ", "මල්", "ඵලය", "වාසස්ථානය"],
        ["ආහාර පිසීමේ භාවිතය", "ඖෂධීය ගුණාංග", "පාරිසරික වැදගත්කම"],
        ["ඉඟුරු තේ", "රස එකතු කළ ඉඟුරු තේ"],
      ],
      itemBodies: [
        [],
        [
          "මීටර් 1 සිට 1.5 දක්වා උසැති වේ.",
          "දිග, පටු, හීල්ල හැඩැති කොළ සෙන්ටිමීටර් 15 සිට 30 දක්වා දිග, කඳ දිගේ පරස්පර ලෙස පිහිටා ඇත.",
          "රතු පාට තොල් සහිත කුඩා කහ-කොළ පැහැති මල්, මුල් කඳෙන් හට ගන්නා වෙනම අංකුරවල හට ගනී.",
          "වගාවේදී කලාතුරකින් හට ගනී. බීජ කිහිපයක් අඩංගු කුඩා කැප්සියුලයකි.",
          "අර්ධ සෙවන සහිත, සරු, හොඳින් ජලය බැස යන පසක් සහිත උණුසුම්, තෙත් දේශගුණයන්.",
        ],
        [
          "නැවුම් හා වියළි ඉඟුරු ලොව පුරා ආහාර පිසීමේ අත්‍යවශ්‍ය අමුද්‍රව්‍යයකි, එහි තියුණු, කුළුබඩු රසය හා සුවඳ නිසා ව්‍යංජන, සුප්, රසකැවිලි, පාන වර්ග, සහ සෝස් සඳහා භාවිතා කරයි.",
          "රුධිර සීනි නියාමනයට උපකාරී ජින්ජරෝල් වැනි ජෛව ක්‍රියාකාරී සංයෝග අඩංගු වන අතර, ප්‍රතිඔක්සිකාරක, සහ දිරවීමට උපකාරී ගුණාංග ඇත. ඔක්කාරය සමනය කිරීමට, දිරවීම වැඩි දියුණු කිරීමට, සහ සෙම්ප්‍රතිශ්‍යාව අඩු කිරීමට බහුලව භාවිතා කරයි.",
          "ඉඟුරු වගාව තිරසාර ගොවිතැන් ක්‍රම සඳහා සහාය වන අතර, පස් ජෛව විවිධත්වය පොහොසත් කරයි, සහ නිවර්තන කලාපවල කුඩා ගොවීන්ට ආදායමක් සපයයි.",
        ],
        [
          "පිරිසිදු සිලෝන් තේ ස්වාභාවික ඉඟුරු සාරය සමඟ මිශ්‍ර කිරීමෙන් ප්‍රාණවත් හා සුවඳවත් පානයක් ලබා දෙයි. උගුර සමනය කිරීමට හා දිරවීමට උපකාරී වීමට සුදුසුය.",
          "ඉඟුරු සහ ශාක රසයන්හි ප්‍රසන්න එකතුවක්, සෑම උරෙකදීම උණුසුම, නැවුම් බව, සහ සමතුලිතතාවයක් ලබා දෙයි. ස්වභාවයේ සහ රසයේ සැබෑ එකතුවකි.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100% ස්වාභාවික | කෘත්‍රිම රසකාරක නොමැත | පොහොසත් සුවඳ", "ස්වාභාවිකව රසකාරක එකතු කළ | මෘදු සහ නැවුම් | උසස් තත්ත්වය"],
      ],
    },
    turmeric: {
      name: "කහ වගාව",
      heroTagline: "බිමේ රන්වන් මුල් කඳකින් කුළුබඩුවක්, වර්ණකයක්, සහ ඖෂධ භාණ්ඩයක් දක්වා.",
      sectionHeadings: ["කහ ශාකය පිළිබඳ", "ලක්ෂණ", "භාවිත සහ ප්‍රතිලාභ"],
      sectionBodies: [
        "කහ ශාකය (Curcuma longa) දකුණු ආසියාවට ආවේණික, ඉඟුරු පවුලට (Zingiberaceae) අයත් බහුවාර්ෂික පැළෑටියකි. එය ප්‍රධාන වශයෙන් වගා කරනු ලබන්නේ එහි මුල් කඳ සඳහා වන අතර, ඒවා තම්බා, වියලා, කහ පැහැති කුඩු බවට අඹරනු ලැබේ. එසේ අඹරන ලද කුඩුවම කහ ලෙස හැඳින්වෙයි. මෙම ශාකය උණුසුම්, තෙත් දේශගුණයන්හි, හොඳින් ජලය බැස යන සරු පසෙහි වර්ධනය වන අතර, සියවස් ගණනාවක් තිස්සේ කුළුබඩුවක්, ස්වාභාවික වර්ණකයක්, සහ සාම්ප්‍රදායික ඖෂධයක් ලෙස අගය කර ඇත.",
        "ශාකය පිළිබඳ කෙටි විස්තරයක්:",
        "කහ ශාකයේ වටිනාකම එහි මුල් කඳේ වර්ණයට වඩා බොහෝ දුරට විහිදේ:",
      ],
      itemHeadings: [
        [],
        ["උස", "කොළ", "මල්", "ඵලය", "වාසස්ථානය"],
        ["ආහාර පිසීමේ භාවිතය", "ඖෂධීය ගුණාංග", "පාරිසරික වැදගත්කම"],
      ],
      itemBodies: [
        [],
        [
          "මීටරයක් තෙක් උසැති වේ.",
          "විශාල, දීප්තිමත් කොළ පැහැති, දිගටි කොළ, මුල් කඳේ පාදයෙන් දිගු දඬු සහිතව හටගනී.",
          "කොළ පැහැති කොවුලෙන් වට වූ ඝන, කේතුාකාර කරලවල පිහිටි ලා කහ සිට සුදු දක්වා මල්.",
          "බීජ බොහොමයක් අඩංගු කුඩා, වියළි කැප්සියුලයකි. වගා කරන ලද ශාකවල කලාතුරකින් දක්නට ලැබේ.",
          "මධ්‍යස්ථ වර්ෂාපතනයක් සහ අර්ධ සෙවනක් සහිත නිවර්තන සහ අර්ධ නිවර්තන ප්‍රදේශ.",
        ],
        [
          "ව්‍යංජන, සුප්, බත් ආහාර, සහ සෝස් සඳහා කුළුබඩුවක් ලෙස පුළුල්ව භාවිතා වන කහ, ආහාරවලට උණුසුම්, පස් රසැති රසයක් සහ රන්වන් වර්ණයක් ලබා දෙන අතර, කහ කිරි සහ කහ තේ වැනි පාන වර්ග සඳහාද භාවිතා වේ.",
          "කහෙහි ශක්තිමත් ප්‍රතිඔක්සිකාරක හා ප්‍රති-ගිනි අවුලුවන ගුණාංග සහිත ස්වාභාවික සංයෝගයක් වන කර්කියුමින් අඩංගු වන අතර, සන්ධි සෞඛ්‍යයට උපකාර වීමට, ආහාර දිරවීමට, ප්‍රතිශක්තිකරණය වැඩි දියුණු කිරීමට, සහ සම සෞඛ්‍යය ප්‍රවර්ධනය කිරීමට සාම්ප්‍රදායිකව භාවිතා කරයි.",
          "කහ වගාව තිරසාර ගොවිතැනට සහාය වේ. එහි ඝන පත්‍ර ස්කන්ධය පස ඛාදනය අඩු කිරීමට උපකාරී වන අතර, පස් සෞඛ්‍යය සහ ජෛව විවිධත්වය වැඩි දියුණු කිරීම සඳහා එය බොහෝ විට අනෙකුත් ශාක සමඟ අන්තර් වගා කරනු ලැබේ.",
        ],
      ],
      duration: "මිනිත්තු 5-10",
    },
    bee: {
      name: "මී මැස්සන්",
      heroTagline: "වතුයාය පුරා නොනවත්වා වැඩ කරන ස්වභාවික පරාග කාරකයා.",
      sectionHeadings: ["මී මැස්සා පිළිබඳ", "ලක්ෂණ", "වාසස්ථානය සහ හැසිරීම"],
      sectionBodies: [
        "Apis mellifera, එනම් මී මැස්සා, ලොව වැදගත්ම පරාග කාරකයන්ගෙන් එකකි, එහි විශිෂ්ට කණ්ඩායම් වැඩ, මී පැණි නිෂ්පාදනය, සහ පරිසර පද්ධතිවල අත්‍යවශ්‍ය කාර්යභාරය නිසා අගය කරනු ලැබේ. පියාපත් යුගල දෙකක්, දෂ්ට කටුවක්, සහ තියුණු ගන්ධ හැඟීමක් සහිත කුඩා, ඉරි සහිත කෘමියෙක් වන එය, පාහේ සෑම මහාද්වීපයකම දක්නට ලැබෙන අතිශයින් සංවිධානාත්මක ජනපදවල ජීවත් වීමට අනුවර්තනය වී ඇත.",
        "මී මැස්සෙකු වැඩ කරන ආකාරය පිළිබඳ කෙටි විස්තරයක්:",
        "මී මැස්සන් ජීවත් වන ස්ථානය, සහ ඔවුන් වැදගත් වන්නේ මන්ද යන්න:",
      ],
      itemHeadings: [
        [],
        ["පොදු නම", "වේගය", "හෘද ස්පන්දන වේගය", "පියාපත්", "මතකය", "ප්‍රධාන ලක්ෂණ"],
        ["ස්වාභාවික වාසස්ථානය", "ආහාර සහ හැසිරීම", "සංරක්ෂණ තත්ත්වය"],
      ],
      itemBodies: [
        [],
        [
          "සරලව මී මැස්සා ලෙස හඳුන්වනු ලැබේ.",
          "පැයට සැතපුම් 15ක් (කි.මී. 24) පමණ වේගයකින් පියාසර කළ හැක.",
          "ඉතා ඉහළ පරිවෘත්තීය ක්‍රියාවලියක් විනාඩියකට හෘද ස්පන්දන 150 සිට 200 දක්වා පවත්වා ගනී.",
          "විනාඩියකට 230 වතාවක් දක්වා පියාපත් සලන පාරදෘශ්‍ය පියාපත් යුගල දෙකක් ඇත.",
          "මල්, ජනපද ස්ථාන, සහ සුවඳ හඳුනා ගැනීමට විශිෂ්ට මතකයක් උපකාරී වේ.",
          "කහ හා කළු ඉරි සහිත කුඩා ශරීරයක්, පියාපත් යුගල දෙකක්, දෂ්ට කටුවක්, සංයුක්ත ඇස්, සහ ප්‍රබල ගන්ධ හැඟීමක්.",
        ],
        [
          "තණබිම්, උද්‍යාන, වනාන්තර, පල්තුරු වතු, සහ ගොවිපලවල ලොව පුරා දක්නට ලැබෙන අතර, විශේෂය අනුව ගස් කුහර, මිනිසා විසින් තැනූ ව්‍යුහ, හෝ භූගත කුහරවල ජනපද තනා ගනී.",
          "ශක්තිය සඳහා ප්‍රධාන වශයෙන් මකරන්දයෙන් සහ ප්‍රෝටීන් සඳහා පරාගයෙන් පෝෂණය ලබා ගනී. ඒවා ඉතා සමාජශීලී කෘමීන් වන අතර, රැජිනක්, කම්කරුවන්, සහ මුබුවන් සමඟ ජනපදවල ජීවත් වන අතර, පරාගණයේ තීරණාත්මක කාර්යභාරයක් ඉටු කරයි.",
          "කෘමිනාශක භාවිතය, වාසස්ථාන අහිමි වීම, රෝග, සහ දේශගුණික විපර්යාස හේතුවෙන් බොහෝ මී මැස්සන් ජනගහන පිරිහෙමින් පවතින අතර, සංරක්ෂණ ප්‍රයත්නයන් දැන් තිරසාර ගොවිතැන, කෘමිනාශක භාවිතය අඩු කිරීම, සහ ස්වාභාවික වාසස්ථාන ආරක්ෂා කිරීම කෙරෙහි අවධානය යොමු කරයි.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "අත්කම් තේ ශ්‍රේණි",
      heroTagline: "වතුයායේම අත්කම් තේ ශ්‍රේණි දර්ශන ලකුණ.",
      sectionHeadings: [
        "අත්කම් තේ ශ්‍රේණි",
        "Golden Tip සහ Silver Tip",
        "White Tea සහ Purple Tea",
        "Pink Tea සහ Vita Glow",
        "මිශ්‍රණ සහ දුර්ලභත්වය",
        "Flower Chakra සහ Tea Coin",
      ],
      sectionBodies: [
        "සාමාන්‍ය කළු තේවලට අමතරව, වතුයාය දුර්ලභ, අතින් සකසන ලද අත්කම් තේද නිපදවයි. මේවා ප්‍රධාන කළු තේ නිෂ්පාදන මාර්ගයේ නොව, වෙනම 'අතින් සකසන තේ කර්මාන්තශාලාවේදී' අතින් නිම කරනු ලැබේ. එබැවින්ම මෙම ශ්‍රේණි 'අත්කම් තේ ශ්‍රේණි' ලෙසද හඳුන්වනු ලබන අතර, එය කර්මාන්ත නිෂ්පාදනයකට වඩා අත්කම් කලාවකට ආසන්නය. මේවායින් බොහොමයක් හටගන්නේ TRI 2043 නම් සුවිශේෂී දම් පැහැති අංකුරයකින්, එනම් තේ පර්යේෂණ ආයතනයේ ක්ලෝනයකින්. එහි වර්ණය ලැබෙන්නේ ඇන්තොසයනින් නිසාය. එය අඩු අස්වැන්නක් දෙන ප්‍රභේදයක් වන අතර, එබැවින්ම සෑම ශ්‍රී ලාංකික වතුයායක්ම එය වගා නොකරයි.",
        "Golden Tip එම අංකුරයේම මුහුකුරා ගිය තුඩුවෙන් සාදන අතර, Silver Tip එම අංකුරයේම නොමුහුකුරා, ලා පැහැති තුඩුවෙන් සාදනු ලැබේ. සියුම් රිදී පැහැති රෝම නිසාම Silver Tip වලට එම නම ලැබී ඇති අතර, එයට සුළු දිලිසීමක්ද ලැබේ. තුඩුව පමණක් බර කර, පැය කිහිපයක් මැළවී, වියලනු ලැබේ. එය සම්පූර්ණයෙන් පැසවන ශ්‍රේණිවලට වඩා සරල ක්‍රියාවලියක් වන අතර, එමගින් මෘදු මිහිරි, මල් සුවඳැති, මෘදු වයනයක් සහිත කෝප්පයක් ලැබේ.",
        "White Tea අංකුරයෙන් කොළ දෙක හමාරක් ගෙන, මැලවීම සම්පූර්ණයෙන්ම මඟහරියි. එය කළු තේ මෙන් පැසවා රෝල් කරනු වෙනුවට වාෂ්ප කර වියලනු ලැබේ. එහි ප්‍රතිඵලය ඉතා සැහැල්ලුවෙන් සකසන ලද, ස්වාභාවිකව මිහිරි රසයකි: ලා පැහැති කසායක්, මෘදු වයනයක්, මල් සුවඳක්, සහ ස්වාභාවික ප්‍රතිඔක්සිකාරක බහුලත්වයක් සහිතව. Purple Tea එකම නෙළීම භාවිතා කරයි, නමුත් White Tea ට වෙනස්ව සම්පූර්ණ කළු තේ ක්‍රියාවලියටම ලක් වේ: මැලවීම, රෝල් කිරීම, සහ පැසවීම. එමගින් ඔලොන්ග් තේට සමීප රසයක් ලැබේ: කළු තේට වඩා සැහැල්ලු, නමුත් හරිත තේට වඩා ශාක රසය අඩුවෙන්, කැෆේන් සාපේක්ෂව අඩුවෙන්, සහ ස්වාභාවිකව ප්‍රතිඔක්සිකාරක බහුලව.",
        "Pink Tea ආරම්භයේදී White Tea මෙන්ම වර්ණ රහිතව පවතී. දෙහි යුෂ බින්දු කිහිපයක් එකතු කළ පසුව පමණක් එය රෝස පැහැයට හැරෙන්නේ, එම ඇඹුල් යුෂ අංකුරයට වර්ණය ලබා දෙන එම ඇන්තොසයනින් වර්ණකයේම වෙනසක් ඇති කරන බැවිනි. බින්දු කිහිපයක් මී පැණි එකතු කිරීමද එයට හොඳින් ගැලපේ, අයිස් තේ ලෙස පිළිගැන්වීම නිර්දේශ කෙරේ, එයද ස්වාභාවික ප්‍රතිඔක්සිකාරක බහුලයි. Vita Glow වෙනුවට සාදනු ලබන්නේ දම් පැහැති අංකුරය නොව සාමාන්‍ය කොළ පැහැති අංකුරයේ තුඩුවෙනි.",
        "වතුයාය නෙළුම් මල් වැනි ද්‍රව්‍ය එකතු කළ අගය එකතු කළ මිශ්‍රණද, එම අංකුරවලින්ම අතින් බැඳි Blooming Tea ද නිපදවයි. මෙම අත්කම් ශ්‍රේණි සාමාන්‍ය කළු තේට වඩා බෙහෙවින් අඩු ප්‍රමාණවලින් නෙළා සකසනු ලබන අතර, එය ඒවා දුර්ලභ හා අගය කරන කරුණ වේ. රස බැලීමේ කවුන්ටරයේ මෙය රස බැලීමට ඉල්ලා සිටින්න. මෙම ශ්‍රේණි බොහොමයක් සඳහා දම් පැහැති අංකුරය හෝ සාමාන්‍ය කොළ අංකුරය යන දෙකම භාවිතා කළ හැකි වුවත්, වතුයාය බොහෝ විට භාවිතා කරන්නේ දම් පැහැති අංකුරයයි.",
        "මෙහි නිපදවන වඩාත්ම ශ්‍රම-දැඩි අයිතම වන්නේ කුඩා-තොග විශේෂ භාණ්ඩ දෙකකි: Flower Chakra සහ Tea Coin. Flower Chakra යනු අංකුර දෙකක් පමණ භාවිතා කරන අතින් රෝල් කළ කළු තේ මුදුවකි. එක් පුද්ගලයෙකුට දිනකට එකකින් ග්‍රෑම් 25ක් පමණක් අතින් රෝල් කළ හැක, එබැවින් ඒවා මෙතරම් මිල අධික වේ. සාමාන්‍ය පානය සඳහා වඩා, පොහොසත් තේ රසිකයන් විසින් සමරු භාණ්ඩයක් ලෙසය ඒවා බොහෝ විට මිලදී ගන්නේ. Purple Tea ඇතුළුව, බොහෝ අත්කම් නිෂ්පාදන අඛණ්ඩ තොග නිෂ්පාදනයක් වෙනුවට කුඩා තොග වශයෙන් ඇණවුම් අනුව සාදනු ලැබේ.",
      ],
      duration: "මිනිත්තු 5",
    },
    "pahatharata-manufacturing": {
      name: "තේ නිෂ්පාදනය (දකුණු ප්‍රදේශය)",
      heroTagline: "වතුයායේම කර්මාන්තශාලා බිම නරඹන අමුත්තන්.",
      sectionHeadings: ["පහත රට එදිරිව උස් රට සැකසීම", "CTC සැකසුම"],
      sectionBodies: [
        "පහත රට ('පහත රට') වතු, මෙම වතුය මෙන්ම, දුර අභ්‍යන්තර උස් රට වතුවලට වඩා වෙනස් ලෙස තේ සකසයි. මෙම චාරිකාවේ මීට පෙර අදියරෙන් අදියර ආවරණය කළ වතුයායේම නිෂ්පාදන ක්‍රියාවලිය එය තහවුරු කරයි. මෙහි රෝල් කිරීම කොළය සම්පූර්ණ සාම්ප්‍රදායික කොළයක් ලෙස ඇඹරීම වෙනුවට කුඩා, ඝන අංශු බවට කඩා දමයි, එය CTC (Crush-Tear-Curl) සැකසීමේ ලාක්ෂණික ලක්ෂණයයි. මෙම නැවතුම එම පහත රට ප්‍රවේශය නෙළීම, සැකසීම, සහ ශ්‍රේණිගත කිරීම සඳහා අදහස් කරන්නේ කුමක්ද යන්න පිළිබඳ කෙටි සාරාංශයකි.",
        "CTC (Crush-Tear-Curl) කොළ යාන්ත්‍රිකව කුඩා, ඝන කැටිති බවට සකසන අතර, එමගින් පහත රට සිලෝන් තේවලට ලක්ෂණවත් ශක්තිමත් හා තියුණු රසය ලැබේ. මෙය මෙම චාරිකාවේ මීට පෙර රෝල් කිරීම හා ශ්‍රේණිගත කිරීමේ නැවතුම්වල දුටු එම කොළ අංශුමයි.",
      ],
      duration: "මිනිත්තු 10-15",
    },
    "organic-cultivation": {
      name: "කාබනික තේ වගාව",
      heroTagline: "වතුයායේම කාබනිකව වගා කරන TRI 2043 තේ පඳුරු කෙරෙහි සමීප බැල්මක්.",
      sectionHeadings: ["TRI 2043: වතුයායේ කාබනිකව වගා කෙරේ"],
      sectionBodies: ["මෙම වතුයායේ කාබනිකව වගා කරන තේ ප්‍රභේදය TRI 2043 වන අතර, එය තේ පර්යේෂණ ආයතනය විසින් අභිජනනය කරන ලද චීන වර්ගයේ තේ ප්‍රභේදයකි. සාමාන්‍ය කොළ පැහැයට වෙනුවට ඇන්තසයනින් වර්ණකයෙන් වර්ණවත් වූ දම් පැහැති අංකුරයෙන් එය හඳුනාගත හැකිය. ඉදුණු TRI 2043 පඳුරු මෙහි කෘත්‍රිම කෘමිනාශක හෝ පොහොර නොමැතිව දැනටමත් වගා කරන අතර, ඒවායේ අංකුර Golden Tip, Silver Tip, White Tea, Purple Tea, සහ Pink Tea වැනි විශේෂිත ශ්‍රේණි සෑදීමට යොදා ගැනේ. එය තේ තවානේ තවමත් පරීක්ෂා කරමින් සිටින, තවම විශාල පරිමාණයෙන් සිටුවීමට අනුමත නොකළ තරුණ TRI 2043 දඬු කැබලිවලට වඩා වෙනස්ය. TRI 2043 ස්වභාවිකවම අඩු අස්වැන්නක් ලබා දෙන අතර, එබැවින් එයින් සාදන විශේෂිත ශ්‍රේණි එතරම් සීමිත සැපයුමකින් පවතී. කාබනික සහතිකයක් ලබා ගැනීමට සාමාන්‍යයෙන් වසර කිහිපයක් රසායනික ද්‍රව්‍ය රහිතව වගා කිරීම අවශ්‍ය වන අතර, මුළු කාලය පුරාම අස්වැන්න සාම්ප්‍රදායික ඉඩම්වලට වඩා අඩුය."],
      duration: "මිනිත්තු 5-10",
    },
    "clonal-tea": {
      name: "ක්ලෝන තේ",
      heroTagline: "වතුයායේම ලේබල් කළ ක්ලෝන කල්ටිවාර පරීක්ෂණ පැළ කිහිපයක්.",
      sectionHeadings: ["ක්ලෝන තේ", "ක්ලෝන තේ මිල අධික වන්නේ ඇයි", "තේ ප්‍රභේද", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["වඩාත්ම ඉල්ලුමක් ඇති තේ වර්ග කිහිපයක් ලැබෙන්නේ බීජවලින් නොව, එක් විශිෂ්ට මව් පඳුරකින් පැළැන්දෙන ලද ක්ලෝන පැළවලින්ය. මෙම නැවතුම ක්ලෝන තේ පැතිර යන ආකාරය සහ එහි වටිනාකම ඉහළ යාමට හේතුව ගැන කියා දෙයි. තේ පර්යේෂණ ආයතනය (TRI) විවිධ අවශ්‍යතා සඳහා ක්ලෝන කල්ටිවාර අභිජනනය කරයි. සමහරක් නියඟයට හෝ වැසි කාලයට ඔරොත්තු දීම සහ ඉහළ අස්වැන්න සඳහා වන අතර, තවත් සමහරක් අතින් සාදන විශේෂ තේ සඳහා අගය කරන රතු හෝ කොළ පැහැති තරුණ දලු සඳහාය. TRI 2023, TRI 2025, සහ TRI 2026 වැනි පුළුල් ලෙස වගා කරන, ඉහළ අස්වැන්නක් ලබා දෙන කල්ටිවාර වතු සහ ගෙවතු දෙකෙහිම සුලභ වන අතර, දුර්ලභ විශේෂ කල්ටිවාර බොහෝ විට හැම දිනකම වගාවට වඩා අතින් සාදන තේ සඳහා විශාල වතුවල වගා කරනු ලැබේ. මෙම TRI අංක වර්ෂ මෙන් පෙනුනද, ඒවා සරලව පවරන ලද අංක මිස, එක් එක් කල්ටිවාරය නිකුත් කළ වර්ෂය නොවේ.", "ක්ලෝන ව්‍යාප්තිය විශිෂ්ට පැළයක නිශ්චිත ලක්ෂණ රඳවා ගනී. හොඳම ක්ලෝන තේ බොහෝ විට ඉතා සීමිත ප්‍රමාණවලින් නිපදවනු ලැබේ. රතු හෝ කොළ පැහැති විශේෂ කල්ටිවාරවලින් ලැබෙන දලු, Golden Tip සහ Silver Tip වැනි දුර්ලභ ශ්‍රේණි සඳහා අතින් නෙළනු ලබන අතර, සාමාන්‍ය නෙළන ලද කොළවලට වඩා කිලෝග්‍රෑමයකට රුපියල් 100ක් පමණ වැඩිපුර වතු සාමාන්‍යයෙන් ගෙවයි.", "වතුයාය දේශීය පස හා කාලගුණය තුළ විශ්වාසදායක ලෙස කටයුතු කරන ආකාරය නිසා තේ පර්යේෂණ ආයතනය (TRI) විසින් අභිජනනය කරන ලද අධික අස්වැන්නක් ලබා දෙන, කෘමි-ප්‍රතිරෝධී ක්ලෝන කෙරෙහි ප්‍රිය කරයි, එනම් TRI 2000 මාලාවේ වර්ග සහ T65 ඇතුළුව. TRI 4049 යනු ශ්‍රී ලංකා තේ පර්යේෂණ ආයතනය විසින් සංවර්ධනය කරන ලද, මධ්‍යම සිට පහත් උස්මට වඩාත් සුදුසු, අධි අස්වැන්නක් ලබාදෙන තේ ප්‍රභේදයකි. එය Camellia sinensis හි ශාකීයව ප්‍රචාරණය කරන ලද ප්‍රභේදයක් වන අතර, ශක්තිමත් වර්ධනය, තද කොළ පැහැති කොළ සහ පොදු රෝගවලට ප්‍රතිරෝධය සඳහා ප්‍රසිද්ධය. TRI 4049 CTC සහ සම්ප්‍රදායික තේ යන දෙකටම සුදුසු දීප්තිමත්, සුවඳැති තේ රස නිපදවන අතර, එමගින් එය නැවත සිටුවීම සහ වාණිජ වගාව සඳහා ජනප්‍රිය තේරීමක් බවට පත් වේ.", "පේළි කිහිපයකින් ඔබ්බෙන් ලකුණු කර ඇති මෙම පැළය TRI 3069 වේ. එය තේ පර්යේෂණ ආයතනයේ ලියාපදිංචි වූ තවත් ප්‍රභේදයක් වන අතර, මෙම විශේෂිත පසෙහි එක් එක් ප්‍රභේදය කෙසේ වර්ධනය වේදැයි සංසන්දනය කිරීමට තවානේදී TRI 4049 සමඟ එකට සිටුවා ඇත.", "TRI 3055 ද එම පරීක්ෂණ පේළිවලම වේ. මෙහි සෑම ප්‍රභේද කොටසක්ම වෙන වෙනම ලකුණු කර නිරීක්ෂණය කරනු ලබන අතර, කීර්තියක් මත පමණක් රඳා නොසිට, ඇත්තටම පුළුල් කිරීමට වටින ප්‍රභේද මොනවාදැයි කර්මාන්තශාලාව තමන්ගේම සාක්ෂි ගොඩනගා ගන්නේ එලෙසිනි.", "මෙහි දැක්වෙන ප්‍රභේද පරීක්ෂණ කොටස් අවසන් වන්නේ TRI 4053 ප්‍රභේදයෙනි. ලියාපදිංචි ප්‍රභේද කිහිපයක් පැහැදිලිව ලකුණු කර එකට වගා කිරීම, කුඹුරක් සම්පූර්ණයෙන් එක් ප්‍රභේදයකට යොදවීමට පෙර වතුයායේ සම්මත පිළිවෙතකි.", "TRI 2022 ද මෙම එකම ප්‍රභේද පරීක්ෂණ කොටසේ සිටුවා ඇති අතර, එහි ලකුණු පුවරුව එහි අසල්වාසීන් මෙන්ම ලකුණු කර නිරීක්ෂණය කරනු ලැබේ. එකම බිමක ලියාපදිංචි ප්‍රභේද කිහිපයක් එකට වගා කිරීම, මෙහි කුමන ප්‍රභේද වඩාත් හොඳින් වර්ධනය වේදැයි තහවුරු කරන සාක්ෂි නාற්றුමේඩය ගොඩනගා ගන්නා ආකාරයයි.", "TRI 2043 පේළියේ ටිකක් ඉදිරියෙන් සිටී. මෙම පරීක්ෂණ කොටසේ අනෙකුත් අංකිත පැළ මෙන්ම, විශාල පරිමාණයෙන් සිටුවීමට තීරණයක් ගැනීමට පෙර එය වගා කර නිරීක්ෂණය කරනු ලැබේ.", "TRI 4006 එකම ප්‍රභේද පරීක්ෂණයේ තවත් එකකි. නාற්றුමේඩය සෑම ප්‍රභේදයක්ම එහි වෙන වෙනම පැහැදිලිව ලකුණු කළ ස්ථානයේ තබා ගන්නා අතර, එමගින් කාලයත් සමඟ වර්ධනය නිරීක්ෂණය කර සංසන්දනය කිරීම පහසු වේ.", "TRI 3025 පරීක්ෂණ කොටසේ මායිමේ, ද්විභාෂා 'තේ ප්‍රභේද' පුවරුවක් සහ දිනය සටහන් කළ සිටුවීමේ ඵලකයක් අසල පිහිටා ඇත. මෙහි ලකුණු කර ඇති පැළ එකට එකතු වී, කුමන ප්‍රභේද පුළුල් කිරීමට වටින්නේද යන්න පිළිබඳ නාற්றුමේඩයේ සැබෑ වාර්තාව සකසයි."],
      duration: "මිනිත්තු 5-10",
    },
    "shade-management": {
      name: "සෙවන ගස් කළමනාකරණය",
      heroTagline: "පඳුරු අතරේම වැඩෙන වතුයායේම ලේබල් කළ සෙවන ගස් දෙකක්.",
      sectionHeadings: ["සෙවන ගස් කළමනාකරණය"],
      sectionBodies: ["තේ පැළවලට සමතුලිත හිරු එළියක් අවශ්‍ය වේ. අධික නම් කොළ දැවී යයි, අඳුරු නම් වර්ධනය නොවේ. එබැවින් වතුයාය පඳුරු අතරේ සෙවන ගස් ස්තර දෙකක් යොදා මෙය කළමනාකරණය කරයි. පහත් සෙවන ශාකය, දේශීයව මකුලත (ලැඩැප්, වැටමාර) ලෙස හඳුන්වන, තේ පඳුරුවලට සමීපව සිටුවනු ලබන්නේ බිම් උෂ්ණත්වය මධ්‍යස්ථ කිරීමට, පස තෙතමනය රඳවා තබා ගැනීමට, සහ ස්වාභාවික සුළං බාධකයක් ලෙස ක්‍රියා කිරීමටය. ඇල්බීසියා වැනි උස් සෙවන ශාක උස්, පුළුල් සෙවනැල්ලක් සහිත ගස් වන අතර, වතුයායේ විශාල කොටස් හරහා තීව්‍ර සෘජු හිරු එළිය පෙරීම මෙන්ම වැටෙන කාබනික ද්‍රව්‍ය මගින් පස පොහොසත් කිරීම ද සිදු කරයි. වතු කළමනාකරුවන් සෘතුව සහ උස අනුව සෙවන තත්ත්වය සියුම් ලෙස සකස් කිරීමට ස්තර දෙකම නිතිපතා කප්පාදු කරන අතර, ජෛව විවිධත්වය හා බෝග සුරක්ෂිතතාවය ආරක්ෂා කිරීමට තේ කල්ටිවාර සමඟින් සෑම සෙවන විශේෂයකම වෘක්ෂ විද්‍යාත්මක නාම සහ ලක්ෂණ නිරීක්ෂණය කරයි."],
      duration: "මිනිත්තු 5",
    },
    "unique-fruits": {
      name: "ශ්‍රී ලංකාවේ අනන්‍ය පලතුරු",
      heroTagline: "දූපතේම වගා කරන එහි වඩාත්ම කැපී පෙනෙන බෝගවලින් සමහරක් වෙත සමීපව බැලීමක්.",
      sectionHeadings: ["ශ්‍රී ලංකාවේ පලතුරු","පලතුරු හඳුනා ගන්න"],
      sectionBodies: [
        "ශ්‍රී ලංකාවේ දේශගුණය වෙනත් තැන්වල සුලභ නොවන පලතුරු රැසකට හිතකර වන අතර, ඒවායින් බොහොමයක් තේ සහ අනෙකුත් වතු බෝග අසලම වගා කරනු ලැබේ. මෙහි වගා කරන එකක් වඩාත් සමීපව බැලීමට පහත පලතුරක් තෝරන්න.",
        "සම්පූර්ණ විස්තර බැලීමට පලතුරක් තෝරන්න:",
      ],
      fruitNames: ["ඩ්‍රැගන් ෆෘට්","අන්නාසි","වේරළු (සිලෝන් ඔලිව්)","පැපොල්","පේර","කමරංගා","රඹුටන්"],
      fruitSectionHeadings: [
        ["ඩ්‍රැගන් ෆෘට් ශාකය පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ"],
        ["අන්නාසි ශාකය පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ","අන්නාසි තේ නිෂ්පාදන"],
        ["වේරළු ගස පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ"],
        ["පැපොල් ගස පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ"],
        ["පේර ගස පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ"],
        ["කමරංගා ගස පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ"],
        ["රඹුටන් ගස පිළිබඳ","ලක්ෂණ","භාවිත සහ ප්‍රතිලාභ"],
      ],
      fruitSectionBodies: [
        [
          "ඩ්‍රැගන් ෆෘට් ශාකය, විද්‍යාත්මකව Hylocereus undatus ලෙස හඳුන්වන අතර, පිටායා (Pitaya) හෝ ස්ට්‍රෝබෙරි පෙයාර්ස් ලෙසද හැඳින්වේ. එය මධ්‍යම හා දකුණු ඇමරිකාවට ආවේණික, නමුත් වතුයාය ඇතුළුව දැන් ලොව පුරා උණුසුම් දේශගුණයන්හි වගා කරන නගින කැක්ටස් ශාකයකි. කණුවක ආධාරයෙන් හික්මවූ එහි ත්‍රිකෝණාකාර, කටු සහිත, මාංශල කොළ පැහැති කඳන් මීටර් 5 සිට 10 දක්වා වර්ධනය විය හැක. එහි විශාල සුදු මල් රාත්‍රියේ පමණක් පිපී උදෑසන වන විට නැවත වැසෙන අතර, එයට 'රාත්‍රියේ රැජින' යන අන්වර්ථ නාමය ලබා දී ඇත.",
          "ශාකය පිළිබඳ කෙටි විස්තරයක්:",
          "ඩ්‍රැගන් ෆෘට් හි වටිනාකම එහි විස්මිත පෙනුමට වඩා බොහෝ දුරට විහිදේ:",
        ],
        [
          "අන්නාසි (Ananas comosus) Bromeliaceae පවුලට අයත් නිවර්තන පලතුරු ශාකයකි, දකුණු ඇමරිකාවට ආවේණික නමුත් දැන් වතුයාය ඇතුළුව ලොව පුරා නිවර්තන හා අර්ධ නිවර්තන ප්‍රදේශවල පුළුල් ලෙස වගා කෙරේ. මෙම ශාකය කටු සහිත කඩුව-හැඩැති කොළ වලින් සමන්විත රෝසෙට් එකක් මධ්‍ය කඳක් වටා සාදන අතර, එයින් සුවිශේෂී ඵලය නිපදවනු ලැබේ. එය උණුසුම්, තෙත් දේශගුණයන්හි, හොඳින් ජලය බැස යන පසෙහි වර්ධනය වන අතර, එහි මිහිරි, ඇඹුල් රසය සඳහා අගය කරනු ලැබේ.",
          "ශාකය පිළිබඳ කෙටි විස්තරයක්:",
          "අන්නාසි හි වටිනාකම එහි මිහිරි පල්පයට වඩා බොහෝ දුරට විහිදේ:",
          "කර්මාන්තශාලාව අන්නාසිද එහිම තේ පරාසයේ අගය එකතු කළ අමුද්‍රව්‍යයක් ලෙස භාවිතා කරයි, ස්වාභාවික අන්නාසි සාරය සහ උසස් තත්ත්වයේ සිලෝන් තේ කොළ වලින් සකසන ලද උසස් රස එකතු කළ තේ එකකට එය මිශ්‍ර කරමින්.",
        ],
        [
          "වේරළු, විද්‍යාත්මකව Elaeocarpus serratus ලෙස හඳුන්වන, Elaeocarpaceae පවුලට අයත් මධ්‍යම සිට විශාල දක්වා සදාහරිත ගසකි, ඉන්දියානු උපමහාද්වීපයට හා ගිනිකොනදිග ආසියාවට ආවේණික, වතුයාය ඇතුළුව. එය එහි සුමට, ඔලිව් කොළ පැහැති ඵලය සහ කුඩා සුදු සීනි-මල් හැඩැති මල් සඳහා ප්‍රසිද්ධ වන අතර, නිවර්තන දේශගුණයන්හි වර්ධනය වන අතර ශ්‍රී ලාංකික නිවාස උද්‍යාන හා පහත් බිම් වර්ෂාවනාන්තරවල සුලභව දක්නට ලැබේ.",
          "ගස පිළිබඳ කෙටි විස්තරයක්:",
          "වේරළු හි වටිනාකම එහි ඇඹුල් ඵලයට වඩා බොහෝ දුරට විහිදේ:",
        ],
        [
          "පැපොල් ගස, විද්‍යාත්මකව Carica papaya ලෙස හඳුන්වන, Caricaceae පවුලට අයත් කුඩා, විරලව අතු ලා ගසකි, ඇමරිකාවට ආවේණික නමුත් දැන් නිවර්තන ලෝකය පුරාම, වතුයාය ඇතුළුව වගා කෙරේ. එය එහි මිහිරි, කොමඩු වැනි ඵලය සහ ආහාර දිරවීමට උපකාරී වන පැපේන් එන්සයිමය සඳහා ප්‍රසිද්ධ වේ. සුදුසු දේශගුණයන්හි පැපොල් ඉක්මනින් වර්ධනය වන අතර වසර පුරාම ඵල දරයි.",
          "ගස පිළිබඳ කෙටි විස්තරයක්:",
          "පැපොල් හි වටිනාකම එහි මිහිරි පල්පයට වඩා බොහෝ දුරට විහිදේ:",
        ],
        [
          "පේර ගස, විද්‍යාත්මකව Psidium guajava ලෙස හඳුන්වන, Myrtaceae පවුලට අයත් කුඩා නිවර්තන සදාහරිත පඳුරක් හෝ ගසකි, ඇමරිකාවට ආවේණික නමුත් දැන් නිවර්තන හා අර්ධ නිවර්තන ප්‍රදේශවල ලොව පුරා වගා කෙරේ, වතුයාය ඇතුළුව. එහි තද ලීය හා පීල හැලෙන පොත්ත සඳහා ප්‍රසිද්ධ මෙම ගස, විශේෂයෙන් විටමින් C බහුල පෝෂක බලාගාරයක් වන ඵලයක් සහ සියවස් ගණනාවක් තිස්සේ සාම්ප්‍රදායික වෛද්‍ය විද්‍යාවේ භාවිතා කරන කොළ නිපදවයි.",
          "ගස පිළිබඳ කෙටි විස්තරයක්:",
          "පේර හි වටිනාකම එහි සුවඳවත් ඵලයට වඩා බොහෝ දුරට විහිදේ:",
        ],
        [
          "කමරංගා, විද්‍යාත්මකව Averrhoa carambola ලෙස හඳුන්වන, නිවර්තන ගිනිකොනදිග ආසියාවට ආවේණික ගසකි, දැන් වතුයායේද වගා කෙරේ. එය හරහට කැපූ විට පරිපූර්ණ තරු හැඩයක් සාදන එහි සුවිශේෂී කොරවල් සඳහා නම් කර ඇත. සම ඇතුළුව සම්පූර්ණ ඵලයම අනුභවයට සුදුසු වන අතර, ඇඹුල් සිට මිහිරි දක්වා රසයක් සහිත කැළතෙන වයනයක් ලබා දෙයි.",
          "ගස පිළිබඳ කෙටි විස්තරයක්:",
          "කමරංගා හි වටිනාකම එහි සුවිශේෂී හැඩයට වඩා බොහෝ දුරට විහිදේ:",
        ],
        [
          "රඹුටන්, විද්‍යාත්මකව Nephelium lappaceum ලෙස හඳුන්වන, Sapindaceae පවුලට අයත් මධ්‍යම ප්‍රමාණයේ නිවර්තන ගසකි. අග්නිදිග ආසියාවට ආවේණික වන මෙය දැන් වතුයායේද වගා කෙරේ. ලයිචි, ලෝන්ගන්, පුලසන් සහ මාමොන්සීලෝ වැනි ආහාරයට ගත හැකි නිවර්තන පලතුරු කිහිපයකට එය සමීපව සම්බන්ධ වේ. 'රඹුටන්' යන නම පැමිණෙන්නේ 'හිසකෙස්' යන අරුත ඇති 'rambut' නම් මැලේ-ඉන්දුනීසියානු වචනයෙනි. ඵලය වසා ඇති කෙස් වැනි කටු නිසා මෙම නම ලැබී ඇත. හොඳින් බෙදී ගිය වර්ෂාපතනයක් සහිත උණුසුම්, තෙතමනය සහිත දේශගුණයක මෙම ගස හොඳින් වැඩේ.",
          "ගස පිළිබඳ කෙටි විස්තරයක්:",
          "රඹුටන් හි වටිනාකම එහි කැපී පෙනෙන රෝම සහිත ලෙල්ලට වඩා බොහෝ දුරට විහිදේ:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["වර්ධන ස්වභාවය","කඳන්","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","ඖෂධීය ගුණාංග","පාරිසරික වැදගත්කම"],
        ],
        [
          [],
          ["උස","කොළ","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","ඖෂධීය ගුණාංග","පාරිසරික වැදගත්කම"],
          ["අන්නාසි රස එකතු කළ තේ"],
        ],
        [
          [],
          ["උස","කොළ","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","ඖෂධීය හා කෙස් රැකවරණය","පාරිසරික වැදගත්කම"],
        ],
        [
          [],
          ["උස","කොළ","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","ඖෂධීය ගුණාංග","පාරිසරික වැදගත්කම"],
        ],
        [
          [],
          ["උස","කොළ","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","ඖෂධීය ගුණාංග","පාරිසරික වැදගත්කම"],
        ],
        [
          [],
          ["උස","කොළ","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","සෞඛ්‍ය ප්‍රතිලාභ","පාරිසරික වැදගත්කම"],
        ],
        [
          [],
          ["උස","කොළ","මල්","ඵලය","වාසස්ථානය"],
          ["ආහාර පිසීමේ භාවිතය","ඖෂධීය ගුණාංග","පාරිසරික වැදගත්කම"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["ආධාරයක් සමඟින් මීටර් 5 සිට 10 දක්වා වර්ධනය විය හැකි නගින හෝ වැල් ස්වභාවයක් ඇති කැක්ටස් ශාකයකි.","දාර දිගේ කුඩා කටු සහිත ත්‍රිකෝණාකාර, කොළ පැහැති, මාංශල කඳන්.","සෙන්ටිමීටර් 30ක් දක්වා දිග විශාල, සුදු, සුවඳවත්, රාත්‍රියේ පිපෙන මල්.","දීප්ත රෝස හෝ රතු පැහැති සම සහිතව සහ කුඩා කළු බීජවලින් පිරුණු සුදු හෝ රතු පල්ප සහිත ඩිම්බාකාර හෝ පෙයාර්ස් හැඩැති ඵලයකි.","නිවර්තන සහ අර්ධ නිවර්තන දේශගුණයන්. හොඳින් ජලය බැස යන වැලි හෝ මැටිමය පසක් සහ පූර්ණ හිරු එළිය කැමති වේ."],
          ["නැවුම්ව අනුභව කරන, පළතුරු සලාද, smoothies, සහ අතුරුපසවලට එකතු කරන, හෝ යුෂ හා ජෑම් බවට සකසයි. එහි මෘදු මිහිරි රසය සහ කැළතෙන වයනය එය නැවුම් නිවර්තන රසවින්දනයක් බවට පත් කරයි.","ප්‍රතිඔක්සිකාරක, විටමින් C, සහ තන්තු බහුල ඩ්‍රැගන් ෆෘට්, ප්‍රතිශක්තිකරණ සෞඛ්‍යයට, ආහාර දිරවීමට, සහ සම නීරෝගී භාවයට උපකාරී වේ. එහි බීජවලද හෘද සෞඛ්‍යයට හිතකර මේද අම්ල අඩංගු වේ.","එහි මල් වවුලන් හා සලබයන් වැනි රාත්‍රිකාලීන පරාග කාරකයන්ට මකරන්දය සපයන අතර, එහි නියඟයට ඔරොත්තු දීමේ හැකියාව වියලි ප්‍රදේශවල තිරසාර ගොවිතැනට සහාය වේ."],
        ],
        [
          [],
          ["මීටර් 1 සිට 1.5 දක්වා උසැති වේ.","කටු දාර සහිත දිග, කඩුව-හැඩැති, ශක්තිමත් කොළ, ඝන රෝසෙට් එකක් සාදමින්.","පසුව ඵලය සෑදීමට එකට එකතු වන සංයුක්ත සර්පිලාකාර පොකුරක සකසන ලද කුඩා දම් හෝ රතු පැහැති මල්.","එකට එකතු වූ බෙරි වලින් සැදුණු, මුහුකුරා ගිය විට රන්වන්-කහ පැහැති, කටු සහිත කොළ පොකුරකින් ඔටුනු පළඳන සංයුක්ත ඵලයකි.","සම්පූර්ණ හිරු එළිය සහ හොඳින් ජලය බැස යන වැලි හෝ මැටිමය පසක් සහිත නිවර්තන හා අර්ධ නිවර්තන දේශගුණයන්."],
          ["නැවුම්ව අනුභව කරන, යුෂ සාදන, හෝ ආහාර, අතුරුපස, සහ පාන වර්ග සඳහා භාවිතා කරයි. ජෑම්, රසකැවිලි, සහ පීසා හෝ සලාද එකතු කිරීමකට ලෙසද බහුලව භාවිතා වේ.","විටමින් C, මැංගනීස්, සහ බ්‍රොමලේන් එන්සයිමයෙන් පොහොසත් අන්නාසි, ආහාර දිරවීමට උපකාරී වන අතර, ප්‍රතිශක්තිකරණය වැඩි දියුණු කරයි, සහ දැවිල්ල අඩු කිරීමට උපකාරී වේ.","එහි වගාව පස් සංරක්ෂණයට හා කෘෂි-වන ක්‍රමවලට සහාය වේ. ශාකයේ ඝන පත්‍ර ස්කන්ධය ඛාදනය වැළැක්වීමට උපකාරී වන අතර, එහි උප-නිෂ්පාදන සත්ව ආහාර හා කොම්පෝස්ට් සෑදීම සඳහා භාවිතා කළ හැක.","පරිණත අන්නාසි වල මිහිරි බව සිලෝන් කළු තේවල මෘදු පොහොසත් බව සමඟ ඒකාබද්ධ කරන නිවර්තන කසායකි. පලතුරු රසය සහ තේ උණුසුම අතර සමතුලිතතාවයක් ලබා දෙන, උණුසුම් හෝ අයිස් තේ ලෙස රසවත් වේ."],
        ],
        [
          [],
          ["සාමාන්‍යයෙන් මීටර් 15 සිට 20 දක්වා උසැති වේ.","දාරොප්පෙකි කොළ, තද කොළ පැහැති, ඇතැම් ඒවා වැටීමට පෙර දීප්ත රතු පැහැයට හැරේ.","සියුම් පොකුරු වශයෙන් එල්ලෙන කුඩා, සුදු, සීනි-මල් හැඩැති මල්.","සුමට, ඩිම්බාකාර, ඔලිව් කොළ පැහැති ඵලයකි, ඇඹුල් හෝ රළු රසයක් සහ තද බීජයක් සහිතව.","පහත් බිම් වර්ෂාවනාන්තර, සදාහරිත වනාන්තර, සහ නිවාස උද්‍යාන. හොඳින් ජලය බැස යන පසක් කැමති වේ."],
          ["අමුවෙන් අනුභව කිරීම, ව්‍යංජනවලට එකතු කිරීම, හෝ ප්‍රසිද්ධ ශ්‍රී ලාංකික 'වේරළු අච්චාරු' සෑදීමට අච්චාරු දැමීම සඳහා ජනප්‍රියයි. විටමින් C සහ ප්‍රතිඔක්සිකාරක බහුලයි.","වේරළු කොළ සුමට, දිලිසෙන කෙස් සඳහා සාම්ප්‍රදායික ස්වාභාවික කෙස් ප්‍රතිකාරයකි. ගසේ විවිධ කොටස් ආහාර දිරවීමේ සෞඛ්‍යයට හා ප්‍රති-ගිනි අවුලුවන ගුණාංග සඳහාද භාවිතා කරයි.","ගස ප්‍රාදේශීය ජෛව විවිධත්වයට සහාය වන අතර, ඵල අනුභවී කුරුල්ලන් හා කෘමීන්ට ආහාර සපයන අතර, නිවර්තන වන පරිසර පද්ධතියක අත්‍යවශ්‍ය කොටසකි."],
        ],
        [
          [],
          ["මීටර් 5 සිට 10 දක්වා උසැති වේ.","විශාල, ගැඹුරින් පෙති සහිත කොළ, කඳේ මුදුනේ සර්පිලාකාරව සකසා ඇත.","මාංශල, ඉටි වැනි, තරමක් සුවඳවත් මල්. පිරිමි, ගැහැණු, හෝ ද්විලිංගික විය හැක.","මෘදු තැඹිලි හෝ කහ පැහැති පල්පයක් සහ කළු බීජවලින් පිරුණු මධ්‍ය කුහරයක් සහිත විශාල බෙරි ඵලයකි.","නිවර්තන හා අර්ධ නිවර්තන ප්‍රදේශ. හොඳින් ජලය බැස යන පසක් සහ පූර්ණ හිරු එළිය අවශ්‍ය වේ."],
          ["මුහුකුරා ගිය පැපොල් නැවුම්ව හෝ සලාද වශයෙන් අනුභව කරන අතර, කොළ පැහැති පැපොල් එළවළුවක් ලෙස පිසිනු ලැබේ. බීජ රස කුළුබඩු රසයක් සහිතව අනුභවයට සුදුසු වන අතර, පැපේන් එන්සයිමය මස් මෘදු කිරීමට යොදා ගනී.","විටමින් C සහ A බහුල පැපොල් හි පැපේන් ආහාර දිරවීමට උපකාරී වේ. ඩෙංගු උණ සහ සම රෝග සඳහා සමහර සංස්කෘතීන්හි කොළ සාරය භාවිතා කරයි.","ගස නිවර්තන පරිසර පද්ධතිවල විවිධ කුරුල්ලන්ට, පල අනුභවී වවුලන්ට, සහ කෘමීන්ට ඉක්මනින් වර්ධනය වන සෙවනක් හා ආහාර මූලාශ්‍රයක් සපයයි."],
        ],
        [
          [],
          ["සාමාන්‍යයෙන් මීටර් 3 සිට 10 දක්වා උසැති වේ.","එකිනෙකට විරුද්ධ, සරල, ඉලිප්සාකාර සිට බිත්තර හැඩැති කොළ, සෙන්ටිමීටර් 5 සිට 15 දක්වා දිග, කැපී පෙනෙන නහර සහිතව.","සුදු, තනි හෝ පොකුරු වශයෙන්, පෙති හතරක් හෝ පහක් සහ බොහෝ පුෂ්ප තන්තු සහිතව.","අනුභවයට සුදුසු සම, සුදු හෝ රෝස පල්පයක්, සහ බොහෝ කුඩා බීජ සහිත වටකුරු හෝ පෙයාර්ස් හැඩැති බෙරි ඵලයකි.","නිවර්තන සිට අර්ධ නිවර්තන දේශගුණයන්. හොඳින් ජලය බැස යන පසෙහි වර්ධනය වන නමුත් විවිධ තත්ත්වයන්ට අනුවර්තනය විය හැක."],
          ["නැවුම්ව අනුභව කරන හෝ ජෑම්, ජෙලි, යුෂ, සහ පේස්ට් බවට සකසයි. ඵලය විටමින් C සහ පෙක්ටින් වලින් අසාමාන්‍ය ලෙස පොහොසත් වේ.","පේර කොළ පාචනය හා ආහාර දිරවීමේ ගැටලු සඳහා තේ ලෙස පෙරන ලබයි. පොත්ත සහ ඵලයද ක්ෂුද්‍ර ජීවී විරෝධී හා ප්‍රතිඔක්සිකාරක ගුණාංග දරයි.","පේර ගස් විවිධ කුරුල්ලන්ට හා ක්ෂීරපායීන්ට ආහාර සපයන අතර, ඔවුන් බීජ විසිරීමට උපකාරී වන අතර, පිරිහුණු ඉඩම්වල පුරෝගාමී විශේෂයන් ලෙස සේවය කිරීමට තරම් ශක්තිමත් වේ."],
        ],
        [
          [],
          ["මීටර් 5 සිට 12 දක්වා උසැති වේ.","සංයුක්ත කොළ, සෙන්ටිමීටර් 15 සිට 30 දක්වා දිග, සංවේදී පත්‍රිකා සහිතව.","පොකුරු වශයෙන් හටගන්නා කුඩා, සීනි-මල් හැඩැති, රෝස සිට දම් පැහැති මල්.","මුහුකුරා ගිය විට කහ පැහැයට හැරෙන, සෙන්ටිමීටර් 5 සිට 15 දක්වා දිග මාංශල, තරු හැඩැති ඵලයකි.","නිවර්තන හා අර්ධ නිවර්තන ප්‍රදේශ. හොඳින් ජලය බැස යන පසෙහි සහ පූර්ණ හිරු එළියෙහි වර්ධනය වේ."],
          ["සාමාන්‍යයෙන් නැවුම්ව අනුභව කරන, පළතුරු සලාදවලට යොදන, හෝ අලංකරණයක් ලෙස භාවිතා කරයි. යුෂ සාදන, ජෑම් බවට සකසන, හෝ රසවත් ආසියානු ආහාරවල පිසිනු ලැබේ.","විටමින් C, පොටෑසියම්, සහ ප්‍රතිඔක්සිකාරක බහුල වන අතර, ප්‍රතිශක්තිකරණ පද්ධතියට සහාය වන අතර ප්‍රති-ගිනි අවුලුවන ගුණාංග දරයි.","ගස විවිධ නිවර්තන කුරුල්ලන්ට හා ප්‍රයෝජනවත් කෘමීන්ට ආහාර හා වාසස්ථානය සපයන අතර, ප්‍රාදේශීය ජෛව විවිධත්වයට දායක වේ."],
        ],
        [
          [],
          ["මීටර් 12 සිට 20 දක්වා උසැති වේ.","සදාහරිත, ඒකාන්තර කොළ, සෙන්ටිමීටර් 10 සිට 30 දක්වා දිග, පත්‍රිකා 3 සිට 11 දක්වා සහිතව.","මිලිමීටර් 2.5 සිට 5 දක්වා ප්‍රමාණයේ කුඩා, පෙති රහිත, තැටි හැඩැති මල්. අතු අගින් ඍජුව නැගෙන පොකුරුවල හටගනී.","සෙන්ටිමීටර් 3 සිට 6 දක්වා දිග, වටකුරු හෝ ඕවලාකාර, තනි බීජයක් සහිත අෂ්ඨිඵලයකි. එහි රතු පැහැති (කලාතුරකින් තැඹිලි හෝ කහ) ලෙල්ල මෘදු, මාංශල කටුවලින් වැසී ඇත.","අධික ආර්ද්‍රතාවයක් සහ අධික වර්ෂාපතනයක් සහිත නිවර්තන පහත්බිම්. සාරවත්, ගැඹුරු, හොඳින් ජලය බැස යන පසෙහි හොඳින් වැඩේ."],
          ["පැණිරස, යුෂ සහිත මදය බොහෝ විට නැවුම්ව අනුභව කරයි. එය ජෑම්, ජෙලි සෑදීමටත්, සිරප්වල බහා ටින් කිරීමටත් යොදා ගනී. බීජ තිත්ත වුවද, සමහර සංස්කෘතීන්වල ඒවා බැද අනුභව කරයි.","කොළ, පොතු සහ ඵලයේ ලෙල්ල උණ සහ පාචනය සඳහා ප්‍රතිකාර කිරීමටත්, සම නිරෝගීව තබා ගැනීමටත් සාම්ප්‍රදායික වෛද්‍ය ක්‍රමවල භාවිතා කර ඇත.","රඹුටන් ගස් විවිධ කුරුල්ලන්ට හා කෘමීන්ට ආහාර සපයමින් ප්‍රාදේශීය ජෛව විවිධත්වයට දායක වේ. අග්නිදිග ආසියාවේ කෘෂි-වන වගා පද්ධතිවලද ඒවා වැදගත් වේ."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["ස්වාභාවිකව රසකාරක එකතු කළ | මෘදු සහ නැවුම් | උසස් තත්ත්වය"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "මිනිත්තු 10-15",
    },
    "tea-factory": {
      name: "තේ කර්මාන්තශාලාව",
      heroTagline: "වතුයායේම ප්‍රධාන කර්මාන්තශාලා ගොඩනැගිල්ල.",
      sectionHeadings: ["තේ කර්මාන්තශාලාව"],
      sectionBodies: ["ප්‍රධාන කර්මාන්තශාලා ගොඩනැගිල්ල, නෙළන ලද කොළ බර කිරීමේ සිට පැක් කිරීම දක්වා නිමි තේ බවට පත් වන ස්ථානයයි. මෙම නැවතුම ක්‍රියාත්මක වන කර්මාන්තශාලා තට්ටුව සහ එක් එක් අදියරේ භාවිතා කරන උපකරණ පිළිබඳ දළ විශ්ලේෂණයකි. එනම් බර කිරීම, මැලවීම, රෝල් කිරීම, පැසවීම (ඔක්සිකරණය), වියලීම, තේ වෙන් කිරීම (ශ්‍රේණිගත කිරීම), සහ අවසන් පැක් කිරීම, එම අනුපිළිවෙලින්ම. ක්‍රියාත්මක තේ කර්මාන්තශාලාවක්, සෑම දිනකම කොළ ප්‍රමාණයට සමීපව සමමුහුර්තව, බර කිරීමේ සිට පැක් කිරීම දක්වා සම්පූර්ණ අනුපිළිවෙල එකම වහලක් යටතේ ක්‍රියාත්මක කරයි. දිනපතා අස්වැන්න වාර්තා කිරීම සඳහා පැමිණෙන කොළ පළමුව බර කරනු ලැබේ. සනීපාරක්ෂක ප්‍රමිතීන්ට අනුකූලව, කර්මාන්තශාලා තට්ටුව නරඹන අමුත්තන්ගෙන් හිසකෙස් දැලක්, මුඛ ආවරණයක්, සහ ආරක්ෂිත පාවහන් පැළඳීමට ඉල්ලා සිටිනු ලැබේ."],
      duration: "මිනිත්තු 10-15",
    },
    "handmade-factory": {
      name: "අත්කම් තේ කර්මාන්තශාලාව",
      heroTagline: "වතුයායේම අතින් සාදන තේ කර්මාන්තශාලාවේ තැටි රාක්කයක්.",
      sectionHeadings: [
        "අත්කම් තේ කර්මාන්තශාලාව",
        "මැලවීම සහ රෝල් කිරීම",
        "හරිත තේ, වියලීම සහ ගොඩනැගිල්ල",
        "අත්කම් තේ වෙනස් වන්නේ කෙසේද",
      ],
      sectionBodies: [
        "යාන්ත්‍රික නිෂ්පාදනයට අමතරව, සමහර තේ සෑම අදියරකදීම යන්ත්‍රයක් නොව සම්පූර්ණයෙන් අතින් සකසනු ලැබේ. වතුයායේ අත්කම් විශේෂ ශ්‍රේණි බොහොමයක්, එනම් Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow, අතින් බැඳි Blooming Tea, සහ නෙළුම් තේ වැනි මල් එකතු කළ මිශ්‍රණ, ප්‍රධාන කළු තේ කර්මාන්තශාලාව වෙනුවට මෙහිදී නිම කරනු ලැබේ. (Vita Glow සාදනු ලබන්නේ Golden Tip සහ Silver Tip හි දම් පැහැති අංකුරයට වඩා වෙනස්ව, කොළ පැහැති අංකුරයේ තුඩුවෙනි.)",
        "මෙහි මැලවීම ස්වාභාවිකව සිදු වන්නේ කුඩා ද්‍රෝණිකාවක, හයිග්‍රෝමීටරයකින් නිරීක්ෂණය කරමිනි, ප්‍රධාන කර්මාන්තශාලාවේ බලෙන් වාතය එවන පංකා නොමැතිව. රෝල් කිරීමට පෙර තෙතමනය 50%ක් පමණට අඩු කරනු ලැබේ. පසුව කොළ තැටියක් මත අතින් රෝල් කරනු ලබන අතර, ඔරලෝසුවකට වඩා දැනීමෙන් තීරණය කරයි. විශාල තොග ඇණවුම් සඳහා කුඩා යාන්ත්‍රික රෝලර්ස් එම කාර්යයටම ආදේශ වේ, අතින් රෝල් කිරීම පමණක් ප්‍රමාණයට සරිලන්නට නොහැකි බැවිනි.",
        "විශේෂිත හරිත තේ යන්ත්‍රයක්, එනම් කොළ වාෂ්ප කර මිරිකන යන්ත්‍රයක්, එම ශ්‍රේණිය වෙන වශයෙන් හසුරුවයි, නමුත් එය දැනට කුඩා අලුත්වැඩියාවක් සඳහා ක්‍රියා විරහිතව පවතී. වාෂ්ප කිරීමෙන් පසු, කොළ එළියේ තබා මතුපිට තෙතමනය නැති කර ගනී, පසුව එහි වර්ණය, ශක්තිය, සුවඳ, සහ රසය ඉස්මතු කිරීමට එය දිගු කර අතින් රෝල් කරනු ලැබේ, අවසානයේ වියලනයක් හරහා යැවේ. වියලීමට ගතවන කාලය එක් කුඩා නිෂ්පාදකයෙකුගෙන් තවත් නිෂ්පාදකයෙකුට වෙනස් වේ. ගොඩනැගිල්ලේ කුඩා අවන් එක තේ පදනම් කරගත් බිස්කට් වැනි කෑම වර්ග පිසීමටද යොදා ගනී. රෝල් කිරීමෙන් පසු කරන වියලීම මෙහි වෙනම වියලන දෙකකින් සිදු කෙරේ: එකක් සාම්ප්‍රදායික දර ගින්නෙන්, අනෙක විදුලියෙන්. එක් එකකට තැටි 34ක් ඇති අතර, දෙකම එනසාල්, කරාබුනැටි, සහ ඉඟුරු වැනි වෙනත් කුඩා-පරිමාණ නිෂ්පාදන සඳහාද යොදා ගැනේ.",
        "මෙම නැවතුම අත්කම් තේ, කර්මාන්තශාලා රේඛා නිෂ්පාදනයෙන් වෙනස් වන්නේ කෙසේද යන්න ගැන කියා දෙයි. අතින් රෝල් කිරීම සහ අතින් සැකසීම කුඩා තොග නිපදවන අතර, කොළ අතර වැඩි විචලනයක් ඇති බැවින් ඒවායේ සුවිශේෂී ලක්ෂණය නිසා බොහෝ විට අගය කරනු ලැබේ. අත්කම් තේ පුළුල් කාණ්ඩ දෙකකට වැටේ. පළමු කාණ්ඩය නම් කළු තේ ආකාරයේ පැසුණු ඒවාය, කළු වර්ණය මගින් හඳුනාගත හැකි අතර, එයට Purple Teaද ඇතුළත් වේ, එහි සුවිශේෂී මූලික අංකුරය තිබියදීත්. දෙවන කාණ්ඩය නම් White Tea වැනි, පැසවීම සම්පූර්ණයෙන් මඟහැර කෙලින්ම වියලීමට යන නොපැසුණු ඒවාය.",
      ],
      duration: "මිනිත්තු 10",
    },
    "tea-center": {
      name: "තේ මධ්‍යස්ථානය",
      heroTagline: "වතුයායේම තේ රස බැලීමේ කවුන්ටරයේ රස බලන අමුත්තන්.",
      sectionHeadings: [
        "තේ මධ්‍යස්ථානය",
        "කසාය කිරීම සහ රස බැලීම",
        "එදිනෙදා ශ්‍රේණි සහ සුපිරි වෙළඳසැල් තේ",
        "හොඳම ශ්‍රේණි සහ අපනයන වෙළඳපොළවල්",
        "ඖෂධ පැළෑටි සහ කුළුබඩු මිශ්‍රණ",
      ],
      sectionBodies: [
        "සංචාරය අවසන් වන්නේ තේ මධ්‍යස්ථානයේදීය. එහිදී රස බැලීමේ කණ්ඩායමක් සෑම තොගයක්ම පරීක්ෂා කරයි, මෙහි පමණක් නොව තේ ප්‍රධාන කර්මාන්තශාලාවෙන් දේශීය වෙළඳපොළට යන විටත් හෝ පැක් කිරීම සඳහා පැමිණෙන විටත්, අධික පැසවීම, අඩු පැසවීම, හෝ දැවීම වැනි දෝෂ සඳහා. විකිණීමට පෙර අසමත් වන ඕනෑම දෙයක් ඉවත් කර, අනාගත නිෂ්පාදනයට උපකාරී වන පරිදි සුළු දෝෂ පවා සටහන් කරයි. මෙහි අත්කම් තේ කර්මාන්තශාලාවේ තවත් කුඩා-තොග විශේෂ භාණ්ඩ දෙකක් ප්‍රදර්ශනය කර ඇත: Flower Chakra සහ Tea Coin.",
        "මෙවැනි අත්කම් තේ උතුරන ලද ජලය වෙනුවට උපාධි 80ක් පමණ රත් ජලය භාවිතයෙන් තුන් වරක් දක්වා නැවත කසාය කළ හැක. නැවුම් උණු ජලය සමඟ එක් එක් වතාවේදී මිනිත්තු 2, 5, සහ 8ක් පමණ ගතවේ. සම්මත කළු තේ නම් උතුරන ලද ජලයෙන් එක් වරක් පමණක් සකසනු ලැබේ. රස බැලීම වයින් රස බැලීමට සමාන ක්‍රමයක් අනුගමනය කරයි. මුලින්ම සුවඳ ගැනීම, පසුව දිවේ පැති කොටස්වල රස මිද්දුම් හරහා තේ ඇදගැනීමට වාතය උරාගනිමින් උරුමීම. කණ්ඩායම දිනකට තේ 50ක් තෙක් රස බලන අතරතුර ගිලීම වෙනුවට ගසා දමයි, එහෙත් අමුත්තන්ට ඔවුන් රස බලන දේ සැබවින්ම පානය කිරීමට සාදරයෙන් පිළිගනී. නිසි ලෙස සකස් කළ කළු තේට ආවරණය කර මිනිත්තු 2.5 සිට 3 දක්වා කසාය කිරීම අවශ්‍ය වේ, ඉක්මන් කිරීමක් ප්‍රමාණවත් නොවේ.",
        "BOPF සහ BOPF Special බොහෝ ශ්‍රී ලාංකිකයන් එදිනෙදා පානය කරන ශ්‍රේණි වේ. Dust සහ Dust 1, අවම ශ්‍රේණි, කිසි විටෙකත් අපනයනයට යවනු නොලබන අතර, සාමාන්‍යයෙන් වර්ණකයක් එකතු කර මිල අඩු සුපිරි වෙළඳසැල් තේ බෑග්වල අවසන් වේ. ඒවා ගිල්වූ සැණින්ම, නිසි කසායකින් පසුව නොව, වර්ණය දිස්වන්නේ එබැවිනි. සුපිරි වෙළඳසැල්වල විකුණන බොහෝමයක් වෙනත් තැනකින් මිලදී ගත් වඩා මිල අඩු තේ සමඟ මිශ්‍ර කර ඇති අතර, එය වතුයායේ තනි-මූලයේ, මිශ්‍ර නොකළ තේවලට වෙනස්ය.",
        "හොඳම ශ්‍රේණි, එනම් FF Extra Special, FF Special, FBOP, ලැබෙන්නේ අස්වැන්නෙන් 1%ක් පමණින්, අංකුරයේ වඩාත්ම නොමුහුකුරා කොටසෙන්, සහ ග්‍රෑම් 100කට ඩොලර් 25ක් පමණට විකුණනු ලැබේ. OPA සහ OP වැනි විශාල ශ්‍රේණි ග්‍රෑම් 200කට ඩොලර් 5-6ක් පමණට විකිණේ. හොඳම ශ්‍රේණිවල දක්නට ලැබෙන සුදු තුඩු අංශු අමතර මිහිරි රසයක් එකතු කරන අතර බොහෝ දුරට යුරෝපීය ගැනුම්කරුවන් වෙත යයි, අරාබි වෙළඳපොළවල් වඩාත් ශක්තිමත් තේ රසයකට කැමති වෙයි.",
        "තේ හැරුණු විට, වතුයාය තමන්ගේම කොළ හා කළු තේ (ආසන්න වශයෙන් 90%) දේශීය ඖෂධ පැළෑටි (ආසන්න වශයෙන් 10%) වන ගොටුකොළ, හීන්බෝවිටිය, සහ මොරින්ගා සමඟ මිශ්‍ර කර, තමන්ගේම කුළුබඩුවලින් Masala, කුරුඳු, සහ ඉඟුරු කුළුබඩු තේ සාදයි. Masala වට්ටෝරුවේ ශ්‍රී ලාංකික කුළුබඩු හතක් භාවිතා වේ. ඉන් කරදමුංගු, කුරුඳු, ඉඟුරු, සහ ගම්මිරිස් නම් කර ඇති අතර ඉතිරිය රහසිගතව තබා ඇත. කිරි තේ සඳහා නිර්දේශ කරනු ලබන්නේ Masala හෝ BOP තේයි.",
      ],
      duration: "මිනිත්තු 10-15",
    },
    "coconut-field": {
      name: "පොල් වත්ත",
      heroTagline: "'ජීවන වෘක්ෂය', වෙරළබඩ යෝධයෙකි, එහි කිසිවක්ම පාහේ අපතේ නොයයි.",
      sectionHeadings: ["පොල් ගස පිළිබඳ", "ලක්ෂණ", "භාවිත සහ ප්‍රතිලාභ", "පොල් සත්කාරයක්"],
      sectionBodies: [
        "පොල් ගස (Cocos nucifera) Arecaceae පවුලට අයත් උස් ගසකි. එය ලොව පුරා නිවර්තන වෙරළබඩ ප්‍රදේශවල පුළුල් ලෙස වගා කෙරේ. 'ජීවන වෘක්ෂය' ලෙස හඳුන්වන මෙයින් සෑම කොටසක්ම ප්‍රයෝජනවත් වේ. පෝෂ්‍යදායී ගෙඩියේ සිට ප්‍රාණවත් වතුර, ලීය, කොළ, සහ තන්තු දක්වා. මෙම ගස වැලි සහිත, හොඳින් ජලය බැස යන පසෙහි වර්ධනය වන අතර ඉහළ ලවණතාවයට ඔරොත්තු දෙයි, එබැවින් වෙරළබඩ ප්‍රදේශවල සුලභය.",
        "ගස පිළිබඳ කෙටි විස්තරයක්:",
        "පොල් ගසේ වටිනාකම ගෙඩියට වඩා බොහෝ දුරට විහිදේ:",
        "මෙම නැවතුම දැන් විස්තර කළ දේ ප්‍රායෝගිකව අත්විඳීමක් සමඟින් පැමිණේ. අමුත්තන්ට නැවුම් තැඹිලි ගෙඩියක් සත්කාර කරනු ලැබේ, එතැනම කපා, ගසෙන් තවමත් සිසිල්ව ඇති අතරම පිදුරු පොදකින් සෘජුවම පානය කරනු ලැබේ.",
      ],
      itemHeadings: [
        [],
        ["උස", "කොළ", "මල්", "ඵලය", "වාසස්ථානය"],
        ["ආහාර පිසීමේ භාවිතය", "ඖෂධීය ගුණාංග", "පාරිසරික වැදගත්කම"],
      ],
      itemBodies: [
        [],
        [
          "මීටර් 30ක් තෙක් උසැති වේ.",
          "විශාල, පිහාටු හැඩැති කොළ, මීටර් 4ත් 6ත් අතර දිග.",
          "අතු බෙදුණු මල් පොකුරුවල පිහිටි කුඩා, කහ පැහැති මල්.",
          "තන්තුමය කොපුවක් සහ සුදු මඤ්ඤොක්කා සහ පොල් වතුර වට කරගත් තද කටුවක් සහිත විශාල, එක්-බීජ ගෙඩියකි (පොල් ගෙඩිය).",
          "නිවර්තන වෙරළබඩ ප්‍රදේශ. සම්පූර්ණ හිරු එළිය සහිත වැලි, ලවණ පසෙහි වර්ධනය වේ.",
        ],
        [
          "පොල් වතුර ප්‍රාණවත් පානයක් වන අතර, සුදු මඤ්ඤොක්කා (කොප්පරා) ආහාර පිසීමට, පිසීමට, සහ තෙල් උපුටා ගැනීමට භාවිතා කරයි. පොල් කිරි සහ ක්‍රීම් නිවර්තන ආහාර පිසීමේදී අත්‍යවශ්‍යය.",
          "පොල් තෙල්හි ක්ෂුද්‍ර ජීවී විරෝධී සහ තෙතමනය සපයන ගුණාංග ඇත. පොල් වතුර තෙතමනය සපයන අතර විද්‍යුත් විච්ඡේදක බහුල වන අතර වකුගඩු හා හෘද සෞඛ්‍යයට සහාය වේ.",
          "පොල් ගස් වෙරළබඩ පස ස්ථායීකරණය කිරීමට සහ ඛාදනය වැළැක්වීමට උපකාරී වේ. ඒවා බොහෝ වෙරළබඩ ජීවීන්ට සෙවන සහ වාසස්ථානය සපයන අතර දේශීය පරිසර පද්ධතිවලට සහාය වේ.",
        ],
      ],
      duration: "මිනිත්තු 5-10",
    },
    introduction: {
      name: "සිලෝන් තේ හැඳින්වීම",
      heroTagline: "වතුයායේ තිබෙන පුවරුවක දැකිය හැකි 'සිලෝන් තේ තත්ත්වයේ සංකේතය' (Ceylon Tea Symbol of Quality).",
      sectionHeadings: [
        "සිලෝන් තේ: තත්ත්වයේ සංකේතය",
        "කෝපියේ සිට තේ දක්වා",
        "කර්මාන්තයක උපත",
        "පහත් රට සිලෝන් තේ",
        "සාම්ප්‍රදායික පිළිගැනීමක්",
      ],
      sectionBodies: [
        "'සිලෝන්' යන නම 1800 ගණන්වල මුල් භාගයේ සිට තේ සමඟ සමාන පදයක් වී තිබේ. සිලෝන් තේවල ඉතිහාසය, වසර දෙසීයකට වඩා පෙර ශ්‍රී ලංකාවේ බ්‍රිතාන්‍ය පාලන සමයට දිව යයි.",
        "ශ්‍රී ලංකාවේ වාර්තාගත පළමු තේ පැළය පැමිණියේ 1824 දීය. එවකට බ්‍රිතාන්‍යයන් චීනයෙන් තේ පැළයක් රැගෙන ඇවිත් පේරාදෙණියේ රාජකීය උද්භිද උද්‍යානයේ වාණිජමය නොවන අරමුණින් සිටෙව්වා. 1839 දී පර්යේෂණ සඳහා ආසාම් සහ කල්කටාවෙන් තවත් තේ බෝග ගෙන එන ලදී. නමුත් ශ්‍රී ලංකාවේ තේ වතු වගාව සැබවින්ම ආරම්භ වූයේ දිවයිනේ එකම සාර්ථක කර්මාන්තය වූ කෝපි කර්මාන්තය විනාශ වීමත් සමඟය. 1869 දී 'කෝපි කුණුවීම' නම් නව ශාක රෝගයක් ශ්‍රී ලංකාවේ සමෘද්ධිමත් කෝපි වතුවලට වැදී, දශකයකටත් අඩු කාලයක් තුළ මුළු කෝපි ව්‍යාපාරයම විනාශ කළේය. එතැන් සිට ශ්‍රී ලංකාවේ තේ ව්‍යාප්ත වගාව ආරම්භ විය.",
        "සිලෝන් තේවල කතාව ඇරඹුණේ 1867 දී මහනුවර ලූල්කඳුර වතුයායේ අක්කර 19ක ඉඩමකිනි. එය සිටෙව්වේ හිටපු ස්කොට්ලන්ත ජාතික කෝපි වගාකරුවෙකු වූ ජේම්ස් ටේලර්ය, විවිධාංගීකරණ පරීක්ෂණයක කොටසක් ලෙසිනි. වසර ගණනාවක් ගත වීමත් සමඟ, එය ශ්‍රී ලංකාවේ තේ වගා කරන ප්‍රදේශ හතක් දක්වා පැතිර ගියේය: මහනුවර, ඌව, රුහුණ (දකුණ), උඩපුස්සැල්ලාව, නුවරඑළිය, දිඹුල, සහ සබරගමුව.",
        "උස් රට තේ (මීටර් 1,200කට වඩා උසින්, නුවරඑළිය සහ ඌව වැනි) සියුම් හා සුවඳවත් වේ. පහත් රට තේ (මීටර් 600කට වඩා පහළින්, මෙහි නිපදවන ආකාරයේ) සාමාන්‍යයෙන් වඩාත් ශක්තිමත් හා තද පැහැයෙන් යුක්තය. මෙම වතුයාය පහත් රට, එනම් 'පහත්තරට' නිෂ්පාදකයෙකි, විශේෂයෙන්ම රුහුණ තේ වගා කලාපයට අයත්ය. එය සිලෝන් තේවල භූගෝලීය වර්ගීකරණ තුනෙන් එකකි, උඩරට ('උදරට') සහ මැදරට ('මැදරට') සමඟ.",
        "අමුත්තන් සාම්ප්‍රදායිකව පිළිගනු ලබන්නේ 'ආයුබෝවන්' යන වචනයෙනි, එනම් 'දීර්ඝායුෂ අත්වේවා' යන අර්ථය දෙන සිංහල ආචාර වචනයෙනි. සමහර විට එය වතුයායේම සභාපති අනුර අතුකෝරළ විසින් පෞද්ගලිකවම කරනු ලැබේ.",
      ],
      duration: "මිනිත්තු 5-10",
    },
    "jaggery-palm": {
      name: "කිතුල් හකුරු",
      heroTagline: "උස් මසුන්-වල් කොළයකින් ශ්‍රී ලංකාවේ සාම්ප්‍රදායික පැණි සහ හකුරු දක්වා.",
      sectionHeadings: ["කිතුල් ගස පිළිබඳ", "ලක්ෂණ", "භාවිත සහ ප්‍රතිලාභ"],
      sectionBodies: [
        "කිතුල් ගස (Caryota urens), එනම් මසුන්-වල් තල්ගස, ශ්‍රී ලංකාව, ඉන්දියාව, සහ අනෙකුත් නිවර්තන ආසියානු රටවල දක්නට ලැබෙන උස් හා අලංකාර ගසකි. එහි බහුකාර්ය භාවිතය නිසා එය අගය කරනු ලැබේ. වඩාත්ම කැපී පෙනෙන නිෂ්පාදනය වන්නේ මල් කරලවලින් උරාගන්නා පැණියි. එය උතුරුවා සාම්ප්‍රදායික කිතුල් පැණි සහ හකුරු සාදනු ලැබේ. මෙම ගස එහි ශක්තිමත් තන්තුමය කඳ සහ අලංකාර මසුන්-වල් හැඩැති කොළ සඳහාද ප්‍රසිද්ධය.",
        "ගස පිළිබඳ කෙටි විස්තරයක්:",
        "කිතුල් ගසේ වටිනාකම එහි පැණි සහ හකුරුවලට වඩා බොහෝ දුරට විහිදේ:",
      ],
      itemHeadings: [
        [],
        ["උස", "කොළ", "මල්", "ඵලය", "වාසස්ථානය"],
        ["ආහාර පිසීමේ භාවිතය", "ඖෂධීය ගුණාංග", "පාරිසරික වැදගත්කම"],
      ],
      itemBodies: [
        [],
        [
          "මීටර් 12ත් 20ත් අතර උසැති වේ.",
          "විශාල, පිනේට් කොළ මසුන්-වල් හැඩැති කොළ කැබලි සහිතව, මීටර් 3ත් 5ත් අතර දිග.",
          "ක්‍රීම් පැහැති සුදු මල් කඳේ මුදුනේ සිට පහළට එල්ලෙන දිගු පොකුරු වශයෙන් හටගනී.",
          "කුඩා, වටකුරු ගෙඩිය එහි මතුපිට කුපිත කරන ස්ඵටික සහිතව. කෑමට සුදුසු නොවේ.",
          "ශ්‍රී ලංකාවේ සහ දකුණු ඉන්දියාවේ නිවර්තන වර්ෂාවනාන්තර, තෙත් නිම්න, සහ සෙවන සහිත කඳුකර බෑවුම්.",
        ],
        [
          "පැණි උතුරුවා සාම්ප්‍රදායික ශ්‍රී ලාංකික රසකාරක වන කිතුල් පැණි සහ හකුරු නිපදවනු ලැබේ. එම පැණියෙන්ම රා පැසවීමට හෝ ආසවනය කර අරක්කු බවට පත් කළ හැකි අතර, අභ්‍යන්තර හරයෙන් සාගු වැනි පිටියක් ලබාගත හැක.",
          "කිතුල් පැණි ශ්‍රී ලාංකික සම්ප්‍රදායේ ස්වාභාවික ශක්ති වර්ධකයක් ලෙස සලකනු ලබන අතර ප්‍රතිඔක්සිකාරක හා ප්‍රති-ගිනි අවුලුවන ගුණාංග ඇතැයි විශ්වාස කෙරේ. පැණි ආහාර දිරවීමට උපකාර වීමට සහ තෙහෙට්ටුව අඩු කිරීමට සාම්ප්‍රදායික ඖෂධයේ භාවිතා කරයි.",
          "කිතුල් ගස නිවර්තන වනාන්තරවල වාසස්ථානය සහ සෙවන සැපයීමෙන් ජෛව විවිධත්වයට සහාය වේ. එහි ගැඹුරු මුල් කඳුකර, තෙත් ප්‍රදේශවල පස ඛාදනය වැළැක්වීමට උපකාර වන අතර ජලාශ ස්ථායීතාවයට දායක වේ.",
        ],
      ],
      duration: "මිනිත්තු 5-10",
    },
    pruning: {
      name: "කප්පාදුව",
      heroTagline: "වතුයායේම කප්පාදු අදියර දෙකම සලකුණු කරන එහිම දර්ශන ලකුණු.",
      sectionHeadings: ["කප්පාදුව"],
      sectionBodies: ["කප්පාදුව කිරීමට පෙර, වහාම කැපීම වෙනුවට, වතුයාය හිතාමතාම තේ පඳුර යම් කාලයක් වර්ධනය වීමට ඉඩ හරියි. එමගින් අලුත් වර්ධනය සම්පූර්ණයෙන් එන්නට ඉඩ දී, පඳුරට පෝෂණය රැස් කර ගැනීමට ඉඩ සලසයි. එම රැස්වීම සම්පූර්ණ වූ පසුව පමණක් කප්පාදුව ආරම්භ කරයි, එවිට පඳුර දණහිස උසට පමණ කපා දමනු ලැබේ. වතුයායේ දර්ශන ලකුණු මෙය නම් කරන ලද අදියර දෙකක් ලෙස පෙන්වයි. පළමු හරස් කැපුමේදී පඳුර අඟල් 9-12ක් (සෙ.මී. 22-30) දක්වා කපනු ලබන අතර, දෙවන හරස් කැපුමේදී එය නැවත අඟල් 16-18ක් (සෙ.මී. 40-45) දක්වා වර්ධනය වීමට ඉඩ හරිනු ලැබේ. තත්ත්වය නොසලකා නිශ්චිත කාලසටහනකට කප්පාදු කිරීම වෙනුවට, පළමුව පඳුරට වර්ධනය වීමට ඉඩ දීම, කැපීමට පෙර පෝෂණය උඩට ගෙන යාමට ශාකයට කාලය ලබා දෙයි."],
      duration: "මිනිත්තු 5",
    },
    polytunnel: {
      name: "පොලිටනල් සහ හරිතාගාරය",
      heroTagline: "වතුයායේම පොලිටනලය, දැනටමත් එහි පළමු බෝග වගා කරමින්.",
      sectionHeadings: ["පොලිටනලය හා හරිතාගාරය පිළිබඳ", "ජලය දීම හා වාරිමාර්ගය", "අස්වනු නෙළීමේ කාලසටහන", "පොහොර හා ජල පාලක ඒකකය", "මාලු මිරිස් (කැප්සිකම්)", "අමු මිරිස්", "නයි මිරිස්", "ගෙඩි ගෝවා", "අතු ගෝවා (රතු ගෝවා)", "බෝංචි", "රාබු", "කැරට්", "ලීක්ස්", "පිපිඤ්ඤා", "තක්කාලි පැළය"],
      sectionBodies: [
        "දැනට පවතින හරිතාගාරයට අමතරව, වතුයාය තමන්ගේම විවිධ එළවළු වගා කිරීම සඳහා පොලිටනලයක් ඉදි කරමින් සිටී. මේ අතර ස්කොච් බොනට් සහ කොළ මිරිස්, කැප්සිකම්, ගර්කින්, තක්කාලි, බෙල් පෙපර්, ගෝවා, රාබු, බෝංචි, ලීක්ස්, ස්ප්‍රින් ලූනු, සහ කැරට් ද ඇතුළත් වේ. එය සම්පූර්ණ වූ පසු, විලා හෝ කැබනාවේ නවාතැන් ගන්නා අමුත්තන්ට මෙහිම වගා කරන එළවළු තමන් විසින්ම නැවුම්ව නෙළා ගැනීමට හැකි වනු ඇත. පොලිටනලයක අර්ධ විනිවිද පෙනෙන ආවරණය හරිතාගාරයක වීදුරුවක් මෙන් ක්‍රියා කරයි. එය රශ්ණය රඳවා ගනිමින් ආලෝකය ඇතුළට යාමට ඉඩ දෙන අතරම, තද මෝසම් වර්ෂාව හා පොදු පළිබෝධ බොහොමයක් වළක්වයි. මෙම තත්ත්වයන් නිසා විවෘත බිමක නිසැකව වගා කළ නොහැකි එළවළු වර්ග පවා වතුයායට වගා කළ හැකි වන අතර, විවෘත වගාවකට වඩා වගා සමය දීර්ඝ කර ගැනීමටද හැකි වේ.",
        "සෑම බෝගයක්ම එහිම ජල සැපයුම් ක්‍රමයක් අනුගමනය කරයි, වර්ධන අවධිය අනුව මුල් මට්ටමේ බින්දු වාරිමාර්ග සහ ඉහළින් ඉසින මීදුම අතර මාරු වෙමින්. මීදුම ප්‍රධාන වශයෙන් කැරට් සහ රාබු වැනි බෝග සඳහා මුල් පැළ හටගැනීමට හා සිසිල් කිරීමට උපකාරී වන අතර, තක්කාලි වැනි බෝගවල ගෙඩි හටගැනීම ආරම්භ වූ පසු බින්දු වාරිමාර්ගය ප්‍රධාන ක්‍රමය බවට පත් වේ. මෙම ක්‍රම දෙක ම වෙනස් අරමුණු ඉටු කරයි. තරුණ බීජ හා පැළ මුල් බැසගැනීමට තරම් වාතය හා පස මතුපිට තෙතමනය මීදුම මගින් පවත්වා ගනී. ශාක වැඩුණු පසු බින්දු වාරිමාර්ගය ජලය කෙලින්ම මුල් කලාපයට ලබා දෙන අතරම, මුළුමනින්ම අඩු ජලයක් භාවිතා කරමින් හා පත්‍ර වියලිව තබා දිලීර රෝග අවදානම අඩු කරයි.",
        "පළමු අස්වැන්නට ගතවන කාලය බෝගයෙන් බෝගයට බෙහෙවින් වෙනස් වේ, රාබු සඳහා දින 25-35ක් තරම් අඩුවේ සිට ලීක්ස් සඳහා දින 90-120ක් දක්වා, එබැවින් සමයේ පාහේ සෑම අවස්ථාවකදීම පොලිටනලයේ නෙළා ගැනීමට යමක් තිබිය යුතුය. වේගයෙන් හා සෙමින් හමාරවන එළවළු වර්ග මෙසේ පසෙක්පසට වගා කිරීම එකම අවස්ථාවක සියල්ල එකවර සූදානම් වීම හෝ අවසන් වීම වළක්වා, අස්වනු ස්වභාවිකවම විවිධ අවස්ථාවලට බෙදී යාමට සැලසුම් කර ඇති තෝරාගැනීමකි.",
        "මෙම පාලක ඒකකය සෑම වගා බෑගයකටම යන බින්දු නල සපයයි. එහි අවසාදිතය ඉවත් කිරීමට පෙරහනක්, පීඩන මාපකයක්, පයිප්ප කොටස් වෙන් කිරීම සඳහා වැසුම් කපාට, සහ වාරිමාර්ග ජලය ගමන් කරන අතරතුර ද්‍රව පොහොර කෙලින්ම එයට එකතු කරන වෙන්ටියුරි එන්නත්කරණයකින් යුත් පොහොර ටැංකි දෙකක් ඇතුළත් වේ. මෙමගින් සෑම ශාකයකටම එකවර ජලය හා පෝෂණය ලැබේ.",
        "යුගල වශයෙන් වැඩෙන දිගටි, තුඩ තියුණු, දිලිසෙන පත්‍ර සහිත මෙම පැළය මාලු මිරිස්, කැප්සිකම් (Capsicum annuum) වර්ගයකි. එය පොල් නාරටි පිරවූ වගා බෑගයක වගා කරන අතර, එහි මුල වෙත බින්දු නලයක් දැනටමත් සම්බන්ධ කර ඇත.",
        "මෙම පැළය අමු මිරිස්, කැප්සිකම් annuum විශේෂයට අයත් මිරිස් වර්ගයකි. මෙම මුල් අවධියේදී එහි පත්‍ර කැප්සිකම් පැළයේ පත්‍රවලට වඩාත්ම වෙනස් කළ නොහැකි තරම් සමාන වේ, මන්ද දෙකම එකම විශේෂයේ, විවිධ භාවිත සඳහා වගා කරන ශාක බැවිනි.",
        "නයි මිරිස් යන නම, 'නයි' යනු සිංහලෙන් කෝබ්‍රා යන අර්ථය දෙන වචනයෙන් සෑදී ඇත. එය Capsicum chinense විශේෂයට අයත් වන අතර, හබනේරෝ හා ස්කොච් බොනට් වැනි වර්ග හා සමීප ඤාතිත්වයක් ඇති, වතුයායේ අනෙකුත් මිරිස් වර්ගවලට වඩා සාමාන්‍යයෙන් තියුණු විශේෂයකි.",
        "මෙම පැළයේ වඩාත් වටකුරු, තරමක් ඉටි ස්වභාවයක් සහිත පත්‍ර අයත් වන්නේ ගෙඩි ගෝවාට ය. එහි නම වචනාර්ථයෙන් 'බෝල ගෝවා' යන අර්ථය දෙන අතර, එය හිස සාදන සාමාන්‍ය ගෝවා වර්ගය (Brassica oleracea var. capitata) වේ. එහි හිස හටගැනීමට බොහෝ කලකට පෙර මෙහි සිටුවනු ලැබේ.",
        "මෙම පැළයේ රතු-දම් පැහැති පත්‍ර අයත් වන්නේ අතු ගෝවාට ය. එහි නම වචනාර්ථයෙන් 'අතු ගෝවා' යන අර්ථය දෙන අතර, එය හිස නොසාදන, බෝල හැඩැති වර්ගයට වඩා ලිහිල් ගෝවා වර්ගයකි (Brassica oleracea var. acephala).",
        "මෙම පළල්, හෘද හැඩැති පත්‍ර අයත් වන්නේ බෝංචිටය, බෝංචි (Phaseolus vulgaris) ය. එය වර්ධනය වීමට පටන් ගත් පසු, අවට වැඩෙන එළවළු වලට වඩා බෙහෙවින් වෙනස් වැඩුම් රටාවක් ඇති පදික බෝගයකි.",
        "තවමත් බීජාවරණ පත්‍ර අවධියේ පවතින මෙම කුඩා පැළය රාබු, රාබු (Raphanus sativus) වේ. එය පොලිටනලයේ අස්වැන්නට වැඩිම වේගයෙන් එළඹෙන බෝගවලින් එකකි, දින 25-35ක් තරම් ඉක්මනින් නෙළා ගැනීමට හැකි වේ.",
        "කැරට් (Daucus carota subsp. sativus) මෙම මුල් අවධියේදී පවා එහි තුනී, තෘණ හැඩැති පළමු පත්‍ර මගින් හඳුනාගත හැකිය, මෙහි වගා කරන අනෙකුත් එළවළු වල පළල් බීජාවරණ පත්‍රවලට හාත්පසින්ම වෙනස්ව.",
        "ලීක්ස් (Allium ampeloprasum) තනි තුනී තලයක් ලෙස මතු වන අතර, පොලිටනලයේ අස්වැන්නට වඩාත්ම සෙමින් එළඹෙන බෝගවලින් එකකි. සිටුවීමේ සිට එය දින 90-120ක් තරම් කාලයක් ගත විය හැක.",
        "මෙම පැළයේ පළල්, වටකුරු බීජාවරණ පත්‍ර දෙක වන්නේ සලාද පිපිඤ්ඤාවේ (Cucumis sativus) බීජාවරණ පත්‍ර වන අතර, එහි සැබෑ, වඩාත් හෘද හැඩැති පත්‍ර මතුවීමට පෙර දක්නට ලැබේ.",
        "මෙම තක්කාලි පැළය දැනටමත් තක්කාලි ශාකයේ විශේෂිත ලක්ෂණ වන කැපුම් සහිත, දාරයේ දැති සහිත, තරමක් රෝම සහිත පත්‍ර පෙන්වයි. තක්කාලි යනු ගෙඩි හටගැනීම ආරම්භ වූ පසු මීදුමෙන් බින්දු වාරිමාර්ගයට මාරු වන බෝගය ලෙස කලින් සඳහන් කළ බෝගයයි.",
      ],
      duration: "මිනිත්තු 5",
    },
    "mushroom-hut": {
      name: "බිම්මල් කුටිය",
      sectionHeadings: ["වෙනස් ආකාරයේ උද්‍යානයක්", "ඔයිස්ටර් බිම්මල් වර්ග", "වගා මාධ්‍යය සහ බීජ", "අස්වනු නෙළීමේ චක්‍රය", "පෝෂණය හා සෞඛ්‍ය ප්‍රතිලාභ"],
      sectionBodies: [
        "වතුයාය එහි තේ, කුළුබඩු, සහ පළතුරු බෝග අතරින්, විශේෂිත බිම්මල් කුටියක් පවත්වා ගෙන යයි. එය කුඩා, සෙවන සහිත ගොඩනැගිල්ලක් වන අතර, උයන්හි අනෙකුත් කොටස් වගා කරන සූර්යාලෝකය හා වායු සංචලනයට වඩා, බිම්මල් වර්ධනය වීමට අවශ්‍ය අඳුරු, සිසිල්, තෙත් තත්ත්වයන් පවත්වා ගැනීම සඳහා තැනිණි.",
        "මෙම කුටිය ඔයිස්ටර් බිම්මල් වර්ග කිහිපයක් වගා කිරීම සඳහා සකසා ඇත: ඇමරිකානු ඔයිස්ටර් (Pleurotus pulmonarius), භූතාන් ඔයිස්ටර්, කළු ඔයිස්ටර්, රෝස ඔයිස්ටර් (Pleurotus djamor), සහ ඇබලෝන් බිම්මල් (Pleurotus cystidiosus). සියල්ලම පසට වඩා පිදුරු හෝ මට්ටි කුඩු මාධ්‍යයක් මත වගා කරනු ලැබේ. මේ සියල්ලම Pleurotus ගණයට අයත් වේ. ඒවා හඳුනාගත හැක්කේ මාධ්‍යයෙන්ම කෙලින්ම වැඩෙන, තදින් එකිනෙක උඩින් තට්ටු වශයෙන් පිහිටි පංකා හැඩැති හෝ බෙල හැඩැති තොප්පි මගිනි. වර්ග අතර ප්‍රධාන වෙනස වර්ණයයි: සුදු හා අළු සිට රෝස, රන්වන්, හෝ කළුවට ආසන්න පැහැ දක්වා විහිදේ. එහෙත් මෘදු, තරමක් රසවත් රසය සියල්ලෙහිම එක හා සමානය.",
        "වගාව ආරම්භ වන්නේ මාධ්‍යයෙන්මය: පිදුරු හෝ මට්ටි කුඩු, එනම් වතුයායේ අඩු වියදම්, අපද්‍රව්‍ය පදනම් වූ ප්‍රවේශයට පදනම් වන එම ද්‍රව්‍යයම. එය තරඟකාරී දිලීර හා බැක්ටීරියා විනාශ කිරීම සඳහා තෙත් කර තාපයෙන් පැස්ටරීකරණය කරනු ලැබේ. ඉන් පසුව බිම්මල් මයිසීලියම් මගින් සම්පූර්ණයෙන් ව්‍යාප්ත වූ ධාන්‍ය වන 'බීජ' සමඟ මිශ්‍ර කර සිදුරු සහිත බෑග් හෝ බ්ලොක් තුළට පුරවනු ලැබේ. ඉන්පසු එම බ්ලොක් සති දෙක තුනක 'බීජ ව්‍යාප්ති' කාලයක් සඳහා අඳුරේ තබනු ලැබේ. එම කාලය තුළ සුදු මයිසීලියම් මුළු මාධ්‍යය පුරාම ව්‍යාප්ත වේ. ඉන් අනතුරුව කුටියේ අඳුරු, සිසිල්, තෙත් තත්ත්වයන් ක්‍රියාත්මක වී අස්වැන්න හට ගැනීම උත්තේජනය කරයි.",
        "මෙලෙස බිම්මල් වගා කිරීම ගොවිපලකට එහි ප්‍රධාන බෝගයෙන් ඔබ්බට විවිධාංගීකරණය වීමට අඩු වියදම්, තිරසාර ක්‍රමයකි. බොහෝ විට පිදුරු වැනි කෘෂිකාර්මික අපද්‍රව්‍ය වගා මාධ්‍යයක් ලෙස යොදාගනිමින්, එක් මාධ්‍ය කාණ්ඩයකින් සති කිහිපයක් තුළ අස්වනු කිහිපයක් ලබා ගත හැක. සාමාන්‍යයෙන් එක් බ්ලොක් එකකින් සති එකක් හෝ දෙකක පමණ පරතරයෙන් අස්වනු හතරක් තෙක් ලබා ගත හැකිය. පළමු අස්වැන්න වඩාත් විශාල වන අතර ඉන් පසු අස්වනු ප්‍රමාණය ක්‍රමයෙන් අඩු වේ. බිම්මල් කැපීමට වඩා මුළු පොකුරම ඇඹරී ගලවා ගනු ලබන්නේ, ඉතිරි වන කඳ කොටස් දිරාපත් වී ඊළඟ අස්වැන්නට හානි කළ හැකි දූෂණයකට තුඩු දිය හැකි බැවිනි.",
        "වතුයායේම සංඥා පුවරු මගින් එක් එක් වර්ගයේ පෝෂණ අගය පෙන්වා දෙයි: ඇමරිකානු ඔයිස්ටර්, රෝස ඔයිස්ටර්, සහ ඇබලෝන් බිම්මල් යන සියල්ලම ප්‍රෝටීන්, විටමින්, සහ ප්‍රතිඔක්සිකාරක වලින් පොහොසත් බවත්, ප්‍රතිශක්තිකරණ පද්ධතියට, හෘද හා ආහාර ජීර්ණ සෞඛ්‍යයට උපකාරී වන අතර, දැවිල්ල අඩු කිරීමට හා කොලෙස්ටරෝල් පාලනයට දායක වන බවත් විස්තර කරයි.",
      ],
      duration: "මිනිත්තු 5",
    },
  },
  ta: {
    plucking: {
      name: "பறித்தல்",
      heroTagline: "தோட்டத்தின் சொந்த தேயிலைத் தோட்டத்தில் கையால் தேயிலை பறிக்கும் பார்வையாளர்கள்.",
      sectionHeadings: ["பறித்தல்"],
      sectionBodies: ["ஒவ்வொரு இலையும் தேயிலைத் தோட்டத்தில் தொடங்குகிறது, அங்கு பறிப்பவர்கள் ஒவ்வொரு தளிரையும் ஊழியர்கள் 'தேக ஹமார' என்று அழைக்கும் இரண்டரை இலைகள் வரை, பெரும்பாலும் மூன்றரை இலைகள் வரை, கடுமையான 'இரண்டு இலைகள் மற்றும் ஒரு மொட்டு' விதிக்குப் பதிலாக கையால் பறிக்கிறார்கள். இந்த நுணுக்கமான பறிப்பு தரம்தான் இலங்கை தேயிலைக்கு அதன் நுட்பமான தன்மையை அளிக்கிறது. கரடுமுரடான இலைகள் புதரிலேயே விடப்படுகின்றன. கருப்பு தேயிலை மற்றும் பச்சை தேயிலைக்கு இடையே பறிக்கப்படும் துல்லியமான இலை எண்ணிக்கை வேறுபடுகிறது. மிக இளம் வளர்ச்சி மட்டுமே பயன்படுத்தப்படுகிறது. கையால் பறிப்பது புதரைப் பாதுகாக்கிறது, அதிக சுவை கூறுகள் கொண்ட இலைகளைத் தேர்ந்தெடுக்கிறது. இயந்திரங்களால் இந்த தரத்தில் இதை நகலெடுக்க முடியாது."],
      duration: "இலைகள் தினமும், ஆண்டு முழுவதும் பறிக்கப்பட்டு, புத்துணர்ச்சியாக இருக்க சில மணி நேரங்களில் தொழிற்சாலைக்கு விரைந்து கொண்டு செல்லப்படுகின்றன.",
    },
    withering: {
      name: "வதங்கல்",
      sectionHeadings: ["தொட்டிகளை நிரப்புதல்", "12 மணி நேர சுழற்சி", "ஈரப்பதம் நீக்கம்", "வதங்கல் ஏன் முக்கியம்"],
      sectionBodies: [
        "வயலிலிருந்து வரும் இலை முதலில் அன்றைய அறுவடையை பதிவு செய்ய எடைபோடப்படுகிறது. பின்னர் 85 அடி நீளமும் 6 அடி அகலமும் கொண்ட நீண்ட தொட்டிகளில் மெல்லிய அடுக்காக பரப்பப்படுகின்றன. ஒவ்வொரு தொட்டியிலும் 46 அங்குல அளவிலான ரசிகன் ஒன்று நிமிடத்திற்கு 960 சுழற்சிகள் வேகத்தில் இயங்கி, காற்றை வலுக்கட்டாயமாக இலை வழியாக செலுத்தி ஈரப்பதத்தை படிப்படியாக நீக்குகிறது. தோட்டம் இதை 'நவீன' வதங்கல் செயல்முறை என்று அழைக்கிறது. சதுர அடிக்கு சுமார் 2.5 கிலோகிராம் என்ற ஏற்றும் விகிதத்தில், ஒரு தொட்டி சுமார் 1,250 கிலோகிராம் பச்சை இலையை தாங்குகிறது.",
        "இலை தொட்டியில் 12 மணி நேரம் தங்கியிருக்கும். ஒவ்வொரு 4 மணி நேரத்திற்கும் கையால் தலைகீழாகத் திருப்பப்படும். அந்த சுழற்சியின் போது 3 முதல் 4 மணி நேரம் வரை தொட்டியின் அடியில் இருந்து வெப்பம் கொடுக்கப்படுகிறது. காலையில் இறக்குவதற்கு முன் இலை இறுதியாக தளர்த்தப்படுகிறது. வதங்கிய இலை உருட்டுதலுக்குச் செல்வதற்கு முன் மீண்டும் எடைபோடப்படுகிறது.",
        "ஒவ்வொரு 100 கிலோகிராம் பச்சை இலையிலிருந்தும் சுமார் 43 கிலோகிராம் நீர் அகற்றப்படுகிறது. ஒரு சதுர அடி பெட்டியில் 2.5 கிலோகிராம் இலையை சோதிப்பதன் மூலம் இது உறுதிப்படுத்தப்படுகிறது. இதன் விளைவாக இலை மென்மையாகவும் நெகிழக்கூடியதாகவும் மாறி, உடையாமல் உருட்டுவதற்குத் தயாரான நிலையில் ஈரப்பதம் 57% முதல் 58% வரை இருக்கும்.",
        "வதங்கல் இலை முழுவதும் ஈரப்பதத்தை சமன்படுத்துகிறது, மேலும் இயற்கை நொதிகள் பின்னர் தேயிலையின் நறுமணத்தையும் நிறத்தையும் உருவாக்கும் வேதியியல் மாற்றங்களைத் தொடங்க அனுமதிக்கிறது.",
      ],
      duration: "இந்த நிலை முழு 12 மணி நேரமும் நடைபெறும், இலை ஒவ்வொரு 4 மணி நேரத்திற்கும் தலைகீழாகத் திருப்பப்படும்.",
    },
    rolling: {
      name: "உருட்டுதல்",
      sectionHeadings: ["இலையை முறுக்கி உடைத்தல்", "முதல் உருட்டல்", "இரண்டாவது உருட்டல்", "உருட்டுதல் ஏன் முக்கியம்"],
      sectionBodies: [
        "வதங்கிய இலைகள் உருட்டும் இயந்திரங்கள் வழியாகச் செல்கின்றன. அவை இலையின் செல் சுவர்களை முறுக்கி உடைத்து, அதனுள் பூட்டப்பட்ட சாறுகளையும் எண்ணெய்களையும் வெளியிட்டு, இலையை சிறிய துகள்களாக உடைக்கின்றன. இங்குதான் இலையின் வடிவமும் தேயிலையின் வலிமையும் உருவாகின்றன.",
        "இரண்டு ஏற்றும் உருளைகளில் ஒவ்வொன்றும் 280 கிலோகிராம் வதங்கிய இலையை எடுக்கும். முதல் உருட்டல் 20 நிமிடங்கள் 30 முதல் 32 சுழற்சிகள் வேகத்தில் நடைபெறும். கிடைக்கும் டூலிகள் (உருட்டப்பட்ட இலைத் துகள்கள்) ஒரு கன்வேயர் வழியாக கம்பி வலை பொருத்தப்பட்ட ரோல் பிரேக்கருக்குச் செல்கின்றன. அங்கு மிகச் சிறிய துகள்கள் 'முதல் டூல்' ஆக கீழே விழுந்து நொதிப்பதற்கு அனுப்பப்படுகின்றன.",
        "கடந்து செல்லாத இலை கன்வேயர் வழியாக இரண்டு இரண்டாம் நிலை உருளைகளுக்குச் செல்கிறது, அசல் 280 கிலோகிராமிலிருந்து 12% முதல் 14% வரை அளவு குறைக்கப்பட்டு. இரண்டாவது உருட்டல் 32 சுழற்சிகள் வேகத்தில் மேலும் 20 நிமிடங்கள் நடைபெறுகிறது. அதன் பிறகு அந்த 'இரண்டாம் டூல்' சலிக்காமல் நேரடியாக நொதிப்பதற்குச் செல்கிறது.",
        "செல் சுவர்களை உடைப்பது நொதிகளை ஆக்ஸிஜனுக்கு வெளிப்படுத்தி, ஆக்சிஜனேற்றத்தைத் தொடங்குகிறது. இலை எவ்வளவு கடினமாகவும் நீண்ட நேரமும் உருட்டப்படுகிறது என்பது இறுதி தேயிலையின் வலிமையையும் தோற்றத்தையும் தீர்மானிக்கிறது. பல சுற்றுகளில் முதலாவது, மென்மையான 'முன்-தயாரிப்பு' உருட்டல், இறுக்கமாக உருட்டுவதற்கு முன் முறுக்கப்பட்ட துகள்களை இலையின் சொந்த சாற்றால் மூடுவதை நோக்கமாகக் கொண்டது.",
      ],
      duration: "20 நிமிடங்கள் வீதம் இரண்டு உருட்டல்கள் (மொத்தம் 40 நிமிடங்கள்): முதலாவது 30 முதல் 32 சுழற்சிகள், இரண்டாவது 32 சுழற்சிகள் வேகத்தில்.",
    },
    fermentation: {
      name: "நொதித்தல் (ஆக்சிஜனேற்றம்)",
      sectionHeadings: ["இலையை ஆக்ஸிஜனேற்றுதல்", "அறையை சுத்தமாக வைத்தல்", "பச்சையிலிருந்து செம்பு நிறத்திற்கு", "நேரத்தை சரியாக மதிப்பிடுதல்", "கருப்பு, பச்சை, வெள்ளை, மற்றும் ஊலோங் தேயிலை"],
      sectionBodies: [
        "உருட்டப்பட்ட இலை, அதாவது முதல் மற்றும் இரண்டாம் டூல் இரண்டும், 25 முதல் 30°C வரை வெப்பநிலையில் வைக்கப்பட்ட குளிர்ந்த, ஈரப்பதமான அறையில் பரப்பப்படுகிறது. அங்கு 2.5 மணி நேரம் ஆக்சிஜனேற்றமடைய விடப்படும், வினை நடைபெற போதுமான ஈரப்பதத்தை பராமரிக்க ஈரப்பதமூட்டி பயன்படுத்தப்படுகிறது.",
        "அறை முழுமையாக சுத்தமாக இருக்க வேண்டும்: பாக்டீரியா, தேங்கிய நீர், அல்லது பழைய இலைகள் இல்லாமல். ஏனெனில் பாக்டீரியா நொதி செயல்பாட்டை நிறுத்தி நிறம், வலிமை, மற்றும் காடி தரத்தை கெடுக்கும்.",
        "அந்த 2.5 மணி நேரத்தில் பச்சை இலை படிப்படியாக செம்பு நிற பழுப்பு நிறமாக மாறுகிறது. இதன் மூலம் கருப்பு தேயிலையுடன் தொடர்புடைய நிறம், வலிமை மற்றும் நறுமணத்தை முழுமையாக வளர்த்துக்கொள்கிறது, முற்றிலும் இயற்கையான ஆக்சிஜனேற்றத்தால் மட்டுமே, எந்த சாயமும் சேர்க்கப்படுவதில்லை.",
        "சுவைக்கு இது மிக முக்கியமான படி. நேரம் துல்லியமாக மதிப்பிடப்பட வேண்டும்: மிகக் குறைவாக இருந்தால் தேயிலை மெலிதாகவும், அதிகமாக இருந்தால் தட்டையாகவும் மந்தமாகவும் மாறும்.",
        "இங்கு தயாரிக்கப்படும் தேயிலை வகைகளை வேறுபடுத்துவதும் இதுவே. கருப்பு தேயிலை வதங்கல், உருட்டுதல், நொதித்தல், பின்னர் சுடுதல் என்ற வரிசையில் செல்கிறது. பச்சை தேயிலை நொதித்தலை முழுவதுமாகத் தவிர்க்கிறது (வதங்கல், உருட்டுதல், உலர்த்துதல் மட்டும்), அது மென்மையானது என்பதால் பெரும்பாலும் அதன் மென்மையான, மருத்துவ குணத்திற்காகவே அருந்தப்படுகிறது. வெள்ளை தேயிலை வதங்கலையும் நொதித்தலையும் இரண்டையும் தவிர்த்து, புதிய இலையிலிருந்து நேரடியாக ஆவியில் வேகவைத்து உலர்த்துவதற்குச் செல்கிறது. இந்த தொழிற்சாலை ஊலோங் தேயிலையை தயாரிப்பதில்லை. அதை வழிகாட்டி விவரிப்பது கருப்பு தேயிலையைப் போன்ற ஒரு நொதிக்கப்பட்ட வகையாகவே, இயந்திர உருட்டலுக்குப் பதிலாக மீண்டும் மீண்டும் ஆவியில் வேகவைத்தல் மற்றும் கையால் தேய்த்தல் மூலம் தயாரிக்கப்படுவதாகும்.",
      ],
      duration: "முதல் மற்றும் இரண்டாம் டூல் இரண்டிற்கும் நொதிக்க 2.5 மணி நேரம் ஆகும், அதன் பிறகு இலை உலர்த்தும் நிலைக்குச் செல்கிறது.",
    },
    drying: {
      name: "உலர்த்துதல் (சுடுதல்)",
      sectionHeadings: ["உலர்த்தியினுள்", "6 பிரிவுகள், 21 நிமிடங்கள்", "சமநிலையை சரியாக பராமரித்தல்", "விளைவு", "புத்துணர்ச்சியை பாதுகாத்தல்", "நிலைமைகளின் சங்கிலி"],
      sectionBodies: [
        "உலர்த்திக்குள் செல்வதற்கு முன், நொதித்த இலை தளர்த்தப்படுகிறது. பின்னர் அது சூடான காற்று உலர்த்திகள் வழியாகச் செல்கிறது. விறகு எரிபொருளால் உருவாக்கப்படும் வெப்பம் ஒரு முதன்மை ரசிகன் மூலம் இழுக்கப்பட்டு, 120°C முதல் 130°C வரையிலான உள்வரும் வெப்பநிலையில் பராமரிக்கப்படுகிறது.",
        "உள்ளே, உலர்த்தி 6 பிரிவுகளாகப் பிரிக்கப்பட்டுள்ளது. இலை மேல் தட்டிலிருந்து இந்தப் பிரிவுகள் வழியாக கீழ் தட்டுகளுக்கு விழுந்து, முன்னும் பின்னுமாக உருண்டு நகர்கிறது. இது சரியாக 21 நிமிடங்களில் வெளியேறுகிறது. அந்த நேரத்தில் வெளியேறும் வெப்பநிலை சுமார் 80°C (சுமார் 140°F முதல் 150°F வரை) இருக்க வேண்டும்.",
        "120-130°C உள்வரும் வெப்பநிலை, 80°C வெளியேறும் வெப்பநிலை, மற்றும் 21 நிமிடங்கள் என்ற இந்த சேர்க்கையே உலர்த்தி பராமரிக்க வடிவமைக்கப்பட்டுள்ளது. இதுவே இலையை சரியாக கருப்பாக மாற்றுகிறது. உள்வரும் வெப்பநிலை 120°C க்கும் கீழே சென்றால், இலையின் அடுக்கை மெலிதாக்குவதன் மூலம் வெளியேறும் வெப்பநிலை 100°C ஐ அடைந்தாலும், இலை சரியாக உலராமல் பழுப்பு நிறமாக மாறும். உள்வரும் வெப்பநிலை 150°C ஆக உயர்த்தப்பட்டு வெளியேறும் வெப்பநிலை 75°C ஆகக் குறைந்தால், இலை உலராமல் ஈரமாகவும் வேகவைக்கப்பட்டதுபோலவும் மாறிவிடும்.",
        "சரியான அமைப்புகளில் மறுமுனையில் வெளிவருவது நமக்குப் பரிச்சயமான கருப்பு, மொறுமொறுப்பான தேயிலை இலையாகும். பார்வையாளர்கள் உடனடியாக வெப்பத்தை உணர்கிறார்கள். இது தொழிற்சாலை தளத்தில் மிக வெப்பமான இடங்களில் ஒன்று.",
        "சுடுதல் சரியான நேரத்தில் வேதியியல் மாற்றங்களை நிறுத்துகிறது. இது ஈரப்பதத்தை சுமார் 45-50% இலிருந்து 2-3% ஆகக் குறைக்கிறது, இது சேமிப்பு மற்றும் ஏற்றுமதியின் போது தேயிலை புத்துணர்ச்சியாக இருக்க அவசியமானது.",
        "ஆனால் இறுதி தேயிலையின் எடையும் தரமும் உலர்த்தியை மட்டும் சார்ந்தில்லை. அது ஒரு தொடர் நிலைமைகளின் சங்கிலியைச் சார்ந்துள்ளது: உயர்தர பச்சை இலை, சரியான வதங்கல், சரியான உற்பத்தி செயல்முறை, வெற்றிகரமான நொதித்தல் (இதுவே மிக முக்கியமான படி), மற்றும் இறுதியாக உலர்த்தியில் சரியான செயலாக்கம்.",
      ],
      duration: "இலை சரியாக 21 நிமிடங்களில், நெருக்கமாகக் கட்டுப்படுத்தப்பட்ட உள்வரும்-வெளியேறும் வெப்பநிலைச் சுழற்சியில் உலர்த்தியின் வழியாகச் செல்கிறது.",
    },
    sorting: {
      name: "வகைப்படுத்தல் மற்றும் தரப்படுத்தல்",
      heroTagline: "ஒவ்வொரு தரமும் எவ்வாறு வகைப்படுத்தப்படுகிறது என்பதைக் காட்டும் தோட்டத்தின் சொந்த தேயிலை தர அறிவிப்புப் பலகைகள்.",
      sectionHeadings: [
        "வகைப்படுத்தல் மற்றும் தரப்படுத்தல்",
        "தளிர் நிலையின் அடிப்படையில் தரப்படுத்தல்",
        "தரப்படுத்தும் இயந்திரங்கள்",
        "தரம், மதிப்பு, மற்றும் ஏற்றுமதி",
        "சந்தை மார்க்குகள் மற்றும் தர பெயர்கள்",
        "விளைச்சல் மற்றும் உற்பத்தி விகிதம்",
      ],
      sectionBodies: [
        "பச்சை தேயிலையும் (Green Tea) கருப்பு தேயிலையும் (Black Tea) இரண்டும் ஒரே செடியிலிருந்தும் ஒரே இலையிலிருந்துமே தொடங்குகின்றன. அவற்றை உண்மையில் வேறுபடுத்துவது நொதித்தல் (பெர்மென்டேஷன்/ஆக்சிடேஷன்) என்ற கட்டமே. கருப்பு தேயிலை அதன் வழியாக செல்கிறது, பச்சை தேயிலை அதை தவிர்க்கிறது. இந்த தொழிற்சாலையின் உற்பத்தியில் பெரும்பகுதி கருப்பு தேயிலையே.",
        "உலர்ந்த இலை தரப்படுத்தும் இயந்திரம் வழியாக செல்லும் போது, அது ஒரே கடத்தலில் அதன் மூல தளிரின் எந்த பகுதியிலிருந்து வந்தது என்பதன் அடிப்படையில் பிரிக்கப்படுகிறது: மென்மையான, எளிதில் முறியக்கூடிய நுனியும் மேல் இலைகளும், அதாவது ஒவ்வொரு தளிரிலும் சுமார் 2% மட்டுமே, FBOPF Extra Special ஆக மாறுகிறது, இது சிறந்த மற்றும் அதிக விலை கொண்ட தரம். கீழே உள்ள இலைகள் BOP மற்றும் Pekoe போன்ற வலிமையான தரங்களாக மாறுகின்றன. அதிக முதிர்ந்த, கீழ்மட்ட இலை Dust ஆக மாறுகிறது, பயன்படுத்த முடியாத தண்டுகளும் துண்டுகளும் குப்பையாக நிராகரிக்கப்படுகின்றன.",
        "அந்த தரப்படுத்தும் இயந்திரத்தில், இலை மற்றும் மலர் போன்ற துகள்களை வேறுபடுத்தி அறியக்கூடிய கேமரா அமைப்புடன் கூடிய ஒரு நிற பிரிப்பான் அடங்கும், அதற்கு சொந்தமில்லாத எதையும் வடிகட்டுகிறது. இலங்கை உற்பத்தி கருப்பு தேயிலையை மையமாகக் கொண்டிருப்பதால், மீதமுள்ள பழுப்பு நிற, முழுமையாக நொதிக்காத துகள்களையும் தண்டு துண்டுகளையும் இந்த படி நீக்குகிறது. வெவ்வேறு வலை அளவுள்ள சல்லடைகள், அங்குலத்திற்கு சதுர துளைகளின் எண்ணிக்கையால் அளவிடப்படும், அங்குலத்திற்கு 3 துளைகள் என்ற கரடுமுரடான அளவிலிருந்து 60 வரையிலான நுண்ணிய அளவு வரை பரவியுள்ள, பல முறை துகள் அளவின்படி தேயிலையை சுமார் 21 தனித்துவமான தரங்களாக மேலும் பிரிக்கின்றன. மீதமுள்ள பழுப்பு நிற தண்டு துண்டுகளுக்கு ரோலர்களில் நிலைமின் ஏற்றம் தந்து அவற்றை பிரித்தெடுக்க ஒரு நிலைமின் பிரிப்பான் உதவுகிறது, மேலும் தனி இயந்திரங்கள் குப்பை தேயிலையை தொகுதியிலிருந்து முழுமையாக அகற்றுகின்றன. இங்கு எந்த நிறமும் தன்மையும் சாயம் அல்லது சேர்க்கைப் பொருட்களிலிருந்து அல்ல, இயற்கையான செயலாக்கத்திலிருந்தே கிடைக்கின்றன.",
        "மதிப்பு தளிரின் நிலையைப் பொறுத்தே இருக்கிறது, இலையின் அளவை மட்டும் அல்ல. இலை எவ்வளவு உயரமாகவும் மென்மையாகவும் இருக்கிறதோ, அதன் தரமும் விலையும் அவ்வளவு அதிகம். சுவை சேர்க்கப்பட்ட தேநீர் பைகளில் பொதுவாக இருப்பது உயர்தர இலை அல்ல, Dust தரமே. FBOPF Extra Special போன்ற சிறந்த தரங்கள் அவற்றின் ஏற்றுமதி சந்தை மதிப்பு காரணமாக உள்நாட்டில் அரிதாகவே விற்கப்படுகின்றன.",
        "தளிர் நிலை மற்றும் வலை அளவுக்கு அப்பால், வகைப்படுத்தப்பட்ட தேயிலை மூன்று சந்தை பிரிவுகளாகவும் வகைப்படுத்தப்படுகிறது: First Mark, Second Mark, மற்றும் Third Mark. இங்கு உற்பத்தி செய்யப்படும் முக்கிய தரங்களில் OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1, மற்றும் FF Special ஆகியவை அடங்கும், அதே நேரம் குறைந்த மதிப்புள்ள Off-Grade தேயிலை 1A, BM, BP, FNGS, மற்றும் BT போன்ற பிரிவுகளில் அடங்கும்.",
        "சராசரியாக, 100 கிலோ பச்சை இலை சுமார் 21.5 கிலோ முடிக்கப்பட்ட, பேக் செய்யப்பட்ட கருப்பு தேயிலையை உற்பத்தி செய்கிறது, இது சுமார் 21.5% உற்பத்தி விகிதமாகும். மீதமுள்ளவை ஈரப்பத ஆவியாதல் மற்றும் வகைப்படுத்தலின் போது அகற்றப்படும் குப்பை தேயிலையால் இழக்கப்படுகின்றன. நிலையான தேயிலை வாரிய சோதனை வழிகாட்டுதல்களின்படி, 1 கிலோ தயாரிக்கப்பட்ட தேயிலைக்கு சுமார் 4.65 கிலோ பச்சை இலை தேவைப்படுகிறது. தொழிற்சாலை குறைந்தபட்சம் 65% உற்பத்தியை முக்கிய தரங்களில் இருந்து பெறவும், Off-Grade தேயிலையை 20% க்கு மிகாமல் வைத்திருக்கவும், மீதமுள்ளதை Second Mark மற்றும் அது போன்ற பிரிவுகளில் விழச் செய்யவும் இலக்கு வைத்துள்ளது.",
      ],
      duration: "வகைப்படுத்தல் இயந்திரங்களில் தொடர்ச்சியாக நடைபெறுகிறது, ஒரு தொகுதிக்கு சுமார் 30 முதல் 45 நிமிடங்கள் ஆகும்.",
    },
    packing: {
      name: "பொதிசெய்தல்",
      heroTagline: "தோட்டத்தின் சொந்த பொதியிடல் பகுதியில் பார்வையாளர்கள்.",
      sectionHeadings: ["எடைபோடுதல், சுவைபார்த்தல், முத்திரையிடுதல்", "பொதிசெய்யும் தளத்தில் உள்ள தரங்கள்", "தரத்திற்கேற்ப பை எடைகள்", "தொழிற்சாலையிலிருந்து ஏலத்திற்கு", "காற்றுப்புகா பேக்கிங் ஏன் முக்கியம்", "தரங்களை சந்தைகளுக்கு பொருத்துதல்"],
      sectionBodies: [
        "தரப்படுத்தப்பட்ட தேயிலை எடைபோடப்பட்டு, தரத்திற்காக சுவைபார்க்கப்பட்டு, அலுமினியம் இழை படலம் இட்ட ஈரப்பதம் தடுக்கும் பேக்கேஜிங்கில் முத்திரையிடப்படுகிறது. இதில் தொழிற்சாலையின் பெயரும் சின்னமும், பதிவு எண், சிலோன் தேயிலை சின்னம், மற்றும் உணவு பாதுகாப்பு சான்றிதழ் அச்சிடப்பட்டுள்ளன.",
        "பேக்கிங் பகுதியில் பல முடிக்கப்பட்ட தரங்கள் அருகருகே காணப்படுகின்றன: Dust (பெரும்பாலும் தேநீர் பைகளுக்கு), OP1, Pekoe, BOP (Broken Orange Pekoe), மற்றும் OP (Orange Pekoe). OP1 மற்றும் OP குறிப்பாக அரபு மொழி பேசும் சந்தைகளில் பிரபலமானவை, Pekoe ரஷ்யாவிலும் ஈரானிலும் நன்கு அறியப்பட்டது. இங்கு தயாரிக்கப்படும் மிக அரிதான, மிக மதிப்புமிக்க தரம் SFOPE1 ஆகும். இது ஒரு 'Flowery Tippy' தரம் என அழைக்கப்படுகிறது, தளிரின் உச்சியிலிருந்து கிடைக்கும் வெளிர், வெள்ளி நிற நுனி துகள்களைக் கொண்டிருப்பதால் இந்த பெயர் பெற்றது. இது வலிமையான சுவையை விட அதன் நுட்பமான தன்மைக்காக மதிக்கப்படுகிறது.",
        "பைகளின் எடையும் தரத்திற்கேற்ப மாறுபடும்: நிலையான அளவு பையில் Dust போன்ற மெல்லிய, அடர்த்தியான தரத்தை (சுமார் 58 கிலோ) OPE போன்ற பெரிய, இலை நிறைந்த தரத்தை (சுமார் 30 கிலோ) விட மிக அதிகமாக கொள்ள முடியும்.",
        "பெரும்பாலும், தொழிற்சாலை தனது முடிக்கப்பட்ட தேயிலையை கொழும்பு தேயிலை தரகர்களிடம் ஒப்படைக்கிறது, Forbes & Walker, Akbar Brothers, Finlays போன்ற பெயர்களைக் குறிப்பிடலாம், அவர்கள் அதை கொழும்பு தேயிலை ஏலத்திற்கு கொண்டு செல்கிறார்கள். அங்கு வாங்குபவர்கள் அதை வாங்கி, பெரும்பாலும் மேலும் மதிப்பு சேர்த்த பிறகு தங்கள் சொந்த பிராண்டில் ஏற்றுமதி செய்கிறார்கள். அத்துகோரள பெயரிலேயே நேரடி ஏற்றுமதியும் நடைபெறுகிறது, ஆனால் இது பெரும்பாலும் வெளிநாட்டு வாங்குபவர்களின் சிறப்பு ஆர்டர்களுக்கு மட்டுமே.",
        "காற்றுப்புகா பேக்கிங் தேயிலையை ஈரப்பதம் மற்றும் வாசனைகளிலிருந்து பாதுகாக்கிறது, செயல்முறையின் ஒவ்வொரு முந்தைய கட்டத்திலும் கவனமாக கட்டமைக்கப்பட்ட சுவையை பாதுகாக்கிறது.",
        "வெவ்வேறு நாடுகள் தங்கள் தேயிலையிலிருந்து வெவ்வேறு விஷயங்களை எதிர்பார்க்கின்றன. சிலர் வலிமையான, கடுமையான கோப்பையை விரும்புகிறார்கள், மற்றவர்கள் விரும்புவதில்லை. எனவே ஒரு தரம் தளிரின் எந்த பகுதியிலிருந்து வருகிறது என்பது ஒவ்வொரு ஏற்றுமதி சந்தையின் ருசிக்கும் ஏற்ப பொருத்தப்பட்டுள்ளது. உதாரணமாக, அரபு மொழி பேசும் சந்தைகள் தங்கள் சொந்த நாட்டில் அன்றாட குடிப்பழக்கத்தின் பகுதியாக இல்லாத குறிப்பிட்ட தரங்களை கோருகின்றன. நேரடியாக ஏற்றுமதி செய்வதற்கு பதிலாக பெரும்பாலும் தரகர்கள் மூலம் விற்பனை செய்வது என்பதன் பொருள், தொடர்ந்து சர்வதேச கப்பல் போக்குவரத்தும் பிராண்டிங்கும் பொதுவாக வெளி வாங்குபவர்களால் கையாளப்படுகிறது.",
      ],
      duration: "இறுதித் தொகுதி தரப்படுத்தப்பட்ட அன்றே பொதிசெய்யப்பட்டு அனுப்புதலுக்குத் தயாராகிறது.",
    },
    cinnamon: {
      name: "இலவங்கப்பட்டை தோட்டம்",
      heroTagline: "நறுமணமிக்க பசுமைமாறா மரத்திலிருந்து தொழிற்சாலையின் சொந்த இலவங்கப்பட்டை தேநீர் வரை.",
      sectionHeadings: ["இலவங்கப்பட்டை மரத்தைப் பற்றி", "பண்புகள்", "இலவங்கப்பட்டை உரித்தல்: கருவிகள் மற்றும் செயல்முறை", "நன்மைகள்", "இலவங்கப்பட்டை தேநீர் தயாரிப்புகள்"],
      sectionBodies: [
        "Cinnamomum verum மரம் 'உண்மையான இலவங்கப்பட்டை' அல்லது சிலோன் இலவங்கப்பட்டை என விற்கப்படுகிறது. இது லாரேசி குடும்பத்தைச் சேர்ந்த ஒரு சிறிய பசுமையான மரம், இலங்கை மற்றும் தென் இந்தியாவை பூர்வீகமாகக் கொண்டது. வணிக ரீதியாக முக்கியமானது மரத்தின் உள் பட்டையே. அது உரிக்கப்பட்டு, உலர்த்தப்பட்டு, பரிச்சயமான இலவங்கப்பட்டை சுருள்களாக சுருட்டப்படுகிறது. வடிகட்டும் மண் மற்றும் நிலையான வெப்பமண்டல மழைப்பொழிவு கிடைத்தால், மரம் இலைகளையும் ஒரு அத்தியாவசிய எண்ணெயையும் தருகிறது. இவை உலகம் முழுவதும் சமையலிலும் பாரம்பரிய மருத்துவத்திலும் மதிக்கப்படுகின்றன.",
        "மரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
        "உரித்தல் தொடங்குவதற்கு முன் பட்டை தளர்வதற்காக அறுவடை செய்யப்பட்ட தளிர்கள் ஒரு நாள் ஓய்வெடுக்க விடப்படுகின்றன. இது பல தலைமுறை உரிப்பவர்களால் கடத்தப்பட்ட ஒரு திறமையாகும். இதில் பயன்படும் கருவிகள் எளிமையானவை ஆனால் இன்றியமையாதவை:",
        "இலவங்கப்பட்டையின் மதிப்பு சமையலறையை தாண்டியும் விரிவடைகிறது:",
        "தனது இலவங்கப்பட்டை அனைத்தையும் மூலப்பொருளாக விற்பதற்குப் பதிலாக, தொழிற்சாலை அதை தனது சொந்த தேநீர் வரம்பில் மதிப்புக்கூட்டப்பட்ட பொருளாகவும் பயன்படுத்துகிறது. இயற்கையான இலங்கை இலவங்கப்பட்டையிலிருந்து தயாரிக்கப்பட்ட, தூய, நறுமணமிக்க அனுபவத்திற்கான இரண்டு உயர்தர இலவங்கப்பட்டை தேநீர் கலவைகளில் அதை கலக்கிறது. இன்னும் பரந்த அளவில், இலவங்கப்பட்டை தொழில்துறை பொதுவாக பட்டையையும் இலைகளையும் மற்ற மதிப்புக் கூட்டப்பட்ட பொருட்களாகவும் மாற்றுகிறது. அதாவது சமையல், அழகுசாதனப் பொருட்கள் மற்றும் நறுமணச் சிகிச்சைக்கான பட்டை மற்றும் இலை எண்ணெய், அரைத்த இலவங்கப்பட்டைத் தூள், மற்றும் உணவுத் தர ஒலியோரெசின்.",
      ],
      itemHeadings: [
        [],
        ["உயரம்", "இலைகள்", "பூக்கள்", "பழம்", "வாழிடம்"],
        ["கத்த (பெரிய கத்தி)", "காண கொக்கத்த (சுரண்டி)", "தலன கொக்கத்த (உரிக்கும் கத்தி)", "பித்தள கம்பி", "கதுர (கத்தரிக்கோல்)", "அங்கிலி கொப்புவ (விரல் காப்பு)", "அளவீட்டு கம்பி"],
        ["சமையல் பயன்பாடுகள்", "மருத்துவ பண்புகள்", "சூழலியல் முக்கியத்துவம்"],
        ["இலவங்கப்பட்டை தேநீர்", "சுவையூட்டப்பட்ட இலவங்கப்பட்டை தேநீர்"],
      ],
      itemBodies: [
        [],
        [
          "சுமார் 10 முதல் 15 மீட்டர் வரை உயரம் வளரும்.",
          "7 முதல் 18 செ.மீ நீளமுள்ள பளபளப்பான, முட்டை வடிவ இலைகள், ஒவ்வொரு இலையிலும் மூன்று முக்கிய நரம்புகள் தெளிவாகத் தெரிந்து நசுக்கும்போது காரமான வாசனையை வெளியிடும்.",
          "சிறிய பச்சை-வெள்ளை முதல் மஞ்சள் நிற பூக்கள், தளர்வான, மென்மையான வாசனையுள்ள கொத்துகளாக அமைந்திருக்கும்.",
          "சுமார் ஒரு செ.மீ நீளமுள்ள ஒரு விதையைக் கொண்ட சிறிய கரும்பழுப்பு-கருப்பு நிற பழம்.",
          "வெப்பமண்டல பசுமையான காடுகள், வெப்பமான சூழல் மற்றும் வடிகட்டும் களிமண் நிறைந்த மண்.",
        ],
        [
          "அறுவடை செய்யப்பட்ட தளிர்களை நீளத்திற்கு வெட்டவும், நுட்பமான உரித்தல் பணி தொடங்குவதற்கு முன் பட்டையை நீளவாக்கில் பிளக்கவும் பயன்படுத்தப்படும் பெரிய, கொக்கி வடிவ கத்தி.",
          "உண்மையான உரித்தல் தொடங்குவதற்கு முன் மெல்லிய, கரடுமுரடான வெளிப்புற பட்டையை சுரண்ட தளிர் வழியாக இழுக்கப்படும் குறுகிய கைப்பிடி கொண்ட கொக்கி கருவி. 'காணவா' என்றால் சிங்களத்தில் 'சுரண்டுதல்' என்று பொருள்.",
          "தளர்வான உட்பட்டையை அதன் நீளம் முழுவதும் கீறி, ஒரே துண்டாக மரத் தண்டிலிருந்து தூக்கி எடுக்கப் பயன்படும் ஒரு சிறிய, வளைந்த கத்தி. 'தலனவா' என்றால் சிங்களத்தில் 'உரித்தல்' என்று பொருள்.",
          "கீறப்பட்ட பட்டையை கிழிக்காமல் தளிரின் முழு நீளம் முழுவதும் மரத்திலிருந்து மென்மையாகப் பிரிக்க அதன் அடியில் செலுத்தப்படும் மென்மையான, வட்டமான உலோகக் கம்பி.",
          "உரிக்கப்பட்ட பட்டைத் துண்டுகளை சுருட்டி உலர்த்துவதற்கு முன் சீரான நீளத்திற்கு வெட்ட பயன்படுகிறது.",
          "மணிக்கணக்கில் கூர்மையான உரிக்கும் கருவிகளைக் கையாளும்போது வெட்டுக்களிலிருந்து பாதுகாக்க விரல்களில் அணியப்படும் பாதுகாப்பு உறை.",
          "பட்டைத் துண்டுகள் வெட்டப்பட்டு சுருட்டுவதற்குத் தயாராகும்போது சீரான நீளங்களை அளந்து குறிக்கப் பயன்படும் அளவீடு செய்யப்பட்ட கம்பி.",
        ],
        [
          "இனிப்பு மற்றும் காரமான உணவுகள், பானங்கள், மற்றும் பேக்கிங்கில் பயன்படுத்தப்படுகிறது. பல சந்தைகளில் விற்கப்படும் வலிமையான, தடிமனான பட்டையுடைய கேசியா வகைகளை விட சிலோன் இலவங்கப்பட்டை மென்மையான, நுட்பமான இனிப்புத் தன்மை கொண்டது.",
          "ஆக்ஸிஜனேற்ற எதிர்ப்பு, அழற்சி எதிர்ப்பு, மற்றும் நுண்ணுயிர் எதிர்ப்பு பண்புகள் உள்ளன, இரத்த சர்க்கரையை கட்டுப்படுத்த, செரிமானத்தை மேம்படுத்த, மற்றும் இதய ஆரோக்கியத்தை மேம்படுத்த பாரம்பரியமாக பயன்படுத்தப்படுகிறது. அதன் அத்தியாவசிய எண்ணெய்க்கு பாரம்பரிய மருத்துவத்திலும் நறுமண சிகிச்சையிலும் நீண்ட வரலாறு உண்டு.",
          "மரங்கள் வெப்பமண்டல காடுகளின் பல்லுயிர் பெருக்கத்திற்கு பங்களிக்கின்றன, மகரந்தச் சேர்க்கையாளர்களுக்கு தேன் அளிக்கின்றன, மற்றும் உள்ளூர் விவசாயிகள் இலவங்கப்பட்டையை மற்ற பயிர்களுடன் நிலைத்தன்மையுடன் வளர்க்க உதவும் வேளாண்-வனவியல் முறைகளை ஆதரிக்கின்றன.",
        ],
        [
          "தூய சிலோன் இலவங்கப்பட்டை சிறந்த தேயிலை இலைகளுடன் இணைந்து, நுட்பமான மசாலா சுவையுடன் ஒரு சூடான, ஆறுதலான பானத்தை வழங்குகிறது. உணவுக்குப் பிறகு ஓய்வெடுக்கவோ அல்லது காலையைப் புத்துணர்ச்சியுடன் தொடங்கவோ ஏற்றது.",
          "இயற்கையான இலவங்கப்பட்டை சுவை மற்றும் நறுமணமிக்க மூலிகைகளால் தனித்துவமாக கலக்கப்பட்டு, இனிப்பு, காரம், மற்றும் நறுமணத்தின் இணக்கத்தை வெளிப்படுத்துகிறது. தொழிற்சாலையின் சிறப்பியல்பு கலவைகளில் ஒன்று.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100% இயற்கையானது | செயற்கை சுவையூட்டிகள் இல்லை | வளமான நறுமணம்", "இயற்கையாக சுவையூட்டப்பட்டது | மென்மையானது & புத்துணர்ச்சியானது | உயர்தர தரம்"],
      ],
    },
    "ginger-turmeric": {
      name: "இஞ்சி தோட்டம்",
      heroTagline: "நறுமணமிக்க வெப்பமண்டல வேர்த்தண்டிலிருந்து தொழிற்சாலையின் சொந்த இஞ்சி தேநீர் வரை.",
      sectionHeadings: ["இஞ்சி செடியைப் பற்றி", "பண்புகள்", "நன்மைகள்", "இஞ்சி தேநீர் தயாரிப்புகள்"],
      sectionBodies: [
        "இஞ்சி செடி (Zingiber officinale) ஜிஞ்சிபரேசி குடும்பத்தைச் சேர்ந்த ஒரு பல்லாண்டு மூலிகை. இது இலங்கை மற்றும் இந்தியா உட்பட வெப்பமண்டல மற்றும் துணை வெப்பமண்டல பகுதிகளில் பரவலாக வளர்க்கப்படுகிறது. மிக முக்கியமானது அதன் நிலத்தடி வேர்த்தண்டே. இது நூற்றாண்டுகளாக மசாலாவாகவும் மருந்தாகவும் பயன்படுத்தப்பட்டு வருகிறது. இஞ்சி வளமான, வடிகட்டும் மண்ணுடன் கூடிய வெப்பமான, ஈரப்பதமான காலநிலைகளில் செழிக்கிறது. பல கலாச்சாரங்களில் பாரம்பரிய சமையலிலும் மூலிகை மருத்துவத்திலும் இது முக்கிய பங்கு வகிக்கிறது.",
        "செடியைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
        "இஞ்சியின் மதிப்பு சமையலறையை தாண்டியும் விரிவடைகிறது:",
        "தொழிற்சாலை உயர்தர இலங்கை இஞ்சியிலிருந்து தயாரிக்கப்பட்ட, இயற்கையாக காரமான மற்றும் புத்துணர்ச்சியூட்டும் அனுபவத்திற்கான இரண்டு இஞ்சி தேநீர் கலவைகளை உற்பத்தி செய்கிறது.",
      ],
      itemHeadings: [
        [],
        ["உயரம்", "இலைகள்", "பூக்கள்", "பழம்", "வாழிடம்"],
        ["சமையல் பயன்பாடுகள்", "மருத்துவ பண்புகள்", "சூழலியல் முக்கியத்துவம்"],
        ["இஞ்சி தேநீர்", "சுவையூட்டப்பட்ட இஞ்சி தேநீர்"],
      ],
      itemBodies: [
        [],
        [
          "சுமார் 1 முதல் 1.5 மீட்டர் வரை உயரம் வளரும்.",
          "15 முதல் 30 செ.மீ நீளமுள்ள நீண்ட, குறுகிய, ஈட்டி வடிவ இலைகள், தண்டு வழியாக மாறி மாறி அமைந்திருக்கும்.",
          "ஊதா உதடுகளுடன் கூடிய சிறிய மஞ்சள்-பச்சை நிற பூக்கள், வேர்த்தண்டிலிருந்து தோன்றும் தனி தளிர்களில் உருவாகும்.",
          "சாகுபடியில் அரிதாகவே உருவாகும். பல விதைகளைக் கொண்ட ஒரு சிறிய காய்.",
          "பகுதி நிழல் மற்றும் வளமான, வடிகட்டும் மண்ணுடன் கூடிய வெப்பமான, ஈரப்பதமான காலநிலைகள்.",
        ],
        [
          "புதிய மற்றும் உலர்ந்த இஞ்சி உலகளாவிய சமையலில் இன்றியமையாத பொருட்களாகும், அதன் காரமான, மசாலா சுவை மற்றும் வாசனைக்காக கறிகள், சூப்கள், இனிப்புகள், பானங்கள், மற்றும் சாஸ்களில் பயன்படுத்தப்படுகிறது.",
          "இரத்த சர்க்கரையை கட்டுப்படுத்த உதவும் ஜிஞ்சரால் போன்ற உயிரியல் செயல்பாட்டு கூட்டுப்பொருட்களைக் கொண்டுள்ளது, அழற்சி எதிர்ப்பு, ஆக்ஸிஜனேற்ற எதிர்ப்பு, மற்றும் செரிமான நன்மைகளைக் கொண்டுள்ளது. குமட்டலைப் போக்கவும், செரிமானத்தை மேம்படுத்தவும், சளி அறிகுறிகளைக் குறைக்கவும் பொதுவாகப் பயன்படுத்தப்படுகிறது.",
          "இஞ்சி சாகுபடி நிலைத்தன்மையான விவசாய முறைகளை ஆதரிக்கிறது, மண் பல்லுயிர் பெருக்கத்தை வளப்படுத்துகிறது, மற்றும் வெப்பமண்டல பகுதிகளில் சிறு விவசாயிகளுக்கு வருமானத்தை வழங்குகிறது.",
        ],
        [
          "தூய சிலோன் தேயிலை இயற்கையான இஞ்சி சாற்றுடன் இணைந்து புத்துணர்ச்சியூட்டும் மற்றும் நறுமணமிக்க பானத்தை வழங்குகிறது. தொண்டையை ஆற்றவும் செரிமானத்திற்கு உதவவும் ஏற்றது.",
          "இஞ்சி மற்றும் மூலிகை சுவைகளின் இனிமையான கலவை, ஒவ்வொரு உறிஞ்சலிலும் சூடு, புத்துணர்ச்சி, மற்றும் சமநிலையை வழங்குகிறது. இயற்கை மற்றும் சுவையின் உண்மையான இணக்கம்.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100% இயற்கையானது | செயற்கை சுவையூட்டிகள் இல்லை | வளமான நறுமணம்", "இயற்கையாக சுவையூட்டப்பட்டது | மென்மையானது & புத்துணர்ச்சியானது | உயர்தர தரம்"],
      ],
    },
    turmeric: {
      name: "மஞ்சள் சாகுபடி",
      heroTagline: "மண்ணில் உள்ள தங்க வண்ண கிழங்கிலிருந்து மசாலா, சாயம், மற்றும் மருந்துப் பொருள் வரை.",
      sectionHeadings: ["மஞ்சள் தாவரத்தைப் பற்றி", "பண்புகள்", "பயன்கள் மற்றும் நன்மைகள்"],
      sectionBodies: [
        "மஞ்சள் தாவரம் (Curcuma longa) தென்னாசியாவை பூர்வீகமாகக் கொண்ட, இஞ்சி குடும்பமான Zingiberaceae-க்கு சொந்தமான ஒரு பல்லாண்டு மூலிகையாகும். இது முதன்மையாக அதன் கிழங்குகளுக்காக பயிரிடப்படுகிறது, அவை வேகவைக்கப்பட்டு, உலர்த்தப்பட்டு, பிரகாசமான மஞ்சள் நிற தூளாக அரைக்கப்படுகின்றன. இவ்வாறு அரைக்கப்பட்ட தூளே மஞ்சள் எனப்படுகிறது. இந்த தாவரம் வெப்பமான, ஈரப்பதமான காலநிலைகளில், நன்கு வடிகட்டும் வளமான மண்ணில் செழித்து வளர்கிறது, மேலும் நூற்றாண்டுகளாக ஒரு மசாலாப் பொருளாகவும், இயற்கை சாயமாகவும், பாரம்பரிய மருந்தாகவும் மதிக்கப்பட்டு வருகிறது.",
        "தாவரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
        "மஞ்சள் தாவரத்தின் மதிப்பு அதன் கிழங்கின் நிறத்தைத் தாண்டி விரிவடைகிறது:",
      ],
      itemHeadings: [
        [],
        ["உயரம்", "இலைகள்", "பூக்கள்", "பழம்", "வாழ்விடம்"],
        ["சமையல் பயன்பாடு", "மருத்துவ பண்புகள்", "சுற்றுச்சூழல் முக்கியத்துவம்"],
      ],
      itemBodies: [
        [],
        [
          "1 மீட்டர் வரை உயரம்.",
          "பெரிய, பிரகாசமான பச்சை, நீள்வட்ட இலைகள், கிழங்கின் அடிப்பகுதியிலிருந்து நீண்ட தண்டுகளுடன் தோன்றும்.",
          "பச்சை காம்புகளால் சூழப்பட்ட அடர்த்தியான, கூம்பு வடிவ கொத்துகளில் அமைந்த வெளிர் மஞ்சள் முதல் வெள்ளை நிற பூக்கள்.",
          "ஏராளமான விதைகளைக் கொண்ட ஒரு சிறிய, உலர் காய். பயிரிடப்பட்ட தாவரங்களில் அரிதாகவே காணப்படும்.",
          "மிதமான மழைப்பொழிவு மற்றும் பகுதி நிழலுடன் கூடிய வெப்பமண்டல மற்றும் துணை வெப்பமண்டல பகுதிகள்.",
        ],
        [
          "கறிகள், சூப்கள், அரிசி உணவுகள், மற்றும் சாஸ்களில் மசாலாப் பொருளாக பரவலாகப் பயன்படுத்தப்படும் மஞ்சள், உணவுகளுக்கு சூடான, மண் வாசனையுள்ள சுவையையும் தங்க நிறத்தையும் அளிக்கிறது, மேலும் மஞ்சள் பால் மற்றும் மஞ்சள் தேநீர் போன்ற பானங்களிலும் பயன்படுத்தப்படுகிறது.",
          "வலிமையான ஆக்ஸிஜனேற்ற எதிர்ப்பு மற்றும் அழற்சி எதிர்ப்பு பண்புகளைக் கொண்ட இயற்கை சேர்மமான கர்குமினை மஞ்சளில் உள்ளது, இது மூட்டு ஆரோக்கியத்தை ஆதரிக்கவும், செரிமானத்திற்கு உதவவும், நோய் எதிர்ப்பு சக்தியை மேம்படுத்தவும், சருமத்தை ஆரோக்கியமாக வைத்திருக்கவும் பாரம்பரியமாகப் பயன்படுத்தப்படுகிறது.",
          "மஞ்சள் சாகுபடி நிலையான விவசாயத்திற்கு ஆதரவளிக்கிறது. அதன் அடர்த்தியான இலைகள் மண் அரிப்பைக் குறைக்க உதவுகின்றன, மேலும் மண் ஆரோக்கியத்தையும் பல்லுயிர் பெருக்கத்தையும் மேம்படுத்த இது பெரும்பாலும் பிற தாவரங்களுடன் இடைப்பயிராக பயிரிடப்படுகிறது.",
        ],
      ],
      duration: "5-10 நிமிடங்கள்",
    },
    bee: {
      name: "தேனீக்கள்",
      heroTagline: "தோட்டம் முழுவதும் அயராது உழைக்கும் இயற்கையின் மகரந்தச் சேர்க்கையாளர்.",
      sectionHeadings: ["தேனீயைப் பற்றி", "பண்புகள்", "வாழிடம் மற்றும் நடத்தை"],
      sectionBodies: [
        "Apis mellifera, அதாவது தேனீ, உலகின் மிக முக்கியமான மகரந்தச் சேர்க்கையாளர்களில் ஒன்றாகும், அதன் குறிப்பிடத்தக்க குழுப்பணி, தேன் உற்பத்தி, மற்றும் சுற்றுச்சூழல் அமைப்புகளில் அதன் இன்றியமையாத பங்கிற்காக போற்றப்படுகிறது. இரு ஜோடி இறக்கைகள், ஒரு கொடுக்கு, மற்றும் சிறந்த வாசனை உணர்வுடன் கூடிய ஒரு சிறிய, கோடிட்ட பூச்சியான இது, கிட்டத்தட்ட ஒவ்வொரு கண்டத்திலும் காணப்படும் மிகவும் ஒழுங்கமைக்கப்பட்ட காலனிகளில் வாழ ஏற்றவாறு தகவமைந்துள்ளது.",
        "ஒரு தேனீயை இயக்கும் அம்சங்கள் பற்றிய ஒரு சுருக்கமான பார்வை:",
        "தேனீக்கள் வாழும் இடம், மற்றும் அவை ஏன் முக்கியம்:",
      ],
      itemHeadings: [
        [],
        ["பொதுவான பெயர்", "வேகம்", "இதய துடிப்பு விகிதம்", "இறக்கைகள்", "நினைவாற்றல்", "முக்கிய அம்சங்கள்"],
        ["இயற்கை வாழிடம்", "உணவு மற்றும் நடத்தை", "பாதுகாப்பு நிலை"],
      ],
      itemBodies: [
        [],
        [
          "வெறுமனே தேனீ என்று அழைக்கப்படுகிறது.",
          "மணிக்கு 15 மைல் (24 கி.மீ) வேகத்தில் பறக்க முடியும்.",
          "மிக அதிக வளர்சிதை மாற்றம் நிமிடத்திற்கு சுமார் 150 முதல் 200 துடிப்புகள் வரை இதய துடிப்பு விகிதத்தை இயக்குகிறது.",
          "இரு ஜோடி வெளிப்படையான இறக்கைகள் நொடிக்கு 230 முறை வரை அடிக்கின்றன.",
          "மலர்கள், தேனீக்கூடு இடங்கள், மற்றும் வாசனைகளை அடையாளம் காண சிறந்த நினைவாற்றல் உதவுகிறது.",
          "மஞ்சள் மற்றும் கருப்பு கோடுகளுடன் கூடிய சிறிய உடல், இரு ஜோடி இறக்கைகள், ஒரு கொடுக்கு, கூட்டு கண்கள், மற்றும் வலுவான வாசனை உணர்வு.",
        ],
        [
          "புல்வெளிகள், தோட்டங்கள், காடுகள், பழத்தோட்டங்கள், மற்றும் பண்ணைகளில் உலகம் முழுவதும் காணப்படுகின்றன, இனத்தைப் பொறுத்து மரப் பொந்துகள், மனிதனால் உருவாக்கப்பட்ட கட்டமைப்புகள், அல்லது நிலத்தடி குழிகளில் கூடுகளை அமைக்கின்றன.",
          "ஆற்றலுக்காக முதன்மையாக மகரந்தச் சாறு மற்றும் புரதத்திற்காக மகரந்தத் தூளை உண்கின்றன. அவை மிகவும் சமூக பூச்சிகளாகும், ஒரு ராணி, தொழிலாளர்கள், மற்றும் ஆண் தேனீக்களுடன் காலனிகளில் வாழ்கின்றன, மேலும் மகரந்தச் சேர்க்கையில் முக்கியப் பங்கு வகிக்கின்றன.",
          "பூச்சிக்கொல்லி பயன்பாடு, வாழிட இழப்பு, நோய், மற்றும் காலநிலை மாற்றம் காரணமாக பல தேனீ மக்கள்தொகைகள் குறைந்து வருகின்றன, எனவே பாதுகாப்பு முயற்சிகள் இப்போது நிலைத்தன்மையான விவசாயம், பூச்சிக்கொல்லி பயன்பாட்டைக் குறைத்தல், மற்றும் இயற்கை வாழிடங்களைப் பாதுகாத்தல் ஆகியவற்றில் கவனம் செலுத்துகின்றன.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "கைவினை தேயிலை தரங்கள்",
      heroTagline: "தோட்டத்தின் சொந்த கைவினை தேயிலை தரங்கள் அறிவிப்புப் பலகை.",
      sectionHeadings: [
        "கைவினை தேயிலை தரங்கள்",
        "Golden Tip மற்றும் Silver Tip",
        "White Tea மற்றும் Purple Tea",
        "Pink Tea மற்றும் Vita Glow",
        "கலவைகள் மற்றும் அபூர்வத்தன்மை",
        "Flower Chakra மற்றும் Tea Coin",
      ],
      sectionBodies: [
        "சாதாரண கருப்பு தேயிலைக்கு கூடுதலாக, இந்த தோட்டம் அரிதான, கைவினைத் தேயிலைகளையும் தயாரிக்கிறது. இவை பெரும்பாலும் முதன்மை கருப்பு தேயிலை உற்பத்தி வரிசையில் அல்ல, தனியான 'கைவினை தேயிலை தொழிற்சாலையில்' கையால் நிறைவு செய்யப்படுகின்றன. இதனாலேயே இந்த தரங்கள் 'கைவினை தேயிலை தரங்கள்' என்றும் அழைக்கப்படுகின்றன. இது பேரளவு உற்பத்தியை விட ஒரு கைவினைக்கு நெருக்கமானது. இவற்றில் பெரும்பாலானவை TRI 2043 எனப்படும் தனித்துவமான ஊதா நிற தளிரிலிருந்து வருகின்றன, அதாவது தேயிலை ஆராய்ச்சி நிறுவனத்தின் ஒரு குளோனிலிருந்து. அதன் நிறம் ஆந்தோசயனினிலிருந்து வருகிறது. இது குறைந்த விளைச்சல் தரும் இனமாகும், எனவேதான் ஒவ்வொரு இலங்கை தோட்டமும் இதை வளர்ப்பதில்லை.",
        "Golden Tip அந்த தளிரின் முழுமையாக முதிர்ந்த மொட்டிலிருந்து தயாரிக்கப்படுகிறது, அதே நேரம் Silver Tip அதே தளிரின் இன்னும் முதிராத, வெளிர் நிற மொட்டிலிருந்து தயாரிக்கப்படுகிறது. அதன் மெல்லிய வெள்ளி நிற முடிகளே இந்த தரத்திற்கு அதன் பெயரையும் ஒரு மெல்லிய பொலிவையும் தருகின்றன. மொட்டு மட்டும் எடைபோடப்பட்டு, சில மணி நேரம் வாடவைக்கப்பட்டு, உலர்த்தப்படுகிறது. இது முழுமையாக நொதிக்கப்படும் தரங்களை விட எளிமையான செயல்முறை, இதன் விளைவாக மென்மையான இனிப்பு, மலர் மணம், மென்மையான அமைப்புடைய ஒரு கோப்பை கிடைக்கிறது.",
        "White Tea தளிரிலிருந்து இரண்டரை இலைகளை எடுத்து, வாடவைத்தலை முழுவதுமாக தவிர்க்கிறது. இது கருப்பு தேயிலை போல நொதிக்கப்பட்டு உருட்டப்படுவதற்கு பதிலாக, ஆவியில் வேகவைத்து உலர்த்தப்படுகிறது. இதன் விளைவு மிக இலகுவாக செயலாக்கப்பட்ட, இயற்கையாக இனிப்பான சுவை: வெளிர் நிற காடி, மென்மையான அமைப்பு, மலர் வாசனை, இயற்கையான ஆக்ஸிஜனேற்ற எதிர்ப்பு நிறைவு ஆகியவற்றுடன். Purple Tea அதே பறிப்பைப் பயன்படுத்துகிறது, ஆனால் White Tea இலிருந்து வேறுபட்டு, முழு கருப்பு தேயிலை செயல்முறையின் வழியாக செல்கிறது: வாடவைத்தல், உருட்டுதல், நொதித்தல். இதன் விளைவாக ஊலாங் தேயிலைக்கு நெருக்கமான சுவை கிடைக்கிறது: கருப்பு தேயிலையை விட இலகுவானது, ஆனால் பச்சை தேயிலையை விட தாவர சுவை குறைவானது, ஒப்பீட்டளவில் காஃபின் குறைவானது, இயற்கையாக ஆக்ஸிஜனேற்ற எதிர்ப்பு நிறைந்தது.",
        "Pink Tea ஆரம்பத்தில் White Tea போலவே நிறமற்றதாக இருக்கும். எலுமிச்சை சாற்றின் சில துளிகள் சேர்க்கப்பட்ட பின்னரே இது இளஞ்சிவப்பு நிறமாக மாறுகிறது. அந்த சிட்ரஸ், தளிருக்கு அதன் நிறத்தைத் தரும் அதே ஆந்தோசயனின் நிறமியில் ஒரு நிற மாற்றத்தைத் தூண்டுகிறது. சில துளிகள் தேன் சேர்ப்பதும் இதற்கு நன்றாகப் பொருந்துகிறது, பனிக்கட்டி தேநீராக பரிமாறுவது பரிந்துரைக்கப்படுகிறது, இதுவும் இயற்கையாக ஆக்ஸிஜனேற்ற எதிர்ப்பு நிறைந்தது. Vita Glow ஊதா நிற தளிருக்கு பதிலாக, சாதாரண பச்சை நிற தளிரின் மொட்டிலிருந்து தயாரிக்கப்படுகிறது.",
        "தோட்டம் மதிப்புக்கூட்டப்பட்ட கலவைகளையும் தயாரிக்கிறது, தாமரை மலர்களுடன் கலந்த தேயிலை போன்றவை, மற்றும் அதே தளிர்களிலிருந்து கையால் கட்டப்பட்ட Blooming Teaவையும். இந்த கைவினைத் தரங்கள் நிலையான கருப்பு தேயிலையை விட மிகக் குறைந்த அளவில் பறிக்கப்பட்டு செயலாக்கப்படுகின்றன, இதுவே அவற்றை அரிதானதாகவும் மதிப்புமிக்கதாகவும் ஆக்குகிறது. சுவை பார்க்கும் கவுண்டரில் இவற்றை சுவைக்க கேளுங்கள். இந்த தரங்களில் பெரும்பாலானவற்றிற்கு ஊதா நிற தளிர் அல்லது சாதாரண பச்சை தளிர் இரண்டையும் பயன்படுத்தலாம் என்றாலும், தோட்டம் பெரும்பாலும் ஊதா நிற தளிரையே பயன்படுத்துகிறது.",
        "இங்கு தயாரிக்கப்படும் மிகவும் உழைப்பு மிக்க பொருட்கள் இரண்டு சிறு-தொகுதி சிறப்பு பொருட்களே: Flower Chakra மற்றும் Tea Coin. Flower Chakra என்பது சுமார் இரண்டு தளிர்களைப் பயன்படுத்தும் கையால் உருட்டப்பட்ட கருப்பு தேயிலை வளையம். ஒரு நபர் ஒரு நாளைக்கு இவற்றில் ஒன்றை மட்டுமே சுமார் 25 கிராம் கையால் உருட்ட முடியும், அதனால்தான் இவை மிகவும் விலை உயர்ந்தவை. இவை அன்றாட குடிப்பதற்கு பதிலாக, செல்வந்த தேயிலை ஆர்வலர்களால் ஒரு நினைவுப் பொருளாக பெரும்பாலும் வாங்கப்படுகின்றன. Purple Tea உட்பட, பெரும்பாலான கைவினை உற்பத்தி தொடர்ச்சியாக மொத்தமாக உற்பத்தி செய்யப்படுவதற்கு பதிலாக ஆர்டர் அடிப்படையில் சிறிய தொகுதிகளாக தயாரிக்கப்படுகிறது.",
      ],
      duration: "5 நிமிடங்கள்",
    },
    "pahatharata-manufacturing": {
      name: "தேயிலை உற்பத்தி (தெற்கு பகுதி)",
      heroTagline: "தோட்டத்தின் சொந்த தொழிற்சாலைத் தளத்தைச் சுற்றிப் பார்க்கும் பார்வையாளர்கள்.",
      sectionHeadings: ["தாழ்நில எதிராக உயர்நில பதப்படுத்தல்", "CTC செயலாக்கம்"],
      sectionBodies: [
        "தாழ்வான நாட்டு ('பஹத்தரட') தோட்டங்கள், இந்த தோட்டத்தைப் போலவே, உள்நாட்டு உயர் தோட்டங்களிலிருந்து வேறுபட்ட முறையில் தேயிலையை செயலாக்குகின்றன. இந்த சுற்றுலாவில் முன்னதாக படிப்படியாக விளக்கப்பட்ட தோட்டத்தின் சொந்த உற்பத்தி செயல்முறையே இதை உறுதிப்படுத்துகிறது. இங்கு உருட்டுதல் இலையை முழுமையான பாரம்பரிய இலையாக முறுக்குவதற்குப் பதிலாக சிறிய, அடர்த்தியான துகள்களாக உடைக்கிறது, இதுவே CTC (நசுக்கு-கிழி-சுருட்டு) செயலாக்கத்தின் அடையாள அம்சமாகும். தாழ்வான நாட்டு அணுகுமுறை பறித்தல், செயலாக்கம், மற்றும் தரம் பிரித்தலுக்கு என்ன அர்த்தம் என்பதற்கான ஒரு சுருக்கமான மறுபார்வையே இந்த நிறுத்தம்.",
        "CTC (நசுக்கு-கிழி-சுருட்டு) இலையை இயந்திர முறையில் சிறிய, அடர்த்தியான துகள்களாக செயலாக்குகிறது, இது தாழ்வான நாட்டு இலங்கை தேயிலைக்கு பிரத்தியேகமான வலிமையான, தெளிவான சுவையை உருவாக்குகிறது. இந்த சுற்றுலாவில் முன்னதாக உருட்டுதல் மற்றும் தரப்படுத்தல் நிறுத்தங்களில் கண்ட அதே இலைத் துகள்கள்தான் இவை.",
      ],
      duration: "10-15 நிமிடங்கள்",
    },
    "organic-cultivation": {
      name: "இயற்கை தேயிலை சாகுபடி",
      heroTagline: "தோட்டத்திலேயே இயற்கையாக வளர்க்கப்படும் TRI 2043 தேயிலைச் செடிகளை நெருக்கமாகப் பார்ப்போம்.",
      sectionHeadings: ["TRI 2043: தோட்டத்தில் இயற்கையாக வளர்க்கப்படுகிறது"],
      sectionBodies: ["இந்த தோட்டத்தில் இயற்கையாக வளர்க்கப்படும் தேயிலை இனம் TRI 2043 ஆகும், இது தேயிலை ஆராய்ச்சி நிறுவனத்தால் உருவாக்கப்பட்ட சீன வகை இனமாகும், வழக்கமான பச்சை நிறத்திற்குப் பதிலாக ஆந்தோசயனின் நிறமியால் வண்ணமிடப்பட்ட ஊதா நிற தளிரால் அறியப்படுகிறது. இங்குள்ள முதிர்ந்த TRI 2043 செடிகள், செயற்கை பூச்சிக்கொல்லிகள் அல்லது உரங்கள் இன்றி வளர்க்கப்படுகின்றன, ஏற்கனவே Golden Tip, Silver Tip, White Tea, Purple Tea, மற்றும் Pink Tea போன்ற சிறப்பு தரங்களை வழங்குகின்றன. இது தேயிலை நாற்றுமேடையில் இன்னும் சோதிக்கப்பட்டு வரும், பெரிய அளவில் நடவு செய்ய இன்னும் அனுமதிக்கப்படாத இளம் TRI 2043 தண்டு துண்டுகளிலிருந்து வேறுபட்டது. TRI 2043 இயற்கையாகவே குறைந்த விளைச்சலைக் கொண்டுள்ளது, இதனால் இதிலிருந்து தயாரிக்கப்படும் சிறப்பு தரங்கள் மிகக் குறைவான அளவிலேயே கிடைக்கின்றன. இயற்கை சான்றிதழ் பெற பொதுவாக பல ஆண்டுகள் இரசாயனங்கள் இல்லாத சாகுபடி தேவைப்படுகிறது, இந்த முழு காலத்திலும் விளைச்சல் வழக்கமான நிலங்களை விட குறைவாகவே இருக்கும்."],
      duration: "5-10 நிமிடங்கள்",
    },
    "clonal-tea": {
      name: "குளோன் தேயிலை",
      heroTagline: "தோட்டத்தின் சொந்த லேபிள் செய்யப்பட்ட குளோன் வகை சோதனை செடிகள் சில.",
      sectionHeadings: ["குளோன் தேயிலை", "குளோன் தேயிலை அதிக விலை கொண்டிருப்பது ஏன்", "தேயிலை வகைகள்", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["மிகவும் விரும்பப்படும் சில தேயிலைகள், விதையிலிருந்து வளர்க்கப்படுவதற்குப் பதிலாக, ஒரு விதிவிலக்கான தாய் புதரிலிருந்து பெருக்கப்பட்ட கிளைநடவுகளிலிருந்து குளோன் செடிகளாக வருகின்றன. குளோன் தேயிலை எவ்வாறு பெருக்கப்படுகிறது, ஏன் அதிக விலைக்கு விற்கப்படுகிறது என்பதை இந்த நிறுத்தம் விளக்குகிறது. தேயிலை ஆராய்ச்சி நிறுவனம் (TRI) வெவ்வேறு தேவைகளுக்காக குளோன் வகைகளை உருவாக்குகிறது. சில வறட்சி அல்லது மழைக்கு தாங்கும் தன்மைக்காகவும் அதிக விளைச்சலுக்காகவும், மற்றவை கைவினைச் சிறப்பு தேயிலைகளுக்குப் பயன்படும் சிவப்பு அல்லது பச்சை நுனி இளம் தளிர்களுக்காகவும். TRI 2023, TRI 2025, TRI 2026 போன்ற பரவலாக நடப்பட்ட, அதிக விளைச்சல் தரும் வகைகள் தோட்டங்களிலும் வீட்டுத் தோட்டங்களிலும் பொதுவானவை, அதே சமயம் அரிதான சிறப்பு வகைகள் பெரும்பாலும் தினசரி சாகுபடிக்குப் பதிலாக கைவினை தேயிலைக்காக பெரிய தோட்டங்களில் மட்டுமே வளர்க்கப்படுகின்றன. இந்த TRI எண்கள் ஆண்டுகளைப் போல தோன்றினாலும், அவை வெறும் ஒதுக்கப்பட்ட எண்களே, ஒவ்வொரு வகையும் வெளியிடப்பட்ட ஆண்டு அல்ல.", "குளோன் பெருக்கம் ஒரு சிறந்த செடியின் சரியான பண்புகளை பாதுகாக்கிறது. சிறந்த குளோன் தேயிலைகள் பெரும்பாலும் மிகக் குறைந்த அளவில் உற்பத்தி செய்யப்படுகின்றன. சிவப்பு அல்லது பச்சை நுனி சிறப்பு வகைகளிலிருந்து பெறப்படும் தளிர்கள், Golden Tips மற்றும் Silver Tips போன்ற அரிய தரங்களுக்காக கையால் பறிக்கப்படுகின்றன, மேலும் தோட்டங்கள் பொதுவாக சாதாரண பறிக்கப்பட்ட இலைகளை விட கிலோவுக்கு சுமார் 100 ரூபாய் அதிகமாக செலுத்துகின்றன.", "தோட்டம், உள்ளூர் மண் மற்றும் வானிலையில் நம்பகமாக செயல்படும் விதத்தால், தேயிலை ஆராய்ச்சி நிறுவனத்தால் (TRI) வளர்க்கப்பட்ட அதிக விளைச்சல் தரும், பூச்சி-எதிர்ப்புத் திறன் கொண்ட குளோன்களை விரும்புகிறது, அதாவது TRI 2000 தொடர் மற்றும் T65 உட்பட. TRI 4049 என்பது இலங்கை தேயிலை ஆராய்ச்சி நிறுவனத்தால் உருவாக்கப்பட்ட அதிக மகசூல் தரும் தேயிலை வகையாகும், இது நடுத்தர முதல் தாழ்வான உயரங்களுக்கு ஏற்றது. இது Camellia sinensis இன் தாவர இனப்பெருக்கம் செய்யப்பட்ட வகையாகும், வலுவான வளர்ச்சி, அடர் பச்சை இலைகள் மற்றும் பொதுவான நோய்களுக்கு எதிர்ப்புத்திறன் கொண்டதாக அறியப்படுகிறது. TRI 4049 CTC மற்றும் பாரம்பரிய தேயிலை இரண்டிற்கும் ஏற்ற பிரகாசமான, நறுமணமிக்க தேநீரை உற்பத்தி செய்கிறது, இது மறுநடவு மற்றும் வணிக சாகுபடிக்கு பிரபலமான தேர்வாக அமைகிறது.", "சில வரிசைகளுக்கு அப்பால், அடையாளப்படுத்தப்பட்ட இந்தச் செடி TRI 3069 ஆகும். இது தேயிலை ஆராய்ச்சி நிறுவனத்தில் பதிவு செய்யப்பட்ட மற்றொரு வகையாகும், இந்த குறிப்பிட்ட மண்ணில் ஒவ்வொன்றும் எவ்வாறு செயல்படுகிறது என்பதை ஒப்பிட நாற்றுமேடையில் TRI 4049 உடன் இணைந்து வளர்க்கப்படுகிறது.", "TRI 3055 அதே சோதனை வரிசைகளில் உள்ளது. இங்குள்ள ஒவ்வொரு வகை நிலமும் தனித்தனியாக அடையாளமிடப்பட்டு கண்காணிக்கப்படுகிறது, இதன் மூலமே புகழை மட்டும் நம்பாமல், உண்மையிலேயே விரிவாக்கத்திற்கு தகுதியான வகைகள் எவை என்பதற்கான ஆதாரங்களை தொழிற்சாலை தானே உருவாக்குகிறது.", "இங்கே காட்டப்பட்டுள்ள வகை சோதனை நிலங்களை TRI 4053 நிறைவு செய்கிறது. பதிவு செய்யப்பட்ட பல வகைகளை தெளிவாக அடையாளமிட்டு அருகருகே வளர்ப்பது, ஒரு வகையை முழு வயலுக்கும் ஒதுக்குவதற்கு முன் இந்த தோட்டத்தில் வழக்கமான நடைமுறையாகும்.", "TRI 2022 அதே வகை சோதனைப் பிரிவில் நடப்பட்டுள்ளது, அதன் அடையாளப் பலகை அதன் அண்டை செடிகளைப் போலவே குறியிடப்பட்டு கண்காணிக்கப்படுகிறது. ஒரே மண்ணில் பதிவு செய்யப்பட்ட பல வகைகளை அருகருகே வளர்ப்பது, இங்கு எது சிறப்பாக செயல்படுகிறது என்பதற்கான உண்மையான ஆதாரங்களை நாற்றுமேடை உருவாக்கும் விதமாகும்.", "TRI 2043 வரிசையில் இன்னும் சற்று முன்னே நிற்கிறது. இந்த சோதனை நிலத்தில் உள்ள மற்ற எண்ணிடப்பட்ட செடிகளைப் போலவே, பெரிய அளவில் நடுவதற்கான முடிவு எடுக்கப்படுவதற்கு முன் இது வளர்க்கப்பட்டு கண்காணிக்கப்படுகிறது.", "TRI 4006 அதே வகை சோதனையில் மற்றொரு உறுப்பினராகும். நாற்றுமேடை ஒவ்வொரு வகையையும் அதன் சொந்த தெளிவாக குறியிடப்பட்ட இடத்தில் வைத்திருக்கிறது, இது காலப்போக்கில் வளர்ச்சியை கண்காணித்து ஒப்பிடுவதை எளிதாக்குகிறது.", "TRI 3025 சோதனை நிலத்தின் ஓரத்தில், இருமொழி 'தேயிலை வகைகள்' பலகை மற்றும் தேதியிடப்பட்ட நடவு நினைவுப் பலகைக்கு அருகில் உள்ளது. இங்கு குறியிடப்பட்ட செடிகள் அனைத்தும் சேர்ந்து, எந்த வகைகள் விரிவாக்கத்திற்கு தகுதியானவை என்பதற்கான நாற்றுமேடையின் உண்மையான பதிவை உருவாக்குகின்றன."],
      duration: "5-10 நிமிடங்கள்",
    },
    "shade-management": {
      name: "நிழல் மர மேலாண்மை",
      heroTagline: "புதர்களுக்கு இடையேயே வளரும் தோட்டத்தின் சொந்த லேபிள் செய்யப்பட்ட இரண்டு நிழல் மரங்கள்.",
      sectionHeadings: ["நிழல் மர மேலாண்மை"],
      sectionBodies: ["தேயிலைச் செடிகளுக்கு சமச்சீரான சூரிய ஒளி தேவை. மிக அதிகமாக இருந்தால் இலைகள் கருகிவிடும், மிக இருட்டாக இருந்தால் வளராது. எனவே தோட்டம் புதர்களுக்கு இடையே நடப்பட்ட இரு அடுக்கு நிழல் மரங்களால் இதை நிர்வகிக்கிறது. தாழ்வான நிழல் மரம், உள்ளூரில் மகுலத்தா (லடப்பா, வடமாரா) என்று அழைக்கப்படுகிறது, தேயிலை புதர்களுக்கு அருகில் நடப்பட்டு தரை வெப்பநிலையை கட்டுப்படுத்தவும், மண் ஈரப்பதத்தை தக்கவைக்கவும், இயற்கை காற்றுத் தடையாகவும் செயல்படுகிறது. ஆல்பீசியா போன்ற உயரமான நிழல் மரங்கள், தோட்டத்தின் பெரும் பகுதிகளில் தீவிர நேரடி சூரிய ஒளியை வடிகட்டும் உயரமான, அகன்ற இலைக்குடை மரங்களாகும், மேலும் விழும் கரிமப் பொருட்களால் மண்ணை வளப்படுத்துகின்றன. தோட்ட மேலாளர்கள் பருவநிலை மற்றும் உயரத்திற்கு ஏற்ப நிழல் நிலைமைகளை சரிசெய்ய இரு அடுக்குகளையும் தொடர்ந்து கத்தரிக்கின்றனர், பல்லுயிர் வளத்தையும் பயிர் ஆரோக்கியத்தையும் பாதுகாக்க ஒவ்வொரு நிழல் இனத்தின் தாவரவியல் பெயர்கள் மற்றும் பண்புகளையும் தேயிலை வகைகளுடன் இணைத்து கண்காணிக்கின்றனர்."],
      duration: "5 நிமிடங்கள்",
    },
    "unique-fruits": {
      name: "இலங்கையின் தனித்துவமான பழங்கள்",
      heroTagline: "தீவே சொந்தமாக வளர்க்கும் அதன் மிகவும் குறிப்பிடத்தக்க பயிர்களில் சிலவற்றை நெருக்கமாகப் பார்ப்போம்.",
      sectionHeadings: ["இலங்கையின் பழங்கள்","பழங்களை அறிந்துகொள்ளுங்கள்"],
      sectionBodies: [
        "இலங்கையின் காலநிலை மற்ற இடங்களில் பொதுவாகக் காணப்படாத பரந்த அளவிலான பழங்களுக்கு ஏற்றது, அவற்றில் பல தேயிலை மற்றும் பிற தோட்ட பயிர்களுக்கு அருகிலேயே பயிரிடப்படுகின்றன. இங்கு வளர்க்கப்படும் ஒன்றை நெருக்கமாகப் பார்க்க கீழே ஒரு பழத்தைத் தேர்ந்தெடுக்கவும்.",
        "முழு விவரங்களைப் பார்க்க ஒரு பழத்தைத் தேர்ந்தெடுக்கவும்:",
      ],
      fruitNames: ["டிராகன் ஃப்ரூட்","அன்னாசி","வேரளு (சிலோன் ஆலிவ்)","பப்பாளி","கொய்யா","நட்சத்திரப் பழம்","இரம்புட்டான்"],
      fruitSectionHeadings: [
        ["டிராகன் ஃப்ரூட் செடி பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்"],
        ["அன்னாசி செடி பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்","அன்னாசி தேநீர் பொருட்கள்"],
        ["வேரளு மரம் பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்"],
        ["பப்பாளி மரம் பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்"],
        ["கொய்யா மரம் பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்"],
        ["நட்சத்திரப் பழ மரம் பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்"],
        ["இரம்புட்டான் மரம் பற்றி","பண்புகள்","பயன்கள் மற்றும் நன்மைகள்"],
      ],
      fruitSectionBodies: [
        [
          "டிராகன் ஃப்ரூட் செடி, அறிவியல் பூர்வமாக Hylocereus undatus எனப்படுகிறது, மேலும் பிடயா அல்லது ஸ்ட்ராபெரி பேர் என்றும் அழைக்கப்படுகிறது. இது மத்திய மற்றும் தென் அமெரிக்காவை பூர்வீகமாகக் கொண்ட ஏறும் கற்றாழை வகைச் செடியாகும், இப்போது இந்த தோட்டம் உட்பட உலகம் முழுவதும் வெப்பமான காலநிலைகளில் வளர்க்கப்படுகிறது. ஒரு தூணின் ஆதரவுடன் பயிரிடப்படும் இதன் மூன்று-பக்க, முள் கொண்ட, சதைப்பற்றுள்ள பச்சை தண்டுகள் 5 முதல் 10 மீட்டர் வரை வளரக்கூடியவை. இதன் பெரிய வெள்ளை மலர்கள் இரவில் மட்டுமே மலர்ந்து காலையில் மீண்டும் மூடிக்கொள்கின்றன, இதனால் இதற்கு 'இரவின் ராணி' என்ற செல்லப்பெயர் கிடைத்துள்ளது.",
          "செடியைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "டிராகன் ஃப்ரூட்டின் மதிப்பு அதன் அற்புதமான தோற்றத்தை தாண்டி விரிவடைகிறது:",
        ],
        [
          "அன்னாசி (Ananas comosus) Bromeliaceae குடும்பத்தைச் சேர்ந்த வெப்பமண்டல பழம் தரும் தாவரமாகும், தென் அமெரிக்காவை பூர்வீகமாகக் கொண்டது, இப்போது இந்த தோட்டம் உட்பட உலகம் முழுவதும் வெப்பமண்டல மற்றும் துணை வெப்பமண்டல பகுதிகளில் பரவலாக வளர்க்கப்படுகிறது. இந்த செடி முள் கொண்ட, வாள் வடிவ இலைகளின் ஒரு வட்டத்தை மைய தண்டைச் சுற்றி உருவாக்குகிறது, இது சிறப்பியல்பு பழத்தை உற்பத்தி செய்கிறது. இது சூடான, ஈரப்பதமான காலநிலைகளில், நன்கு வடிகட்டும் மண்ணில் செழிக்கிறது, மேலும் இதன் இனிப்பு, காரமான சுவைக்காக மதிக்கப்படுகிறது.",
          "செடியைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "அன்னாசியின் மதிப்பு அதன் இனிப்பு சதையை தாண்டி விரிவடைகிறது:",
          "தோட்டம் அன்னாசியையும் தனது தேநீர் வரம்பில் மதிப்புக்கூட்டப்பட்ட பொருளாகப் பயன்படுத்துகிறது, இயற்கை அன்னாசி சாரமும் சிறந்த சிலோன் தேயிலை இலைகளும் கொண்டு தயாரிக்கப்பட்ட ஒரு உயர்தர சுவை சேர்க்கப்பட்ட தேநீருடன் அதைக் கலக்கிறது.",
        ],
        [
          "வேரளு, அறிவியல் பூர்வமாக Elaeocarpus serratus எனப்படும், Elaeocarpaceae குடும்பத்தைச் சேர்ந்த நடுத்தர முதல் பெரிய அளவிலான பசுமையான மரமாகும், இந்திய துணைக்கண்டம் மற்றும் தென்கிழக்கு ஆசியாவை பூர்வீகமாகக் கொண்டது, இந்த தோட்டம் உட்பட. இது அதன் மென்மையான, ஆலிவ்-பச்சை நிற பழத்திற்கும், சிறிய வெள்ளை மணி வடிவ மலர்களுக்கும் பெயர் பெற்றது, வெப்பமண்டல காலநிலைகளில் செழிக்கிறது, இலங்கை வீட்டுத் தோட்டங்களிலும் தாழ்வான மழைக்காடுகளிலும் பொதுவாகக் காணப்படுகிறது.",
          "மரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "வேரளுவின் மதிப்பு அதன் புளிப்பான பழத்தை தாண்டி விரிவடைகிறது:",
        ],
        [
          "பப்பாளி மரம், அறிவியல் பூர்வமாக Carica papaya எனப்படும், Caricaceae குடும்பத்தைச் சேர்ந்த சிறிய, குறைவாக கிளைத்த மரமாகும், அமெரிக்காவை பூர்வீகமாகக் கொண்டது, ஆனால் இப்போது இந்த தோட்டம் உட்பட வெப்பமண்டல உலகம் முழுவதும் பயிரிடப்படுகிறது. இது இனிப்பான, முலாம்பழம் போன்ற பழத்திற்கும், செரிமானத்திற்கு உதவும் பப்பைன் நொதிக்கும் புகழ்பெற்றது. ஏற்ற காலநிலைகளில் பப்பாளி வேகமாக வளர்ந்து ஆண்டு முழுவதும் பழம் தருகிறது.",
          "மரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "பப்பாளியின் மதிப்பு அதன் இனிப்பு சதையை தாண்டி விரிவடைகிறது:",
        ],
        [
          "கொய்யா மரம், அறிவியல் பூர்வமாக Psidium guajava எனப்படும், Myrtaceae குடும்பத்தைச் சேர்ந்த சிறிய வெப்பமண்டல பசுமையான புதர் அல்லது மரமாகும், அமெரிக்காவை பூர்வீகமாகக் கொண்டது, ஆனால் இப்போது இந்த தோட்டம் உட்பட வெப்பமண்டல மற்றும் துணை வெப்பமண்டல பகுதிகளில் உலகம் முழுவதும் பயிரிடப்படுகிறது. அதன் கடினமான மரம் மற்றும் உரிக்கும் பட்டைக்கு புகழ்பெற்ற இது, குறிப்பாக வைட்டமின் C நிறைந்த ஊட்டச்சத்து நிலையமான ஒரு பழத்தையும், நூற்றாண்டுகளாக பாரம்பரிய மருத்துவத்தில் பயன்படுத்தப்படும் இலைகளையும் தருகிறது.",
          "மரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "கொய்யாவின் மதிப்பு அதன் நறுமணமிக்க பழத்தை தாண்டி விரிவடைகிறது:",
        ],
        [
          "நட்சத்திரப் பழம், அறிவியல் பூர்வமாக Averrhoa carambola எனப்படும், வெப்பமண்டல தென்கிழக்கு ஆசியாவை பூர்வீகமாகக் கொண்ட மரமாகும், இப்போது இந்த தோட்டத்திலும் வளர்க்கப்படுகிறது. குறுக்காக வெட்டும்போது சரியான நட்சத்திர வடிவத்தை உருவாக்கும் அதன் தனித்துவமான விளிம்புகளால் இது பெயரிடப்பட்டுள்ளது. தோல் உட்பட முழு பழமும் உண்ணக்கூடியது, புளிப்பு முதல் இனிப்பு வரையிலான சுவையுடன் மொறுமொறுப்பான அமைப்பை வழங்குகிறது.",
          "மரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "நட்சத்திரப் பழத்தின் மதிப்பு அதன் தனித்துவமான வடிவத்தை தாண்டி விரிவடைகிறது:",
        ],
        [
          "இரம்புட்டான், அறிவியல் பூர்வமாக Nephelium lappaceum எனப்படும், Sapindaceae குடும்பத்தைச் சேர்ந்த நடுத்தர அளவிலான வெப்பமண்டல மரமாகும். தென்கிழக்கு ஆசியாவை பூர்வீகமாகக் கொண்ட இது, இப்போது இந்த தோட்டத்திலும் வளர்க்கப்படுகிறது. லிச்சி, லாங்கன், புலாசன், மாமன்சில்லோ உள்ளிட்ட பல உண்ணக்கூடிய வெப்பமண்டல பழங்களுடன் இது நெருங்கிய தொடர்புடையது. 'இரம்புட்டான்' என்ற பெயர் 'முடி' என்று பொருள்படும் 'rambut' என்ற மலாய்-இந்தோனேசிய வார்த்தையிலிருந்து வந்தது. பழத்தை மூடியிருக்கும் முடி போன்ற முட்களே இந்தப் பெயருக்குக் காரணம். நன்கு பரவலான மழைப்பொழிவு கொண்ட வெப்பமான, ஈரப்பதமான காலநிலையில் இந்த மரம் நன்கு வளரும்.",
          "மரத்தைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
          "இரம்புட்டானின் மதிப்பு அதன் கண்கவர் முடி போன்ற தோலைத் தாண்டி விரிவடைகிறது:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["வளர்ச்சி முறை","தண்டுகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","மருத்துவ பண்புகள்","சூழலியல் முக்கியத்துவம்"],
        ],
        [
          [],
          ["உயரம்","இலைகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","மருத்துவ பண்புகள்","சூழலியல் முக்கியத்துவம்"],
          ["அன்னாசி சுவை சேர்க்கப்பட்ட தேநீர்"],
        ],
        [
          [],
          ["உயரம்","இலைகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","மருத்துவம் & முடி பராமரிப்பு","சூழலியல் முக்கியத்துவம்"],
        ],
        [
          [],
          ["உயரம்","இலைகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","மருத்துவ பண்புகள்","சூழலியல் முக்கியத்துவம்"],
        ],
        [
          [],
          ["உயரம்","இலைகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","மருத்துவ பண்புகள்","சூழலியல் முக்கியத்துவம்"],
        ],
        [
          [],
          ["உயரம்","இலைகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","ஆரோக்கிய நன்மைகள்","சூழலியல் முக்கியத்துவம்"],
        ],
        [
          [],
          ["உயரம்","இலைகள்","மலர்கள்","பழம்","வாழ்விடம்"],
          ["சமையல் பயன்கள்","மருத்துவ பண்புகள்","சூழலியல் முக்கியத்துவம்"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["ஆதரவுடன் 5 முதல் 10 மீட்டர் வரை வளரக்கூடிய ஏறும் அல்லது படரும் கற்றாழை வகைச் செடி.","விளிம்புகளில் சிறிய முட்கள் கொண்ட மூன்று-பக்க, பச்சை, சதைப்பற்றுள்ள தண்டுகள்.","30 சென்டிமீட்டர் வரை நீளமுள்ள பெரிய, வெள்ளை, நறுமணமுள்ள, இரவில் மலரும் மலர்கள்.","பிரகாசமான இளஞ்சிவப்பு அல்லது சிவப்பு தோலுடனும், சிறிய கருப்பு விதைகள் நிறைந்த வெள்ளை அல்லது சிவப்பு சதையுடனும் கூடிய நீள்வட்ட அல்லது பேரிக்காய் வடிவ பழம்.","வெப்பமண்டல மற்றும் துணை வெப்பமண்டல காலநிலைகள். நன்கு வடிகட்டும் மணல் அல்லது களிமண் மண்ணையும் முழு சூரிய ஒளியையும் விரும்புகிறது."],
          ["புதியதாக உண்ணப்படுகிறது, பழ சாலட், ஸ்மூத்திகள், இனிப்புகளில் சேர்க்கப்படுகிறது, அல்லது சாறுகள் மற்றும் ஜாம்களாக மாற்றப்படுகிறது. இதன் மென்மையான இனிப்பு சுவையும் மொறுமொறுப்பான அமைப்பும் இதை புத்துணர்ச்சியூட்டும் வெப்பமண்டல உணவாக்குகிறது.","ஆக்ஸிஜனேற்ற எதிர்ப்பான்கள், வைட்டமின் C, மற்றும் நார்ச்சத்து நிறைந்த டிராகன் ஃப்ரூட், நோய் எதிர்ப்பு சக்தி, செரிமானம், மற்றும் தோல் ஆரோக்கியத்திற்கு உதவுகிறது. இதன் விதைகளில் இதய ஆரோக்கியத்திற்கு நல்ல கொழுப்பு அமிலங்கள் உள்ளன.","இதன் மலர்கள் வௌவால்கள் மற்றும் அந்துப்பூச்சிகள் போன்ற இரவு நேர மகரந்தச் சேர்க்கையாளர்களுக்கு தேன் அளிக்கின்றன, மேலும் இதன் வறட்சி தாங்கும் திறன் வறண்ட பகுதிகளில் நிலையான விவசாயத்திற்கு உதவுகிறது."],
        ],
        [
          [],
          ["1 முதல் 1.5 மீட்டர் வரை உயரமுள்ளது.","முள் விளிம்புகளுடன் நீளமான, வாள் வடிவ, கடினமான இலைகள், அடர்த்தியான வட்டமாக அமைகின்றன.","பின்னர் ஒன்றிணைந்து பழமாக மாறும் ஒரு சுருள் வடிவ கொத்தில் அமைந்த சிறிய ஊதா அல்லது சிவப்பு நிற மலர்கள்.","ஒன்றிணைந்த பெர்ரிகளால் ஆன, முதிர்ந்தவுடன் தங்க-மஞ்சள் நிறமான, முள் இலைகளின் கொத்தால் முடிசூட்டப்பட்ட ஒரு கூட்டு பழம்.","முழு சூரிய ஒளியும் நன்கு வடிகட்டும் மணல் அல்லது களிமண் மண்ணும் கொண்ட வெப்பமண்டல மற்றும் துணை வெப்பமண்டல காலநிலைகள்."],
          ["புதியதாக உண்ணப்படுகிறது, சாறு பிழியப்படுகிறது, அல்லது உணவுகள், இனிப்புகள், மற்றும் பானங்களில் பயன்படுத்தப்படுகிறது. ஜாம், மிட்டாய், மற்றும் பீட்சா அல்லது சாலட் மேலோட்டமாகவும் பொதுவாகப் பயன்படுத்தப்படுகிறது.","வைட்டமின் C, மாங்கனீஸ், மற்றும் புரோமிலைன் நொதி நிறைந்த அன்னாசி, செரிமானத்திற்கு உதவுகிறது, நோய் எதிர்ப்பு சக்தியை அதிகரிக்கிறது, மற்றும் அழற்சியைக் குறைக்க உதவுகிறது.","இதன் சாகுபடி மண் பாதுகாப்பு மற்றும் வேளாண்-வனவியல் அமைப்புகளை ஆதரிக்கிறது. செடியின் அடர்த்தியான இலைகள் மண் அரிப்பைத் தடுக்க உதவுகின்றன, மேலும் இதன் துணை பொருட்கள் கால்நடை தீவனம் மற்றும் உரமாக்குதலுக்குப் பயன்படுத்தப்படலாம்.","முதிர்ந்த அன்னாசியின் இனிப்புத்தன்மையை சிலோன் கருப்பு தேயிலையின் மென்மையான வளத்துடன் இணைக்கும் ஒரு வெப்பமண்டல தேநீர் இது. பழச்சுவைக்கும் தேநீர் அரவணைப்புக்கும் இடையே சமநிலையை வழங்குகிறது, சூடாகவோ அல்லது குளிர்ச்சியாகவோ சுவைக்கலாம்."],
        ],
        [
          [],
          ["பொதுவாக 15 முதல் 20 மீட்டர் வரை உயரமுள்ளது.","பல்-விளிம்பு, அடர் பச்சை நிற இலைகள், சில உதிர்வதற்கு முன் பிரகாசமான சிவப்பு நிறமாக மாறும்.","மென்மையான தொகுதிகளில் தொங்கும் சிறிய, வெள்ளை, மணி வடிவ மலர்கள்.","மென்மையான, நீள்வட்ட, ஆலிவ்-பச்சை நிற பழம், புளிப்பு அல்லது கசப்பான சுவையும் கடினமான விதையும் கொண்டது.","தாழ்வான மழைக்காடுகள், பசுமையான காடுகள், மற்றும் வீட்டுத் தோட்டங்கள். நன்கு வடிகட்டும் மண்ணை விரும்புகிறது."],
          ["பச்சையாக உண்ணப்படுவது, கறிகளில் சமைக்கப்படுவது, அல்லது புகழ்பெற்ற இலங்கை 'வேரளு அச்சாறு' தயாரிக்க ஊறுகாய் இடப்படுவது பிரபலமானது. வைட்டமின் C மற்றும் ஆக்ஸிஜனேற்ற எதிர்ப்பான்கள் நிறைந்தது.","வேரளு இலைகள் மென்மையான, பளபளப்பான முடிக்கான பாரம்பரிய இயற்கை முடி சிகிச்சையாகும். மரத்தின் பல்வேறு பாகங்கள் செரிமான ஆரோக்கியத்திற்கும் அழற்சி எதிர்ப்பு பண்புகளுக்கும் பயன்படுத்தப்படுகின்றன.","இந்த மரம் உள்ளூர் பல்லுயிர் பெருக்கத்தை ஆதரிக்கிறது, பழம் உண்ணும் பறவைகளுக்கும் பூச்சிகளுக்கும் உணவை வழங்குகிறது, மேலும் வெப்பமண்டல வன சுற்றுச்சூழல் அமைப்பின் இன்றியமையாத பகுதியாகும்."],
        ],
        [
          [],
          ["5 முதல் 10 மீட்டர் வரை உயரமுள்ளது.","பெரிய, ஆழமாக பிளவுபட்ட இலைகள், தண்டின் உச்சியில் சுருள் வடிவில் அமைந்துள்ளன.","சதைப்பற்றுள்ள, மெழுகு போன்ற, சற்று நறுமணமுள்ள மலர்கள். ஆண், பெண், அல்லது இருபால் ஆகியவற்றில் ஏதேனும் ஒன்றாக இருக்கலாம்.","மென்மையான ஆரஞ்சு அல்லது மஞ்சள் நிற சதையும், கருப்பு விதைகள் நிறைந்த மைய குழியும் கொண்ட ஒரு பெரிய பெர்ரி பழம்.","வெப்பமண்டல மற்றும் துணை வெப்பமண்டல பகுதிகள். நன்கு வடிகட்டும் மண்ணும் முழு சூரிய ஒளியும் தேவை."],
          ["முதிர்ந்த பப்பாளி புதியதாக அல்லது சாலட்களில் உண்ணப்படுகிறது, பச்சை பப்பாளி காயாக சமைக்கப்படுகிறது. விதைகள் காரமான சுவையுடன் உண்ணக்கூடியவை, மேலும் பப்பைன் நொதி இறைச்சியை மென்மையாக்க பயன்படுத்தப்படுகிறது.","வைட்டமின் C மற்றும் A நிறைந்த பப்பாளியின் பப்பைன் செரிமானத்திற்கு உதவுகிறது. சில கலாச்சாரங்களில் இலை சாறு டெங்கு காய்ச்சல் மற்றும் தோல் நோய்களுக்கு சிகிச்சையளிக்க பயன்படுத்தப்படுகிறது.","இந்த மரம் வெப்பமண்டல சுற்றுச்சூழல் அமைப்புகளில் பல்வேறு பறவைகள், பழம் தின்னும் வௌவால்கள், மற்றும் பூச்சிகளுக்கு வேகமாக வளரும் விதானத்தையும் உணவு ஆதாரத்தையும் வழங்குகிறது."],
        ],
        [
          [],
          ["பொதுவாக 3 முதல் 10 மீட்டர் வரை உயரமுள்ளது.","எதிரெதிர், எளிய, நீள்வட்டம் முதல் முட்டை வடிவ இலைகள், 5 முதல் 15 செ.மீ நீளம், தெளிவான நரம்புகளுடன்.","வெள்ளை, தனித்தனியாக அல்லது கொத்துகளாக, நான்கு அல்லது ஐந்து இதழ்களும் ஏராளமான மகரந்தத்தூள் தண்டுகளும் கொண்டவை.","உண்ணக்கூடிய தோலுடனும், வெள்ளை அல்லது இளஞ்சிவப்பு சதையுடனும், பல சிறிய விதைகளுடனும் கூடிய வட்டமான அல்லது பேரிக்காய் வடிவ பெர்ரி பழம்.","வெப்பமண்டல முதல் துணை வெப்பமண்டல காலநிலைகள். நன்கு வடிகட்டும் மண்ணில் செழிக்கும், ஆனால் பல்வேறு நிலைமைகளுக்கு ஏற்றவாறு மாற்றியமைந்துகொள்ளும்."],
          ["புதியதாக உண்ணப்படுகிறது அல்லது ஜாம், ஜெல்லி, சாறுகள், மற்றும் பேஸ்ட்டுகளாக பதப்படுத்தப்படுகிறது. பழம் வைட்டமின் C மற்றும் பெக்டின் ஆகியவற்றால் விதிவிலக்காக நிறைந்துள்ளது.","கொய்யா இலைகள் வயிற்றுப்போக்கு மற்றும் செரிமான பிரச்சினைகளுக்கு சிகிச்சையளிக்க தேநீராக காய்ச்சப்படுகின்றன. பட்டையும் பழமும் நுண்ணுயிர் எதிர்ப்பு மற்றும் ஆக்ஸிஜனேற்ற எதிர்ப்பு பண்புகளையும் கொண்டுள்ளன.","கொய்யா மரங்கள் பல்வேறு பறவைகள் மற்றும் பாலூட்டிகளுக்கு உணவை வழங்குகின்றன, இது விதை பரவலுக்கு உதவுகிறது, மேலும் சீரழிந்த நிலங்களில் முன்னோடி இனங்களாக செயல்படக்கூடிய அளவுக்கு வலுவானவை."],
        ],
        [
          [],
          ["5 முதல் 12 மீட்டர் வரை உயரமுள்ளது.","கூட்டு இலைகள், 15 முதல் 30 செ.மீ நீளம், உணர்திறன் மிக்க சிற்றிலைகளுடன்.","கொத்துகளாக தாங்கப்படும் சிறிய, மணி வடிவ, இளஞ்சிவப்பு முதல் மங்கிய ஊதா நிற மலர்கள்.","முதிர்ந்தவுடன் மஞ்சளாக மாறும், 5 முதல் 15 செ.மீ நீளமுள்ள சதைப்பற்றுள்ள, நட்சத்திர வடிவ கனி.","வெப்பமண்டல மற்றும் துணை வெப்பமண்டல பகுதிகள். நன்கு வடிகட்டும் மண்ணிலும் முழு சூரிய ஒளியிலும் செழிக்கும்."],
          ["பொதுவாக புதியதாக உண்ணப்படுகிறது, பழ சாலட்களில் பயன்படுத்தப்படுகிறது, அல்லது அலங்காரமாக பயன்படுத்தப்படுகிறது. சாறாகவும், ஜாமாகவும், அல்லது சுவையான ஆசிய உணவுகளில் சமைக்கவும் பயன்படுகிறது.","வைட்டமின் C, பொட்டாசியம், மற்றும் ஆக்ஸிஜனேற்ற எதிர்ப்பான்கள் நிறைந்தது. நோய் எதிர்ப்பு அமைப்பை ஆதரிக்கிறது மற்றும் அழற்சி எதிர்ப்பு பண்புகளைக் கொண்டுள்ளது.","இந்த மரம் பல்வேறு வெப்பமண்டல பறவைகளுக்கும் நன்மை பயக்கும் பூச்சிகளுக்கும் உணவையும் வாழ்விடத்தையும் வழங்குகிறது, இது உள்ளூர் பல்லுயிர் பெருக்கத்திற்கு பங்களிக்கிறது."],
        ],
        [
          [],
          ["12 முதல் 20 மீட்டர் வரை உயரமுள்ளது.","பசுமைமாறா, மாற்றடுக்கு இலைகள், 10 முதல் 30 செ.மீ நீளம், 3 முதல் 11 சிற்றிலைகளுடன்.","2.5 முதல் 5 மி.மீ அளவுள்ள சிறிய, இதழ்கள் இல்லாத, வட்டு வடிவ மலர்கள். கிளை நுனிகளில் நிமிர்ந்த கொத்துகளாகத் தோன்றும்.","3 முதல் 6 செ.மீ நீளமுள்ள, உருண்டை முதல் நீள்வட்ட வடிவ, ஒற்றை விதை கொண்ட கனி. அதன் சிவப்பு நிற (அரிதாக ஆரஞ்சு அல்லது மஞ்சள்) தோல் மென்மையான, சதைப்பற்றுள்ள முட்களால் மூடப்பட்டிருக்கும்.","அதிக ஈரப்பதமும் கணிசமான மழைப்பொழிவும் கொண்ட வெப்பமண்டல தாழ்நிலங்கள். வளமான, ஆழமான, நன்கு வடிகட்டும் மண்ணில் செழிக்கும்."],
          ["இனிப்பான, சாறு நிறைந்த சதைப்பகுதி பெரும்பாலும் புதியதாக உண்ணப்படுகிறது. ஜாம், ஜெல்லி தயாரிக்கவும், பாகில் இட்டு டின்களில் அடைக்கவும் பயன்படுகிறது. விதைகள் கசப்பானவை என்றாலும், சில கலாச்சாரங்களில் அவை வறுத்து உண்ணப்படுகின்றன.","இலைகள், மரப்பட்டை மற்றும் பழத்தின் தோல் ஆகியவை காய்ச்சல், வயிற்றுப்போக்கு சிகிச்சைக்கும் சரும ஆரோக்கியத்தைப் பேணவும் பாரம்பரிய மருத்துவத்தில் பயன்படுத்தப்பட்டுள்ளன.","இரம்புட்டான் மரங்கள் பல்வேறு பறவைகளுக்கும் பூச்சிகளுக்கும் உணவளித்து உள்ளூர் பல்லுயிர் பெருக்கத்திற்கு பங்களிக்கின்றன. தென்கிழக்கு ஆசியாவின் வேளாண் காடு வளர்ப்பு முறைகளிலும் அவை முக்கியமானவை."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["இயற்கையாக சுவை சேர்க்கப்பட்டது | மென்மையானது & புத்துணர்ச்சியானது | உயர்தர தரம்"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15 நிமிடங்கள்",
    },
    "tea-factory": {
      name: "தேயிலை தொழிற்சாலை",
      heroTagline: "தோட்டத்தின் சொந்த முதன்மை தொழிற்சாலை கட்டிடம்.",
      sectionHeadings: ["தேயிலை தொழிற்சாலை"],
      sectionBodies: ["பறிக்கப்பட்ட இலை எடைபோடுதல் முதல் பொதிசெய்தல் வரை முடிக்கப்பட்ட தேயிலையாக மாற்றப்படும் இடம் முதன்மை தொழிற்சாலை கட்டிடமாகும். இயங்கும் தொழிற்சாலை தளத்தையும் ஒவ்வொரு கட்டத்திலும் பயன்படுத்தப்படும் உபகரணங்களையும் இந்த நிறுத்தம் மேலோட்டமாக விளக்குகிறது. அதாவது எடைபோடுதல், வாடுதல், உருட்டுதல், நொதித்தல் (ஆக்சிஜனேற்றம்), உலர்த்துதல், தேயிலை பிரித்தல் (தரப்படுத்தல்), மற்றும் இறுதி பொதிசெய்தல், அந்த வரிசையில். இயங்கும் தேயிலை தொழிற்சாலை ஒரு கூரையின் கீழ் எடைபோடுதல் முதல் பொதிசெய்தல் வரையிலான முழு வரிசையையும் இயக்குகிறது, தினசரி இலை வரவுக்கு நெருக்கமாக நேரம் ஒத்திசைக்கப்படுகிறது. அன்றைய அறுவடையை பதிவு செய்ய வரும் இலை முதலில் எடைபோடப்படுகிறது. ஆலை தளத்தை பார்வையிடும் விருந்தினர்கள் சுகாதார தரநிலைகளுக்கு இணங்க தலைமுடி வலை, முகக்கவசம், மற்றும் பாதுகாப்பு காலணிகள் அணிய வேண்டும் என்று கேட்டுக்கொள்ளப்படுகிறார்கள்."],
      duration: "10-15 நிமிடங்கள்",
    },
    "handmade-factory": {
      name: "கைவினை தேயிலை தொழிற்சாலை",
      heroTagline: "தோட்டத்தின் சொந்த கையால் செய்யப்படும் தேயிலை தொழிற்சாலையிலிருந்து ஒரு தட்டு அடுக்கு.",
      sectionHeadings: [
        "கைவினை தேயிலை தொழிற்சாலை",
        "வாடவைத்தலும் உருட்டுதலும்",
        "பச்சை தேயிலை, உலர்த்துதல் மற்றும் கட்டிடம்",
        "கைவினை தேயிலையை வேறுபடுத்துவது என்ன",
      ],
      sectionBodies: [
        "இயந்திரமயமாக்கப்பட்ட உற்பத்திக்கு கூடுதலாக, சில தேயிலைகள் ஒவ்வொரு கட்டத்திலும் இயந்திரமின்றி முழுவதுமாக கையால் செயலாக்கப்படுகின்றன. தோட்டத்தின் பெரும்பாலான கைவினை சிறப்பு தரங்கள், அதாவது Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow, கையால் கட்டப்பட்ட Blooming Tea, மற்றும் தாமரை தேநீர் போன்ற மலர் கலந்த கலவைகள், முதன்மை கருப்பு தேயிலை தொழிற்சாலைக்கு பதிலாக இங்கேயே நிறைவு செய்யப்படுகின்றன. (Vita Glow, Golden Tip மற்றும் Silver Tip இன் ஊதா நிற தளிரிலிருந்து அல்லாமல், பச்சை நிற தளிரின் மொட்டிலிருந்து தயாரிக்கப்படுகிறது.)",
        "இங்கு வாடவைத்தல் இயற்கையாக நடைபெறுகிறது, ஒரு சிறிய தொட்டியில், ஈரப்பதமானியால் கண்காணிக்கப்படுகிறது, முதன்மை தொழிற்சாலையின் காற்று அடிக்கும் மின்விசிறிகள் இல்லாமல். உருட்டுவதற்கு முன் ஈரப்பதம் சுமார் 50% ஆக குறைக்கப்படுகிறது. பின்னர் இலை ஒரு தட்டில் கையால் உருட்டப்படுகிறது, கடிகாரத்தை விட உணர்வின் அடிப்படையில் தீர்மானிக்கப்படுகிறது. பெரிய மொத்த ஆர்டர்களுக்கு, சிறிய இயந்திர உருளைகள் அதே நோக்கத்திற்காக பயன்படுத்தப்படுகின்றன, ஏனெனில் கையால் உருட்டுவது மட்டும் அளவுக்கு ஈடுகொடுக்க முடியாது.",
        "ஒரு தனி பச்சை தேயிலை இயந்திரம், அதாவது இலையை ஆவியில் வேகவைத்து அழுத்தும் இயந்திரம், அந்த தரத்தை தனியாக கையாளுகிறது, ஆனால் இது தற்போது சிறிய பழுதுபார்ப்புக்காக செயலிழந்துள்ளது. ஆவியில் வேகவைத்த பிறகு, இலை வெளியே வைக்கப்பட்டு மேற்பரப்பு ஈரப்பதத்தை இழக்கிறது. பின்னர் அதன் நிறம், வலிமை, மணம், சுவையை வெளிக்கொணர நீட்டி கையால் உருட்டப்பட்டு, இறுதியாக உலர்த்தியின் வழியாக செல்கிறது. உலர்த்தும் நேரம் ஒவ்வொரு சிறு உற்பத்தியாளருக்கும் வேறுபடும். கட்டிடத்தின் சிறிய அடுப்பு தேயிலை அடிப்படையிலான பிஸ்கட் போன்ற தின்பண்டங்களை சுடவும் பயன்படுகிறது. உருட்டியபின் செய்யப்படும் உலர்த்துதல் இங்கு இரண்டு தனி உலர்த்திகளில் நடைபெறுகிறது: ஒன்று பாரம்பரிய விறகு எரிபொருள் மூலம், மற்றொன்று மின்சாரம் மூலம். ஒவ்வொன்றிலும் 34 தட்டுகள் கொள்ளும், இரண்டும் ஏலக்காய், கிராம்பு, இஞ்சி போன்ற பிற சிறு-அளவு தயாரிப்புகளுக்கும் பயன்படுத்தப்படுகின்றன.",
        "கைவினை தேயிலையை தொழிற்சாலை வரிசை உற்பத்தியிலிருந்து வேறுபடுத்துவது என்ன என்பதை இந்த நிறுத்தம் விளக்குகிறது. கையால் உருட்டுதலும் கையால் செயலாக்கமும் சிறிய தொகுதிகளை உருவாக்குகின்றன, இலைகளுக்கிடையே அதிக மாறுபாட்டுடன், அவற்றின் தனித்துவமான தன்மைக்காக பெரும்பாலும் மதிக்கப்படுகின்றன. கைவினை தேயிலைகள் இரண்டு பரந்த வகைகளாக பிரிக்கப்படுகின்றன. முதல் வகை கருப்பு தேயிலை பாணியில் நொதிக்கப்பட்டவை, கருப்பு நிறத்தால் அடையாளம் காணக்கூடியவை, இதில் Purple Teaவும் அடங்கும், அதன் அசாதாரண மூல தளிர் இருந்தபோதிலும். இரண்டாவது வகை White Tea போன்ற, நொதித்தலை முழுவதுமாக தவிர்த்து நேரடியாக உலர்த்தலுக்கு செல்லும் நொதிக்கப்படாதவை.",
      ],
      duration: "10 நிமிடங்கள்",
    },
    "tea-center": {
      name: "தேயிலை மையம்",
      heroTagline: "தோட்டத்தின் சொந்த தேநீர் சுவைப்பு கவுன்ட்டரில் தேநீர் சுவைக்கும் பார்வையாளர்கள்.",
      sectionHeadings: [
        "தேயிலை மையம்",
        "தேநீர் தயாரிப்பும் சுவை பரிசோதனையும்",
        "அன்றாடத் தரங்களும் சூப்பர்மார்க்கெட் தேநீரும்",
        "சிறந்த தரங்களும் ஏற்றுமதி சந்தைகளும்",
        "மூலிகை மற்றும் மசாலா கலவைகள்",
      ],
      sectionBodies: [
        "சுற்றுலா தேயிலை மையத்தில் முடிவடைகிறது. இங்கு ஒரு சுவை பரிசோதனை குழு ஒவ்வொரு தொகுதியையும் சோதிக்கிறது, இங்கு மட்டும் அல்ல, தேயிலை முதன்மை தொழிற்சாலையிலிருந்து உள்ளூர் சந்தைக்கு செல்லும் போதும் அல்லது பேக்கிங்கிற்கு வரும் போதும், அதிக நொதித்தல், குறைந்த நொதித்தல், அல்லது கருகுதல் போன்ற குறைபாடுகளுக்காக. விற்பனைக்கு முன் தோல்வியடையும் எதையும் நிராகரித்து, எதிர்கால உற்பத்திக்கு உதவும் வகையில் சிறிய பிரச்சினைகளை கூட குறிப்பிடுகிறது. கைவினை தொழிற்சாலையின் மேலும் இரண்டு சிறு-தொகுதி சிறப்பு பொருட்கள் இங்கு காட்சிக்கு வைக்கப்பட்டுள்ளன: Flower Chakra மற்றும் Tea Coin.",
        "இதுபோன்ற கைவினை தேயிலைகளை கொதிநிலைக்கு பதிலாக சுமார் 80°C சூடான நீரைப் பயன்படுத்தி மூன்று முறை வரை மீண்டும் ஊற வைக்கலாம். ஒவ்வொரு முறையும் புதிய சூடான நீருடன் சுமார் 2, 5, மற்றும் 8 நிமிடங்கள் ஆகும். சாதாரண கருப்பு தேயிலை கொதிநிலையில் ஒரே முறை மட்டும் தயாரிக்கப்படுகிறது. சுவை பரிசோதனை மது சுவை பரிசோதனையை ஒத்த ஒரு முறையை பின்பற்றுகிறது. முதலில் முகர்ந்து பார்த்தல், பின்னர் நாக்கின் பக்கவாட்டு சுவை மொட்டுகள் வழியாக தேயிலையை இழுக்க காற்றை உறிஞ்சி சுருட்டுதல். குழு ஒரு நாளைக்கு 50 தேயிலைகள் வரை சுவைக்கும் போது விழுங்குவதற்கு பதிலாக துப்புகிறது, எனினும் பார்வையாளர்கள் தாங்கள் சுவைப்பதை உண்மையில் குடிக்க வரவேற்கப்படுகிறார்கள். சரியாக தயாரிக்கப்பட்ட கருப்பு தேயிலைக்கு மூடப்பட்ட நிலையில் சுமார் 2.5 முதல் 3 நிமிடங்கள் ஊற வைக்க வேண்டும், விரைவான ஒரு தோய்த்தல் போதாது.",
        "BOPF மற்றும் BOPF Special ஆகியவை பெரும்பாலான இலங்கையர்கள் அன்றாடம் குடிக்கும் தரங்கள். Dust மற்றும் Dust 1, மிகக் குறைந்த தரங்கள், ஒருபோதும் ஏற்றுமதி சந்தைகளுக்கு அனுப்பப்படுவதில்லை, மேலும் பொதுவாக நிறமூட்டி சேர்க்கப்பட்டு மலிவான சூப்பர்மார்க்கெட் தேநீர் பைகளில் முடிவடைகின்றன. அதனால்தான் சரியாக ஊறவைத்த பிறகு அல்ல, அமிழ்த்தியவுடனேயே நிறம் தோன்றுகிறது. சூப்பர்மார்க்கெட்டுகளில் விற்பனையாகும் பெரும்பாலானவை வேறு இடங்களிலிருந்து வாங்கப்பட்ட மலிவான தேயிலையுடன் கலக்கப்படுகின்றன, தோட்டத்தின் சொந்த கலக்கப்படாத, ஒரே மூலத்தேயிலைகளிலிருந்து வேறுபட்டது.",
        "மிகச் சிறந்த தரங்கள், அதாவது FF Extra Special, FF Special, FBOP, அறுவடையில் சுமார் 1% மட்டுமே, தளிரின் மிக முதிராத பகுதியிலிருந்து கிடைக்கின்றன, 100 கிராமுக்கு சுமார் $25 விற்கப்படுகின்றன. OPA மற்றும் OP போன்ற பெரிய தரங்கள் 200 கிராமுக்கு $5-6 வரை விற்கப்படுகின்றன. சிறந்த தரங்களில் காணப்படும் வெள்ளை நுனித் துகள்கள் கூடுதல் இனிப்பைச் சேர்க்கின்றன, பெரும்பாலும் ஐரோப்பிய வாங்குபவர்களுக்கு செல்கின்றன, அரபு சந்தைகள் வலிமையான கோப்பையை விரும்புகின்றன.",
        "தேயிலை தவிர, தோட்டம் தனது சொந்த பச்சை மற்றும் கருப்பு தேயிலையை (சுமார் 90%) உள்ளூர் மூலிகைகளான (சுமார் 10%) கோதுகொலா, ஹீன்போவிட்டியா, மொரிங்கா ஆகியவற்றுடன் கலந்து, தனது சொந்த மசாலாக்களிலிருந்து Masala, இலவங்கப்பட்டை, மற்றும் இஞ்சி மசாலா தேநீர்களை தயாரிக்கிறது. Masala செய்முறையில் ஏழு இலங்கை மசாலாப் பொருட்கள் பயன்படுத்தப்படுகின்றன. அவற்றில் ஏலக்காய், இலவங்கப்பட்டை, இஞ்சி, மிளகு ஆகியவை பெயரிடப்பட்டுள்ளன, மீதமுள்ளவை ரகசியமாக வைக்கப்பட்டுள்ளன. பால் தேநீருக்கு Masala அல்லது BOP தேநீர் பரிந்துரைக்கப்படுகிறது.",
      ],
      duration: "10-15 நிமிடங்கள்",
    },
    "coconut-field": {
      name: "தென்னை வயல்",
      heroTagline: "'உயிர் மரம்', கடலோர ராட்சதன், இதில் எதுவும் வீணாவதில்லை.",
      sectionHeadings: ["தென்னை மரத்தைப் பற்றி", "பண்புகள்", "பயன்கள் மற்றும் நன்மைகள்", "தேங்காய் உபசாரம்"],
      sectionBodies: [
        "தென்னை மரம் (Cocos nucifera) Arecaceae குடும்பத்தைச் சேர்ந்த உயரமான பனை. இது உலகம் முழுவதும் வெப்பமண்டல கடலோரப் பகுதிகளில் பரவலாக பயிரிடப்படுகிறது. 'உயிர் மரம்' என அழைக்கப்படும் இதன் ஒவ்வொரு பகுதியும் பயனுள்ளதாக இருக்கிறது. சத்தான பழம் மற்றும் புத்துணர்ச்சியூட்டும் நீரிலிருந்து மரம், இலைகள், நார் வரை. இந்த மரம் மணல் நிறைந்த, நன்கு வடிகட்டும் மண்ணில் செழித்து வளர்கிறது, அதிக உப்புத்தன்மையையும் தாங்கக்கூடியது. இதனால் கடலோரங்களில் பொதுவானது.",
        "பனையைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
        "தென்னை பனையின் மதிப்பு பழத்தைத் தாண்டி விரிவடைகிறது:",
        "இந்த நிறுத்தம் இப்போது விவரிக்கப்பட்டதை நேரடியாக அனுபவிக்கும் வாய்ப்புடன் வருகிறது. பார்வையாளர்களுக்கு புதிய இளநீர் வழங்கப்படுகிறது, அப்போதே வெட்டப்பட்டு, மரத்திலிருந்து இன்னும் குளிர்ச்சியாக இருக்கும் நிலையிலேயே வைக்கோல் மூலம் நேரடியாக பருகப்படுகிறது.",
      ],
      itemHeadings: [
        [],
        ["உயரம்", "இலைகள்", "பூக்கள்", "பழம்", "வாழ்விடம்"],
        ["சமையல் பயன்பாடு", "மருத்துவ பண்புகள்", "சுற்றுச்சூழல் முக்கியத்துவம்"],
      ],
      itemBodies: [
        [],
        [
          "30 மீட்டர் வரை உயரம்.",
          "பெரிய, இறகு போன்ற ஓலைகள், 4 முதல் 6 மீட்டர் வரை நீளம்.",
          "கிளைத்த மஞ்சரிகளில் அமைந்த சிறிய, மஞ்சள் நிற பூக்கள்.",
          "நார்ச்சத்துள்ள தோலையும் வெள்ளை சதை மற்றும் தேங்காய் நீரை உள்ளடக்கிய கடினமான ஓட்டையும் கொண்ட ஒரு விதை கொண்ட பெரிய கனி (தேங்காய்).",
          "வெப்பமண்டல கடலோரப் பகுதிகள். முழு சூரிய ஒளியுடன் மணல், உப்பு மண்ணில் செழிக்கிறது.",
        ],
        [
          "தேங்காய் நீர் ஒரு புத்துணர்ச்சியூட்டும் பானமாகும், மேலும் வெள்ளை சதை (கொப்பரா) சமையல், பேக்கிங், மற்றும் எண்ணெய் பிரித்தெடுத்தலுக்குப் பயன்படுத்தப்படுகிறது. தேங்காய் பால் மற்றும் கிரீம் வெப்பமண்டல உணவு வகைகளில் இன்றியமையாதவை.",
          "தேங்காய் எண்ணெயில் நுண்ணுயிர் எதிர்ப்பு மற்றும் ஈரப்பதமூட்டும் பண்புகள் உள்ளன. தேங்காய் நீர் நீரேற்றமூட்டுவதுடன் எலக்ட்ரோலைட்டுகள் நிறைந்தது, சிறுநீரகம் மற்றும் இதய ஆரோக்கியத்திற்கு உதவுகிறது.",
          "தென்னை மரங்கள் கடலோர மண்ணை உறுதிப்படுத்தவும் அரிப்பைத் தடுக்கவும் உதவுகின்றன. அவை பல கடலோர உயிரினங்களுக்கு நிழலும் வாழ்விடமும் வழங்கி உள்ளூர் சுற்றுச்சூழல் அமைப்புகளுக்கு ஆதரவளிக்கின்றன.",
        ],
      ],
      duration: "5-10 நிமிடங்கள்",
    },
    introduction: {
      name: "இலங்கை தேயிலைக்கு அறிமுகம்",
      heroTagline: "தோட்டத்தில் உள்ள ஒரு பலகையில் காணப்படும் 'சிலோன் தேயிலை தரத்தின் சின்னம்' (Ceylon Tea Symbol of Quality).",
      sectionHeadings: [
        "சிலோன் தேயிலை: தரத்தின் சின்னம்",
        "காபியிலிருந்து தேயிலைக்கு",
        "ஒரு தொழிலின் பிறப்பு",
        "தாழ்நில சிலோன் தேயிலை",
        "ஒரு பாரம்பரிய வரவேற்பு",
      ],
      sectionBodies: [
        "'சிலோன்' என்ற பெயர் 1800களின் ஆரம்பத்தில் இருந்தே தேயிலையுடன் ஒத்ததாக இருந்து வருகிறது. இலங்கை தேயிலையின் வரலாறு இருநூறு ஆண்டுகளுக்கும் மேலாக, இலங்கையில் பிரிட்டிஷ் ஆட்சிக் காலத்திற்குச் செல்கிறது.",
        "இலங்கையில் பதிவு செய்யப்பட்ட முதல் தேயிலைச் செடி 1824 இல் வந்தது. அப்போது ஆங்கிலேயர்கள் சீனாவிலிருந்து ஒரு தேயிலைச் செடியைக் கொண்டு வந்து, பேராதனையின் அரச தாவரவியல் பூங்காவில் வணிகரீதியற்ற பயன்பாட்டுக்காக நட்டனர். 1839 இல் சோதனை நடவுக்காக அசாம் மற்றும் கல்கத்தாவிலிருந்து மேலும் தேயிலைப் பயிர்கள் கொண்டு வரப்பட்டன. ஆனால் இலங்கையில் தேயிலைத் தோட்டங்களின் உண்மையான தோற்றம் ஏற்பட்டது தீவின் ஒரே வெற்றிகரமான தொழிலான காபித் தொழில் அழிந்ததன் விளைவாகவே. 1869 இல் 'காபி துரு' எனும் புதிய தாவர நோய் இலங்கையின் செழிப்பான காபித் தோட்டங்களைத் தாக்கியது, அதனால் இலங்கையின் காபி தொழில் ஒரு தசாப்தத்திற்குள் முற்றிலும் அழிந்தது. இவ்வாறே இலங்கையில் தேயிலையின் பாரிய சாகுபடி தொடங்கியது.",
        "சிலோன் தேயிலையின் கதை 1867 இல் கண்டியில் லூல்கந்தூரா தோட்டத்தில் 19 ஏக்கர் நிலத்தில் தொடங்கியது. முன்னாள் ஸ்காட்லாந்து காபி தோட்ட நிர்வாகியான ஜேம்ஸ் டெய்லர் இதை ஒரு பல்வகைப்படுத்தல் சோதனையின் ஒரு பகுதியாக நட்டார். ஆண்டுகள் செல்ல செல்ல, அது இலங்கையின் ஏழு தேயிலை வளரும் பிராந்தியங்களாக வளர்ந்தது: கண்டி, ஊவா, ருஹுணா (தெற்கு), உடபுசெல்லாவா, நுவரெலியா, டிம்புலா, மற்றும் சபரகமுவா.",
        "உயர்நில தேயிலை (சுமார் 1,200 மீட்டருக்கு மேல், நுவரெலியா மற்றும் ஊவா போன்றவை) மென்மையானதாகவும் நறுமணமிக்கதாகவும் இருக்கும். தாழ்நில தேயிலை (சுமார் 600 மீட்டருக்குக் கீழ், இங்கு உற்பத்தி செய்யப்படுவது போல்) பொதுவாக அதிக வலிமையும் அடர் நிறமும் கொண்டது. இந்த தோட்டம் ஒரு தாழ்நில, அல்லது 'பஹத்தரட' உற்பத்தியாளர் ஆகும், குறிப்பாக ருஹுணா தேயிலை வளரும் பிராந்தியத்தில் அமைந்துள்ளது, மேல்நாடு ('உடரட') மற்றும் நடுநாடு ('மேதரட') ஆகியவற்றுடன் சிலோன் தேயிலையின் மூன்று புவியியல் வகைப்பாடுகளில் ஒன்றாகும்.",
        "விருந்தினர்கள் பாரம்பரியமாக 'ஆயுபோவன்' என்ற வார்த்தையால் வரவேற்கப்படுகிறார்கள், அதாவது 'நீடூழி வாழ்க' என்று பொருள்படும் சிங்கள வாழ்த்துச் சொல்லால். சில வேளைகளில் தோட்டத்தின் சொந்த தலைவர் அனுர அதுகோரளவே நேரடியாக இதைச் செய்கிறார்.",
      ],
      duration: "5-10 நிமிடங்கள்",
    },
    "jaggery-palm": {
      name: "கிதுள் வெல்லம்",
      heroTagline: "உயரமான மீன்-வால் பனையிலிருந்து இலங்கையின் பாரம்பரிய பாகு மற்றும் வெல்லம் வரை.",
      sectionHeadings: ["கிதுள் பனையைப் பற்றி", "பண்புகள்", "பயன்கள் மற்றும் நன்மைகள்"],
      sectionBodies: [
        "கிதுள் பனை (Caryota urens), அல்லது மீன்-வால் பனை, இலங்கை, இந்தியா, மற்றும் பிற வெப்பமண்டல ஆசிய நாடுகள் முழுவதும் காணப்படும் உயரமான, அழகிய பனை. இதன் பல்நோக்கு பயன்பாட்டிற்காக இது மதிக்கப்படுகிறது. மிகவும் குறிப்பிடத்தக்க விளைபொருள் அதன் பூக்கும் தண்டுகளிலிருந்து சேகரிக்கப்படும் இனிப்புச் சாறு. இது காய்ச்சப்பட்டு பாரம்பரிய கிதுள் பாகு மற்றும் வெல்லமாக மாற்றப்படுகிறது. இந்த மரம் அதன் வலிமையான, நார்ச்சத்துள்ள தண்டு மற்றும் அழகிய மீன்-வால் வடிவ இலைகளுக்காகவும் அறியப்படுகிறது.",
        "பனையைப் பற்றிய ஒரு சுருக்கமான பார்வை:",
        "கிதுள் பனையின் மதிப்பு அதன் பாகு மற்றும் வெல்லத்தைத் தாண்டி விரிவடைகிறது:",
      ],
      itemHeadings: [
        [],
        ["உயரம்", "இலைகள்", "பூக்கள்", "பழம்", "வாழ்விடம்"],
        ["சமையல் பயன்பாடு", "மருத்துவ பண்புகள்", "சுற்றுச்சூழல் முக்கியத்துவம்"],
      ],
      itemBodies: [
        [],
        [
          "12 முதல் 20 மீட்டர் வரை உயரம்.",
          "பெரிய, இரட்டைப் பட்டைவிரி இலைகள் மீன்-வால் வடிவ இலைத்துண்டுகளுடன், 3 முதல் 5 மீட்டர் வரை நீளம்.",
          "க்ரீம் நிற வெள்ளை பூக்கள் தண்டின் உச்சியிலிருந்து கீழ்நோக்கி தொங்கும் நீண்ட கொத்துகளாக உருவாகின்றன.",
          "சிறிய, வட்டமான பழம் அதன் மேற்பரப்பில் எரிச்சலூட்டும் படிகங்களுடன். உண்ணத் தகுதியற்றது.",
          "இலங்கை மற்றும் தென்னிந்தியாவின் வெப்பமண்டல மழைக்காடுகள், ஈரமான பள்ளத்தாக்குகள், மற்றும் நிழல் மலைச் சரிவுகள்.",
        ],
        [
          "இனிப்புச் சாறு காய்ச்சப்பட்டு பாரம்பரிய இலங்கை இனிப்பு பொருட்களான கிதுள் பாகு மற்றும் வெல்லம் தயாரிக்கப்படுகிறது. அதே சாறு புளிக்க வைக்கப்பட்டு கள்ளாகவோ அல்லது வடிகட்டி அரக்காகவோ மாற்றப்படலாம், மேலும் உள் கூழிலிருந்து சாகுவை ஒத்த மாவைப் பெறலாம்.",
          "கிதுள் பாகு இலங்கை பாரம்பரியத்தில் ஒரு இயற்கை ஆற்றல் ஊக்கியாகக் கருதப்படுகிறது, மேலும் ஆக்ஸிஜனேற்ற எதிர்ப்பு மற்றும் அழற்சி எதிர்ப்பு பண்புகளைக் கொண்டிருப்பதாக நம்பப்படுகிறது. இச்சாறு செரிமானத்திற்கு உதவவும் சோர்வைக் குறைக்கவும் பாரம்பரிய மருத்துவத்தில் பயன்படுத்தப்படுகிறது.",
          "கிதுள் பனை வெப்பமண்டல காடுகளில் வாழ்விடம் மற்றும் நிழலை வழங்குவதன் மூலம் பல்லுயிர் பெருக்கத்திற்கு உதவுகிறது. அதன் ஆழமான வேர்கள் மலைப்பாங்கான, ஈரமான பகுதிகளில் மண் அரிப்பைத் தடுக்க உதவுகின்றன மற்றும் நீர்நிலைப் பாதுகாப்பிற்கு பங்களிக்கின்றன.",
        ],
      ],
      duration: "5-10 நிமிடங்கள்",
    },
    pruning: {
      name: "கத்தரித்தல்",
      heroTagline: "தோட்டத்தின் சொந்த இரண்டு கத்தரிப்பு நிலைகளையும் குறிக்கும் அதன் சொந்த அறிவிப்புப் பலகைகள்.",
      sectionHeadings: ["கத்தரித்தல்"],
      sectionBodies: ["கத்தரிப்பதற்கு முன், உடனடியாக வெட்டுவதற்குப் பதிலாக, தோட்டம் வேண்டுமென்றே தேயிலைப் புதரை ஒரு காலத்திற்கு வளர விடுகிறது. இதனால் புதிய வளர்ச்சி முழுமையாக வர அனுமதித்து, புதர் ஊட்டச்சத்தை சேகரிக்க வைக்கிறது. அந்த சேகரிப்பு முழுமையானதும் மட்டுமே கத்தரித்தல் தொடங்குகிறது, புதரை தோராயமாக முழங்கால் உயரத்திற்கு வெட்டுகிறது. இடத்திலேயே உள்ள அறிவிப்புப் பலகைகள் இதை பெயரிடப்பட்ட இரண்டு நிலைகளாகக் காட்டுகின்றன. முதல் குறுக்கு வெட்டின் (பலமு ஹரஸ் கபும) போது புதர் சுமார் 9-12 அங்குலம் (22-30 செ.மீ.) அளவுக்கு வெட்டப்படுகிறது, இரண்டாவது குறுக்கு வெட்டின் (தேவன ஹரஸ் கபும) போது அது மீண்டும் சுமார் 16-18 அங்குலம் (40-45 செ.மீ.) அளவுக்கு வளர விடப்படுகிறது. நிலைமையைப் பொருட்படுத்தாமல் ஒரு நிலையான அட்டவணையில் கத்தரிப்பதற்குப் பதிலாக, முதலில் புதரை வளர விடுவது, வெட்டப்படுவதற்கு முன் ஊட்டச்சத்தை மேலே செலுத்த தாவரத்திற்கு நேரம் அளிக்கிறது."],
      duration: "5 நிமிடங்கள்",
    },
    polytunnel: {
      name: "பாலிடன்னல் மற்றும் பசுமை இல்லம்",
      heroTagline: "தோட்டத்தின் சொந்த பாலிடன்னல், ஏற்கனவே அதன் முதல் பயிர்களை வளர்த்து வருகிறது.",
      sectionHeadings: ["பாலிடன்னல் மற்றும் பசுமை இல்லம் பற்றி", "நீர்ப்பாசனமும் நீர் மேலாண்மையும்", "அறுவடை காலவரிசை", "உரம் மற்றும் நீர் கட்டுப்பாட்டு தலைமை", "மாலு மிரிஸ் (கேப்சிகம்)", "அமு மிரிஸ்", "நை மிரிஸ்", "கெடி கோவா (முட்டைக்கோஸ்)", "அது கோவா (சிவப்பு முட்டைக்கோஸ்)", "பொஞ்சி (பீன்ஸ்)", "ராபு (முள்ளங்கி)", "கேரட்", "லீக்ஸ்", "வெள்ளரி", "தக்காளி நாற்று"],
      sectionBodies: [
        "தற்போதுள்ள பசுமையக அறைக்கு கூடுதலாக, தோட்டம் தனது சொந்த பல்வேறு காய்கறிகளை வளர்ப்பதற்காக ஒரு பாலிடன்னலை கட்டி வருகிறது. இதில் ஸ்காட்ச் பொனட் மற்றும் பச்சை மிளகாய், கேப்சிகம், கெர்கின், தக்காளி, மணி மிளகாய், முட்டைக்கோஸ், முள்ளங்கி, பீன்ஸ், லீக்ஸ், கீரை வெங்காயம், மற்றும் கேரட் ஆகியவை அடங்கும். அது முடிந்தவுடன், வில்லா அல்லது கேபனாவில் தங்கும் விருந்தினர்கள் இங்கேயே வளர்க்கப்படும் காய்கறிகளை நேரடியாக பறித்துக்கொள்ள முடியும். பாலிடன்னலின் அரை-ஒளிபுகும் மேலோடு பசுமையக கண்ணாடி போலவே செயல்படுகிறது. இது வெப்பத்தை தக்கவைத்து ஒளியை உள்ளே அனுமதிக்கும் அதே வேளையில், கனமான பருவமழையையும் பொதுவான பூச்சிகளையும் தடுக்கிறது. இந்த நிலைமைகள் திறந்த வெளியில் நம்பகமாக வளர்க்க முடியாத காய்கறிகளையும் தோட்டம் வளர்க்க உதவுவதோடு, திறந்தவெளி பயிரிடலை விட வளர்ச்சிக் காலத்தை நீட்டிக்கவும் உதவுகிறது.",
        "ஒவ்வொரு பயிரும் அதன் சொந்த நீர்ப்பாசன முறையைப் பின்பற்றுகிறது, வளர்ச்சி நிலைக்கு ஏற்ப வேர் மட்ட சொட்டு நீர்ப்பாசனத்திற்கும் மேலிருந்து தெளிக்கும் நீராவிக்கும் இடையே மாறி மாறி. கேரட் மற்றும் முள்ளங்கி போன்ற பயிர்களுக்கு நீராவி முக்கியமாக முளைப்பதற்கும் குளிர்விப்பதற்கும் உதவுகிறது, அதே சமயம் தக்காளி போன்ற பயிர்களில் காய் பிடிக்கத் தொடங்கியதும் சொட்டு நீர்ப்பாசனம் முதன்மையான முறையாக மாறுகிறது. இந்த இரு முறைகளும் வெவ்வேறு நோக்கங்களுக்காகச் செயல்படுகின்றன. இளம் விதைகளும் நாற்றுகளும் வேரூன்றுவதற்குத் தேவையான ஈரப்பதத்தை காற்றிலும் மண் மேற்பரப்பிலும் நீராவி தக்கவைக்கிறது. செடிகள் வளர்ந்த பிறகு சொட்டு நீர்ப்பாசனம் நேரடியாக வேர் பகுதிக்கு நீரை வழங்குகிறது, இது மொத்த நீர் பயன்பாட்டைக் குறைப்பதோடு இலைகளை உலர்ந்த நிலையில் வைத்து பூஞ்சை நோய் அபாயத்தையும் குறைக்கிறது.",
        "முதல் அறுவடைக்கு ஆகும் காலம் பயிருக்குப் பயிர் வெகுவாக வேறுபடுகிறது, முள்ளங்கிக்கு 25-35 நாட்கள் என்ற குறைந்த காலத்திலிருந்து லீக்ஸுக்கு 90-120 நாட்கள் வரை, எனவே பருவத்தின் எந்த நேரத்திலும் பாலிடன்னலில் அறுவடை செய்ய ஏதாவது இருக்கும். வேகமாகவும் மெதுவாகவும் முதிர்ச்சியடையும் காய்கறிகளை இவ்வாறு பக்கத்துக்குப் பக்கம் வளர்ப்பதே ஒரு வேண்டுமென்றே எடுக்கப்பட்ட முடிவாகும், ஏனெனில் இது அனைத்தும் ஒரே நேரத்தில் தயாராகவோ அல்லது முடிந்துவிடவோ காரணமாகாமல், அறுவடையை இயற்கையாகவே பல கட்டங்களாகப் பரப்புகிறது.",
        "இந்த கட்டுப்பாட்டு தலைமை ஒவ்வொரு வளர்ப்பு பைக்கும் செல்லும் சொட்டு நீர்க் குழாய்களுக்கு நீர் வழங்குகிறது. படிவுகளை நீக்க ஒரு வடிகட்டி, அழுத்தமானி ஒன்று, குழாய்ப் பிரிவுகளைத் தனித்தனியாகக் கட்டுப்படுத்த மூடு வால்வுகள், மற்றும் நீர்ப்பாசன நீர் கடந்து செல்லும்போது திரவ உரத்தை நேரடியாக அதனுள் செலுத்தும் வென்சூரி ஊசி அமைப்புடன் கூடிய இரண்டு உர தொட்டிகள் ஆகியவை இதில் அடங்கும். இதனால் ஒவ்வொரு செடிக்கும் ஒரே நேரத்தில் நீரும் உரமும் கிடைக்கின்றன.",
        "ஜோடி ஜோடியாக வளரும் நீளமான, கூர்மையான, மெருகூட்டப்பட்ட இலைகளைக் கொண்ட இந்த நாற்று மாலு மிரிஸ், ஒரு கேப்சிகம் (Capsicum annuum) வகையாகும். இது தேங்காய் நார் நிரப்பப்பட்ட வளர்ப்பு பையில் வளர்க்கப்படுகிறது, அதன் வேர் பகுதிக்கு ஏற்கனவே ஒரு சொட்டு நீர்ப்பாசனக் குழாய் இணைக்கப்பட்டுள்ளது.",
        "இந்த நாற்று அமு மிரிஸ், கேப்சிகம் annuum இனத்தைச் சேர்ந்த ஒரு மிளகாய் வகையாகும். இந்த ஆரம்ப நிலையில் அதன் இலைகள் கேப்சிகத்தின் இலைகளிலிருந்து கிட்டத்தட்ட வேறுபடுத்த முடியாத அளவு ஒத்திருக்கின்றன, ஏனெனில் இரண்டும் ஒரே இனத்தைச் சேர்ந்தவை, வெவ்வேறு பயன்பாடுகளுக்காக வளர்க்கப்படுகின்றன.",
        "நை மிரிஸ் என்ற பெயர், சிங்களத்தில் 'நாக மிளகாய்' என்று பொருள்படும் சொல்லிலிருந்து வந்தது. இது Capsicum chinense இனத்தைச் சேர்ந்தது, தோட்டத்தின் மற்ற மிளகாய் வகைகளை விட வேறுபட்டதும் பொதுவாக காரமானதுமான ஒரு இனம், ஹபனேரோ மற்றும் ஸ்காட்ச் பொனட் போன்ற வகைகளுடன் நெருங்கிய தொடர்புடையது.",
        "இந்த நாற்றின் மேலும் வட்டமான, சற்று மெழுகு தன்மை கொண்ட இலைகள் கெடி கோவாவைச் சேர்ந்தவை. இதன் பெயர் சொல் நேர் பொருளில் 'உருண்டை முட்டைக்கோஸ்' என்று பொருள்படும், மேலும் இது தலை உருவாகும் பொதுவான முட்டைக்கோஸ் வகை (Brassica oleracea var. capitata) ஆகும். இதன் தலை உருவாகத் தொடங்குவதற்கு நீண்ட காலத்திற்கு முன்பே இங்கே நடப்பட்டுள்ளது.",
        "இந்த நாற்றின் சிவப்பு-ஊதா நிற இலைகள் அது கோவாவைச் சேர்ந்தவை. இதன் பெயர் சொல் நேர் பொருளில் 'கிளை முட்டைக்கோஸ்' என்று பொருள்படும், மேலும் இது உருண்டை தலை உருவாகும் வகையை விட தளர்வான, தலை உருவாகாத முட்டைக்கோஸ் வகை (Brassica oleracea var. acephala) ஆகும்.",
        "இந்த அகன்ற, இதய வடிவ இலைகள் பொஞ்சியைச் சேர்ந்தவை, பீன்ஸ் (Phaseolus vulgaris) ஆகும். வளரத் தொடங்கியதும், இது சுற்றி வளரும் காய்கறிகளிலிருந்து முற்றிலும் வேறுபட்ட ஏறும் தன்மை கொண்ட பயிராகிறது.",
        "இன்னும் விதையிலை நிலையில் மட்டுமே உள்ள இந்த சிறிய நாற்று ராபு, முள்ளங்கி (Raphanus sativus) ஆகும். இது பாலிடன்னலில் அறுவடைக்கு வேகமாக வரும் பயிர்களில் ஒன்று, வெறும் 25-35 நாட்களில் அறுவடை செய்யக்கூடியது.",
        "கேரட் (Daucus carota subsp. sativus) இந்த ஆரம்ப நிலையிலேயே அதன் மெல்லிய, புல் போன்ற முதல் இலைகளால் அடையாளம் காணக்கூடியது, இங்கு வளர்க்கப்படும் மற்ற காய்கறிகளின் அகன்ற விதையிலைகளிலிருந்து முற்றிலும் வேறுபட்டது.",
        "லீக்ஸ் (Allium ampeloprasum) ஒரு மெல்லிய இலையாக மட்டும் தோன்றும், பாலிடன்னலில் அறுவடைக்கு மிக மெதுவாக வரும் பயிர்களில் ஒன்று. நடவு செய்ததிலிருந்து இது 90-120 நாட்கள் வரை ஆகலாம்.",
        "இந்த நாற்றின் அகன்ற, வட்டமான இரு விதையிலைகள் ஒரு சாலட் வெள்ளரியின் (Cucumis sativus) விதையிலைகள் ஆகும், அதன் உண்மையான, மேலும் இதய வடிவ இலைகள் தோன்றுவதற்கு முன்பே.",
        "இந்த தக்காளி நாற்று ஏற்கனவே தக்காளி செடிக்கே உரிய பிரிந்த, பல் போன்ற விளிம்புகளுடைய, சற்று மயிர் போன்ற இலைகளைக் காட்டுகிறது. காய் பிடிக்கத் தொடங்கியதும் நீராவியிலிருந்து சொட்டு நீர்ப்பாசனத்திற்கு மாறும் பயிராக முன்பே குறிப்பிடப்பட்டது தக்காளிதான்.",
      ],
      duration: "5 நிமிடங்கள்",
    },
    "mushroom-hut": {
      name: "காளான் குடில்",
      sectionHeadings: ["வேறுபட்ட ஒரு தோட்டம்", "ஆய்ஸ்டர் காளான் வகைகள்", "வளர்ப்பு ஊடகமும் விதைப்பொருளும்", "அறுவடை சுழற்சி", "ஊட்டச்சத்து மற்றும் ஆரோக்கிய நன்மைகள்"],
      sectionBodies: [
        "தோட்டம் தனது தேயிலை, மசாலா, மற்றும் பழப் பயிர்களுடன், ஒரு தனி காளான் குடிலையும் பராமரிக்கிறது. இது ஒரு சிறிய, நிழல் நிறைந்த கட்டமைப்பாகும், தோட்டத்தின் மற்ற பகுதிகள் வளர்க்கப்படும் சூரிய ஒளி மற்றும் காற்றோட்டத்திற்கு பதிலாக, காளான்கள் காய்க்க தேவையான இருண்ட, குளிர்ந்த, ஈரப்பதமான நிலைமைகளை பராமரிக்க கட்டப்பட்டுள்ளது.",
        "இந்த குடில் பல ஆய்ஸ்டர் காளான் வகைகளை வளர்ப்பதற்காக அமைக்கப்பட்டுள்ளது: அமெரிக்கன் ஆய்ஸ்டர் (Pleurotus pulmonarius), பூட்டான் ஆய்ஸ்டர், பிளாக் ஆய்ஸ்டர், பிங்க் ஆய்ஸ்டர் (Pleurotus djamor), மற்றும் அபலோன் காளான் (Pleurotus cystidiosus). அனைத்தும் மண்ணுக்கு பதிலாக வைக்கோல் அல்லது மர அறுக்கல் தூள் ஊடகத்தில் பயிரிடப்படுகின்றன. இவை அனைத்தும் Pleurotus இனத்தைச் சேர்ந்தவை. தனித்தனி தண்டுகளில் அல்லாமல் ஊடகத்திலிருந்தே நேரடியாக வளர்ந்து, அடர்த்தியாக ஒன்றன்மேல் ஒன்றாக அடுக்கப்பட்ட விசிறி வடிவ அல்லது ஆய்ஸ்டர் வடிவ தொப்பிகளால் இவற்றை அடையாளம் காணலாம். வெள்ளை மற்றும் சாம்பல் நிறத்திலிருந்து இளஞ்சிவப்பு, தங்க நிறம், அல்லது கருப்புக்கு அருகிலான நிறம் வரை வேறுபடும் நிறமே ஒரு வகையையும் மற்றொன்றையும் பிரிக்கும் முக்கிய அம்சமாகும். ஆனால் லேசான, சற்று சுவையான ருசி அனைத்திலும் கிட்டத்தட்ட ஒரே மாதிரியாகவே இருக்கிறது.",
        "பயிரிடல் தொடங்குவது ஊடகத்திலிருந்தே: வைக்கோல் அல்லது மர அறுக்கல் தூள், தோட்டத்தின் குறைந்த செலவு, கழிவு அடிப்படையிலான அணுகுமுறையின் பின்னணியில் உள்ள அதே பொருள். இது போட்டியிடும் பூஞ்சைகளையும் பாக்டீரியாக்களையும் அழிக்க ஊறவைத்து வெப்பத்தால் பாஸ்டரைஸ் செய்யப்படுகிறது. பின்னர் காளான் மைசீலியத்தால் முழுமையாக காலனித்துவப்படுத்தப்பட்ட தானியமான 'விதைப்பொருளுடன்' கலக்கப்பட்டு, துளையிடப்பட்ட பைகளில் அல்லது தொகுதிகளில் அடைக்கப்படுகிறது. பின்னர் அந்த தொகுதிகள் இரண்டு முதல் மூன்று வாரங்கள் வரையிலான 'விதைப்பொருள் ஓட்டத்திற்காக' இருட்டில் வைக்கப்படுகின்றன. அந்த காலத்தில் வெள்ளை மைசீலியம் ஊடகம் முழுவதும் பரவுகிறது. அதன் பிறகே குடிலின் இருண்ட, குளிர்ந்த, ஈரப்பதமான நிலைமைகள் காய்ப்பைத் தூண்ட செயல்படுகின்றன.",
        "இப்படி காளான்கள் வளர்ப்பது ஒரு பண்ணை தனது முதன்மை பயிரைத் தாண்டி பல்வகைப்படுத்த குறைந்த செலவில், நிலைத்தன்மையான வழியாகும். பெரும்பாலும் வைக்கோல் போன்ற விவசாய கழிவுகளை வளர்ப்பு ஊடகமாகப் பயன்படுத்துகிறது, ஒரே ஒரு தொகுதி ஊடகம் பல வாரங்களில் பல அறுவடைகளை தருகிறது. பொதுவாக ஒரு தொகுதியிலிருந்து ஒன்று முதல் இரண்டு வாரங்கள் இடைவெளியில் இரண்டு முதல் நான்கு அறுவடைகள் வரை கிடைக்கும். முதல் அறுவடை மிகப் பெரியதாக இருந்து, அதன் பின் விளைச்சல் படிப்படியாகக் குறையும். காளான்கள் வெட்டப்படுவதற்குப் பதிலாக முழு கொத்தாக முறுக்கி எடுக்கப்படுகின்றன, ஏனெனில் மீதமிருக்கும் தண்டுத் துண்டுகள் அழுகி, அடுத்த அறுவடையைக் கெடுக்கும் அசுத்தத்தை உண்டாக்கக்கூடும்.",
        "தோட்டத்தின் சொந்த அறிவிப்புப் பலகைகள் ஒவ்வொரு வகையின் ஊட்டச்சத்து அம்சத்தையும் எடுத்துக்காட்டுகின்றன: அமெரிக்கன் ஆய்ஸ்டர், பிங்க் ஆய்ஸ்டர், மற்றும் அபலோன் காளான்கள் ஒவ்வொன்றும் புரதம், வைட்டமின்கள், மற்றும் ஆன்டிஆக்ஸிடன்ட்களால் நிறைந்தவை என விவரிக்கப்படுகின்றன, நோய் எதிர்ப்பு சக்தி, இதயம் மற்றும் செரிமான ஆரோக்கியத்திற்கு உதவுதல், அழற்சியைக் குறைத்தல், மற்றும் கொலஸ்ட்ரால் அளவைக் குறைக்க உதவுதல் ஆகியவற்றை மையமாகக் கொண்டு.",
      ],
      duration: "5 நிமிடங்கள்",
    },
  },
  it: {
    plucking: {
      name: "Raccolta",
      heroTagline: "Visitatori raccolgono il tè a mano nel giardino della tenuta stessa.",
      sectionHeadings: ["Raccolta"],
      sectionBodies: ["Ogni foglia inizia il suo percorso nel giardino del tè, dove i raccoglitori raccolgono a mano ogni germoglio fino a quello che il personale chiama 'deka hamara', due foglie e mezzo, spesso tre e mezzo, anziché la rigida regola delle due foglie e un germoglio. Questo standard di raccolta fine è ciò che conferisce al tè di Ceylon il suo carattere delicato. Le foglie più grossolane vengono lasciate sull'arbusto. Il numero esatto di foglie raccolte varia tra il tè nero e il tè verde. Viene utilizzata solo la crescita più giovane. La raccolta manuale protegge l'arbusto e seleziona le foglie con la più alta concentrazione di composti aromatici, qualcosa che le macchine non possono replicare a questo livello di qualità."],
      duration: "Le foglie vengono raccolte quotidianamente, tutto l'anno, e portate rapidamente in fabbrica entro poche ore per rimanere fresche.",
    },
    withering: {
      name: "Appassimento",
      sectionHeadings: ["Caricamento delle Vasche", "Il Ciclo di 12 Ore", "Perdita di Umidità", "Perché l'Appassimento è Importante"],
      sectionBodies: [
        "La foglia appena arrivata dal campo viene prima pesata per registrare il raccolto del giorno. Viene poi stesa in strati sottili su lunghe vasche larghe 85 piedi e profonde 6 piedi. Ciascuna vasca è dotata di una ventola da 46 pollici che gira a 960 giri al minuto, spingendo l'aria attraverso la foglia ed eliminando gradualmente l'umidità: è ciò che la tenuta chiama il processo di appassimento 'moderno'. Con un carico di circa 2,5 kg per piede quadrato, una vasca contiene circa 1.250 kg di foglia verde.",
        "La foglia resta nella vasca per 12 ore ed è girata a mano ogni 4 ore. Durante quel ciclo riceve calore dal basso per 3-4 ore, e viene smossa un'ultima volta prima di essere scaricata al mattino presto. La foglia appassita viene pesata di nuovo prima di passare all'arrotolamento.",
        "Da ogni 100 kg di foglia verde vengono eliminati circa 43 kg di acqua, una misura verificata testando 2,5 kg di foglia in una scatola di un piede quadrato. La foglia resta così con un'umidità del 57-58%, diventando flessibile e malleabile e pronta per l'arrotolamento senza rompersi.",
        "L'appassimento uniforma l'umidità in tutta la foglia e permette agli enzimi naturali di avviare i cambiamenti chimici che in seguito creeranno l'aroma e il colore del tè.",
      ],
      duration: "Questa fase dura per intere 12 ore, con la foglia girata ogni 4 ore.",
    },
    rolling: {
      name: "Arrotolamento",
      sectionHeadings: ["Torcere e Rompere la Foglia", "Il Primo Arrotolamento", "Il Secondo Arrotolamento", "Perché l'Arrotolamento è Importante"],
      sectionBodies: [
        "Le foglie appassite passano attraverso macchine arrotolatrici che torcono e rompono le pareti cellulari della foglia, rilasciando i succhi e gli oli racchiusi al loro interno e riducendola in piccole particelle. È qui che si formano la forma della foglia e la forza del tè.",
        "Due rulli di carico ricevono ciascuno 280 kg di foglia appassita. Il primo arrotolamento dura 20 minuti a 30-32 giri al minuto. Le 'doolie' risultanti (particelle di foglia arrotolata) passano poi su un nastro trasportatore fino a un separatore dotato di rete metallica, che lascia cadere le particelle più piccole come 'primo dool', inviato alla fermentazione.",
        "La foglia che non passa risale il nastro fino a due rulli secondari, con il carico ridotto del 12-14% rispetto ai 280 kg originali. Qui avviene un secondo arrotolamento di altri 20 minuti a 32 giri al minuto, dopo il quale il 'secondo dool' va direttamente alla fermentazione senza essere setacciato.",
        "La rottura delle pareti cellulari espone gli enzimi all'ossigeno, avviando l'ossidazione. Quanto forte e quanto a lungo viene arrotolata la foglia determina la forza e l'aspetto finale del tè. Il primo dei diversi passaggi, una delicata arrotolatura di 'precondizionamento', serve a ricoprire le particelle attorcigliate con i succhi della foglia stessa prima dell'arrotolamento più energico.",
      ],
      duration: "Due arrotolamenti da 20 minuti ciascuno (40 minuti totali): il primo a 30-32 giri al minuto, il secondo a 32 giri al minuto.",
    },
    fermentation: {
      name: "Fermentazione (Ossidazione)",
      sectionHeadings: ["Ossidare la Foglia", "Mantenere Pulita la Stanza", "Dal Verde al Ramato", "La Giusta Tempistica", "Tè Nero, Verde, Bianco e Oolong"],
      sectionBodies: [
        "La foglia arrotolata, sia il primo che il secondo dool, viene stesa in una stanza fresca e umida mantenuta a circa 25-30°C e lasciata ossidare per 2,5 ore, con un umidificatore che mantiene l'aria abbastanza umida perché la reazione avvenga.",
        "La stanza deve rimanere assolutamente pulita, priva di batteri, acqua stagnante o foglie vecchie, poiché i batteri arrestano l'attività enzimatica e rovinerebbero il colore, la forza e la qualità del liquore.",
        "Nel corso di quelle 2,5 ore la foglia verde diventa gradualmente di un colore bruno ramato, sviluppando pienamente il colore, il corpo e l'aroma associati al tè nero. Il cambiamento avviene interamente grazie all'ossidazione naturale, senza coloranti o additivi.",
        "Questo è il passaggio più importante per il sapore. Il tempo deve essere valutato con precisione: troppo poco e il tè risulta debole, troppo e diventa piatto e opaco.",
        "È anche ciò che distingue i tipi di tè prodotti qui. Il tè nero segue appassimento, arrotolamento, fermentazione e poi tostatura. Il tè verde salta completamente la fermentazione, passando solo per appassimento, arrotolamento ed essiccazione, ed è più delicato: viene bevuto soprattutto per il suo carattere più mite e quasi medicinale. Il tè bianco salta sia l'appassimento sia la fermentazione, passando direttamente dalla foglia fresca alla cottura a vapore e all'essiccazione. La fabbrica non produce tè Oolong, che la guida descrive come uno stile fermentato simile al tè nero, ottenuto con ripetute cotture a vapore e spazzolatura a mano anziché con l'arrotolamento meccanico.",
      ],
      duration: "La fermentazione dura 2,5 ore sia per il primo che per il secondo dool, prima che la foglia passi all'essiccazione.",
    },
    drying: {
      name: "Essiccazione (Tostatura)",
      sectionHeadings: ["Nell'Essiccatore", "Sei Sezioni, 21 Minuti", "Trovare il Giusto Equilibrio", "Il Risultato", "Preservare la Freschezza", "Una Catena di Condizioni"],
      sectionBodies: [
        "Prima di entrare nell'essiccatore, la foglia fermentata viene smossa. Passa poi attraverso essiccatori ad aria calda, con calore generato da legna da ardere e aspirato da una ventola principale, che mantengono una temperatura di ingresso tra 120°C e 130°C. Questo arresta istantaneamente l'ossidazione e fissa il carattere del tè.",
        "All'interno, l'essiccatore è diviso in 6 sezioni. La foglia cade dal vassoio superiore attraverso queste sezioni fino ai vassoi inferiori, rigirandosi avanti e indietro mentre avanza, ed esce dopo esattamente 21 minuti. A quel punto la temperatura in uscita dovrebbe essere di circa 80°C (all'incirca 140-150°F).",
        "È questa combinazione, 120-130°C in ingresso, 80°C in uscita e 21 minuti, che l'essiccatore è progettato per mantenere, ed è ciò che fa diventare la foglia correttamente nera. Se la temperatura di ingresso scende sotto i 120°C, la foglia esce poco essiccata e brunastra, anche assottigliando lo strato di foglia per far salire quella di uscita a 100°C. Se invece la temperatura di ingresso sale a 150°C mentre quella di uscita scende a 75°C, la foglia risulta molliccia e stufata.",
        "Ciò che esce con le impostazioni corrette è la nota foglia di tè nera e croccante. I visitatori notano subito il calore: è una delle zone più calde di tutto il reparto produttivo.",
        "La tostatura ferma i cambiamenti chimici nel momento esatto e riduce l'umidità da circa il 45-50% a circa il 2-3%, il che è essenziale affinché il tè rimanga fresco durante la conservazione e la spedizione.",
        "Il peso e la qualità finali del tè, però, non dipendono solo dall'essiccatore. Derivano da un'intera catena di condizioni: foglia verde di buona qualità, appassimento corretto, lavorazione corretta, fermentazione riuscita (il passaggio più cruciale di tutti) e, infine, una lavorazione corretta nell'essiccatore.",
      ],
      duration: "La foglia attraversa l'essiccatore in esattamente 21 minuti, secondo una rotazione di temperature di ingresso e uscita mantenuta con precisione.",
    },
    sorting: {
      name: "Selezione e Classificazione",
      heroTagline: "I cartelli sui gradi del tè della tenuta stessa, che illustrano come viene classificato ogni grado.",
      sectionHeadings: [
        "Selezione e Classificazione",
        "Classificazione per Posizione sul Germoglio",
        "Il Macchinario di Classificazione",
        "Qualità, Valore ed Esportazione",
        "Marchi di Mercato e Nomi delle Qualità",
        "Resa e Rendimento",
      ],
      sectionBodies: [
        "Il tè verde e il tè nero partono entrambi dalla stessa pianta e dalla stessa foglia. Ciò che li separa davvero è la fermentazione (ossidazione), una fase che il tè nero attraversa e il tè verde salta. La produzione di questa fabbrica è per lo più tè nero.",
        "Mentre la foglia essiccata passa attraverso il macchinario di classificazione, viene separata in un solo passaggio in base a quale parte del germoglio originale proviene: la punta tenera e facilmente spezzabile e le foglie più in alto, solo circa il 2% di ogni germoglio, diventano FBOPF Extra Special, la qualità più pregiata e costosa. La foglia più in basso diventa qualità robuste come BOP e Pekoe. La foglia più matura e più bassa diventa Dust, e steli e scarti inutilizzabili vengono scartati come Refuse.",
        "Quel macchinario di classificazione include un separatore di colore con un sistema a telecamera in grado di distinguere particelle come foglia e fiore, filtrando tutto ciò che non appartiene. Poiché la produzione dello Sri Lanka è incentrata sul tè nero, questo passaggio elimina eventuali particelle brune non completamente fermentate e frammenti di stelo rimanenti. Setacci di diverse dimensioni di maglia, misurate in numero di fori quadrati per pollice, da un minimo di 3 fori per pollice fino a un massimo di 60, separano ulteriormente la foglia in circa 21 qualità distinte per dimensione delle particelle, in più passaggi. Un separatore elettrostatico dà una carica statica sui rulli ai frammenti di stelo bruno rimanenti così da poterli scartare, e macchine dedicate rimuovono completamente il tè di scarto dal lotto. Nessuno di questo colore o carattere deriva da coloranti o additivi, solo dalla lavorazione naturale.",
        "Il valore segue la posizione sul germoglio, non solo la dimensione della foglia. Più la foglia è alta e tenera, più alta è la sua qualità e il suo prezzo. Il Dust, non la foglia pregiata, è ciò che di solito finisce nelle bustine di tè aromatizzate. Le qualità più pregiate come il FBOPF Extra Special vengono raramente vendute localmente per via del loro valore sui mercati di esportazione.",
        "Oltre alla posizione sul germoglio e alla dimensione della maglia, il tè selezionato viene classificato anche in tre categorie di mercato: First Mark, Second Mark e Third Mark. Le qualità principali prodotte qui includono OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1 e FF Special, mentre il tè di qualità inferiore rientra in categorie come 1A, BM, BP, FNGS e BT.",
        "In media, 100 kg di foglia verde producono circa 21,5 kg di tè nero finito e confezionato, una resa di circa il 21,5%, con il resto perso per evaporazione dell'umidità e per lo scarto rimosso durante la selezione. Le linee guida standard del Tea Board indicano che servono circa 4,65 kg di foglia verde per ogni kg di tè lavorato. La fabbrica punta ad almeno il 65% della produzione nelle qualità principali, mantiene il tè di qualità inferiore entro il 20%, e il resto rientra nel Second Mark e in categorie simili.",
      ],
      duration: "La selezione avviene in modo continuo tramite macchinari e richiede circa 30-45 minuti per lotto.",
    },
    packing: {
      name: "Confezionamento",
      heroTagline: "Visitatori nell'area di confezionamento della tenuta.",
      sectionHeadings: ["Pesatura, Assaggio e Sigillatura", "Le Qualità sul Piano di Confezionamento", "Il Peso dei Sacchi per Qualità", "Dalla Fabbrica all'Asta", "Perché la Sigillatura Ermetica è Importante", "Abbinare le Qualità ai Mercati"],
      sectionBodies: [
        "Il tè classificato viene pesato, assaggiato per la qualità, e sigillato in confezioni a prova di umidità rivestite di foglio di alluminio, stampate con il nome e il logo della fabbrica, il suo numero di registrazione, il Simbolo del Tè di Ceylon e il certificato di sicurezza alimentare.",
        "Nell'area di confezionamento diverse qualità finite si trovano fianco a fianco: Dust (destinato per lo più alle bustine), OP1, Pekoe, BOP (Broken Orange Pekoe) e OP (Orange Pekoe). OP1 e OP sono particolarmente popolari nei mercati di lingua araba, e il Pekoe è ben conosciuto in Russia e Iran. La qualità più rara e preziosa prodotta qui è la SFOPE1, una qualità 'Flowery Tippy' chiamata così per i pallidi frammenti argentati che contiene, provenienti dalla parte più alta del germoglio. È apprezzata più per il suo carattere delicato che per la forza.",
        "Anche il peso dei sacchi varia a seconda della qualità: un sacco di dimensioni fisse contiene molto più di una qualità fine e densa come il Dust (circa 58kg) rispetto a una qualità più voluminosa e fogliosa come l'OPE (circa 30kg).",
        "Per lo più, la fabbrica consegna il suo tè finito ai broker di tè di Colombo, tra cui nomi come Forbes & Walker, Akbar Brothers e Finlays, che lo portano all'Asta del Tè di Colombo, dove gli acquirenti lo comprano e spesso lo esportano sotto il proprio marchio dopo averlo ulteriormente valorizzato. Esiste anche l'esportazione diretta sotto il nome Athukorala stesso, ma soprattutto per ordini speciali occasionali di acquirenti esteri.",
        "Il confezionamento ermetico protegge il tè dall'umidità e dagli odori, preservando il gusto costruito con cura in ogni fase precedente del processo.",
        "Paesi diversi vogliono cose diverse dal loro tè. Alcuni preferiscono una tazza forte e astringente, altri no, quindi quale parte del germoglio dà origine a una qualità è di fatto abbinato al palato di ogni mercato di esportazione. I mercati di lingua araba, ad esempio, richiedono specificamente qualità che non fanno parte delle abitudini quotidiane di consumo nei loro paesi. Vendere principalmente tramite broker anziché esportare direttamente significa che gli acquirenti esterni gestiscono di solito la spedizione internazionale successiva e il branding.",
      ],
      duration: "Il lotto finale viene confezionato e pronto per la spedizione lo stesso giorno in cui viene classificato.",
    },
    cinnamon: {
      name: "Piantagione di Cannella",
      heroTagline: "Da un profumato albero sempreverde ai tè alla cannella della fabbrica.",
      sectionHeadings: ["L'Albero della Cannella", "Caratteristiche", "Sbucciare la Cannella: Strumenti e Processo", "Benefici", "Prodotti al Tè alla Cannella"],
      sectionBodies: [
        "La Cinnamomum verum, venduta come 'vera cannella' o cannella di Ceylon, è un piccolo albero sempreverde della famiglia delle lauracee, originario dello Sri Lanka e dell'India meridionale. Ciò che conta commercialmente è la corteccia interna dell'albero: viene pelata, essiccata e arrotolata nei familiari bastoncini di cannella. Con un terreno ben drenato e piogge tropicali costanti, l'albero produce anche foglie e un olio essenziale, apprezzato in tutto il mondo in cucina e nella medicina tradizionale.",
        "Uno sguardo rapido all'albero stesso:",
        "I rami raccolti vengono lasciati riposare per circa un giorno affinché la corteccia si allenti prima di iniziare la sbucciatura. È un'abilità tramandata attraverso generazioni di sbucciatori. Gli strumenti coinvolti sono semplici ma essenziali:",
        "Il valore della cannella va ben oltre la cucina:",
        "Anziché vendere tutta la sua cannella come spezia grezza, la fabbrica la utilizza anche come ingrediente a valore aggiunto nella propria gamma di tè, miscelandola in due tè alla cannella premium realizzati con cannella naturale dello Sri Lanka per un'esperienza pura e aromatica. Più in generale, l'industria della cannella trasforma tipicamente la corteccia e le foglie anche in altri prodotti a valore aggiunto: olio di corteccia e di foglie per cucina, cosmetici e aromaterapia, cannella in polvere e oleoresina per uso alimentare.",
      ],
      itemHeadings: [
        [],
        ["Altezza", "Foglie", "Fiori", "Frutto", "Habitat"],
        ["Kaththa (Coltello Grande)", "Gaana Kokaththa (Raschietto)", "Thalana Kokaththa (Coltello da Sbucciatura)", "Piththala Danda (Asta di Ottone)", "Kathura (Forbici)", "Angili Kopuwa (Protezione per le Dita)", "Asta di Misurazione"],
        ["Usi Culinari", "Proprietà Medicinali", "Importanza Ecologica"],
        ["Tè alla Cannella", "Tè alla Cannella Aromatizzato"],
      ],
      itemBodies: [
        [],
        [
          "Fino a 10-15 metri di altezza.",
          "Foglie lucide e ovali lunghe 7-18 centimetri, ciascuna con tre venature prominenti e un profumo speziato quando vengono schiacciate.",
          "Piccoli fiori da bianco-verdastri a gialli, raggruppati in pannocchie sciolte e lievemente profumate.",
          "Una piccola drupa color viola scuro-nero lunga circa un centimetro, con un solo seme.",
          "Foresta pluviale tropicale, con condizioni calde e terreno argilloso ben drenato.",
        ],
        [
          "Un grande coltello a forma di uncino usato per tagliare a misura i rami raccolti e spaccare la corteccia per il lungo prima che inizi il lavoro fine di sbucciatura.",
          "Uno strumento uncinato con manico corto, passato lungo il ramo per raschiare via la sottile corteccia esterna ruvida prima che inizi la vera sbucciatura. 'Gaanawa' significa 'raschiare' in singalese.",
          "Una piccola lama curva usata per incidere la corteccia interna allentata lungo la sua lunghezza e sollevarla dal fusto legnoso in un'unica striscia. 'Thalanawa' significa 'sbucciare' in singalese.",
          "Un'asta metallica liscia e arrotondata infilata sotto la corteccia incisa per separarla delicatamente dal legno lungo tutta la lunghezza del ramo senza strapparla.",
          "Usate per tagliare le strisce di corteccia sbucciata a una lunghezza uniforme prima di arrotolarle e farle essiccare.",
          "Una protezione indossata sulle dita per proteggerle dai tagli durante l'uso prolungato degli affilati strumenti di sbucciatura.",
          "Un'asta calibrata usata per misurare e segnare lunghezze uniformi mentre le strisce di corteccia vengono tagliate e preparate per l'arrotolamento.",
        ],
        [
          "Usata in piatti dolci e salati, bevande e prodotti da forno. La cannella di Ceylon ha un sapore più delicato e meno intenso rispetto alle varietà di cassia dalla corteccia più spessa, comunemente vendute in molti mercati.",
          "Possiede proprietà antiossidanti, antinfiammatorie e antimicrobiche, tradizionalmente usata per aiutare a regolare la glicemia, favorire la digestione e sostenere la salute del cuore. Il suo olio essenziale ha una lunga storia nella medicina tradizionale e nell'aromaterapia.",
          "Gli alberi contribuiscono alla biodiversità delle foreste tropicali, forniscono nettare agli impollinatori e sostengono sistemi agroforestali che permettono agli agricoltori locali di coltivarla insieme ad altre colture in modo sostenibile.",
        ],
        [
          "La pura cannella di Ceylon unita a foglie di tè pregiate offre una bevanda calda e rilassante con note speziate delicate. Ideale per rilassarsi dopo i pasti o per iniziare la mattina con una carica rinfrescante.",
          "Una miscela unica arricchita con aroma naturale di cannella ed erbe aromatiche, che porta in risalto un'armonia di dolcezza, speziatura e fragranza. Una delle miscele distintive della fabbrica.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100% Naturale | Senza Aromi Artificiali | Aroma Ricco", "Aromatizzato Naturalmente | Morbido e Rinfrescante | Qualità Premium"],
      ],
    },
    "ginger-turmeric": {
      name: "Piantagione di Zenzero",
      heroTagline: "Da un profumato rizoma tropicale ai tè allo zenzero della fabbrica.",
      sectionHeadings: ["Lo Zenzero", "Caratteristiche", "Benefici", "Prodotti al Tè allo Zenzero"],
      sectionBodies: [
        "Lo zenzero (Zingiber officinale) è un'erba perenne della famiglia delle Zingiberacee. Viene coltivato diffusamente nelle regioni tropicali e subtropicali, tra cui Sri Lanka e India. Ciò che conta di più è il rizoma sotterraneo, usato come spezia e medicina da secoli. Lo zenzero prospera in climi caldi e umidi con terreno ricco e ben drenato. Svolge inoltre un ruolo centrale nella cucina tradizionale e nella medicina erboristica di molte culture.",
        "Uno sguardo rapido alla pianta stessa:",
        "Il valore dello zenzero va ben oltre la cucina:",
        "La fabbrica produce due miscele di tè allo zenzero, realizzate con zenzero di alta qualità dello Sri Lanka per un'esperienza naturalmente piccante e rinfrescante.",
      ],
      itemHeadings: [
        [],
        ["Altezza", "Foglie", "Fiori", "Frutto", "Habitat"],
        ["Usi Culinari", "Proprietà Medicinali", "Importanza Ecologica"],
        ["Tè allo Zenzero", "Tè allo Zenzero Aromatizzato"],
      ],
      itemBodies: [
        [],
        [
          "Fino a 1-1,5 metri di altezza.",
          "Foglie lunghe, strette, a forma di lancia, lunghe 15-30 centimetri, disposte alternativamente lungo il fusto.",
          "Piccoli fiori giallo-verdastri con labbra viola, portati su germogli separati che emergono dal rizoma.",
          "Prodotto raramente in coltivazione. Una piccola capsula contenente diversi semi.",
          "Climi caldi e umidi con ombra parziale e terreno fertile e ben drenato.",
        ],
        [
          "Lo zenzero fresco ed essiccato sono ingredienti essenziali nelle cucine di tutto il mondo, usati in curry, zuppe, dolci, bevande e salse per il loro sapore pungente e speziato e il loro aroma.",
          "Contiene composti bioattivi come il gingerolo con benefici antinfiammatori, antiossidanti e digestivi. Comunemente usato per alleviare la nausea, migliorare la digestione e ridurre i sintomi del raffreddore.",
          "La coltivazione dello zenzero sostiene sistemi agricoli sostenibili, arricchisce la biodiversità del suolo e fornisce reddito ai piccoli agricoltori nelle regioni tropicali.",
        ],
        [
          "Il tè di Ceylon puro infuso con estratto naturale di zenzero offre una bevanda rivitalizzante e aromatica. Perfetta per lenire la gola e favorire la digestione.",
          "Una deliziosa fusione di zenzero e sapori erbali, che offre calore, freschezza ed equilibrio in ogni sorso. Una vera armonia di natura e sapore.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100% Naturale | Senza Aromi Artificiali | Aroma Ricco", "Aromatizzato Naturalmente | Morbido e Rinfrescante | Qualità Premium"],
      ],
    },
    turmeric: {
      name: "Piantagione di Curcuma",
      heroTagline: "Da un rizoma dorato nel terreno a spezia, colorante naturale e rimedio della tradizione.",
      sectionHeadings: ["La Pianta di Curcuma", "Caratteristiche", "Usi e Benefici"],
      sectionBodies: [
        "Curcuma longa, la pianta di curcuma, è un'erba perenne della famiglia dello zenzero, le Zingiberaceae, originaria dell'Asia meridionale. Viene coltivata principalmente per i suoi rizomi, che vengono bolliti, essiccati e macinati fino a ottenere la polvere gialla brillante nota come curcuma. La pianta prospera in climi caldi e umidi con terreno fertile e ben drenato, ed è apprezzata da secoli come spezia, colorante naturale e medicina tradizionale.",
        "Uno sguardo rapido alla pianta stessa:",
        "Il valore della pianta di curcuma va ben oltre il colore del suo rizoma:",
      ],
      itemHeadings: [
        [],
        ["Altezza", "Foglie", "Fiori", "Frutto", "Habitat"],
        ["Usi Culinari", "Proprietà Medicinali", "Importanza Ecologica"],
      ],
      itemBodies: [
        [],
        [
          "Alta fino a 1 metro.",
          "Foglie grandi, verde brillante, oblunghe, con lunghi piccioli che spuntano dalla base del rizoma.",
          "Fiori dal giallo pallido al bianco, disposti in dense spighe coniche circondate da brattee verdi.",
          "Una piccola capsula secca contenente numerosi semi. Raramente visibile sulle piante coltivate.",
          "Regioni tropicali e subtropicali con piogge moderate e ombra parziale.",
        ],
        [
          "Ampiamente usata come spezia in curry, zuppe, piatti di riso e salse, la curcuma dona un sapore caldo e terroso e un colore dorato ai cibi, ed è usata anche in bevande come il latte alla curcuma e il tè alla curcuma.",
          "La curcuma contiene curcumina, un composto naturale con forti proprietà antiossidanti e antinfiammatorie, tradizionalmente usato per sostenere la salute delle articolazioni, favorire la digestione, rafforzare le difese immunitarie e promuovere il benessere della pelle.",
          "La coltivazione della curcuma sostiene l'agricoltura sostenibile. Il suo fogliame fitto aiuta a ridurre l'erosione del suolo, e la pianta viene spesso coltivata in consociazione con altre per migliorare la salute del suolo e la biodiversità.",
        ],
      ],
      duration: "5-10 minuti",
    },
    bee: {
      name: "Api",
      heroTagline: "L'infaticabile impollinatore della natura, al lavoro in tutta la tenuta.",
      sectionHeadings: ["L'Ape", "Caratteristiche", "Habitat e Comportamento"],
      sectionBodies: [
        "L'Apis mellifera, ovvero l'ape mellifera, è uno degli impollinatori più importanti al mondo, ammirata per il suo straordinario lavoro di squadra, la produzione di miele e il ruolo essenziale che svolge negli ecosistemi ovunque. Un piccolo insetto a strisce con due paia di ali, un pungiglione e un eccellente senso dell'olfatto, si è adattato alla vita in colonie altamente organizzate presenti in quasi ogni continente.",
        "Uno sguardo rapido a cosa rende speciale un'ape:",
        "Dove vivono le api e perché sono importanti:",
      ],
      itemHeadings: [
        [],
        ["Nome Comune", "Velocità", "Frequenza Cardiaca", "Ali", "Memoria", "Caratteristiche Principali"],
        ["Habitat Naturale", "Dieta e Comportamento", "Stato di Conservazione"],
      ],
      itemBodies: [
        [],
        [
          "Conosciuta semplicemente come ape mellifera.",
          "Può volare a velocità fino a 24 km/h (15 mph).",
          "Un metabolismo molto elevato determina una frequenza cardiaca di circa 150-200 battiti al minuto.",
          "Due paia di ali trasparenti battono fino a 230 volte al secondo.",
          "Un'ottima memoria aiuta le api a riconoscere fiori, posizioni dell'alveare e odori.",
          "Un piccolo corpo a strisce gialle e nere, due paia di ali, un pungiglione, occhi composti e un forte senso dell'olfatto.",
        ],
        [
          "Presenti in tutto il mondo in prati, giardini, boschi, frutteti e fattorie, costruiscono alveari in cavità degli alberi, strutture artificiali o cavità sotterranee a seconda della specie.",
          "Si nutrono principalmente di nettare per l'energia e di polline per le proteine. Sono insetti altamente sociali, vivono in colonie con una regina, operaie e fuchi, e svolgono un ruolo cruciale nell'impollinazione.",
          "Molte popolazioni di api sono in declino a causa dell'uso di pesticidi, della perdita di habitat, delle malattie e del cambiamento climatico, quindi gli sforzi di conservazione ora si concentrano su agricoltura sostenibile, riduzione dell'uso di pesticidi e protezione degli habitat naturali.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "Tè Artigianali Pregiati",
      heroTagline: "Il cartello dei Tè Artigianali Pregiati della tenuta stessa.",
      sectionHeadings: [
        "Tè Artigianali Pregiati",
        "Golden Tip e Silver Tip",
        "White Tea e Purple Tea",
        "Pink Tea e Vita Glow",
        "Miscele e Rarità",
        "Flower Chakra e Tea Coin",
      ],
      sectionBodies: [
        "Oltre al tè nero standard, la tenuta produce anche rari tè artigianali lavorati a mano. Questi vengono per lo più rifiniti a mano nella Fabbrica del Tè Fatto a Mano separata, non sulla linea principale del tè nero. Ecco perché queste qualità sono chiamate anche 'Tè Artigianali': è più vicino a un'arte che a una produzione di massa. Molti di essi provengono da un germoglio color viola distintivo, il TRI 2043, un clone del Tea Research Institute il cui colore deriva dall'antociano. È una cultivar a basso rendimento, motivo per cui non tutte le tenute dello Sri Lanka la coltivano.",
        "Il Golden Tip usa la gemma di quel germoglio ormai matura, mentre il Silver Tip usa la gemma più chiara e ancora immatura dello stesso germoglio, i cui sottili peli argentati danno alla qualità il suo nome e una lieve luccichio. Solo la gemma viene pesata, appassita per qualche ora ed essiccata: un processo più semplice rispetto alle qualità completamente fermentate, che dà una tazza delicatamente dolce, floreale, dalla consistenza vellutata.",
        "Il White Tea prende due foglie e mezzo dal germoglio e salta completamente l'appassimento: viene cotto a vapore ed essiccato anziché fermentato e arrotolato come il tè nero. Il risultato è un gusto naturalmente dolce e molto leggermente lavorato, con un liquore chiaro, una consistenza vellutata, un aroma floreale e una naturale ricchezza di antiossidanti. Il Purple Tea usa la stessa raccolta ma, a differenza del White Tea, attraversa l'intero processo del tè nero: appassimento, arrotolamento e fermentazione. Il risultato è un gusto più vicino all'oolong: più leggero del tè nero ma meno vegetale del tè verde, relativamente povero di caffeina e naturalmente ricco di antiossidanti.",
        "Il Pink Tea parte praticamente incolore come il White Tea, e diventa rosa solo dopo l'aggiunta di un paio di gocce di lime. L'agrume innesca un cambiamento di colore nello stesso pigmento antociano che dà al germoglio la sua tonalità. Si abbina bene anche a un paio di gocce di miele, si consiglia servito come tè freddo, ed è naturalmente ricco di antiossidanti anch'esso. Il Vita Glow viene invece prodotto dalla gemma del germoglio verde ordinario anziché da quello viola.",
        "La tenuta crea anche miscele a valore aggiunto, come il tè infuso con fiori di loto, oltre al Blooming Tea legato a mano dagli stessi germogli. Questi pregiati tè artigianali vengono raccolti e lavorati in quantità molto più ridotte rispetto al tè nero standard, ed è proprio questo a renderli più rari e pregiati. Chiedete al banco di degustazione per assaggiarli. Per la maggior parte di queste qualità si può usare sia il germoglio dalle sfumature viola sia il normale germoglio verde, anche se la tenuta utilizza per lo più quello viola.",
        "Gli articoli più laboriosi prodotti qui sono due specialità in piccoli lotti: il Flower Chakra, un anello di tè nero arrotolato a mano che usa circa due germogli ciascuno, e il Tea Coin. Una sola persona può arrotolare a mano solo circa 25 grammi al giorno di uno dei due, motivo per cui sono così costosi e vengono acquistati per lo più come souvenir da appassionati di tè facoltosi piuttosto che per il consumo quotidiano. Gran parte della produzione fatta a mano, compreso il Purple Tea, viene realizzata su ordinazione in piccoli lotti anziché prodotta continuamente in grandi quantità.",
      ],
      duration: "5 minuti",
    },
    "pahatharata-manufacturing": {
      name: "Lavorazione del Tè (Sud)",
      heroTagline: "Visitatori in visita al reparto produttivo della fabbrica della tenuta.",
      sectionHeadings: ["Lavorazione Bassa Quota vs. Alta Quota", "CTC: Crush-Tear-Curl"],
      sectionBodies: [
        "Le tenute delle pianure ('Pahatharata') come questa lavorano il tè in modo diverso rispetto alle tenute d'alta quota più nell'entroterra. Il processo di lavorazione della tenuta stessa, illustrato fase per fase in precedenza in questo tour, lo conferma: qui l'arrotolamento riduce la foglia in piccole particelle dense anziché arrotolarla in foglie intere in stile ortodosso, il tratto distintivo della lavorazione CTC (Crush-Tear-Curl). Questa tappa è un rapido riepilogo di cosa significhi questo approccio delle pianure per la raccolta, la lavorazione e la classificazione.",
        "Il CTC (Crush-Tear-Curl) lavora meccanicamente la foglia in granuli piccoli e densi, producendo il carattere forte e vivace per cui è noto il tè di Ceylon delle pianure. Sono le stesse particelle di foglia viste prima alle tappe di arrotolamento e selezione di questo tour.",
      ],
      duration: "10-15 minuti",
    },
    "organic-cultivation": {
      name: "Coltivazione di Tè Biologico",
      heroTagline: "Uno sguardo più da vicino ai cespugli di tè TRI 2043 coltivati biologicamente dalla tenuta stessa.",
      sectionHeadings: ["TRI 2043: Coltivata Biologicamente nella Tenuta"],
      sectionBodies: ["La cultivar di tè coltivata biologicamente in questa tenuta è la TRI 2043, una cultivar di tipo cinese selezionata dal Tea Research Institute, nota per il suo germoglio color viola, colorato dal pigmento antociano anziché dal solito verde. I cespugli maturi di TRI 2043 qui, coltivati senza pesticidi né fertilizzanti sintetici, forniscono già qualità speciali come Golden Tip, Silver Tip, White Tea, Purple Tea e Pink Tea. È una cosa diversa dalle talee più giovani di TRI 2043 al Vivaio del Tè, ancora in fase di prova e non ancora autorizzate per la piantagione su larga scala. La TRI 2043 ha una resa naturalmente bassa, motivo per cui le qualità speciali ricavate da essa restano così limitate. La certificazione biologica richiede generalmente diversi anni di coltivazione priva di sostanze chimiche prima che un appezzamento possa essere certificato, con rese inferiori rispetto ai terreni gestiti in modo convenzionale per tutto quel periodo."],
      duration: "5-10 minuti",
    },
    "clonal-tea": {
      name: "Tè Clonale",
      heroTagline: "Alcune delle piante di prova per varietà clonali, segnalate dalla tenuta stessa.",
      sectionHeadings: ["Tè Clonale", "Perché il Tè Clonale Costa di Più", "Cultivar di Tè", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["Alcuni dei tè più ricercati provengono da piante clonali: talee propagate da un unico arbusto madre eccezionale anziché coltivate da seme. Questa tappa spiega come viene propagato il tè clonale e perché può raggiungere un prezzo elevato. Il Tea Research Institute (TRI) seleziona varietà clonali per esigenze diverse. Alcune per la tolleranza alla siccità o alle piogge e per la resa elevata, altre per le caratteristiche gemme dalla punta rossa o verde apprezzate nei tè artigianali. Le varietà ad alta resa ampiamente coltivate, come TRI 2023, TRI 2025 e TRI 2026, sono comuni sia nelle piantagioni che negli orti domestici, mentre le varietà speciali più rare vengono coltivate soprattutto nelle grandi piantagioni per il tè lavorato a mano, anziché per la coltivazione quotidiana. Nonostante sembrino anni, questi numeri TRI sono semplicemente identificativi assegnati, non l'anno in cui ciascuna varietà è stata rilasciata.", "La propagazione clonale preserva le caratteristiche esatte di una pianta pregiata. I migliori tè clonali sono spesso prodotti in quantità molto limitate. Le gemme delle varietà speciali dalla punta rossa o verde vengono raccolte a mano per qualità rare come i Golden Tips e i Silver Tips, e le piantagioni pagano in genere circa 100 rupie in più al chilo rispetto alle foglie raccolte normalmente.", "La tenuta privilegia cloni ad alta resa e resistenti ai parassiti selezionati dal Tea Research Institute (TRI), comprese varietà della serie TRI 2000 e T65, per l'affidabilità con cui si comportano nel suolo e nel clima locali. TRI 4049 è una cultivar di tè ad alta resa sviluppata dal Tea Research Institute dello Sri Lanka, ideale per altitudini medio-basse. È una varietà di Camellia sinensis propagata vegetativamente, nota per la sua crescita vigorosa, le foglie verde scuro e la resistenza alle malattie comuni. TRI 4049 produce infusi brillanti e aromatici, adatti sia al tè CTC che a quello ortodosso, il che lo rende una scelta popolare per il reimpianto e la coltivazione commerciale.", "Qualche fila più in là, questa pianta contrassegnata è il TRI 3069. È un'altra cultivar registrata presso l'Istituto di Ricerca sul Tè, coltivata accanto al TRI 4049 in modo che il vivaio possa confrontare come si comporta ciascuna su questo particolare terreno prima di piantarle su larga scala.", "Il TRI 3055 si trova nelle stesse file di prova. Ogni appezzamento di cultivar qui è etichettato e monitorato singolarmente, ed è così che la fabbrica costruisce le proprie prove su quali varietà valga davvero la pena espandere, invece di affidarsi solo alla reputazione.", "Il TRI 4053 completa gli appezzamenti di prova delle cultivar mostrati qui. Tenere diverse varietà registrate a crescere fianco a fianco, ciascuna chiaramente etichettata, è prassi comune nella tenuta prima di destinare una cultivar a un intero campo.", "Il TRI 2022 è piantato nella stessa sezione di prova delle cultivar, con il suo cartello etichettato e monitorato come quello dei suoi vicini. Coltivare diverse varietà registrate fianco a fianco sullo stesso terreno è il modo in cui il vivaio raccoglie prove reali su quali rendano meglio qui.", "Il TRI 2043 si trova un po' più avanti nella fila. Come le altre piante numerate in questo appezzamento di prova, viene coltivato e monitorato prima che venga presa qualsiasi decisione sulla sua piantumazione su larga scala.", "Il TRI 4006 è un'altra voce nella stessa prova di cultivar. Il vivaio mantiene ogni varietà nel proprio punto chiaramente contrassegnato, il che rende facile monitorare e confrontare la crescita nel tempo.", "Il TRI 3025 segna il bordo dell'appezzamento di prova, accanto a un cartello bilingue 'Cultivar di Tè' e una targa di piantumazione datata. Insieme, le piante etichettate qui costituiscono il registro concreto del vivaio su quali cultivar valga la pena espandere."],
      duration: "5-10 minuti",
    },
    "shade-management": {
      name: "Gestione degli Alberi d'Ombra",
      heroTagline: "Due degli alberi ombreggianti etichettati della tenuta stessa, che crescono proprio tra i cespugli di tè.",
      sectionHeadings: ["Gestione degli Alberi d'Ombra"],
      sectionBodies: ["Le piante di tè hanno bisogno di una luce solare equilibrata: troppo intensa e le foglie si bruciano, troppo scarsa e non crescono. Per questo la tenuta gestisce l'ombra con due strati di alberi piantati tra i cespugli. L'albero ombreggiante basso, noto localmente come Makulatha (Ladappa, Vatamara), viene piantato più vicino ai cespugli di tè per moderare la temperatura del suolo, trattenere l'umidità e fungere da frangivento naturale. Alberi ombreggianti alti come l'Albizia sono alberi imponenti dalla chioma ampia che filtrano la luce solare diretta e intensa su vaste sezioni della tenuta, arricchendo al contempo il suolo con la materia organica caduta. I gestori della tenuta potano regolarmente entrambi gli strati per calibrare le condizioni d'ombra in base alla stagione e all'altitudine, monitorando i nomi botanici e le caratteristiche di ogni specie ombreggiante insieme alle cultivar di tè per proteggere la biodiversità e la salute delle colture."],
      duration: "5 minuti",
    },
    "unique-fruits": {
      name: "Frutti Unici dello Sri Lanka",
      heroTagline: "Dall'orto dell'isola a uno sguardo più da vicino su alcune delle sue colture più sorprendenti.",
      sectionHeadings: ["Frutti dello Sri Lanka","Scopri i Frutti"],
      sectionBodies: [
        "Il clima dello Sri Lanka favorisce un'ampia varietà di frutti poco comuni altrove, molti dei quali coltivati proprio accanto al tè e ad altre colture della tenuta. Scegli un frutto qui sotto per scoprirne di più su uno coltivato qui.",
        "Seleziona un frutto per vederne tutti i dettagli:",
      ],
      fruitNames: ["Frutto del Drago","Ananas","Olivo di Ceylon (Weralu)","Papaya","Guava","Carambola","Rambutan"],
      fruitSectionHeadings: [
        ["Il Frutto del Drago","Caratteristiche","Usi e Benefici"],
        ["La Pianta dell'Ananas","Caratteristiche","Usi e Benefici","Prodotti al Tè all'Ananas"],
        ["L'Albero dell'Olivo di Ceylon","Caratteristiche","Usi e Benefici"],
        ["L'Albero della Papaya","Caratteristiche","Usi e Benefici"],
        ["L'Albero del Guava","Caratteristiche","Usi e Benefici"],
        ["L'Albero della Carambola","Caratteristiche","Usi e Benefici"],
        ["L'Albero del Rambutan","Caratteristiche","Usi e Benefici"],
      ],
      fruitSectionBodies: [
        [
          "Hylocereus undatus, la pianta del frutto del drago, nota anche come pitaya o pera fragola, è un cactus rampicante originario dell'America Centrale e Meridionale, oggi coltivato in climi caldi in tutto il mondo, compresa questa tenuta. Allevato su un sostegno, i suoi fusti verdi, carnosi, spinosi e a sezione triangolare possono raggiungere i 5-10 metri. I suoi grandi fiori bianchi sbocciano solo di notte e si richiudono al mattino, il che gli è valso il soprannome di 'Regina della Notte'.",
          "Uno sguardo rapido alla pianta stessa:",
          "Il valore del frutto del drago va ben oltre il suo aspetto sorprendente:",
        ],
        [
          "Ananas comosus, l'ananas, è una pianta tropicale da frutto della famiglia delle Bromeliaceae, originaria del Sud America e oggi ampiamente coltivata nelle regioni tropicali e subtropicali di tutto il mondo, compresa questa tenuta. La pianta forma una rosetta di foglie spinose a forma di spada attorno a uno stelo centrale, che produce il caratteristico frutto. Prospera in climi caldi e umidi con terreno ben drenato ed è apprezzata per il suo sapore dolce e leggermente aspro.",
          "Uno sguardo rapido alla pianta stessa:",
          "Il valore dell'ananas va ben oltre la sua polpa dolce:",
          "La tenuta utilizza anche l'ananas come ingrediente a valore aggiunto nella propria gamma di tè, unendolo a un tè aromatizzato premium creato con essenza naturale di ananas e foglie di tè di Ceylon pregiate.",
        ],
        [
          "Elaeocarpus serratus, l'Olivo di Ceylon, noto localmente come Weralu, è un albero sempreverde da medio a grande della famiglia delle Elaeocarpaceae, originario del subcontinente indiano e del Sud-est asiatico, compresa questa tenuta. È noto per il suo frutto liscio, verde oliva, e per i suoi piccoli fiori bianchi a forma di campana, prospera nei climi tropicali ed è comune negli orti familiari dello Sri Lanka e nelle foreste pluviali di pianura.",
          "Uno sguardo rapido all'albero stesso:",
          "Il valore dell'Olivo di Ceylon va ben oltre il suo frutto aspro:",
        ],
        [
          "Carica papaya, l'albero della papaya, è un albero piccolo, poco ramificato della famiglia delle Caricaceae, originario delle Americhe ma oggi coltivato in tutto il mondo tropicale, compresa questa tenuta. È famoso per il suo frutto dolce, simile a un melone, e per l'enzima papaina, che favorisce la digestione. Le papaie crescono rapidamente e producono frutti tutto l'anno nei climi adatti.",
          "Uno sguardo rapido all'albero stesso:",
          "Il valore della papaya va ben oltre la sua polpa dolce:",
        ],
        [
          "Psidium guajava, l'albero del guava, è un piccolo arbusto o albero tropicale sempreverde della famiglia delle Myrtaceae, originario delle Americhe ma oggi coltivato nelle regioni tropicali e subtropicali di tutto il mondo, compresa questa tenuta. Rinomato per il suo legno duro e la corteccia che si sfalda, produce un frutto che è una miniera di nutrienti, in particolare vitamina C, e foglie usate nella medicina tradizionale da secoli.",
          "Uno sguardo rapido all'albero stesso:",
          "Il valore del guava va ben oltre il suo frutto aromatico:",
        ],
        [
          "Averrhoa carambola, la carambola, o frutto stella, è un albero originario del Sud-est asiatico tropicale, coltivato ora anche qui in tenuta. Prende il nome dalle sue caratteristiche costolature, che creano una perfetta forma a stella quando il frutto viene tagliato trasversalmente. L'intero frutto è commestibile, buccia compresa, e offre una consistenza croccante con un sapore che va dall'aspro al dolce.",
          "Uno sguardo rapido all'albero stesso:",
          "Il valore della carambola va ben oltre la sua forma caratteristica:",
        ],
        [
          "Nephelium lappaceum, il rambutan, è un albero tropicale di medie dimensioni della famiglia delle Sapindaceae, originario del Sud-est asiatico e coltivato ora anche qui in tenuta. È strettamente imparentato con diversi altri frutti tropicali commestibili, tra cui il litchi, il longan, il pulasan e il mamoncillo. Il nome deriva dalla parola malese-indonesiana 'rambut', che significa 'capelli', per le numerose spine simili a peli che ricoprono il frutto. L'albero cresce bene nei climi caldi e umidi con piogge ben distribuite.",
          "Uno sguardo rapido all'albero stesso:",
          "Il valore del rambutan va ben oltre la sua caratteristica buccia pelosa:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["Portamento","Fusti","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Proprietà Medicinali","Importanza Ecologica"],
        ],
        [
          [],
          ["Altezza","Foglie","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Proprietà Medicinali","Importanza Ecologica"],
          ["Tè Aromatizzato all'Ananas"],
        ],
        [
          [],
          ["Altezza","Foglie","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Medicina e Cura dei Capelli","Importanza Ecologica"],
        ],
        [
          [],
          ["Altezza","Foglie","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Proprietà Medicinali","Importanza Ecologica"],
        ],
        [
          [],
          ["Altezza","Foglie","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Proprietà Medicinali","Importanza Ecologica"],
        ],
        [
          [],
          ["Altezza","Foglie","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Benefici per la Salute","Importanza Ecologica"],
        ],
        [
          [],
          ["Altezza","Foglie","Fiori","Frutto","Habitat"],
          ["Usi Culinari","Proprietà Medicinali","Importanza Ecologica"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["Un cactus rampicante o strisciante che può raggiungere i 5-10 metri con un sostegno.","Fusti verdi, carnosi, a sezione triangolare, con piccole spine lungo i bordi.","Fiori grandi, bianchi, profumati, che sbocciano di notte, lunghi fino a 30 centimetri.","Frutto ovale o a forma di pera, con buccia rosa o rossa brillante e polpa bianca o rossa punteggiata di minuscoli semi neri.","Climi tropicali e subtropicali. Predilige un terreno sabbioso o argilloso ben drenato e piena esposizione al sole."],
          ["Si mangia fresco, si aggiunge a insalate di frutta, frullati e dessert, oppure si trasforma in succhi e marmellate. Il suo sapore delicatamente dolce e la consistenza croccante lo rendono un rinfrescante piacere tropicale.","Ricco di antiossidanti, vitamina C e fibre, il frutto del drago sostiene il sistema immunitario, la digestione e la vitalità della pelle. I suoi semi contengono acidi grassi benefici per il cuore.","I suoi fiori forniscono nettare a impollinatori notturni come pipistrelli e falene, e la sua resistenza alla siccità sostiene un'agricoltura sostenibile nelle regioni aride."],
        ],
        [
          [],
          ["Alta fino a 1-1,5 metri.","Foglie lunghe, a forma di spada, robuste, con bordi spinosi, che formano una densa rosetta.","Piccoli fiori viola o rossastri disposti in un compatto grappolo a spirale che in seguito si fondono per formare il frutto.","Un frutto composto formato da bacche fuse, giallo dorato a maturazione, coronato da un ciuffo di foglie spinose.","Climi tropicali e subtropicali con piena esposizione al sole e terreno sabbioso o argilloso ben drenato."],
          ["Si mangia fresco, spremuto, o utilizzato in piatti, dessert e bevande. Comune anche in marmellate, caramelle, e come guarnizione per pizza o insalate.","Ricco di vitamina C, manganese, e dell'enzima bromelina, l'ananas favorisce la digestione, rafforza il sistema immunitario, e aiuta a ridurre l'infiammazione.","La sua coltivazione favorisce la conservazione del suolo e i sistemi agroforestali. Il fogliame denso della pianta aiuta a prevenire l'erosione, e i suoi sottoprodotti possono essere usati per mangime animale e compostaggio.","Un'infusione tropicale che unisce la dolcezza dell'ananas maturo alla morbida ricchezza del tè nero di Ceylon. Offre un equilibrio tra sapore fruttato e calore del tè, gustoso caldo o freddo."],
        ],
        [
          [],
          ["Tipicamente alto 15-20 metri.","Foglie dentellate, verde scuro, alcune delle quali diventano rosso brillante prima di cadere.","Piccoli fiori bianchi a forma di campana che pendono in delicati grappoli.","Frutto liscio, ovale, verde oliva, dal sapore aspro o astringente e con un seme duro.","Foreste pluviali di pianura, foreste sempreverdi e orti familiari. Predilige un terreno ben drenato."],
          ["Comunemente mangiato crudo, cucinato in curry, o messo sott'aceto per preparare il noto 'Weralu Achcharu' sri-lankese. Ricco di vitamina C e antiossidanti.","Le foglie di Weralu sono un trattamento naturale tradizionale per capelli lisci e lucenti. Varie parti dell'albero sono usate anche per la salute digestiva e le proprietà antinfiammatorie.","L'albero sostiene la biodiversità locale, fornendo cibo a uccelli e insetti frugivori, ed è una parte vitale degli ecosistemi delle foreste tropicali."],
        ],
        [
          [],
          ["Alto 5-10 metri.","Foglie grandi, profondamente lobate, disposte a spirale in cima al tronco.","Fiori carnosi, cerosi, leggermente profumati. Possono essere maschili, femminili o ermafroditi.","Una grande bacca con polpa morbida arancione o gialla e una cavità centrale piena di semi neri.","Regioni tropicali e subtropicali. Richiede terreno ben drenato e pieno sole."],
          ["La papaya matura si mangia fresca o in insalate, mentre quella verde si cucina come verdura. I semi sono commestibili con un sapore pepato, e l'enzima papaina è usato come intenerente per la carne.","Ricca di vitamina C e A, la papaina della papaya favorisce la digestione. Gli estratti di foglie sono usati in alcune culture per trattare la febbre dengue e le condizioni della pelle.","L'albero fornisce una chioma a crescita rapida e una fonte di cibo per vari uccelli, pipistrelli frugivori e insetti negli ecosistemi tropicali."],
        ],
        [
          [],
          ["Alto solitamente 3-10 metri.","Foglie opposte, semplici, da ellittiche a ovate, lunghe 5-15 centimetri con venature prominenti.","Fiori bianchi, solitari o in gruppi, con quattro o cinque petali e numerosi stami.","Una bacca rotonda o a forma di pera con buccia commestibile, polpa bianca o rosa, e molti piccoli semi.","Climi tropicali fino a subtropicali. Prospera in terreni ben drenati ma si adatta a varie condizioni."],
          ["Si mangia fresco o si trasforma in marmellate, gelatine, succhi e paste. Il frutto è eccezionalmente ricco di vitamina C e pectina.","Le foglie di guava vengono infuse in tè per trattare la diarrea e i disturbi digestivi. Anche la corteccia e il frutto hanno proprietà antimicrobiche e antiossidanti.","Gli alberi di guava forniscono cibo a numerosi uccelli e mammiferi, che aiutano nella dispersione dei semi, e sono abbastanza robusti da fungere da specie pioniere su terreni degradati."],
        ],
        [
          [],
          ["Alta 5-12 metri.","Foglie composte, lunghe 15-30 centimetri, con foglioline sensibili.","Fiori piccoli, a forma di campana, dal rosa al lilla, riuniti in grappoli.","Una drupa carnosa a forma di stella, lunga 5-15 centimetri, che diventa gialla a maturazione.","Regioni tropicali e subtropicali. Prospera in terreno ben drenato e pieno sole."],
          ["Comunemente mangiata fresca, usata in insalate di frutta, o come guarnizione. Anche spremuta, trasformata in marmellate, o cucinata in piatti asiatici salati.","Ricca di vitamina C, potassio, e antiossidanti. Sostiene il sistema immunitario e possiede proprietà antinfiammatorie.","L'albero fornisce cibo e habitat a vari uccelli tropicali e insetti benefici, contribuendo alla biodiversità locale."],
        ],
        [
          [],
          ["Alto 12-20 metri.","Foglie sempreverdi, alterne, lunghe 10-30 centimetri, con 3-11 foglioline.","Fiori piccoli, senza petali, a forma di disco, di 2,5-5 millimetri, riuniti in pannocchie erette all'apice dei rami.","Una drupa da rotonda a ovale con un solo seme, lunga 3-6 centimetri. La buccia rossastra (raramente arancione o gialla) è ricoperta di spine morbide e carnose.","Pianure tropicali con elevata umidità e piogge abbondanti. Prospera in terreni ricchi, profondi e ben drenati."],
          ["La polpa dolce e succosa si mangia soprattutto fresca. Si usa anche per marmellate e gelatine, o si conserva sciroppata in scatola. I semi, pur amari, in alcune culture vengono talvolta tostati e mangiati.","Foglie, corteccia e buccia del frutto sono state usate nella medicina tradizionale per curare febbri e diarrea e per mantenere la pelle sana.","Gli alberi di rambutan sostengono la biodiversità locale, fornendo cibo a vari uccelli e insetti. Sono anche importanti nei sistemi agroforestali del Sud-est asiatico."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["Aromatizzato Naturalmente | Morbido e Rinfrescante | Qualità Premium"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15 minuti",
    },
    "tea-factory": {
      name: "La Fabbrica del Tè",
      heroTagline: "L'edificio principale della fabbrica della tenuta stessa.",
      sectionHeadings: ["La Fabbrica del Tè"],
      sectionBodies: ["L'edificio principale della fabbrica è dove la foglia raccolta viene trasformata in tè finito, dalla pesatura fino al confezionamento. Questa tappa offre una panoramica del piano di fabbrica in funzione e delle attrezzature usate in ogni fase: pesatura, appassimento, arrotolamento, fermentazione (ossidazione), essiccazione, selezione del tè (classificazione) e confezionamento finale, in quest'ordine. Una fabbrica del tè in funzione esegue l'intera sequenza dalla pesatura al confezionamento sotto lo stesso tetto, sincronizzata da vicino con l'arrivo giornaliero delle foglie. La foglia in arrivo viene pesata per registrare il raccolto del giorno prima che inizi la lavorazione. Ai visitatori che percorrono il piano di fabbrica viene chiesto di indossare una retina per capelli, una mascherina e calzature protettive, in linea con gli standard igienici della struttura."],
      duration: "10-15 minuti",
    },
    "handmade-factory": {
      name: "Fabbrica di Tè Artigianale",
      heroTagline: "Uno scaffale a vassoi della Fabbrica di Tè Fatto a Mano della tenuta stessa.",
      sectionHeadings: [
        "Fabbrica di Tè Artigianale",
        "Appassimento e Arrotolamento",
        "Tè Verde, Essiccazione e l'Edificio",
        "Cosa Rende Diverso il Tè Fatto a Mano",
      ],
      sectionBodies: [
        "Oltre alla produzione meccanizzata, parte del tè viene lavorato interamente a mano, in ogni fase, senza macchine. La maggior parte delle qualità artigianali speciali della tenuta, tra cui Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow, il Blooming Tea legato a mano, e miscele infuse di fiori come il tè al loto, vengono rifinite qui anziché nella fabbrica principale del tè nero. (Il Vita Glow è fatto dalla gemma del germoglio verde, a differenza del germoglio viola di Golden e Silver Tip.)",
        "Qui l'appassimento avviene in modo naturale, in una piccola vasca monitorata con un igrometro, senza le ventole ad aria forzata della fabbrica principale, portando l'umidità intorno al 50% prima dell'arrotolamento. La foglia viene poi arrotolata a mano su un vassoio, giudicata al tatto più che con l'orologio. Per gli ordini all'ingrosso più grandi, piccoli rulli meccanici subentrano per lo stesso scopo, dato che l'arrotolamento a mano da solo non riesce a tenere il passo con i volumi.",
        "Una macchina dedicata al tè verde, che cuoce a vapore e pressa la foglia, gestisce quella qualità separatamente, anche se al momento è fuori servizio per una piccola riparazione. Una volta cotta a vapore, la foglia riposa all'esterno per perdere l'umidità superficiale, poi viene arrotolata a mano per farne uscire colore, forza, aroma e gusto, prima di un ultimo passaggio nell'essiccatore. Il tempo di essiccazione varia da un piccolo produttore all'altro. Il piccolo forno dell'edificio funge anche da forno per snack a base di tè come i biscotti. L'essiccazione, fatta subito dopo l'arrotolamento, avviene qui su due essiccatori separati, uno tradizionale a legna, uno elettrico, ciascuno con 34 vassoi, entrambi usati anche per altri prodotti in piccoli lotti, dal cardamomo ai chiodi di garofano, allo zenzero.",
        "Questa tappa spiega cosa distingue il tè fatto a mano dalla produzione di linea in fabbrica. L'arrotolamento e la lavorazione a mano producono lotti più piccoli con più variazione tra le foglie, spesso apprezzati per il loro carattere distintivo. I tè fatti a mano rientrano in due grandi categorie. La prima comprende quelli fermentati in stile tè nero (riconoscibili dal colore nero), che includono il Purple Tea nonostante il suo germoglio d'origine insolito. La seconda comprende quelli non fermentati come il White Tea, che saltano completamente la fermentazione e vanno direttamente all'essiccazione.",
      ],
      duration: "10 minuti",
    },
    "tea-center": {
      name: "Centro del Tè",
      heroTagline: "Visitatori che degustano il tè al banco di degustazione della tenuta.",
      sectionHeadings: [
        "Centro del Tè",
        "Preparazione e Degustazione",
        "Qualità Quotidiane e Tè da Supermercato",
        "Le Qualità più Pregiate e i Mercati di Esportazione",
        "Miscele di Erbe e Spezie",
      ],
      sectionBodies: [
        "Il tour si conclude al centro del tè, dove un panel di degustazione controlla ogni lotto, non solo qui ma anche prima, ogni volta che il tè lascia la fabbrica principale per il mercato locale o arriva per il confezionamento, alla ricerca di difetti come sovra-fermentazione, sotto-fermentazione o bruciature. Scarta tutto ciò che non supera il controllo prima della vendita e annota anche i problemi minori per informare la produzione futura. Qui sono esposte altre due specialità in piccoli lotti della fabbrica artigianale: il Flower Chakra e il Tea Coin.",
        "Questi tè artigianali possono essere re-infusi fino a tre volte usando acqua riscaldata a circa 80°C anziché bollente. Ogni infusione dura circa 2, 5 e 8 minuti, con acqua calda fresca ogni volta, a differenza del tè nero standard, che si prepara una sola volta a piena ebollizione. La degustazione segue un metodo simile a quello del vino: prima si annusa, poi si sorseggia rumorosamente per far passare il tè sulle papille gustative ai lati della lingua con un sorso d'aria. Il panel sputa anziché deglutire mentre assaggia fino a 50 tè al giorno, anche se i visitatori sono invitati a bere davvero ciò che assaggiano. Il tè nero preparato correttamente richiede circa 2,5-3 minuti di infusione coperta, non una semplice immersione veloce.",
        "Il BOPF e il BOPF Special sono le qualità che la maggior parte degli sri-lankesi beve quotidianamente. Il Dust e il Dust 1, le qualità più basse, non vengono mai inviate ai mercati di esportazione, e sono ciò che tipicamente finisce, con l'aggiunta di colorante, nelle bustine di tè economiche del supermercato: ecco perché il colore appare non appena vengono immerse, invece che dopo un'infusione corretta. Gran parte di ciò che si vende nei supermercati è anche mescolato con tè più economico acquistato altrove, a differenza dei tè non miscelati e a origine unica della tenuta.",
        "Le qualità più pregiate, cioè FF Extra Special, FF Special, FBOP, provengono solo dall'1% circa del raccolto, la parte più immatura della gemma, e si vendono a circa 25 dollari per 100g. Qualità più abbondanti come OPA e OP costano circa 5-6 dollari per 200g. Le particelle bianche visibili nelle qualità più pregiate aggiungono dolcezza extra e vanno per lo più agli acquirenti europei, mentre i mercati arabi tendono a preferire una tazza più forte.",
        "Oltre al tè, la tenuta miscela il proprio tè verde e nero (circa il 90%) con erbe locali (circa il 10%), gotukola, heenbovitiya e moringa, e produce tè speziati Masala, alla Cannella e allo Zenzero dalle proprie spezie. La ricetta del masala usa sette spezie sri-lankesi, tra cui cardamomo, cannella, zenzero e pepe nero (le altre restano segrete). Per il tè al latte si consiglia il masala o il BOP.",
      ],
      duration: "10-15 minuti",
    },
    "coconut-field": {
      name: "Campo di Cocco",
      heroTagline: "L'\"Albero della Vita\", un gigante costiero di cui non si spreca quasi nulla.",
      sectionHeadings: ["La Palma da Cocco", "Caratteristiche", "Usi e Benefici", "Un Assaggio di Cocco"],
      sectionBodies: [
        "La palma da cocco (Cocos nucifera) è una palma alta della famiglia delle Arecaceae. È ampiamente coltivata nelle regioni costiere tropicali di tutto il mondo. Conosciuta come l'\"Albero della Vita\", ogni sua parte è utile: dal frutto nutriente e dall'acqua rinfrescante al legno, alle foglie e alle fibre. L'albero prospera in terreni sabbiosi e ben drenati e resiste bene all'alta salinità, il che lo rende comune lungo le coste.",
        "Uno sguardo rapido alla palma stessa:",
        "Il valore della palma da cocco va ben oltre il frutto stesso:",
        "Questa tappa offre un assaggio pratico di quanto appena descritto. Ai visitatori viene offerta una king coconut fresca, aperta al momento e sorseggiata direttamente con una cannuccia, ancora fresca dall'albero.",
      ],
      itemHeadings: [
        [],
        ["Altezza", "Foglie", "Fiori", "Frutto", "Habitat"],
        ["Usi Culinari", "Proprietà Medicinali", "Importanza Ecologica"],
      ],
      itemBodies: [
        [],
        [
          "Alta fino a 30 metri.",
          "Grandi fronde piumose, lunghe dai 4 ai 6 metri.",
          "Fiori piccoli e giallastri disposti in infiorescenze ramificate.",
          "Una grande drupa monoseme (la noce di cocco) con una buccia fibrosa e un guscio duro che racchiude la polpa bianca e l'acqua di cocco.",
          "Aree costiere tropicali. Prospera in terreni sabbiosi e salini con piena esposizione al sole.",
        ],
        [
          "L'acqua di cocco è una bevanda rinfrescante, e la polpa bianca (copra) è usata in cucina, nella panificazione e nell'estrazione dell'olio. Il latte e la crema di cocco sono essenziali nelle cucine tropicali.",
          "L'olio di cocco ha proprietà antimicrobiche e idratanti. L'acqua di cocco idrata ed è ricca di elettroliti, a sostegno della salute renale e cardiaca.",
          "Le palme da cocco aiutano a stabilizzare i suoli costieri e a prevenire l'erosione. Forniscono ombra e habitat a numerosi organismi costieri e sostengono gli ecosistemi locali.",
        ],
      ],
      duration: "5-10 minuti",
    },
    introduction: {
      name: "Introduzione al Tè di Ceylon",
      heroTagline: "Il Simbolo di Qualità del tè di Ceylon, visto su un cartello nella tenuta.",
      sectionHeadings: [
        "Tè di Ceylon: Simbolo di Qualità",
        "Dal Caffè al Tè",
        "La Nascita di un'Industria",
        "Tè di Ceylon di Pianura",
        "Un'Accoglienza Tradizionale",
      ],
      sectionBodies: [
        "Fin dall'inizio del 1800, il nome \"Ceylon\" è stato sinonimo di tè. La storia del tè di Ceylon risale al dominio britannico in Sri Lanka, oltre duecento anni fa.",
        "La prima pianta di tè registrata in Sri Lanka arrivò nel 1824, quando gli inglesi portarono una pianta di tè dalla Cina e la piantarono nel Giardino Botanico Reale di Peradeniya per uso non commerciale. Nel 1839 arrivarono ulteriori colture di tè da Assam e Calcutta a scopo sperimentale. La vera nascita delle piantagioni di tè in Sri Lanka, però, arrivò con il declino dell'unica industria di successo dell'isola: quella del caffè. Nel 1869 le fiorenti piantagioni di caffè dello Sri Lanka furono colpite da una nuova malattia delle piante chiamata ruggine del caffè, e l'industria del caffè fu spazzata via in meno di un decennio. Ebbe così inizio la coltivazione di massa del tè in Sri Lanka.",
        "La storia del tè di Ceylon iniziò nel 1867, su un terreno di 19 acri nella tenuta di Loolecondera a Kandy, piantato da James Taylor, un ex coltivatore di caffè scozzese, come parte di un esperimento di diversificazione. Nel corso degli anni, si sviluppò nelle sette regioni tè dello Sri Lanka: Kandy, Uva, Ruhuna (Sud), Udapussellawa, Nuwara Eliya, Dimbula e Sabaragamuwa.",
        "Il tè d'alta quota (sopra circa 1.200 m, come a Nuwara Eliya e Uva) tende a essere delicato e aromatico. Il tè di pianura (sotto circa 600 m, come quello prodotto qui) è generalmente più forte e scuro. Questa tenuta è una produttrice di pianura, o 'Pahatharata', situata in particolare nella regione tè di Ruhuna, una delle tre classificazioni geografiche del tè di Ceylon, insieme all'alta quota ('Udarata') e alla media quota ('Medarata').",
        "I visitatori vengono tradizionalmente accolti con 'Ayubowan', un saluto singalese che significa 'possa tu vivere a lungo', talvolta di persona dal presidente stesso della tenuta, Anura Athukorala.",
      ],
      duration: "5-10 minuti",
    },
    "jaggery-palm": {
      name: "Palma da Jaggery (Kithul)",
      heroTagline: "Da un'imponente palma dalle foglie a coda di pesce allo sciroppo e al jaggery tradizionali dello Sri Lanka.",
      sectionHeadings: ["La Palma Kithul", "Caratteristiche", "Usi e Benefici"],
      sectionBodies: [
        "La palma kithul (Caryota urens), o palma dalle foglie a coda di pesce, è una palma alta ed elegante presente in Sri Lanka, India e altri paesi tropicali asiatici, apprezzata per i suoi molti usi. Il suo prodotto più noto è la linfa dolce raccolta dagli steli fiorali, fatta bollire per produrre il tradizionale sciroppo e jaggery di kithul. L'albero è noto anche per il suo tronco robusto e fibroso e per le sue belle foglie a forma di coda di pesce.",
        "Uno sguardo rapido alla palma stessa:",
        "Il valore della palma kithul va ben oltre il suo sciroppo e jaggery:",
      ],
      itemHeadings: [
        [],
        ["Altezza", "Foglie", "Fiori", "Frutto", "Habitat"],
        ["Usi Culinari", "Proprietà Medicinali", "Importanza Ecologica"],
      ],
      itemBodies: [
        [],
        [
          "Alta dai 12 ai 20 metri.",
          "Grandi foglie bipennate con foglioline a forma di coda di pesce, lunghe dai 3 ai 5 metri.",
          "Fiori bianco crema portati in lunghi grappoli pendenti, dalla cima del tronco verso il basso.",
          "Frutto piccolo e rotondo con cristalli irritanti sulla superficie. Non commestibile.",
          "Foresta pluviale tropicale, valli umide e pendii collinari ombreggiati dello Sri Lanka e dell'India meridionale.",
        ],
        [
          "La linfa dolce viene fatta bollire per produrre lo sciroppo e il jaggery di kithul, dolcificanti tradizionali dello Sri Lanka. La stessa linfa può anche essere fermentata in toddy o distillata in arrack, e il midollo interno può fornire un amido simile al sago.",
          "Lo sciroppo di kithul è considerato nella tradizione dello Sri Lanka un energizzante naturale e si ritiene abbia proprietà antiossidanti e antinfiammatorie. La linfa è usata nella medicina tradizionale per favorire la digestione e ridurre la stanchezza.",
          "La palma kithul sostiene la biodiversità fornendo habitat e ombra nelle foreste tropicali. Le sue radici profonde aiutano a prevenire l'erosione del suolo nelle regioni collinari e umide e contribuiscono alla stabilità dei bacini idrici.",
        ],
      ],
      duration: "5-10 minuti",
    },
    pruning: {
      name: "Potatura",
      heroTagline: "I cartelli in loco della tenuta che segnano le sue due fasi di potatura.",
      sectionHeadings: ["Potatura"],
      sectionBodies: ["Prima della potatura, la tenuta lascia deliberatamente crescere la pianta di tè per un periodo anziché tagliarla subito. Questo lascia che la nuova crescita si sviluppi completamente, così la pianta accumula nutrimento. Solo una volta completato questo accumulo inizia la potatura, che taglia la pianta fino a un'altezza di circa il ginocchio. I cartelli in loco indicano questo come due fasi denominate: il primo taglio incrociato (Palamu Haras Kapuma) porta il cespuglio a circa 9-12 pollici (22-30 cm), e il secondo taglio incrociato (Dewana Haras Kapuma) lo riporta a circa 16-18 pollici (40-45 cm). Lasciare prima crescere la pianta, anziché potarla secondo un programma fisso indipendentemente dalle condizioni, dà alla pianta il tempo di convogliare il nutrimento verso l'alto prima di essere tagliata."],
      duration: "5 minuti",
    },
    polytunnel: {
      name: "Serra e Tunnel Coltivazione",
      heroTagline: "Il tunnel di coltivazione della tenuta, già al lavoro con le sue prime colture.",
      sectionHeadings: ["Informazioni sulla Serra e sul Tunnel di Coltivazione", "Irrigazione", "Tempi di Raccolta", "Testa di Controllo Fertirrigazione", "Malu Miris (Peperone)", "Amu Miris (Peperoncino)", "Nai Miris", "Gedi Gowa (Cavolo)", "Athu Gowa (Cavolo Rosso)", "Bonchi (Fagiolini)", "Raabu (Ravanello)", "Carota", "Porri", "Cetriolo", "Piantina di Pomodoro"],
      sectionBodies: [
        "Accanto a una serra già esistente, la tenuta sta costruendo un tunnel per coltivare una varietà di ortaggi propri. Tra questi ci sono peperoncini Scotch Bonnet e peperoncini verdi, peperoni, cetriolini, pomodori, peperoni dolci, cavoli, ravanelli, fagiolini, porri, cipollotti e carote. Una volta completato, gli ospiti del villa o della cabana potranno raccogliere di persona, freschi, gli ortaggi coltivati proprio qui. La copertura semitrasparente di un tunnel di coltivazione funziona un po' come il vetro di una serra, trattenendo il calore e lasciando passare la luce mentre tiene fuori le piogge monsoniche intense e molti parassiti comuni. Queste condizioni permettono alla tenuta di coltivare ortaggi che altrimenti non riuscirebbe a gestire in modo affidabile in pieno campo, ed estendere la stagione di coltivazione oltre quanto consentirebbero le aiuole all'aperto.",
        "Ogni coltura segue il proprio programma di irrigazione, alternando l'irrigazione a goccia a livello delle radici con la nebulizzazione dall'alto a seconda della fase di crescita. La nebulizzazione aiuta soprattutto la germinazione precoce e il raffreddamento per colture come carote e ravanelli, mentre l'irrigazione a goccia diventa il metodo principale una volta iniziata la fruttificazione per colture come il pomodoro. I due metodi servono a scopi diversi. La nebulizzazione mantiene l'aria e la superficie del terreno abbastanza umide da far attecchire semi giovani e piantine, mentre l'irrigazione a goccia porta l'acqua direttamente alla zona radicale una volta che le piante sono più grandi, usando meno acqua in totale e mantenendo le foglie asciutte per ridurre il rischio di malattie fungine.",
        "Il tempo per il primo raccolto varia molto da coltura a coltura, da appena 25-35 giorni per i ravanelli fino a 90-120 giorni per i porri, quindi il tunnel dovrebbe avere sempre qualcosa pronto da raccogliere in quasi ogni momento della stagione. Coltivare fianco a fianco una gamma così ampia di ortaggi a maturazione rapida e lenta è di per sé una scelta deliberata, poiché scagliona naturalmente i raccolti invece di far sì che tutto sia pronto, o finito, nello stesso momento.",
        "Questa testa di controllo alimenta le linee a goccia che arrivano a ogni sacco di coltivazione. Comprende un filtro per trattenere i sedimenti, un manometro, valvole di intercettazione per isolare le sezioni di tubo, e due serbatoi di fertilizzante dotati di un iniettore venturi che dosa il fertilizzante liquido direttamente nell'acqua di irrigazione mentre la attraversa, così ogni pianta viene irrigata e nutrita nello stesso passaggio.",
        "Con le sue foglie ovali lucide e appuntite disposte in coppie opposte, questa piantina è Malu Miris, un peperone (Capsicum annuum). È coltivato qui in un sacco di coltivazione riempito di fibra di cocco, con un tubicino a goccia già portato alla sua base.",
        "Questa piantina è Amu Miris, un peperoncino (Capsicum annuum). In questa fase iniziale le sue foglie sono quasi indistinguibili da quelle del peperone, poiché entrambi appartengono alla stessa specie coltivata per usi diversi.",
        "Il nome Nai Miris significa 'peperoncino cobra' in singalese. È Capsicum chinense, una specie diversa e generalmente più piccante degli altri peperoncini della tenuta, imparentata con varietà come l'habanero e lo Scotch Bonnet.",
        "Le foglie più tonde e dall'aspetto leggermente ceroso di questa piantina appartengono a Gedi Gowa, che significa letteralmente 'cavolo a palla': è il comune cavolo a testa (Brassica oleracea var. capitata), messo a dimora qui molto prima che inizi a formarsi la testa.",
        "Le foglie rosso-violacee di questa piantina appartengono ad Athu Gowa, che significa letteralmente 'cavolo a ramo': è una varietà di cavolo più sciolta e priva di testa (Brassica oleracea var. acephala), anziché del tipo a palla.",
        "Queste foglie larghe, a forma di cuore, appartengono a Bonchi, fagiolini (Phaseolus vulgaris). Una volta avviata è una coltura rampicante, con un portamento ben diverso dagli ortaggi bassi che la circondano.",
        "Questa piccola piantina, ancora allo stadio di cotiledone, è Raabu, ravanello (Raphanus sativus). È una delle colture più rapide del tunnel a raggiungere il raccolto, pronta in appena 25-35 giorni.",
        "La carota (Daucus carota subsp. sativus) si riconosce già a questo stadio dalle sue prime foglie sottili, simili a fili d'erba, ben diverse dalle larghe foglie cotiledonari degli altri ortaggi coltivati qui.",
        "I porri (Allium ampeloprasum) emergono come una singola lama sottile, tra le colture più lente del tunnel a raggiungere il raccolto. Può richiedere fino a 90-120 giorni dalla semina.",
        "Le due larghe foglie cotiledonari tonde di questa piantina sono quelle di un cetriolo da insalata (Cucumis sativus), prima che compaiano le sue foglie vere, più simili a un cuore.",
        "Questa piantina di pomodoro mostra già le foglie lobate, dentate e leggermente pelose tipiche della pianta. Il pomodoro è la coltura citata in precedenza come esempio di quelle che passano dalla nebulizzazione all'irrigazione a goccia una volta iniziata la fruttificazione.",
      ],
      duration: "5 minuti",
    },
    "mushroom-hut": {
      name: "Capanna dei Funghi",
      sectionHeadings: ["Un Giardino Diverso", "Le Varietà di Funghi Ostrica", "Substrato e Micelio", "Ciclo di Raccolta", "Nutrizione e Benefici per la Salute"],
      sectionBodies: [
        "Accanto alle sue colture di tè, spezie e frutta, la tenuta mantiene una capanna dedicata ai funghi. È una piccola struttura ombreggiata costruita per mantenere le condizioni buie, fresche e umide di cui i funghi hanno bisogno per fruttificare, anziché il sole e la circolazione d'aria per cui vengono coltivati il resto dei giardini.",
        "La capanna è allestita per coltivare diverse varietà di funghi ostrica: l'Ostrica Americana (Pleurotus pulmonarius), l'Ostrica del Bhutan, l'Ostrica Nera, l'Ostrica Rosa (Pleurotus djamor), e il Fungo Abalone (Pleurotus cystidiosus). Tutti sono coltivati su un substrato di paglia o segatura anziché sul terreno. Appartengono tutti al genere Pleurotus, riconoscibili dai loro cappelli a forma di ventaglio o di ostrica che crescono in mensole fitte e sovrapposte direttamente dal substrato anziché su steli singoli. Il colore è il principale elemento che distingue una varietà dall'altra, dal bianco e grigio al rosa, all'oro, o quasi al nero, mentre il sapore delicato e leggermente sapido resta pressoché lo stesso in tutte.",
        "La coltivazione parte dal substrato stesso: paglia o segatura, lo stesso materiale alla base dell'approccio economico e basato sugli scarti della tenuta. Questo viene inzuppato e pastorizzato con il calore per eliminare muffe e batteri concorrenti, prima di essere mescolato con il micelio innesto, grano completamente colonizzato dal micelio del fungo, e confezionato in sacchi o blocchi forati. Quei blocchi vengono poi lasciati al buio per un 'periodo di colonizzazione' di due o tre settimane, durante il quale il micelio bianco si diffonde in tutto il substrato. Solo dopo, le condizioni buie, fresche e umide della capanna subentrano per innescare la fruttificazione.",
        "Coltivare funghi in questo modo è un modo economico e sostenibile per una fattoria di diversificarsi oltre la sua coltura principale, spesso utilizzando rifiuti agricoli come la paglia come substrato di crescita. Un solo lotto di substrato produce diversi raccolti nell'arco di diverse settimane. Ogni blocco produce in genere da due a quattro di queste ondate di raccolto, distanziate all'incirca di una o due settimane l'una dall'altra, con la prima ondata la più abbondante e le rese che poi calano gradualmente. I funghi vengono staccati ruotandoli via in grappoli interi anziché tagliati, poiché i monconi rimasti possono marcire e favorire una contaminazione che rovinerebbe l'ondata successiva.",
        "La segnaletica della tenuta stessa evidenzia il lato nutrizionale di ogni varietà: l'Ostrica Americana, l'Ostrica Rosa e il Fungo Abalone sono descritti come ricchi di proteine, vitamine e antiossidanti, con benefici legati al supporto immunitario, alla salute cardiaca e digestiva, alla riduzione dell'infiammazione e all'abbassamento del colesterolo.",
      ],
      duration: "5 minuti",
    },
  },
  ar: {
    plucking: {
      name: "القطاف",
      heroTagline: "زوار يقطفون الشاي يدويًا في حديقة المزرعة الخاصة بها.",
      sectionHeadings: ["القطاف"],
      sectionBodies: ["تبدأ كل ورقة في حديقة الشاي، حيث يقطف العمال يدويًا كل برعم حتى ما يسميه الموظفون 'ديكا هامارا'، أي ورقتان ونصف، وغالبًا ثلاث أوراق ونصف، بدلاً من القاعدة الصارمة المتمثلة في ورقتين وبرعم واحد. هذا المعيار الدقيق للقطف هو ما يمنح شاي سيلان طابعه الرقيق. وتُترك الأوراق الأكثر خشونة على الشجيرة. ويختلف العدد الدقيق للأوراق المقطوفة بين الشاي الأسود والشاي الأخضر. لا يُستخدم سوى النمو الأحدث. القطف اليدوي يحمي الشجيرة ويختار الأوراق ذات أعلى تركيز من مركبات النكهة، وهو أمر لا يمكن للآلات محاكاته عند هذا المستوى من الجودة."],
      duration: "تُقطف الأوراق يوميًا على مدار العام، وتُنقل بسرعة إلى المصنع خلال ساعات للحفاظ على نضارتها.",
    },
    withering: {
      name: "الذبول",
      sectionHeadings: ["تحميل الأحواض", "دورة الـ12 ساعة", "فقدان الرطوبة", "لماذا يُعد الذبول مهمًا"],
      sectionBodies: [
        "تُوزن الأوراق القادمة من الحقل أولاً لتسجيل محصول اليوم. ثم تُفرش بطبقة رقيقة على أحواض طويلة يبلغ طولها 85 قدمًا وعرضها 6 أقدام. كل حوض مزود بمروحة قطرها 46 بوصة تعمل بسرعة 960 دورة في الدقيقة لدفع الهواء عبر الأوراق وإزالة الرطوبة تدريجيًا، وهو ما تسميه المزرعة عملية الذبول 'الحديثة'. وبمعدل تحميل يبلغ نحو 2.5 كجم لكل قدم مربع، يستوعب الحوض الواحد نحو 1,250 كجم من الأوراق الخضراء.",
        "تبقى الأوراق في الحوض لمدة 12 ساعة، وتُقلَب يدويًا كل 4 ساعات. وخلال تلك الدورة تُسخَّن من الأسفل لمدة 3 إلى 4 ساعات، وتُرخى مرة أخيرة قبل تفريغها في الصباح الباكر. تُوزن الأوراق الذابلة مرة أخرى قبل الانتقال إلى مرحلة اللف.",
        "من كل 100 كجم من الأوراق الخضراء، تُزال نحو 43 كجم من الماء، وهو رقم يُتحقق منه باختبار 2.5 كجم من الأوراق في صندوق مساحته قدم مربع واحد. وتبقى الأوراق برطوبة تتراوح بين 57% و58%، فتصبح مرنة وطيّعة وجاهزة للف دون أن تتكسر.",
        "يوازن الذبول الرطوبة عبر الورقة ويسمح للإنزيمات الطبيعية ببدء التغيرات الكيميائية التي ستشكل لاحقًا نكهة الشاي ولونه.",
      ],
      duration: "تستمر هذه المرحلة 12 ساعة كاملة، وتُقلَب الأوراق كل 4 ساعات.",
    },
    rolling: {
      name: "اللف",
      sectionHeadings: ["لَيّ الورقة وكسرها", "اللفة الأولى", "اللفة الثانية", "لماذا يُعد اللف مهمًا"],
      sectionBodies: [
        "تمر الأوراق الذابلة عبر آلات اللف التي تلوي وتكسر جدران خلايا الورقة، مما يحرر العصائر والزيوت المحبوسة بداخلها ويكسر الورقة إلى جزيئات صغيرة. هنا يتشكل شكل الورقة وقوة الشاي.",
        "تستقبل كل من أسطوانتي التغذية 280 كجم من الأوراق الذابلة. تستغرق اللفة الأولى 20 دقيقة بسرعة 30 إلى 32 دورة في الدقيقة. بعدها تنتقل جزيئات الأوراق الملفوفة (الدوليات) الناتجة عبر ناقل إلى كاسر ملفوف بشبكة سلكية، يُسقط أصغر الجزيئات كـ'الدول الأول' الذي يُرسل إلى التخمير.",
        "أما الأوراق التي لا تمر فتصعد عبر الناقل إلى أسطوانتين ثانويتين، بتغذية مخفّضة بنسبة 12% إلى 14% من الـ280 كجم الأصلية. وهنا تجري لفة ثانية تستغرق 20 دقيقة أخرى بسرعة 32 دورة في الدقيقة، وبعدها يذهب 'الدول الثاني' مباشرة إلى التخمير دون غربلة.",
        "كسر جدران الخلايا يعرّض الإنزيمات للأكسجين، مما يبدأ عملية الأكسدة. تحدد شدة ومدة اللف قوة الشاي النهائي ومظهره. أولى هذه المراحل المتعددة هي لفة تمهيدية لطيفة، والغرض منها تغليف الجزيئات الملتوية بعصارة الورقة نفسها قبل اللف الأقوى الذي يليها.",
      ],
      duration: "لفتان مدة كل منهما 20 دقيقة (40 دقيقة إجمالًا): الأولى بسرعة 30 إلى 32 دورة في الدقيقة، والثانية بسرعة 32 دورة في الدقيقة.",
    },
    fermentation: {
      name: "التخمير (الأكسدة)",
      sectionHeadings: ["أكسدة الورقة", "الحفاظ على نظافة الغرفة", "من الأخضر إلى النحاسي", "ضبط التوقيت بدقة", "الشاي الأسود والأخضر والأبيض والأولونغ"],
      sectionBodies: [
        "تُفرش الأوراق الملفوفة، الدول الأول والثاني معًا، في غرفة باردة ورطبة تُحفظ عند درجة حرارة تتراوح بين 25 و30 درجة مئوية، وتُترك لتتأكسد لمدة 2.5 ساعة. ويُستخدم جهاز ترطيب للحفاظ على رطوبة الهواء الكافية لحدوث التفاعل.",
        "ويجب أن تبقى الغرفة نظيفة تمامًا، خالية من البكتيريا والمياه الراكدة والأوراق القديمة، لأن البكتيريا توقف نشاط الإنزيمات وتفسد اللون والقوة وجودة السائل.",
        "وخلال تلك الساعات الـ2.5 تتحول الورقة الخضراء تدريجيًا إلى لون بني نحاسي، مع تطور كامل للون والقوام والنكهة المرتبطة بالشاي الأسود. ويحدث ذلك كله من الأكسدة الطبيعية فقط، دون أي أصباغ أو إضافات.",
        "هذه هي الخطوة الأهم لتحديد النكهة. يجب ضبط التوقيت بدقة: فإذا كان قصيرًا جدًا يصبح الشاي خفيفًا، وإذا طال أكثر من اللازم يصبح باهتًا وباردًا.",
        "وهذا أيضًا ما يفصل بين أنواع الشاي المصنوعة هنا. يمر الشاي الأسود بمراحل الذبول ثم اللف ثم التخمير ثم التحميص. أما الشاي الأخضر فيتجاوز التخمير تمامًا، مارًّا فقط بالذبول واللف والتجفيف، ويكون أكثر اعتدالًا: يُشرب غالبًا لطابعه الألطف وشبه العلاجي. أما الشاي الأبيض فيتجاوز كلًا من الذبول والتخمير، منتقلاً مباشرة من الورقة الطازجة إلى التبخير والتجفيف. لا ينتج هذا المصنع شاي الأولونغ، الذي يصفه المرشد بأنه نوع مخمّر يشبه الشاي الأسود، يُصنع عبر تبخير وتفريش متكررين يدويًا بدلاً من اللف الآلي.",
      ],
      duration: "يستغرق التخمير 2.5 ساعة لكل من الدول الأول والثاني، قبل أن تنتقل الورقة إلى مرحلة التجفيف.",
    },
    drying: {
      name: "التجفيف (التحميص)",
      sectionHeadings: ["دخول المجفف", "6 أقسام و21 دقيقة", "إيجاد التوازن الصحيح", "النتيجة", "الحفاظ على النضارة", "سلسلة من الشروط"],
      sectionBodies: [
        "قبل الدخول إلى المجفف، تُرخى الأوراق المخمّرة. ثم تمر عبر مجففات الهواء الساخن، بحرارة ناتجة عن حرق الحطب تُسحب بواسطة مروحة رئيسية، وتحافظ هذه المجففات على درجة حرارة دخول تتراوح بين 120 و130 درجة مئوية. وهذا يوقف الأكسدة فورًا ويحافظ على طابع الشاي.",
        "وفي الداخل، يُقسَّم المجفف إلى 6 أقسام. تسقط الأوراق من الدرج العلوي عبر هذه الأقسام إلى الأدراج السفلية، وتتقلب إلى الأمام والخلف أثناء تقدمها، وتخرج بعد 21 دقيقة بالضبط. وعندها ينبغي أن تكون درجة حرارة العادم نحو 80 درجة مئوية (حوالي 140 إلى 150 درجة فهرنهايت).",
        "وهذا المزيج، 120-130 درجة مئوية عند الدخول، و80 درجة مئوية عند العادم، و21 دقيقة، هو ما صُمم المجفف للحفاظ عليه، وهو ما يجعل الأوراق تتحول إلى اللون الأسود بشكل صحيح. فإذا انخفضت درجة حرارة الدخول عن 120 درجة مئوية، تخرج الأوراق غير مجففة جيدًا ومائلة إلى البني حتى لو بلغت درجة حرارة العادم 100 درجة مئوية عن طريق تقليل سماكة طبقة الأوراق. وإذا ارتفعت درجة حرارة الدخول إلى 150 درجة مئوية بينما انخفضت درجة حرارة العادم إلى 75 درجة مئوية، تنتهي الأوراق طرية ومسلوقة بدلاً من أن تكون مجففة بشكل صحيح.",
        "وما يخرج عند الإعدادات الصحيحة هو ورقة الشاي السوداء المقرمشة المعروفة. يلاحظ الزوار الحرارة فورًا، فهذه من أكثر المناطق سخونة في أرضية المصنع.",
        "يوقف التحميص التغيرات الكيميائية في اللحظة المناسبة تمامًا ويقلل الرطوبة من حوالي 45-50% إلى حوالي 2-3%، وهو أمر أساسي لبقاء الشاي طازجًا أثناء التخزين والشحن.",
        "ومع ذلك، فإن الوزن والجودة النهائيين للشاي لا يعتمدان على المجفف وحده. بل يعتمدان على سلسلة من الشروط: أوراق خضراء عالية الجودة، ذبول صحيح، عملية تصنيع صحيحة، تخمير ناجح (وهو الخطوة الأكثر أهمية من بينها جميعًا)، وأخيرًا معالجة صحيحة في المجفف.",
      ],
      duration: "تمر الورقة عبر المجفف في 21 دقيقة بالضبط، ضمن دورة محكمة لدرجات حرارة الدخول والعادم.",
    },
    sorting: {
      name: "الفرز والتصنيف",
      heroTagline: "لافتات درجات الشاي الخاصة بالمزرعة، التي توضح كيفية تصنيف كل درجة.",
      sectionHeadings: [
        "الفرز والتصنيف",
        "التصنيف حسب موقع الورقة على البرعم",
        "آلات التصنيف",
        "الدرجة والقيمة والتصدير",
        "علامات السوق وأسماء الدرجات",
        "المردود ونسبة الإنتاج",
      ],
      sectionBodies: [
        "يبدأ كل من الشاي الأخضر والشاي الأسود من نفس الشجيرة ونفس الأوراق تمامًا. ما يفصل بينهما فعليًا هو مرحلة التخمير (الأكسدة)، وهي مرحلة يمر بها الشاي الأسود ويتخطاها الشاي الأخضر. معظم إنتاج هذا المصنع هو شاي أسود.",
        "عندما تمر الأوراق المجففة عبر آلة التصنيف، تُفصَل في مرور واحد حسب الجزء الذي أتت منه من البرعم الأصلي: الطرف الطري سهل الكسر والأوراق العلوية، أي نحو 2% فقط من كل برعم، تصبح FBOPF Extra Special، وهي أرقى الدرجات وأغلاها. تصبح الأوراق الأسفل درجات قوية مثل BOP وPekoe. تصبح الأوراق الأكثر نضجًا والأدنى موقعًا درجة Dust، وتُستبعد السيقان والبقايا غير القابلة للاستخدام كنفايات (Refuse).",
        "تشمل آلة التصنيف تلك فاصلًا لونيًا بنظام كاميرا يمكنه التمييز بين جزيئات مثل الأوراق والزهور، فيُصفّي كل ما لا ينتمي إليها. وبما أن الإنتاج في سريلانكا يتركز على الشاي الأسود، فإن هذه الخطوة هي ما يزيل ما تبقى من جزيئات بنية غير مكتملة التخمير وبقايا السيقان. تفصل مناخل بأحجام شبكية مختلفة، تُقاس بعدد الثقوب المربعة لكل بوصة وتتراوح من 3 ثقوب لكل بوصة كأخشن مقاس إلى 60 ثقبًا كأدق مقاس، الأوراق أكثر إلى نحو 21 درجة متمايزة حسب حجم الجزيئات عبر عدة مراحل. يمنح فاصل كهروستاتيكي شحنة ساكنة على بكرات لبقايا السيقان البنية المتبقية بحيث يمكن سحبها جانبًا، وتزيل آلات مخصصة الشاي التالف من الدفعة بالكامل. لا يأتي أي من هذا اللون أو الطابع من أصباغ أو إضافات، بل من المعالجة الطبيعية فقط.",
        "تتبع القيمة موقع الورقة على الغصن، وليس حجم الورقة فقط. فكلما كانت الورقة أعلى وأكثر طراوة، ارتفعت درجتها وسعرها. درجة Dust، وليست الأوراق الفاخرة، هي ما ينتهي عادةً في أكياس الشاي المنكّهة. أما أفضل الدرجات مثل FBOPF Extra Special فنادرًا ما تُباع محليًا بسبب قيمتها العالية في أسواق التصدير.",
        "إضافة إلى موقع الورقة على البرعم وحجم الشبكة، يُصنَّف الشاي المفروز أيضًا إلى ثلاث فئات سوقية: First Mark وSecond Mark وThird Mark. تشمل الدرجات الرئيسية المنتَجة هنا OPA وOP وOP1 وBOP1 وFBOP وFF1 وFF وPekoe وPekoe1 وBOP Special وBOPA وFF Extra Special وExtra Special 1 وFF Special، بينما يقع الشاي الأقل قيمة (Off-Grade) ضمن فئات مثل 1A وBM وBP وFNGS وBT.",
        "في المتوسط، تنتج 100 كجم من الأوراق الخضراء نحو 21.5 كجم من الشاي الأسود النهائي المعبأ، أي بنسبة إنتاج تبلغ حوالي 21.5%، بينما يُفقد الباقي بسبب تبخر الرطوبة والنفايات التي تُزال أثناء الفرز. وتشير إرشادات اختبار مجلس الشاي القياسية إلى أن الأمر يتطلب نحو 4.65 كجم من الأوراق الخضراء لإنتاج كجم واحد من الشاي الجاهز. ويهدف المصنع إلى أن يشكل الإنتاج من الدرجات الرئيسية 65% على الأقل، مع إبقاء الشاي الأقل قيمة عند 20% كحد أقصى، على أن يقع الباقي ضمن Second Mark وفئات مماثلة.",
      ],
      duration: "يعمل الفرز باستمرار على الآلات ويستغرق حوالي 30 إلى 45 دقيقة لكل دفعة.",
    },
    packing: {
      name: "التعبئة",
      heroTagline: "زوار في منطقة التعبئة الخاصة بالمزرعة.",
      sectionHeadings: ["الوزن والتذوق والختم", "الدرجات على أرضية التعبئة", "وزن الأكياس حسب الدرجة", "من المصنع إلى المزاد", "لماذا تُعد التعبئة المُحكَمة مهمة", "مطابقة الدرجات مع الأسواق"],
      sectionBodies: [
        "يُوزَن الشاي المُصنَّف، ويُتذوَّق للتأكد من جودته، ويُختَم في عبوات مقاومة للرطوبة مبطنة برقائق الألومنيوم، مطبوع عليها اسم المصنع وشعاره، ورقم تسجيله، ورمز شاي سيلان، وشهادة سلامة الأغذية.",
        "تتجاور عدة درجات جاهزة في منطقة التعبئة: Dust (المخصص أساسًا لأكياس الشاي)، وOP1، وPekoe، وBOP (Broken Orange Pekoe)، وOP (Orange Pekoe). ويحظى OP1 وOP برواج خاص في الأسواق الناطقة بالعربية، بينما يشتهر Pekoe في روسيا وإيران. أندر وأثمن درجة تُصنَع هنا هي SFOPE1، وهي درجة 'Flowery Tippy' سُمّيت بذلك لاحتوائها على قطع طرفية شاحبة فضية اللون من أعلى جزء في البرعم. وتُقدَّر أكثر لطابعها الرقيق منه لقوتها.",
        "يختلف وزن الأكياس أيضًا حسب الدرجة: يستوعب الكيس ذو الحجم الثابت كمية أكبر بكثير من درجة رقيقة وكثيفة مثل Dust (نحو 58 كجم) مقارنة بدرجة أكبر حجمًا وأكثر ورقية مثل OPE (نحو 30 كجم).",
        "تسلّم المصنع في الغالب شايه الجاهز لسماسرة الشاي في كولومبو، ومن بينهم أسماء مثل Forbes & Walker وAkbar Brothers وFinlays، الذين ينقلونه إلى مزاد شاي كولومبو، حيث يشتريه المشترون وغالبًا ما يصدّرونه تحت علامتهم التجارية الخاصة بعد إضافة قيمة أخرى. يحدث أيضًا تصدير مباشر تحت اسم أثوكورالا نفسه، لكن ذلك يكون بشكل رئيسي لطلبات خاصة عرضية من مشترين في الخارج.",
        "تحمي التعبئة المُحكَمة الشاي من الرطوبة والروائح، وتحافظ على النكهة التي بُنيت بعناية في كل مرحلة سابقة من العملية.",
        "تريد الدول المختلفة أشياء مختلفة من شايها. يفضل البعض كوبًا قويًا وقابضًا، بينما لا يفضل آخرون ذلك، لذا فإن أي جزء من البرعم تأتي منه درجة معينة يُوائَم فعليًا مع ذوق كل سوق تصدير. تطلب الأسواق الناطقة بالعربية، على سبيل المثال، درجات محددة ليست جزءًا من عادات الشرب اليومية في بلدانها. البيع في الغالب عبر السماسرة بدلاً من التصدير المباشر يعني أن المشترين الخارجيين هم من يتولون عادة الشحن الدولي اللاحق والعلامة التجارية.",
      ],
      duration: "يُعبَّأ الدفعة النهائية وتكون جاهزة للشحن في نفس يوم تصنيفها.",
    },
    cinnamon: {
      name: "مزرعة القرفة",
      heroTagline: "من شجرة دائمة الخضرة عطرية إلى شاي القرفة الخاص بالمصنع.",
      sectionHeadings: ["عن شجرة القرفة", "الخصائص", "تقشير القرفة: الأدوات والعملية", "الفوائد", "منتجات شاي القرفة"],
      sectionBodies: [
        "شجرة Cinnamomum verum، التي تُباع باسم 'القرفة الحقيقية' أو قرفة سيلان، هي شجرة صغيرة دائمة الخضرة من الفصيلة الغارية، موطنها الأصلي سريلانكا وجنوب الهند. ما يهم تجاريًا هو اللحاء الداخلي للشجرة، الذي يُقشَّر ويُجفَّف ويُلف إلى عيدان القرفة المألوفة. ومع تربة جيدة الصرف وأمطار استوائية منتظمة، تنتج الشجرة أيضًا أوراقًا وزيتًا عطريًا يُقدَّر في الطهي والطب التقليدي حول العالم.",
        "نظرة سريعة على الشجرة نفسها:",
        "تُترك الأفرع المحصودة لترتاح ليوم تقريبًا حتى تصبح اللحاء أكثر ليونة قبل بدء التقشير. وهي مهارة توارثتها أجيال من المقشرين. الأدوات المستخدمة بسيطة لكنها ضرورية:",
        "تتجاوز قيمة القرفة المطبخ بكثير:",
        "بدلاً من بيع كل قرفتها كتوابل خام، يستخدمها المصنع أيضًا كمكون ذي قيمة مضافة في تشكيلة الشاي الخاصة به، بمزجها في مزيجين فاخرين من شاي القرفة، مصنوعين من قرفة سريلانكية طبيعية لتجربة نقية وعطرية. بشكل أعم، تحوّل صناعة القرفة عادةً اللحاء والأوراق أيضًا إلى منتجات أخرى ذات قيمة مضافة: زيت اللحاء والأوراق للطبخ ومستحضرات التجميل والعلاج بالروائح، ومسحوق القرفة المطحون، وراتنج الزيت الغذائي.",
      ],
      itemHeadings: [
        [],
        ["الارتفاع", "الأوراق", "الأزهار", "الثمار", "الموطن"],
        ["كاثّا (سكين كبير)", "غانا كوكاثّا (الكاشطة)", "ثالانا كوكاثّا (سكين التقشير)", "بيثّالا داندا (قضيب النحاس الأصفر)", "كاثورا (المقص)", "أنجيلي كوبووا (واقي الأصابع)", "قضيب القياس"],
        ["الاستخدامات الطهوية", "الخصائص الطبية", "الأهمية البيئية"],
        ["شاي القرفة", "شاي القرفة المنكّه"],
      ],
      itemBodies: [
        [],
        [
          "يصل ارتفاعها إلى 10-15 مترًا تقريبًا.",
          "أوراق لامعة بيضاوية الشكل يتراوح طولها بين 7 و18 سم، تتميز كل ورقة بثلاثة عروق بارزة وتنبعث منها رائحة حريفة عند سحقها.",
          "أزهار صغيرة يتراوح لونها من الأخضر المصفر إلى الأصفر، مرتبة في عناقيد فضفاضة خفيفة العطر.",
          "ثمرة صغيرة بلون أرجواني داكن إلى أسود بطول سنتيمتر واحد تقريبًا، تحتوي على بذرة واحدة.",
          "غابات استوائية دائمة الخضرة، بأجواء دافئة وتربة طينية جيدة الصرف.",
        ],
        [
          "سكين كبير على شكل خطاف يُستخدم لقطع الأفرع المحصودة حسب الطول وشق اللحاء طوليًا قبل بدء أعمال التقشير الدقيقة.",
          "أداة معقوفة ذات مقبض قصير تُمرَّر على طول الفرع لكشط اللحاء الخارجي الرقيق والخشن قبل بدء التقشير الفعلي. وتعني كلمة 'غاناوا' في السينهالية 'الكشط'.",
          "نصل صغير منحنٍ يُستخدم لشق اللحاء الداخلي المُرخى على طول امتداده ورفعه عن الساق الخشبية في شريط واحد. وتعني كلمة 'ثالاناوا' في السينهالية 'التقشير'.",
          "قضيب معدني أملس ومستدير يُدخل تحت اللحاء المشقوق لفصله بلطف عن الخشب على طول الفرع بالكامل دون تمزيقه.",
          "يُستخدم لقص شرائط اللحاء المقشرة إلى طول موحد قبل لفها وتجفيفها.",
          "غطاء واقٍ يُلبس على الأصابع للحماية من الجروح أثناء التعامل مع أدوات التقشير الحادة لساعات متواصلة.",
          "قضيب مُعايَر يُستخدم لقياس وتحديد أطوال موحدة أثناء قص شرائط اللحاء وتحضيرها للف.",
        ],
        [
          "تُستخدم في الأطباق الحلوة والمالحة والمشروبات والمخبوزات. وتتميز قرفة سيلان بنكهة أكثر اعتدالًا ورقة مقارنة بأصناف الكاسيا الأقوى والأكثر سماكة التي تُباع في العديد من الأسواق.",
          "تحمل خصائص مضادة للأكسدة ومضادة للالتهابات ومضادة للميكروبات، وتُستخدم تقليديًا للمساعدة في تنظيم سكر الدم ودعم الهضم وتعزيز صحة القلب. ولزيتها العطري تاريخ طويل في الطب التقليدي والعلاج بالروائح.",
          "تُسهم الأشجار في التنوع البيولوجي للغابات الاستوائية، وتوفر الرحيق للملقحات، وتدعم أنظمة الزراعة الحرجية التي تتيح للمزارعين المحليين زراعتها إلى جانب محاصيل أخرى بشكل مستدام.",
        ],
        [
          "تمتزج قرفة سيلان النقية مع أوراق شاي فاخرة لتقدم مشروبًا دافئًا ومهدئًا بلمسات توابل خفيفة. مثالي للاسترخاء بعد الوجبات أو لبدء الصباح بانتعاش.",
          "مزيج فريد مُنكَّه بنكهة القرفة الطبيعية والأعشاب العطرية، يبرز توازنًا بين الحلاوة والتوابل والعطر. أحد المزيجات المميزة للمصنع.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["طبيعي 100% | بدون نكهات صناعية | عطر غني", "منكّه طبيعيًا | ناعم ومنعش | جودة ممتازة"],
      ],
    },
    "ginger-turmeric": {
      name: "مزرعة الزنجبيل",
      heroTagline: "من جذمور استوائي عطري إلى شاي الزنجبيل الخاص بالمصنع.",
      sectionHeadings: ["عن نبات الزنجبيل", "الخصائص", "الفوائد", "منتجات شاي الزنجبيل"],
      sectionBodies: [
        "الزنجبيل (Zingiber officinale) عشبة معمرة من الفصيلة الزنجبيلية. يُزرع على نطاق واسع في المناطق الاستوائية وشبه الاستوائية، بما في ذلك سريلانكا والهند. الأهم من ذلك هو الجذمور الموجود تحت الأرض، الذي يُستخدم كتوابل ودواء منذ قرون. يزدهر الزنجبيل في المناخات الدافئة والرطبة ذات التربة الغنية الجيدة الصرف. ويؤدي دورًا محوريًا في الطهي التقليدي والطب العشبي في العديد من الثقافات.",
        "نظرة سريعة على النبات نفسه:",
        "تتجاوز قيمة الزنجبيل المطبخ بكثير:",
        "ينتج المصنع مزيجين من شاي الزنجبيل، مصنوعين من زنجبيل سريلانكي عالي الجودة لتجربة حارة ومنعشة بشكل طبيعي.",
      ],
      itemHeadings: [
        [],
        ["الارتفاع", "الأوراق", "الأزهار", "الثمار", "الموطن"],
        ["الاستخدامات الطهوية", "الخصائص الطبية", "الأهمية البيئية"],
        ["شاي الزنجبيل", "شاي الزنجبيل المنكّه"],
      ],
      itemBodies: [
        [],
        [
          "يصل ارتفاعه إلى 1-1.5 متر تقريبًا.",
          "أوراق طويلة وضيقة رمحية الشكل يتراوح طولها بين 15 و30 سم، مرتبة بالتناوب على طول الساق.",
          "أزهار صغيرة صفراء مخضرة بشفاه أرجوانية، تنمو على براعم منفصلة تخرج من الجذمور.",
          "نادرًا ما يُنتج في الزراعة. كبسولة صغيرة تحتوي على عدة بذور.",
          "مناخات دافئة ورطبة مع ظل جزئي وتربة خصبة جيدة الصرف.",
        ],
        [
          "الزنجبيل الطازج والمجفف مكونان أساسيان في المطابخ حول العالم، يُستخدمان في الكاري والحساء والحلويات والمشروبات والصلصات لنكهته الحريفة الحادة ورائحته.",
          "يحتوي على مركبات نشطة حيويًا مثل الجينجيرول ذات فوائد مضادة للالتهابات ومضادة للأكسدة وهضمية. يُستخدم بشكل شائع لتخفيف الغثيان وتحسين الهضم وتقليل أعراض نزلات البرد.",
          "تدعم زراعة الزنجبيل أنظمة الزراعة المستدامة، وتُثري التنوع البيولوجي للتربة، وتوفر دخلاً لصغار المزارعين في المناطق الاستوائية.",
        ],
        [
          "يقدم شاي سيلان النقي الممزوج بخلاصة الزنجبيل الطبيعية مشروبًا منعشًا وعطريًا. مثالي لتهدئة الحلق ومساعدة الهضم.",
          "مزيج بديع من نكهات الزنجبيل والأعشاب، يمنح الدفء والانتعاش والتوازن في كل رشفة. انسجام حقيقي بين الطبيعة والنكهة.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["طبيعي 100% | بدون نكهات صناعية | عطر غني", "منكّه طبيعيًا | ناعم ومنعش | جودة ممتازة"],
      ],
    },
    turmeric: {
      name: "مزرعة الكركم",
      heroTagline: "من جذمور ذهبي في التربة إلى توابل وصبغة ودواء تقليدي.",
      sectionHeadings: ["عن نبات الكركم", "الخصائص", "الاستخدامات والفوائد"],
      sectionBodies: [
        "نبات الكركم (Curcuma longa) عشبة معمرة من الفصيلة الزنجبيلية، موطنها الأصلي جنوب آسيا. يُزرع بشكل رئيسي من أجل جذاميره التي تُغلى وتُجفَّف وتُطحن لتتحول إلى المسحوق الأصفر اللامع المعروف بالكركم. تزدهر هذه النبتة في المناخات الدافئة الرطبة وفي التربة الخصبة جيدة التصريف، وتُقدَّر منذ قرون كتوابل وصبغة طبيعية ودواء تقليدي.",
        "نظرة سريعة على النبات نفسه:",
        "تتجاوز قيمة نبات الكركم لون جذموره إلى حد بعيد:",
      ],
      itemHeadings: [
        [],
        ["الارتفاع", "الأوراق", "الأزهار", "الثمرة", "الموطن"],
        ["الاستخدامات الغذائية", "الخصائص الطبية", "الأهمية البيئية"],
      ],
      itemBodies: [
        [],
        [
          "يصل ارتفاعه إلى متر واحد.",
          "أوراق كبيرة، خضراء زاهية، مستطيلة، ذات أعناق طويلة تنمو من قاعدة الجذمور.",
          "أزهار من الأصفر الباهت إلى الأبيض، تنمو في سنابل كثيفة مخروطية الشكل محاطة بقنابع خضراء.",
          "ثمرة صغيرة جافة تحتوي على بذور عديدة. نادرًا ما تُشاهد في النباتات المزروعة.",
          "المناطق الاستوائية وشبه الاستوائية ذات الأمطار المعتدلة والظل الجزئي.",
        ],
        [
          "يُستخدم الكركم على نطاق واسع كتوابل في الكاري والحساء وأطباق الأرز والصلصات، إذ يضفي نكهة دافئة ترابية ولونًا ذهبيًا على الطعام، ويُستخدم أيضًا في مشروبات مثل حليب الكركم وشاي الكركم.",
          "يحتوي الكركم على الكركمين، وهو مركب طبيعي ذو خصائص قوية مضادة للأكسدة ومضادة للالتهابات، يُستخدم تقليديًا لدعم صحة المفاصل، ومساعدة الهضم، وتعزيز المناعة، ودعم صحة البشرة.",
          "تدعم زراعة الكركم الزراعة المستدامة. إذ تساعد أوراقه الكثيفة على تقليل تآكل التربة، وغالبًا ما تُزرع النبتة مع نباتات أخرى لتحسين صحة التربة والتنوع البيولوجي.",
        ],
      ],
      duration: "5-10 دقائق",
    },
    bee: {
      name: "نحل العسل",
      heroTagline: "الملقّح الدؤوب للطبيعة، يعمل بلا كلل في أنحاء المزرعة.",
      sectionHeadings: ["عن نحلة العسل", "الخصائص", "الموطن والسلوك"],
      sectionBodies: [
        "نحلة العسل (Apis mellifera) هي واحدة من أهم الملقحات في العالم، تحظى بالإعجاب لعملها الجماعي الرائع، وإنتاجها للعسل، ودورها الأساسي في النظم البيئية في كل مكان. حشرة صغيرة مخططة بجناحين مزدوجين ولسعة وحاسة شم ممتازة، وقد تكيفت للعيش في مستعمرات شديدة التنظيم توجد في كل قارة تقريبًا.",
        "نظرة سريعة على ما يميز نحلة العسل:",
        "أين تعيش النحل، ولماذا هي مهمة:",
      ],
      itemHeadings: [
        [],
        ["الاسم الشائع", "السرعة", "معدل ضربات القلب", "الأجنحة", "الذاكرة", "السمات الرئيسية"],
        ["الموطن الطبيعي", "النظام الغذائي والسلوك", "حالة الحفظ"],
      ],
      itemBodies: [
        [],
        [
          "تُعرف ببساطة باسم نحلة العسل.",
          "يمكنها الطيران بسرعة تصل إلى 24 كم/ساعة (15 ميلًا في الساعة).",
          "يدفع الأيض المرتفع جدًا معدل ضربات القلب إلى حوالي 150 إلى 200 نبضة في الدقيقة.",
          "يرفرف زوجا الأجنحة الشفافة حتى 230 مرة في الثانية.",
          "تساعد الذاكرة الممتازة النحل على التعرف على الأزهار ومواقع الخلايا والروائح.",
          "جسم صغير بخطوط صفراء وسوداء، وزوجان من الأجنحة، ولسعة، وعينان مركبتان، وحاسة شم قوية.",
        ],
        [
          "توجد في جميع أنحاء العالم في المروج والحدائق والغابات والبساتين والمزارع، وتبني خلاياها في تجاويف الأشجار أو الهياكل التي صنعها الإنسان أو التجاويف الجوفية حسب النوع.",
          "تتغذى النحل بشكل رئيسي على الرحيق للحصول على الطاقة وحبوب اللقاح للحصول على البروتين. وهي حشرات اجتماعية للغاية، تعيش في مستعمرات تضم ملكة وعاملات وذكورًا، وتؤدي دورًا حاسمًا في التلقيح.",
          "تتراجع أعداد كثير من مجموعات النحل بسبب استخدام المبيدات الحشرية وفقدان الموائل والأمراض وتغير المناخ، لذا تركز جهود الحفظ الآن على الزراعة المستدامة وتقليل استخدام المبيدات وحماية الموائل الطبيعية.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "درجات الشاي الحرفي",
      heroTagline: "لافتة درجات الشاي الحرفي الخاصة بالمزرعة.",
      sectionHeadings: [
        "درجات الشاي الحرفي",
        "Golden Tip و Silver Tip",
        "White Tea و Purple Tea",
        "Pink Tea و Vita Glow",
        "المزيجات والندرة",
        "Flower Chakra وTea Coin",
      ],
      sectionBodies: [
        "بالإضافة إلى الشاي الأسود العادي، تنتج المزرعة أيضًا أنواعًا نادرة من الشاي الحرفي المصنوع يدويًا. يتم تجهيز معظمها يدويًا في مصنع الشاي اليدوي المنفصل، وليس في خط الشاي الأسود الرئيسي. لهذا السبب تُسمى هذه الدرجات أيضًا 'درجات الشاي الحرفي'، فهي أقرب إلى حرفة منها إلى إنتاج جماعي. يأتي الكثير منها من برعم أرجواني مميز هو TRI 2043، وهو صنف مستنسخ من معهد أبحاث الشاي يكتسب لونه من صبغة الأنثوسيانين. إنه صنف منخفض الإنتاجية، ولهذا لا تزرعه كل مزرعة في سريلانكا.",
        "يُصنع Golden Tip من البرعم الناضج تمامًا لذلك الفرع، بينما يُصنع Silver Tip من برعم أفتح وأقل نضجًا من نفس الفرع. تمنحه شعيراته الفضية الرقيقة اسمه ولمعانًا خفيفًا. يُوزن البرعم وحده، ويُذبل لبضع ساعات، ثم يُجفف، وهي عملية أبسط من الدرجات المخمرة بالكامل، لينتج كوبًا حلو المذاق قليلاً، زهري الرائحة، بقوام مخملي.",
        "يأخذ White Tea ورقتين ونصف من البرعم، ويتخطى الذبول تمامًا. يُطهى بالبخار ويُجفف بدلاً من التخمير واللف كما في الشاي الأسود. والنتيجة مذاق حلو طبيعيًا ومعالج بخفة شديدة، بسائل فاتح اللون، وقوام مخملي، ورائحة زهرية، وغنى طبيعي بمضادات الأكسدة. يستخدم Purple Tea نفس القطاف، لكنه على عكس White Tea يمر بعملية الشاي الأسود الكاملة: الذبول واللف والتخمير. وينتج عن ذلك نكهة أقرب إلى الأولونغ: أخف من الشاي الأسود لكن أقل نباتية من الشاي الأخضر، وأقل نسبيًا في الكافيين، وغني طبيعيًا بمضادات الأكسدة.",
        "يبدأ Pink Tea عديم اللون تقريبًا مثل White Tea، ولا يتحول إلى اللون الوردي إلا بعد إضافة بضع قطرات من الليمون الحامض. إذ يُحدث الحمض تغيرًا لونيًا في نفس صبغة الأنثوسيانين التي تمنح البرعم لونه. كما يتناسب جيدًا مع بضع قطرات من العسل، ويُنصح بتقديمه كشاي مثلج، وهو أيضًا غني طبيعيًا بمضادات الأكسدة. أما Vita Glow فيُصنع بدلاً من ذلك من برعم الفرع الأخضر العادي وليس الأرجواني.",
        "تصنع المزرعة أيضًا مزيجات ذات قيمة مضافة، مثل الشاي المنقوع بأزهار اللوتس، إضافة إلى Blooming Tea المربوط يدويًا من نفس الفروع. تُقطف هذه الأنواع الحرفية وتُعالج بكميات أقل بكثير من الشاي الأسود القياسي، وهذا ما يجعلها أكثر ندرة وقيمة. اسأل عند طاولة التذوق لتجربتها. يمكن استخدام البرعم الأرجواني أو البرعم الأخضر العادي لمعظم هذه الدرجات، رغم أن المزرعة تستخدم في الغالب البرعم الأرجواني.",
        "أكثر الأصناف المُنتجة هنا كثافةً في العمل هما تخصصان صغيرا الدفعات: Flower Chakra، وهو حلقة شاي أسود ملفوفة يدويًا تستخدم فرعين تقريبًا لكل منها، وTea Coin. لا يستطيع الشخص الواحد أن يلف يدويًا سوى نحو 25 غرامًا من أي منهما في اليوم، ولهذا فهي باهظة الثمن، وتُشترى غالبًا كهدية تذكارية من قبل عشاق الشاي الأثرياء بدلاً من الشرب اليومي. يُصنع معظم الإنتاج اليدوي، بما في ذلك Purple Tea، حسب الطلب وبدفعات صغيرة بدلاً من الإنتاج المستمر بكميات كبيرة.",
      ],
      duration: "5 دقائق",
    },
    "pahatharata-manufacturing": {
      name: "تصنيع الشاي (الجنوب)",
      heroTagline: "زوار يتجولون في أرضية المصنع الخاصة بالمزرعة.",
      sectionHeadings: ["المعالجة في الأراضي المنخفضة مقابل المرتفعة", "CTC: السحق والتمزيق واللف"],
      sectionBodies: [
        "تعالج مزارع الأراضي المنخفضة ('باهاتارتا')، مثل هذه المزرعة، الشاي بشكل مختلف عن مزارع الأراضي المرتفعة الداخلية. وتؤكد ذلك عملية التصنيع الخاصة بالمزرعة نفسها، التي تناولتها المحطات السابقة في هذه الجولة مرحلةً تلو الأخرى: يُحوَّل اللف هنا الورقة إلى جزيئات صغيرة وكثيفة بدلاً من لفها إلى ورقة أرثوذكسية كاملة، وهي السمة المميزة لمعالجة CTC (السحق-التمزيق-اللف). هذه المحطة عبارة عن ملخص سريع لما يعنيه نهج الأراضي المنخفضة هذا بالنسبة للقطف والمعالجة والفرز.",
        "تعالج طريقة CTC (السحق-التمزيق-اللف) الأوراق آليًا إلى حبيبات صغيرة كثيفة، مما ينتج الطابع القوي والمنعش الذي يشتهر به شاي سيلان من الأراضي المنخفضة. وهي نفس جزيئات الأوراق التي شوهدت سابقًا في محطتي اللف والفرز في هذه الجولة.",
      ],
      duration: "10-15 دقيقة",
    },
    "organic-cultivation": {
      name: "زراعة الشاي العضوي",
      heroTagline: "نظرة أقرب على شجيرات شاي TRI 2043 التي تزرعها المزرعة نفسها عضويًا.",
      sectionHeadings: ["TRI 2043: تُزرع عضويًا في المزرعة"],
      sectionBodies: ["صنف الشاي الذي يُزرع عضويًا في هذه المزرعة هو TRI 2043، وهو صنف من النوع الصيني ربّاه معهد أبحاث الشاي، معروف ببرعمه الأرجواني اللون الذي يكتسب لونه من صبغة الأنثوسيانين بدلاً من اللون الأخضر المعتاد. شجيرات TRI 2043 الناضجة هنا، التي تُزرع دون مبيدات أو أسمدة اصطناعية، تُزوّد بالفعل درجات خاصة مثل Golden Tip وSilver Tip وWhite Tea وPurple Tea وPink Tea. وهذا يختلف عن عقل TRI 2043 الأصغر سنًا في مشتل الشاي، التي لا تزال قيد التجربة ولم تُعتمد بعد للزراعة على نطاق واسع. إنتاجية صنف TRI 2043 منخفضة بطبيعتها، ولهذا تبقى الدرجات الخاصة المصنوعة منه محدودة العرض. تتطلب الشهادة العضوية عادة عدة سنوات من الزراعة الخالية من المواد الكيميائية قبل اعتماد القطعة، مع إنتاجية أقل من الأراضي التقليدية طوال تلك الفترة."],
      duration: "5-10 دقائق",
    },
    "clonal-tea": {
      name: "الشاي المستنسخ",
      heroTagline: "بعض نباتات تجربة الأصناف المستنسخة الموسومة الخاصة بالمزرعة نفسها.",
      sectionHeadings: ["الشاي المستنسخ", "لماذا الشاي المستنسخ أغلى ثمنًا", "أصناف الشاي", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["تأتي بعض أكثر أنواع الشاي طلبًا من نباتات مستنسخة: عُقل مكاثرة من شجيرة أم واحدة استثنائية بدلاً من النمو من البذور. تتناول هذه المحطة كيفية إكثار الشاي المستنسخ ولماذا يمكن أن يحقق سعرًا مرتفعًا. يربي معهد أبحاث الشاي (TRI) أصنافًا مستنسخة لتلبية احتياجات مختلفة. بعضها لتحمل الجفاف أو الأمطار وزيادة الإنتاجية، وبعضها الآخر من أجل البراعم الصغيرة المميزة ذات الطرف الأحمر أو الأخضر التي تُستخدم في أنواع الشاي الفاخرة المصنوعة يدويًا. الأصناف عالية الإنتاجية المزروعة على نطاق واسع مثل TRI 2023 وTRI 2025 وTRI 2026 شائعة في المزارع والحدائق المنزلية على حد سواء، في حين تُزرع الأصناف النادرة الخاصة غالبًا في المزارع الكبيرة لإنتاج الشاي المصنوع يدويًا بدلاً من الزراعة اليومية. وعلى الرغم من أن هذه الأرقام تبدو وكأنها سنوات، إلا أنها مجرد معرّفات مخصصة، وليست سنة إصدار كل صنف.", "يحافظ الإكثار المستنسخ على الخصائص الدقيقة لنبات مميز. وغالبًا ما تُنتَج أفضل أنواع الشاي المستنسخ بكميات محدودة جدًا. تُقطف براعم الأصناف الخاصة ذات الطرف الأحمر أو الأخضر يدويًا لإنتاج درجات نادرة مثل Golden Tips وSilver Tips، وعادةً ما تدفع المزارع حوالي 100 روبية إضافية لكل كيلوغرام مقارنة بالأوراق العادية المقطوفة.", "تُفضّل المزرعة الاستنساخات عالية الإنتاجية والمقاومة للآفات التي طورها معهد أبحاث الشاي (TRI)، بما في ذلك أصناف من سلسلة TRI 2000 وT65، لموثوقية أدائها في التربة والمناخ المحليين. صنف TRI 4049 هو صنف شاي عالي الإنتاجية طوره معهد أبحاث الشاي في سريلانكا، وهو مثالي للارتفاعات المتوسطة إلى المنخفضة. وهو صنف من نبات الكاميليا الصينية (Camellia sinensis) يُكاثَر خضريًا، ويُعرف بنموه القوي وأوراقه الخضراء الداكنة ومقاومته للأمراض الشائعة. ينتج TRI 4049 نكهات زاهية وعطرية مناسبة لكل من شاي CTC والشاي التقليدي، مما يجعله خيارًا شائعًا لإعادة الزراعة والزراعة التجارية.", "على بعد بضعة صفوف، هذا النبات الموسوم هو TRI 3069. وهو صنف آخر مسجل لدى معهد أبحاث الشاي، يُزرع جنبًا إلى جنب مع TRI 4049 حتى يتمكن المشتل من مقارنة أداء كل منهما في هذه التربة تحديدًا قبل زراعته على نطاق واسع.", "يقع TRI 3055 في نفس صفوف التجربة. كل قطعة من الأصناف هنا موسومة ومتابَعة بشكل فردي، وهذه هي الطريقة التي يبني بها المصنع أدلته الخاصة على الأصناف التي تستحق التوسع فعلًا، بدلًا من الاعتماد على السمعة وحدها.", "يُكمل TRI 4053 قطع تجربة الأصناف الظاهرة هنا. الحفاظ على عدة أصناف مسجلة تنمو جنبًا إلى جنب، وكل منها موسوم بوضوح، ممارسة معتادة في المزرعة قبل تخصيص صنف لحقل كامل.", "TRI 2022 مزروع في نفس قسم تجربة الأصناف، ولوحته موسومة ومتابَعة تمامًا مثل جيرانها. زراعة عدة أصناف مسجلة جنبًا إلى جنب في نفس الأرض هي الطريقة التي يبني بها المشتل أدلة حقيقية حول أيها يؤدي أداءً أفضل هنا.", "يقف TRI 2043 على بعد مسافة أبعد قليلاً في الصف. مثل النباتات المرقمة الأخرى في قطعة التجربة هذه، يتم تنميته ومراقبته قبل اتخاذ أي قرار بشأن زراعته على نطاق واسع.", "TRI 4006 هو إضافة أخرى في نفس تجربة الأصناف. يحافظ المشتل على كل صنف في مكانه الموسوم بوضوح، مما يسهل تتبع نموه ومقارنته بمرور الوقت.", "يحدد TRI 3025 حافة قطعة التجربة، بجانب لوحة ثنائية اللغة تحمل عبارة 'أصناف الشاي' ولوحة تذكارية للزراعة مؤرخة. وتشكل النباتات الموسومة هنا معًا السجل الفعلي للمشتل حول الأصناف التي تستحق التوسع."],
      duration: "5-10 دقائق",
    },
    "shade-management": {
      name: "إدارة أشجار التظليل",
      heroTagline: "شجرتا ظل من أشجار المزرعة نفسها، محددتان بلافتات، تنموان وسط شجيرات الشاي نفسها.",
      sectionHeadings: ["إدارة أشجار التظليل"],
      sectionBodies: ["تحتاج نباتات الشاي إلى ضوء شمس متوازن: فإذا كان قاسيًا جدًا تحترق الأوراق، وإذا كان معتمًا جدًا لا تنمو. لذا تدير المزرعة هذا الأمر بطبقتين من أشجار الظل المزروعة بين الشجيرات. تُزرع شجرة الظل المنخفضة، المعروفة محليًا باسم ماكولاثا (لادابا، فاتامارا)، بالقرب من شجيرات الشاي لتعديل درجة حرارة الأرض، والاحتفاظ برطوبة التربة، والعمل كمصد رياح طبيعي. أما أشجار الظل العالية مثل الألبيزيا فهي أشجار طويلة ذات مظلة عريضة تُرشّح أشعة الشمس المباشرة القوية عبر أجزاء واسعة من المزرعة، بينما تُثري التربة بالمواد العضوية المتساقطة. يقوم مديرو المزرعة بتقليم كلتا الطبقتين بانتظام لضبط حالة الظل حسب الموسم والارتفاع، مع تتبع الأسماء والخصائص النباتية لكل نوع من أنواع أشجار الظل إلى جانب أصناف الشاي لحماية التنوع البيولوجي وصحة المحصول."],
      duration: "5 دقائق",
    },
    "unique-fruits": {
      name: "فواكه سريلانكا الفريدة",
      heroTagline: "من بساتين الجزيرة نفسها إلى نظرة أقرب على بعض محاصيلها الأكثر لفتًا للانتباه.",
      sectionHeadings: ["فواكه سريلانكا","تعرف على الفواكه"],
      sectionBodies: [
        "يدعم مناخ سريلانكا مجموعة واسعة من الفواكه غير الشائعة في أماكن أخرى، ويُزرع الكثير منها إلى جانب الشاي ومحاصيل المزرعة الأخرى مباشرة. اختر فاكهة أدناه لتلقي نظرة أقرب على واحدة تُزرع هنا.",
        "اختر فاكهة لعرض تفاصيلها الكاملة:",
      ],
      fruitNames: ["فاكهة التنين","الأناناس","زيتون سيلان (ويرالو)","البابايا","الجوافة","الكرمبولا (فاكهة النجمة)","الرامبوتان"],
      fruitSectionHeadings: [
        ["عن نبات فاكهة التنين","الخصائص","الاستخدامات والفوائد"],
        ["عن نبات الأناناس","الخصائص","الاستخدامات والفوائد","منتجات شاي الأناناس"],
        ["عن شجرة زيتون سيلان","الخصائص","الاستخدامات والفوائد"],
        ["عن شجرة البابايا","الخصائص","الاستخدامات والفوائد"],
        ["عن شجرة الجوافة","الخصائص","الاستخدامات والفوائد"],
        ["عن شجرة فاكهة النجمة","الخصائص","الاستخدامات والفوائد"],
        ["عن شجرة الرامبوتان","الخصائص","الاستخدامات والفوائد"],
      ],
      fruitSectionBodies: [
        [
          "نبات فاكهة التنين، المعروف علميًا باسم Hylocereus undatus، ويُسمى أيضًا البيتايا أو كمثرى الفراولة، هو صبار متسلق موطنه الأصلي أمريكا الوسطى والجنوبية، يُزرع الآن في المناخات الدافئة حول العالم، بما في ذلك هذه المزرعة. وبدعم من عمود، يمكن أن تصل سيقانه الخضراء اللحمية الشائكة ثلاثية الأضلاع إلى 5-10 أمتار. تتفتح أزهاره البيضاء الكبيرة ليلاً فقط وتنغلق مجددًا بحلول الصباح، مما أكسبها لقب 'ملكة الليل'.",
          "نظرة سريعة على النبات نفسه:",
          "تتجاوز قيمة فاكهة التنين مظهرها اللافت بكثير:",
        ],
        [
          "الأناناس (Ananas comosus) نبات استوائي مثمر من عائلة البروميلياسيا، موطنه الأصلي أمريكا الجنوبية، ويُزرع الآن على نطاق واسع في المناطق الاستوائية وشبه الاستوائية حول العالم، بما في ذلك هذه المزرعة. يُشكّل النبات وردة من الأوراق الشائكة على شكل سيف حول ساق مركزي، ينتج الثمرة المميزة. يزدهر في المناخات الدافئة الرطبة ذات التربة جيدة التصريف، ويُقدَّر لمذاقه الحلو الحامض.",
          "نظرة سريعة على النبات نفسه:",
          "تتجاوز قيمة الأناناس لبّه الحلو بكثير:",
          "تستخدم المزرعة الأناناس أيضًا كمكوّن ذي قيمة مضافة في تشكيلة الشاي الخاصة بها، حيث تمزجه في شاي منكّه فاخر مصنوع من خلاصة الأناناس الطبيعية وأوراق شاي سيلان الفاخرة.",
        ],
        [
          "زيتون سيلان (Elaeocarpus serratus)، المعروف محليًا باسم ويرالو، هو شجرة دائمة الخضرة متوسطة إلى كبيرة الحجم من عائلة الإيلايوكارباسيا، موطنها الأصلي شبه القارة الهندية وجنوب شرق آسيا، بما في ذلك هذه المزرعة. تشتهر بثمرتها الملساء ذات اللون الأخضر الزيتوني وأزهارها البيضاء الصغيرة على شكل جرس، وتزدهر في المناخات الاستوائية وهي منظر شائع في حدائق المنازل السريلانكية والغابات المطيرة المنخفضة.",
          "نظرة سريعة على الشجرة نفسها:",
          "تتجاوز قيمة زيتون سيلان ثمرتها الحامضة بكثير:",
        ],
        [
          "البابايا (Carica papaya) هي شجرة صغيرة قليلة التفرع من عائلة الكاريكاسيا، موطنها الأصلي الأمريكتان، لكنها تُزرع الآن في جميع أنحاء العالم الاستوائي، بما في ذلك هذه المزرعة. تشتهر بثمرتها الحلوة الشبيهة بالشمام وبإنزيم الباباين الذي يساعد على الهضم. وتنمو أشجار البابايا بسرعة وتثمر على مدار العام في المناخات المناسبة.",
          "نظرة سريعة على الشجرة نفسها:",
          "تتجاوز قيمة البابايا لبّها الحلو بكثير:",
        ],
        [
          "الجوافة (Psidium guajava) هي شجيرة أو شجرة استوائية صغيرة دائمة الخضرة من عائلة الآسيّة، موطنها الأصلي الأمريكتان، لكنها تُزرع الآن في المناطق الاستوائية وشبه الاستوائية حول العالم، بما في ذلك هذه المزرعة. تشتهر بخشبها الصلب ولحائها المتقشر، وتنتج ثمرة غنية بالعناصر الغذائية، وخاصة فيتامين C، وأوراقًا استُخدمت في الطب التقليدي لقرون.",
          "نظرة سريعة على الشجرة نفسها:",
          "تتجاوز قيمة الجوافة ثمرتها العطرة بكثير:",
        ],
        [
          "الكرمبولا (Averrhoa carambola)، المعروفة أيضًا باسم فاكهة النجمة، هي شجرة موطنها الأصلي جنوب شرق آسيا الاستوائي، وتُزرع الآن هنا في المزرعة أيضًا. سُمّيت بذلك بسبب حوافها المميزة، التي تُشكّل نجمة مثالية عند تقطيع الثمرة بشكل عرضي. الثمرة بأكملها صالحة للأكل، بما في ذلك القشرة، وتقدم قوامًا مقرمشًا بمذاق يتراوح بين الحامض والحلو.",
          "نظرة سريعة على الشجرة نفسها:",
          "تتجاوز قيمة فاكهة النجمة شكلها المميز بكثير:",
        ],
        [
          "الرامبوتان (Nephelium lappaceum) شجرة استوائية متوسطة الحجم من الفصيلة الصابونية (Sapindaceae)، موطنها الأصلي جنوب شرق آسيا، وتُزرع الآن هنا في المزرعة أيضًا. ترتبط ارتباطًا وثيقًا بعدة فواكه استوائية أخرى صالحة للأكل، منها الليتشي واللونجان والبولاسان والمامونسيلو. اشتُق اسمها من الكلمة الماليزية الإندونيسية 'rambut' التي تعني 'الشعر'، نسبةً إلى الأشواك الشبيهة بالشعر التي تغطي الثمرة. تنمو الشجرة جيدًا في المناخات الدافئة والرطبة ذات الأمطار الموزعة جيدًا.",
          "نظرة سريعة على الشجرة نفسها:",
          "تتجاوز قيمة الرامبوتان قشرتها المشعرة المميزة بكثير:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["طريقة النمو","السيقان","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الخصائص الطبية","الأهمية البيئية"],
        ],
        [
          [],
          ["الارتفاع","الأوراق","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الخصائص الطبية","الأهمية البيئية"],
          ["شاي الأناناس المنكّه"],
        ],
        [
          [],
          ["الارتفاع","الأوراق","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الطب والعناية بالشعر","الأهمية البيئية"],
        ],
        [
          [],
          ["الارتفاع","الأوراق","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الخصائص الطبية","الأهمية البيئية"],
        ],
        [
          [],
          ["الارتفاع","الأوراق","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الخصائص الطبية","الأهمية البيئية"],
        ],
        [
          [],
          ["الارتفاع","الأوراق","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الفوائد الصحية","الأهمية البيئية"],
        ],
        [
          [],
          ["الارتفاع","الأوراق","الأزهار","الثمرة","الموطن"],
          ["الاستخدامات الطهوية","الخصائص الطبية","الأهمية البيئية"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["صبار متسلق أو زاحف يمكن أن يصل إلى 5-10 أمتار بدعامة.","سيقان خضراء لحمية ثلاثية الأضلاع مع أشواك صغيرة على طول الحواف.","أزهار كبيرة بيضاء عطرية تتفتح ليلاً ويصل طولها إلى 30 سنتيمترًا.","ثمرة بيضاوية أو كمثرية الشكل بقشرة وردية أو حمراء زاهية ولب أبيض أو أحمر مليء ببذور سوداء صغيرة.","المناخات الاستوائية وشبه الاستوائية. تفضل تربة رملية أو طينية جيدة التصريف وأشعة شمس كاملة."],
          ["تؤكل طازجة، وتُضاف إلى سلطات الفاكهة والعصائر المخفوقة والحلويات، أو تُحوَّل إلى عصائر ومربيات. مذاقها الحلو الخفيف وقوامها المقرمش يجعلانها طعامًا استوائيًا منعشًا.","غنية بمضادات الأكسدة وفيتامين C والألياف، تدعم فاكهة التنين صحة المناعة والهضم وحيوية البشرة. كما تحتوي بذورها على أحماض دهنية مفيدة للقلب.","توفر أزهارها الرحيق لملقحات ليلية مثل الخفافيش والعث، كما أن تحملها للجفاف يدعم الزراعة المستدامة في المناطق القاحلة."],
        ],
        [
          [],
          ["يصل ارتفاعه إلى 1 إلى 1.5 متر.","أوراق طويلة على شكل سيف، قوية، بحواف شائكة، تشكل وردة كثيفة.","أزهار صغيرة أرجوانية أو محمرة مرتبة في عنقود حلزوني مدمج يندمج لاحقًا لتكوين الثمرة.","ثمرة مركبة مكوّنة من توتات مندمجة، ذهبية اللون عند النضج، متوّجة بخصلة من الأوراق الشائكة.","المناخات الاستوائية وشبه الاستوائية ذات أشعة الشمس الكاملة والتربة الرملية أو الطينية جيدة التصريف."],
          ["يؤكل طازجًا، أو يُعصر، أو يُستخدم في الأطباق والحلويات والمشروبات. كما يُستخدم شائعًا في المربيات والحلوى وكإضافة للبيتزا أو السلطة.","غني بفيتامين C والمنغنيز وإنزيم البروميلين، يدعم الأناناس الهضم، ويعزز المناعة، ويساعد في تقليل الالتهاب.","تدعم زراعته الحفاظ على التربة وأنظمة الزراعة الحرجية. يساعد الأوراق الكثيفة للنبات في منع التآكل، ويمكن استخدام منتجاته الثانوية في علف الحيوانات والتسميد.","مشروب استوائي يجمع بين حلاوة الأناناس الناضج وثراء شاي سيلان الأسود الناعم، ويقدّم توازنًا بين النكهة الفاكهية ودفء الشاي. لذيذ ساخنًا أو مثلجًا."],
        ],
        [
          [],
          ["يصل ارتفاعها عادة إلى 15-20 مترًا.","أوراق مسننة، خضراء داكنة، يتحول بعضها إلى اللون الأحمر الزاهي قبل التساقط.","أزهار بيضاء صغيرة على شكل جرس متدلية في عناقيد رقيقة.","ثمرة ملساء بيضاوية خضراء زيتونية بمذاق حامض أو قابض وبذرة صلبة.","الغابات المطيرة المنخفضة، الغابات دائمة الخضرة، وحدائق المنازل. تفضل التربة جيدة التصريف."],
          ["تُؤكل نيئة، أو تُطهى في الكاري، أو تُخلَّل لصنع 'ويرالو أتشارو' السريلانكي المعروف. غنية بفيتامين C ومضادات الأكسدة.","أوراق ويرالو علاج طبيعي تقليدي للشعر الأملس اللامع. كما تُستخدم أجزاء مختلفة من الشجرة لصحة الجهاز الهضمي وخصائصها المضادة للالتهابات.","تدعم الشجرة التنوع البيولوجي المحلي، وتوفر الغذاء للطيور والحشرات آكلة الثمار، وهي جزء حيوي من النظم البيئية للغابات الاستوائية."],
        ],
        [
          [],
          ["يتراوح ارتفاعها بين 5 و10 أمتار.","أوراق كبيرة، عميقة الفصوص، مرتبة حلزونيًا في أعلى الجذع.","أزهار لحمية، شمعية، وعطرة قليلاً. يمكن أن تكون ذكرية أو أنثوية أو خنثى.","توتة كبيرة بلب طري برتقالي أو أصفر وتجويف مركزي مليء ببذور سوداء.","المناطق الاستوائية وشبه الاستوائية. تتطلب تربة جيدة التصريف وأشعة شمس كاملة."],
          ["تؤكل البابايا الناضجة طازجة أو في السلطات، بينما تُطهى البابايا الخضراء كخضار. البذور صالحة للأكل بمذاق فلفلي، ويُستخدم إنزيم الباباين لتطرية اللحوم.","غنية بفيتامين C وA، يساعد إنزيم الباباين في البابايا على الهضم. تُستخدم مستخلصات الأوراق في بعض الثقافات لعلاج حمى الضنك وحالات الجلد.","توفر الشجرة مظلة سريعة النمو ومصدر غذاء لمختلف الطيور وخفافيش الفاكهة والحشرات في النظم البيئية الاستوائية."],
        ],
        [
          [],
          ["عادة ما يتراوح ارتفاعها بين 3 و10 أمتار.","أوراق متقابلة، بسيطة، بيضاوية إلى إهليلجية، طولها 5 إلى 15 سنتيمترًا مع عروق بارزة.","أزهار بيضاء، منفردة أو في عناقيد، بأربع أو خمس بتلات وأسدية عديدة.","توتة مستديرة أو كمثرية الشكل بقشرة صالحة للأكل ولب أبيض أو وردي وبذور صغيرة عديدة.","المناخات الاستوائية إلى شبه الاستوائية. تزدهر في التربة جيدة التصريف لكنها تتكيف مع ظروف متنوعة."],
          ["تؤكل طازجة أو تُحوَّل إلى مربى وهلام وعصائر ومعجون. الثمرة غنية بشكل استثنائي بفيتامين C والبكتين.","تُغلى أوراق الجوافة لصنع شاي لعلاج الإسهال ومشاكل الهضم. كما تحمل اللحاء والثمرة خصائص مضادة للميكروبات ومضادة للأكسدة.","توفر أشجار الجوافة الغذاء لمجموعة متنوعة من الطيور والثدييات، مما يساعد في نشر البذور، وهي قوية بما يكفي لتكون نوعًا رائدًا في الأراضي المتدهورة."],
        ],
        [
          [],
          ["يتراوح ارتفاعها بين 5 و12 مترًا.","أوراق مركبة، طولها 15 إلى 30 سنتيمترًا، بوريقات حساسة.","أزهار صغيرة، جرسية الشكل، وردية إلى بنفسجية فاتحة، تنمو في عناقيد.","ثمرة لحمية نجمية الشكل، طولها 5 إلى 15 سنتيمترًا، تتحول إلى اللون الأصفر عند النضج.","المناطق الاستوائية وشبه الاستوائية. تزدهر في التربة جيدة التصريف وأشعة الشمس الكاملة."],
          ["تؤكل عادة طازجة، وتُستخدم في سلطات الفاكهة، أو كزينة. كما تُعصر، أو تُصنع منها المربى، أو تُطهى في أطباق آسيوية مالحة.","غنية بفيتامين C والبوتاسيوم ومضادات الأكسدة. تدعم جهاز المناعة وتحمل خصائص مضادة للالتهابات.","توفر الشجرة الغذاء والموطن لمختلف الطيور الاستوائية والحشرات النافعة، مما يسهم في التنوع البيولوجي المحلي."],
        ],
        [
          [],
          ["يتراوح ارتفاعها بين 12 و20 مترًا.","أوراق دائمة الخضرة، متبادلة، طولها 10 إلى 30 سنتيمترًا، بها 3 إلى 11 وريقة.","أزهار صغيرة بلا بتلات، قرصية الشكل، قطرها 2.5 إلى 5 مليمترات، تنمو في عناقيد قائمة عند أطراف الأغصان.","ثمرة حسلة مستديرة إلى بيضاوية ذات بذرة واحدة، طولها 3 إلى 6 سنتيمترات. قشرتها محمرة (ونادرًا برتقالية أو صفراء) ومغطاة بأشواك لحمية لينة.","الأراضي المنخفضة الاستوائية ذات الرطوبة العالية والأمطار الغزيرة. تزدهر في التربة الغنية العميقة جيدة التصريف."],
          ["يؤكل اللب الحلو والعصيري طازجًا في الغالب. كما يُصنع منه المربى والهلام، أو يُعلّب في الشراب. البذور مُرّة، لكنها تُحمّص وتؤكل أحيانًا في بعض الثقافات.","استُخدمت الأوراق واللحاء وقشرة الثمرة في الطب التقليدي لعلاج الحمى والإسهال وللحفاظ على صحة البشرة.","تساهم أشجار الرامبوتان في التنوع البيولوجي المحلي، إذ توفر الغذاء لمختلف الطيور والحشرات. كما أنها مهمة في أنظمة الزراعة الحراجية في جنوب شرق آسيا."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["منكّه طبيعيًا | ناعم ومنعش | جودة ممتازة"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15 دقيقة",
    },
    "tea-factory": {
      name: "مصنع الشاي",
      heroTagline: "مبنى المصنع الرئيسي الخاص بالمزرعة نفسها.",
      sectionHeadings: ["مصنع الشاي"],
      sectionBodies: ["المصنع الرئيسي هو المكان الذي تتحول فيه الأوراق المقطوفة إلى شاي جاهز، من الوزن إلى التعبئة. تقدم هذه المحطة نظرة عامة على أرضية المصنع العاملة والمعدات المستخدمة في كل مرحلة: الوزن، الذبول، اللف، التخمير (الأكسدة)، التجفيف، فرز الشاي (التصنيف)، والتعبئة النهائية، بهذا الترتيب. يدير مصنع الشاي العامل التسلسل الكامل من الوزن إلى التعبئة تحت سقف واحد، بتوقيت دقيق مع كمية الأوراق الواردة يوميًا. وتُوزن الأوراق الواردة عند وصولها لتسجيل محصول اليوم قبل بدء المعالجة. يُطلب من الزوار الذين يجولون في أرضية المصنع ارتداء غطاء للشعر وكمامة وحذاء واقٍ، تماشيًا مع معايير النظافة في المنشأة."],
      duration: "10-15 دقيقة",
    },
    "handmade-factory": {
      name: "مصنع الشاي اليدوي",
      heroTagline: "رف صواني من مصنع الشاي المصنوع يدويًا الخاص بالمزرعة.",
      sectionHeadings: [
        "مصنع الشاي اليدوي",
        "الذبول واللف",
        "الشاي الأخضر والتجفيف والمبنى",
        "ما الذي يميز الشاي اليدوي",
      ],
      sectionBodies: [
        "إلى جانب الإنتاج الآلي، يُعالَج بعض الشاي يدويًا بالكامل في كل مرحلة دون استخدام آلات. تُنجَز معظم الدرجات الحرفية الخاصة بالمزرعة هنا بدلاً من مصنع الشاي الأسود الرئيسي: Golden Tip وSilver Tip وWhite Tea وPurple Tea وPink Tea وVita Glow ومزيج Blooming Tea المربوط يدويًا، ومزيجات الأزهار مثل شاي اللوتس. (يُصنع Vita Glow من برعم الفرع الأخضر، على عكس الفرع الأرجواني في Golden وSilver Tip.)",
        "يحدث الذبول هنا بشكل طبيعي، في حوض صغير تتم مراقبته بمقياس رطوبة، دون مراوح الهواء القسري في المصنع الرئيسي، مما يخفض الرطوبة إلى نحو 50% قبل اللف. تُلَف الأوراق بعد ذلك يدويًا على صينية، ويُحكم عليها باللمس أكثر من الوقت. بالنسبة للطلبات الكبيرة بالجملة، تحل محلها بكرات آلية صغيرة لنفس الغرض، لأن اللف اليدوي وحده لا يستطيع مواكبة الكميات الكبيرة.",
        "تتولى آلة مخصصة للشاي الأخضر، تُبخّر الأوراق وتضغطها، تلك الدرجة بشكل منفصل، رغم أنها حاليًا خارج الخدمة لإصلاح بسيط. بعد التبخير، تُترك الأوراق بالخارج لتفقد الرطوبة السطحية، ثم تُلَف يدويًا لإبراز لونها وقوتها ورائحتها ومذاقها، قبل تمريرها أخيرًا عبر المجفف. ويختلف وقت التجفيف من منتج صغير إلى آخر. يُستخدم الفرن الصغير في المبنى أيضًا كمخبز لوجبات خفيفة قائمة على الشاي مثل البسكويت. يتم التجفيف، الذي يتم مباشرة بعد اللف، هنا على مجففَين منفصلَين: أحدهما تقليدي يعمل بحطب الوقود، والآخر كهربائي، يتسع كل منهما لـ34 صينية، ويُستخدم كلاهما أيضًا لمنتجات أخرى صغيرة الحجم، من الهيل والقرنفل والزنجبيل.",
        "توضح هذه المحطة ما يميز الشاي المصنوع يدويًا عن الإنتاج بخط المصنع. ينتج اللف والتجهيز اليدويان دفعات أصغر بتفاوت أكبر بين الأوراق، وغالبًا ما تُقدَّر لطابعها المميز. تنقسم أنواع الشاي اليدوي إلى فئتين واسعتين. الفئة الأولى هي الأنواع المخمرة على طريقة الشاي الأسود (يمكن التعرف عليها من لونها الأسود)، والتي تشمل Purple Tea رغم برعمه الأصلي غير المعتاد. أما الفئة الثانية فهي الأنواع غير المخمرة مثل White Tea، التي تتخطى التخمير تمامًا وتنتقل مباشرة إلى التجفيف.",
      ],
      duration: "10 دقائق",
    },
    "tea-center": {
      name: "مركز الشاي",
      heroTagline: "زوار يتذوقون الشاي عند طاولة التذوق الخاصة بالمزرعة.",
      sectionHeadings: [
        "مركز الشاي",
        "التحضير والتذوق",
        "الدرجات اليومية وشاي السوبرماركت",
        "أرقى الدرجات وأسواق التصدير",
        "خلطات الأعشاب والتوابل",
      ],
      sectionBodies: [
        "تنتهي الجولة عند مركز الشاي، حيث يفحص فريق تذوق كل دفعة، ليس هنا فقط بل أيضًا في وقت سابق، كلما غادر الشاي المصنع الرئيسي إلى السوق المحلي أو وصل للتعبئة، بحثًا عن عيوب مثل الإفراط في التخمير أو نقصه أو الاحتراق. يستبعد الفريق كل ما لا يجتاز الفحص قبل بيعه، ويلاحظ حتى المشكلات الطفيفة لتوجيه الإنتاج المستقبلي. تُعرض هنا تخصصان آخران صغيرا الدفعات من المصنع اليدوي، هما Flower Chakra وTea Coin.",
        "يمكن إعادة نقع أنواع الشاي الحرفي هذه حتى ثلاث مرات باستخدام ماء ساخن بدرجة حرارة نحو 80°م بدلاً من الغليان. تستغرق كل نقعة نحو 2 و5 و8 دقائق بماء ساخن جديد في كل مرة، على عكس الشاي الأسود العادي الذي يُحضَّر مرة واحدة فقط عند نقطة الغليان الكاملة. يتبع التذوق طريقة تشبه تذوق النبيذ: الشم أولاً، ثم الرشف بصوت لسحب الشاي عبر براعم التذوق على جانبي اللسان بجرعة من الهواء. يبصق الفريق بدلاً من البلع أثناء تذوق ما يصل إلى 50 نوعًا من الشاي يوميًا، رغم أن الزوار مدعوون لشرب ما يتذوقونه فعليًا. يحتاج الشاي الأسود المحضَّر بشكل صحيح إلى نحو 2.5 إلى 3 دقائق من النقع المغطى، وليس مجرد غطسة سريعة.",
        "درجتا BOPF وBOPF Special هما ما يشربه معظم السريلانكيين يوميًا. أما Dust وDust 1، وهما أدنى الدرجات، فلا تُرسلان أبدًا إلى أسواق التصدير، وهما ما ينتهي به الأمر عادة، بعد إضافة لون، في أكياس الشاي الرخيصة في السوبرماركت، ولهذا يظهر اللون فور غمسها بدلاً من بعد نقع صحيح. كما يُمزَج الكثير مما يُباع في السوبرماركت بشاي أرخص مُشترى من مكان آخر، على عكس شاي المزرعة أحادي المصدر وغير الممزوج.",
        "تأتي أرقى الدرجات، وهي FF Extra Special وFF Special وFBOP، من نحو 1% فقط من المحصول، وهو الجزء الأقل نضجًا من البرعم، وتُباع بنحو 25 دولارًا لكل 100 غرام. بينما تُباع الدرجات الأكبر حجمًا مثل OPA وOP بنحو 5-6 دولارات لكل 200 غرام. تضيف جزيئات القمة البيضاء المرئية في أرقى الدرجات حلاوة إضافية، وتذهب في الغالب إلى المشترين الأوروبيين، بينما تميل الأسواق العربية إلى تفضيل كوب أقوى.",
        "إلى جانب الشاي، تمزج المزرعة شايها الأخضر والأسود الخاص (نحو 90%) بأعشاب محلية (نحو 10%)، وهي الغوتوكولا والهينبوفيتيا والمورينغا، وتصنع شاي التوابل من نوع Masala والقرفة والزنجبيل من توابلها الخاصة. تستخدم وصفة الماسالا سبعة توابل سريلانكية، منها الهيل والقرفة والزنجبيل والفلفل الأسود (والباقي يبقى سرًا). يُوصى بالماسالا أو BOP لشاي الحليب.",
      ],
      duration: "10-15 دقيقة",
    },
    "coconut-field": {
      name: "حقل جوز الهند",
      heroTagline: "«شجرة الحياة»، عملاق ساحلي لا يكاد يُهدر منه شيء.",
      sectionHeadings: ["عن شجرة جوز الهند", "الخصائص", "الاستخدامات والفوائد", "ضيافة جوز الهند"],
      sectionBodies: [
        "جوز الهند (Cocos nucifera) نخلة طويلة تنتمي إلى الفصيلة النخيلية. تُزرع على نطاق واسع في المناطق الساحلية الاستوائية حول العالم. تُعرف بـ«شجرة الحياة»، إذ يُستفاد من كل جزء منها: من ثمرتها المغذية ومائها المنعش إلى خشبها وأوراقها وأليافها. وتزدهر هذه الشجرة في التربة الرملية جيدة التصريف، وتتحمل الملوحة العالية، مما يجعلها شائعة على طول السواحل.",
        "نظرة سريعة على النخلة نفسها:",
        "تتجاوز قيمة نخلة جوز الهند الثمرة نفسها إلى حد بعيد:",
        "تأتي هذه المحطة مصحوبة بتجربة عملية لما ورد وصفه للتو. يُقدَّم للزوار جوز هند ملكي (king coconut) طازج، يُفتح في الحال ويُشرب مباشرة بواسطة ماصة وهو لا يزال باردًا من الشجرة.",
      ],
      itemHeadings: [
        [],
        ["الارتفاع", "الأوراق", "الأزهار", "الثمرة", "الموطن"],
        ["الاستخدامات الغذائية", "الخصائص الطبية", "الأهمية البيئية"],
      ],
      itemBodies: [
        [],
        [
          "يصل ارتفاعها إلى 30 مترًا.",
          "سعف كبيرة ريشية الشكل، يتراوح طولها بين 4 و6 أمتار.",
          "أزهار صغيرة مائلة للصفرة تنمو في نورات متفرعة.",
          "ثمرة كبيرة أحادية البذرة (جوزة الهند) ذات قشرة ليفية وقشرة صلبة تحيط باللب الأبيض وماء جوز الهند.",
          "المناطق الساحلية الاستوائية؛ تزدهر في التربة الرملية المالحة تحت أشعة الشمس الكاملة.",
        ],
        [
          "ماء جوز الهند مشروب منعش، ويُستخدم اللب الأبيض (النارجيل المجفف) في الطهي والخَبز واستخلاص الزيت. ويُعد حليب وكريمة جوز الهند من العناصر الأساسية في المطابخ الاستوائية.",
          "يتمتع زيت جوز الهند بخصائص مضادة للميكروبات ومرطبة. وماء جوز الهند مرطب وغني بالإلكتروليتات، ما يدعم صحة الكلى والقلب.",
          "تساعد أشجار جوز الهند على تثبيت التربة الساحلية ومنع التآكل. وتوفر الظل والموطن للعديد من الكائنات الساحلية وتدعم النظم البيئية المحلية.",
        ],
      ],
      duration: "5-10 دقائق",
    },
    introduction: {
      name: "مقدمة عن شاي سيلان",
      heroTagline: "رمز جودة شاي سيلان، كما يظهر على لافتة في المزرعة.",
      sectionHeadings: [
        "شاي سيلان: رمز الجودة",
        "من البن إلى الشاي",
        "ميلاد صناعة",
        "شاي سيلان من الأراضي المنخفضة",
        "ترحيب تقليدي",
      ],
      sectionBodies: [
        "منذ أوائل القرن التاسع عشر، أصبح اسم \"سيلان\" مرادفًا للشاي. يعود تاريخ شاي سيلان إلى الحكم البريطاني في سريلانكا، منذ أكثر من مئتي عام.",
        "وصلت أول شجرة شاي مسجلة في سريلانكا عام 1824، عندما أحضر البريطانيون شجرة شاي من الصين وزرعوها في حديقة بيرادينيا النباتية الملكية للاستخدام غير التجاري. وفي عام 1839، وصلت المزيد من محاصيل الشاي من آسام وكلكتا لأغراض تجريبية. أما الميلاد الفعلي لمزارع الشاي في سريلانكا فجاء مع زوال صناعة البن، وهي الصناعة الناجحة الوحيدة في الجزيرة آنذاك. ففي عام 1869، أصيبت مزارع البن المزدهرة في سريلانكا بمرض نباتي جديد يُدعى صدأ البن، فانهارت صناعة البن بالكامل خلال أقل من عقد. وهكذا بدأت الزراعة الواسعة للشاي في سريلانكا.",
        "بدأت قصة شاي سيلان عام 1867 على مساحة 19 فدانًا في مزرعة لولكوندرا بكاندي، زرعها جيمس تايلور، المزارع الاسكتلندي الذي عمل سابقًا في زراعة البن، كجزء من تجربة لتنويع المحاصيل. وعلى مر السنين، تطورت لتشمل مناطق سريلانكا السبع لزراعة الشاي: كاندي، وأوفا، وروهونا (الجنوب)، وأودابوسيلاوا، ونوارا إليا، وديمبولا، وساباراغاموا.",
        "يميل شاي الأراضي المرتفعة (فوق حوالي 1,200 متر، كما في نوارا إليا وأوفا) إلى أن يكون رقيقًا وعطريًا. أما شاي الأراضي المنخفضة (أقل من حوالي 600 متر، كما يُنتج هنا) فعادة ما يكون أقوى وأغمق. وهذه المزرعة منتجة للأراضي المنخفضة، أو 'باهاتارتا'، وتقع تحديدًا ضمن منطقة روهونا لزراعة الشاي، وهي إحدى التصنيفات الجغرافية الثلاثة لشاي سيلان، إلى جانب الأراضي المرتفعة ('أودارتا') والأراضي الوسطى ('ميدارتا').",
        "ويُرحَّب بالزوار تقليديًا بعبارة 'أيوبوان'، وهي تحية سنهالية تعني 'أطال الله عمرك'، وأحيانًا شخصيًا من قِبل رئيس المزرعة نفسه، أنورا أتوكورالا.",
      ],
      duration: "5-10 دقائق",
    },
    "jaggery-palm": {
      name: "نخيل الجاجري (كيثول)",
      heroTagline: "من نخلة ذيل السمك الشامخة إلى دبس وجاجري سريلانكا التقليديين.",
      sectionHeadings: ["عن نخيل الكيثول", "الخصائص", "الاستخدامات والفوائد"],
      sectionBodies: [
        "نخيل الكيثول (Caryota urens)، أو نخيل ذيل السمك، نخيل طويل وأنيق يوجد في سريلانكا والهند ودول آسيوية استوائية أخرى، ويُقدَّر لاستخداماته المتعددة. أبرز منتجاته النسغ الحلو المستخرج من سيقان أزهاره، والذي يُغلى لإنتاج دبس وجاجري الكيثول التقليديين. وتشتهر الشجرة أيضًا بجذعها القوي الليفي وأوراقها الجميلة الشبيهة بذيل السمك.",
        "نظرة سريعة على النخلة نفسها:",
        "تتجاوز قيمة نخيل الكيثول دبسه وجاجريه إلى حد بعيد:",
      ],
      itemHeadings: [
        [],
        ["الارتفاع", "الأوراق", "الأزهار", "الثمرة", "الموطن"],
        ["الاستخدامات الغذائية", "الخصائص الطبية", "الأهمية البيئية"],
      ],
      itemBodies: [
        [],
        [
          "يتراوح ارتفاعه بين 12 و20 مترًا.",
          "أوراق ريشية مزدوجة كبيرة ذات وريقات شبيهة بذيل السمك، يتراوح طولها بين 3 و5 أمتار.",
          "أزهار بيضاء كريمية تنمو في عناقيد طويلة متدلية من أعلى الجذع نحو الأسفل.",
          "ثمرة صغيرة مستديرة تحتوي سطحها على بلورات مهيّجة. غير صالحة للأكل.",
          "الغابات المطيرة الاستوائية والوديان الرطبة والمنحدرات الجبلية المظللة في سريلانكا وجنوب الهند.",
        ],
        [
          "يُغلى النسغ الحلو لإنتاج دبس وجاجري الكيثول، وهما محلّيان تقليديان في سريلانكا. ويمكن أيضًا تخمير النسغ نفسه لصنع التودي أو تقطيره لصنع الأراك، كما يمكن أن يوفر اللب الداخلي نشا شبيهًا بالساغو.",
          "يُعتبر دبس الكيثول في التقاليد السريلانكية مقويًا طبيعيًا للطاقة ويُعتقد أن له خصائص مضادة للأكسدة ومضادة للالتهابات. ويُستخدم النسغ في الطب التقليدي لدعم الهضم وتقليل التعب.",
          "يدعم نخيل الكيثول التنوع البيولوجي من خلال توفير الموطن والظل في الغابات الاستوائية. وتساعد جذوره العميقة على منع تآكل التربة في المناطق الجبلية الرطبة وتسهم في استقرار مستجمعات المياه.",
        ],
      ],
      duration: "5-10 دقائق",
    },
    pruning: {
      name: "التقليم",
      heroTagline: "لافتات المزرعة الخاصة التي تحدد مرحلتي التقليم لديها.",
      sectionHeadings: ["التقليم"],
      sectionBodies: ["قبل التقليم، تترك المزرعة شجيرة الشاي عمدًا لتنمو لفترة بدلاً من تقليمها فورًا. وبذلك يكتمل النمو الجديد تمامًا وتتمكن الشجيرة من تجميع الغذاء. ولا يبدأ التقليم إلا بعد اكتمال هذا التجمع، حيث تُقلَّم الشجيرة حتى ارتفاع الركبة تقريبًا. تُظهر اللافتات الموجودة في الموقع هذا الأمر كمرحلتين مسمّاتين: يخفض القطع المتقاطع الأول (Palamu Haras Kapuma) الشجيرة إلى حوالي 9-12 بوصة (22-30 سم)، بينما يعيد القطع المتقاطع الثاني (Dewana Haras Kapuma) ارتفاعها إلى حوالي 16-18 بوصة (40-45 سم). ترك الشجيرة تنمو أولًا، بدلاً من تقليمها وفق جدول ثابت بغض النظر عن حالتها، يمنح النبات وقتًا لتوجيه الغذاء إلى الأعلى قبل تقليمه."],
      duration: "5 دقائق",
    },
    polytunnel: {
      name: "النفق البلاستيكي والبيت الزجاجي",
      heroTagline: "النفق البلاستيكي الخاص بالمزرعة، الذي يزرع بالفعل محاصيله الأولى.",
      sectionHeadings: ["عن النفق البلاستيكي والبيت الزجاجي", "الري وإدارة المياه", "توقيت الحصاد", "رأس التحكم بالري والتسميد", "مالو ميريس (الفلفل الرومي)", "أمو ميريس (الفلفل الحار)", "ناي ميريس", "غيدي غوا (الملفوف)", "أثو غوا (الملفوف الأحمر)", "بونتشي (الفاصولياء الخضراء)", "رابو (الفجل)", "الجزر", "الكراث", "الخيار", "شتلة الطماطم"],
      sectionBodies: [
        "إلى جانب دفيئة قائمة بالفعل، تعمل المزرعة على بناء نفق بلاستيكي لزراعة مجموعة متنوعة من الخضروات الخاصة بها. ومنها فلفل السكوتش بونيت والفلفل الأخضر الحار، والفلفل الحلو، والخيار المخلل، والطماطم، والفلفل الرومي، والملفوف، والفجل، والفاصولياء الخضراء، والكراث، والبصل الأخضر، والجزر. وبمجرد اكتماله، سيتمكن ضيوف الفيلا أو الكابانا من قطف الخضروات المزروعة هنا بأنفسهم طازجة. يعمل الغطاء شبه الشفاف للنفق البلاستيكي بطريقة مشابهة لزجاج البيت الزجاجي، إذ يحتفظ بالدفء ويسمح بمرور الضوء، بينما يمنع دخول أمطار الرياح الموسمية الغزيرة والعديد من الآفات الشائعة. وهذه ظروف تتيح للمزرعة زراعة خضروات لم تكن لتنجح بشكل موثوق في الحقل المفتوح، وتطيل موسم الزراعة إلى ما هو أبعد مما تسمح به الأحواض المكشوفة.",
        "يتبع كل محصول نظام ري خاصًا به، يتناوب بين الري بالتنقيط عند مستوى الجذور والرش العلوي حسب مرحلة النمو. ويساعد الرش بشكل أساسي على الإنبات المبكر والتبريد لمحاصيل مثل الجزر والفجل، بينما يصبح الري بالتنقيط هو الطريقة الرئيسية بمجرد بدء الإثمار في محاصيل مثل الطماطم. تخدم الطريقتان أغراضًا مختلفة. يحافظ الرش على رطوبة الهواء وسطح التربة بما يكفي لتثبيت البذور والشتلات الصغيرة، بينما يوصل الري بالتنقيط الماء مباشرة إلى منطقة الجذور بعد أن تكبر النباتات، مستخدمًا كمية أقل من المياه إجمالاً ومبقيًا الأوراق جافة لتقليل خطر الإصابة بالأمراض الفطرية.",
        "يختلف الوقت اللازم للحصاد الأول اختلافًا كبيرًا حسب المحصول، من 25 إلى 35 يومًا فقط للفجل إلى 90 إلى 120 يومًا للكراث، لذا من المفترض أن يكون هناك دائمًا شيء جاهز للقطف في النفق البلاستيكي في أي وقت تقريبًا من الموسم. زراعة هذا المزيج الواسع من الخضروات سريعة ومتأخرة النضج جنبًا إلى جنب هو في حد ذاته خيار مقصود، إذ يوزّع الحصاد بشكل طبيعي بدلاً من أن يصبح كل شيء جاهزًا، أو منتهيًا، في وقت واحد.",
        "يغذي رأس التحكم هذا أنابيب التنقيط الواصلة إلى كل كيس زراعة. وتشمل مرشح لإزالة الرواسب، ومقياس ضغط، وصمامات إغلاق لعزل أقسام الأنابيب، وخزانا سماد مزودان بحاقن فنتوري يضخ السماد السائل مباشرة في مياه الري أثناء مرورها، بحيث يحصل كل نبات على الماء والتغذية في المرور نفسه.",
        "بأوراقها البيضاوية اللامعة المدببة التي تنمو في أزواج متقابلة، هذه الشتلة هي مالو ميريس، نوع من الفلفل الرومي (Capsicum annuum). تُزرع هنا في كيس زراعة مملوء بألياف جوز الهند، مع أنبوب تنقيط موصول بالفعل إلى قاعدتها.",
        "هذه الشتلة هي أمو ميريس، نوع من الفلفل الحار (Capsicum annuum). وفي هذه المرحلة المبكرة تكاد أوراقها لا تُميَّز عن أوراق الفلفل الرومي، إذ ينتمي كلاهما إلى النوع نفسه، ويُزرعان لاستخدامات مختلفة.",
        "اسم ناي ميريس يعني بالسينهالية 'فلفل الكوبرا'. وهو Capsicum chinense، نوع مختلف وأكثر حرارة عادة من أنواع الفلفل الأخرى في المزرعة، وهو قريب لأصناف مثل الهابانيرو والسكوتش بونيت.",
        "الأوراق الأكثر استدارة وذات المظهر الشمعي الخفيف في هذه الشتلة تعود إلى غيدي غوا، ويعني هذا الاسم حرفيًا 'الملفوف الكروي'. وهو الملفوف الشائع المكوِّن للرأس (Brassica oleracea var. capitata)، يُزرع هنا قبل وقت طويل من بدء تكوّن رأسه.",
        "الأوراق ذات اللون الأحمر البنفسجي في هذه الشتلة تعود إلى أثو غوا، ويعني هذا الاسم حرفيًا 'الملفوف المتفرع'. وهو صنف ملفوف أكثر انفتاحًا ولا يُكوّن رأسًا (Brassica oleracea var. acephala)، بخلاف النوع الكروي.",
        "هذه الأوراق العريضة على شكل قلب تعود إلى بونتشي، الفاصولياء الخضراء (Phaseolus vulgaris). وهو محصول متسلق بمجرد أن يبدأ نموه، بعادة نمو مختلفة تمامًا عن الخضروات المنخفضة المحيطة به.",
        "هذه الشتلة الصغيرة، التي لا تزال في مرحلة الفلقة، هي رابو، الفجل (Raphanus sativus). وهي أحد أسرع المحاصيل في النفق البلاستيكي وصولاً إلى الحصاد، إذ يكون جاهزًا للقطف في 25 إلى 35 يومًا فقط.",
        "يمكن التعرف على الجزر (Daucus carota subsp. sativus) حتى في هذه المرحلة المبكرة من خلال أوراقه الأولى الرفيعة الشبيهة بالعشب، المختلفة تمامًا عن الأوراق الفلقية العريضة للخضروات الأخرى المزروعة هنا.",
        "يظهر الكراث (Allium ampeloprasum) على شكل شفرة رفيعة واحدة، وهو من أبطأ المحاصيل في النفق البلاستيكي وصولاً إلى الحصاد. وقد يستغرق من 90 إلى 120 يومًا من الزراعة.",
        "الورقتان الفلقيتان العريضتان المستديرتان في هذه الشتلة هما فلقتا خيار السلطة (Cucumis sativus)، قبل ظهور أوراقه الحقيقية الأكثر شبهًا بشكل القلب.",
        "تُظهر شتلة الطماطم هذه بالفعل الأوراق المفصصة المسننة الخفيفة الزغب المميزة للنبتة. الطماطم هي المحصول الذي ذُكر سابقًا كمثال على المحاصيل التي تتحول من الرش إلى الري بالتنقيط بمجرد بدء الإثمار.",
      ],
      duration: "5 دقائق",
    },
    "mushroom-hut": {
      name: "كوخ الفطر",
      sectionHeadings: ["حديقة من نوع مختلف", "أصناف فطر المحار", "الوسط الزراعي والبذار", "دورة الحصاد", "القيمة الغذائية والفوائد الصحية"],
      sectionBodies: [
        "إلى جانب محاصيلها من الشاي والتوابل والفواكه، تحتفظ المزرعة بكوخ مخصص لزراعة الفطر. وهو مبنى صغير مظلل بُني للحفاظ على الظروف المظلمة والباردة والرطبة التي يحتاجها الفطر لينمو ثماره، بدلاً من أشعة الشمس وتدفق الهواء الذي تُزرع من أجله بقية الحدائق.",
        "أُعد الكوخ لزراعة عدة أصناف من فطر المحار: المحار الأمريكي (Pleurotus pulmonarius)، ومحار بوتان، والمحار الأسود، والمحار الوردي (Pleurotus djamor)، وفطر الأذن البحرية (Pleurotus cystidiosus). وتُزرع جميعها على وسط من القش أو نشارة الخشب بدلاً من التربة. تنتمي هذه الأصناف جميعها إلى جنس Pleurotus، ويمكن التعرف عليها من خلال قبعاتها ذات الشكل المروحي أو الشبيه بالمحار، والتي تنمو في طبقات كثيفة ومتراكبة تخرج مباشرة من الوسط الزراعي بدلاً من سيقان منفردة. ويُعد اللون هو العامل الرئيسي الذي يميز صنفًا عن آخر، إذ يتراوح بين الأبيض والرمادي إلى الوردي والذهبي أو الأسود تقريبًا، في حين يبقى الطعم الخفيف الذي يميل قليلاً إلى الملوحة متشابهًا إلى حد كبير بين جميع الأصناف.",
        "تبدأ الزراعة بالوسط نفسه: القش أو نشارة الخشب، وهي نفس المادة التي يقوم عليها نهج المزرعة منخفض التكلفة القائم على المخلفات. يُنقع هذا الوسط ويُبستر بالحرارة للقضاء على العفن والبكتيريا المنافسة، قبل خلطه بـ'البذار' وهو حبوب استعمرها بالكامل ميسيليوم الفطر، ثم يُعبأ في أكياس أو كتل مثقوبة. تُترك هذه الكتل بعد ذلك في الظلام لمدة تتراوح بين أسبوعين وثلاثة أسابيع فيما يُعرف بـ'فترة انتشار البذار'، حيث ينتشر الميسيليوم الأبيض في الوسط بأكمله. بعد ذلك فقط، تتولى ظروف الكوخ المظلمة والباردة والرطبة مهمة تحفيز نمو الثمار.",
        "تُعد زراعة الفطر بهذه الطريقة وسيلة منخفضة التكلفة ومستدامة للمزرعة لتنويع إنتاجها إلى جانب محصولها الرئيسي، وغالبًا ما تستخدم مخلفات زراعية مثل القش كوسط للزراعة. وتنتج دفعة واحدة من الوسط عدة حصادات على مدى عدة أسابيع. وعادة ما تنتج الكتلة الواحدة ما بين دفعتين إلى أربع دفعات من هذا النوع، تفصل بينها أسبوع إلى أسبوعين تقريبًا، حيث تكون الدفعة الأولى هي الأكبر ثم يتناقص الإنتاج تدريجيًا بعدها. ويُلوى الفطر بلطف لفصله في مجموعات كاملة بدلاً من قطعه، إذ يمكن أن تتعفن بقايا السيقان وتتسبب في تلوث يفسد الدفعة التالية.",
        "وتُبرز لافتات المزرعة الخاصة الجانب الغذائي لكل صنف: يُوصف كل من المحار الأمريكي والمحار الوردي وفطر الأذن البحرية بأنه غني بالبروتين والفيتامينات ومضادات الأكسدة، مع فوائد تتمحور حول دعم المناعة وصحة القلب والجهاز الهضمي، والحد من الالتهاب، والمساعدة في خفض الكوليسترول.",
      ],
      duration: "5 دقائق",
    },
  },
  ru: {
    plucking: {
      name: "Сбор листьев",
      heroTagline: "Гости собственноручно собирают чай в саду самого поместья.",
      sectionHeadings: ["Сбор листьев"],
      sectionBodies: ["Каждый лист начинается на чайной плантации, где сборщики вручную обрывают каждый побег до того, что персонал называет «дека хамара», то есть два с половиной листа, часто до трёх с половиной, а не строго по правилу «два листа и почка». Именно этот стандарт тонкого сбора придаёт цейлонскому чаю его деликатный характер. Более грубые листья остаются на кусте. Точное количество собираемых листьев отличается для чёрного и зелёного чая. Используется только самая молодая поросль. Ручной сбор бережёт куст и позволяет отобрать листья с наивысшей концентрацией вкусовых веществ. Это то, что машины не могут повторить на таком уровне качества."],
      duration: "Листья собираются ежедневно круглый год и в течение нескольких часов доставляются на фабрику, чтобы сохранить свежесть.",
    },
    withering: {
      name: "Завяливание",
      sectionHeadings: ["Загрузка желобов", "12-часовой цикл", "Потеря влаги", "Почему завяливание важно"],
      sectionBodies: [
        "Лист, поступающий с плантации, сначала взвешивают, чтобы зафиксировать дневной сбор. Затем его тонким слоем раскладывают на длинных желобах длиной 85 футов и шириной 6 футов. Каждый желоб оснащён вентилятором диаметром 46 дюймов, работающим со скоростью 960 об/мин и прогоняющим воздух через лист, постепенно удаляя влагу. Это то, что на плантации называют «современным» способом завяливания. При норме загрузки около 2,5 кг на квадратный фут один желоб вмещает около 1250 кг свежесобранного листа.",
        "Лист остаётся в желобе 12 часов, его вручную переворачивают каждые 4 часа. В течение 3–4 часов этого цикла снизу подаётся тепло, а в последний раз лист рыхлят перед выгрузкой ранним утром. Увядший лист снова взвешивают перед тем, как отправить его на скручивание.",
        "Из каждых 100 кг зелёного листа удаляется около 43 кг воды. Эту цифру проверяют, взвешивая 2,5 кг листа в коробке площадью один квадратный фут. В итоге влажность листа составляет 57–58%: он становится мягким и податливым, готовым к скручиванию без повреждений.",
        "Завяливание выравнивает влажность по всему листу и позволяет природным ферментам начать химические изменения, которые впоследствии создадут аромат и цвет чая.",
      ],
      duration: "Этот этап длится полные 12 часов, лист переворачивают каждые 4 часа.",
    },
    rolling: {
      name: "Скручивание",
      sectionHeadings: ["Скручивание и разрушение листа", "Первое скручивание", "Второе скручивание", "Почему скручивание важно"],
      sectionBodies: [
        "Завяленный лист проходит через скручивающие машины, которые скручивают и разрушают клеточные стенки листа, высвобождая заключённые в них соки и масла и разбивая лист на мелкие частицы. Именно здесь формируются форма листа и крепость чая.",
        "Каждый из двух загрузочных роллеров принимает по 280 кг завяленного листа. Первое скручивание длится 20 минут при скорости 30–32 об/мин. Полученные «доли» (скрученные частицы листа) по конвейеру попадают в дробилку, оснащённую проволочной сеткой, которая пропускает самые мелкие частицы как «первую доль», отправляемую на ферментацию.",
        "Лист, не прошедший через сетку, поднимается по конвейеру к двум вторичным роллерам, с загрузкой, уменьшенной на 12–14% от первоначальных 280 кг. Здесь проходит второе скручивание ещё в течение 20 минут при 32 об/мин, после чего «вторая доль» направляется прямо на ферментацию без просеивания.",
        "Разрушение клеточных стенок открывает доступ кислорода к ферментам, запуская окисление. От силы и продолжительности скручивания зависят крепость и внешний вид готового чая. Первый из нескольких проходов, мягкое «предварительное» скручивание, призван покрыть скрученные частицы соком самого листа перед более интенсивным скручиванием.",
      ],
      duration: "Два скручивания по 20 минут (всего 40 минут): первое при 30–32 об/мин, второе при 32 об/мин.",
    },
    fermentation: {
      name: "Ферментация (окисление)",
      sectionHeadings: ["Окисление листа", "Чистота помещения", "От зелёного к медному", "Точность во времени", "Чёрный, зелёный, белый чай и улун"],
      sectionBodies: [
        "Скрученный лист, как первая, так и вторая доль, раскладывают в прохладном влажном помещении, поддерживаемом при температуре около 25–30°C, и оставляют окисляться на 2,5 часа. Увлажнитель поддерживает воздух достаточно влажным, чтобы реакция прошла как нужно.",
        "Помещение должно оставаться полностью чистым, без бактерий, застоявшейся воды или старого листа, поскольку бактерии останавливают ферментативную активность и портят цвет, крепость и качество настоя.",
        "За эти 2,5 часа зелёный лист постепенно приобретает медно-коричневый оттенок, полностью развивая цвет, насыщенность и аромат, характерные для чёрного чая. Всё это происходит исключительно за счёт естественного окисления, без красителей и добавок.",
        "Это самый важный этап для формирования вкуса. Время нужно определять точно: если недостаточно, чай получится слабым, а если слишком долго, плоским и невыразительным.",
        "Именно это и отличает виды чая, которые здесь производят. Чёрный чай проходит завяливание, скручивание, ферментацию, затем обжарку. Зелёный чай полностью пропускает ферментацию, проходя только завяливание, скручивание и сушку, и получается более мягким: его пьют в основном за более нежный, почти лечебный характер. Белый чай пропускает и завяливание, и ферментацию, отправляясь прямо со свежего листа на пропаривание и сушку. Улун на этой фабрике не производят. Экскурсовод описывает его как ферментированный сорт, похожий на чёрный чай, который делают путём многократного пропаривания и ручного растирания вместо машинного скручивания.",
      ],
      duration: "Ферментация занимает 2,5 часа как для первой, так и для второй доли, после чего лист отправляется на сушку.",
    },
    drying: {
      name: "Сушка (обжарка)",
      sectionHeadings: ["Подача в сушилку", "6 секций, 21 минута", "Поиск правильного баланса", "Результат", "Сохранение свежести", "Цепочка условий"],
      sectionBodies: [
        "Перед подачей в сушилку ферментированный лист рыхлят. Затем он проходит через сушилки горячего воздуха. Тепло от сжигания дров нагнетается главным вентилятором, а температура на входе поддерживается в диапазоне 120–130°C. Это мгновенно останавливает окисление и закрепляет характер чая.",
        "Внутри сушилка разделена на 6 секций. Лист падает с верхнего лотка через эти секции на нижние лотки, кувыркаясь вперёд и назад по мере продвижения, и выходит ровно через 21 минуту. К этому моменту температура на выходе должна составлять около 80°C (примерно 140–150°F).",
        "Именно это сочетание, 120–130°C на входе, 80°C на выходе, 21 минута, сушилка рассчитана поддерживать, и именно оно превращает лист в правильно почерневший. Если температура на входе опускается ниже 120°C, лист выходит недосушенным и буроватым, даже если температура на выходе достигает 100°C за счёт утончения слоя листа. Если же температуру на входе поднять до 150°C, а на выходе она упадёт до 75°C, лист получится сырым и как бы тушёным, а не правильно высушенным.",
        "При правильных настройках на выходе получается знакомый чёрный, хрустящий чайный лист. Посетители сразу же ощущают жар. Это один из самых горячих участков на всей фабрике.",
        "Обжарка останавливает химические изменения в нужный момент и снижает влажность примерно с 45–50% до 2–3%, что необходимо для сохранения свежести чая при хранении и транспортировке.",
        "Однако конечный вес и качество чая зависят не только от сушилки. Они определяются целой цепочкой условий: качественный зелёный лист, правильное завяливание, верный технологический процесс, успешная ферментация (самый важный из всех этапов) и, наконец, правильная обработка в сушилке.",
      ],
      duration: "Лист проходит через сушилку ровно за 21 минуту, следуя строго выдерживаемому циклу температур на входе и выходе.",
    },
    sorting: {
      name: "Сортировка и калибровка",
      heroTagline: "Собственные таблички поместья с сортами чая, показывающие, как классифицируется каждый сорт.",
      sectionHeadings: [
        "Сортировка и калибровка",
        "Калибровка по положению на побеге",
        "Сортировочное оборудование",
        "Сорт, ценность и экспорт",
        "Рыночные марки и названия сортов",
        "Выход и коэффициент готовой продукции",
      ],
      sectionBodies: [
        "И зелёный, и чёрный чай начинаются с одного и того же куста и одного и того же листа. По-настоящему их разделяет этап ферментации (окисления): чёрный чай через него проходит, а зелёный его пропускает. Большая часть продукции этой фабрики — чёрный чай.",
        "Когда высушенный лист проходит через сортировочную машину, его разделяют за один проход по тому, из какой части исходного побега он взялся: нежный, легко ломающийся кончик и самые верхние листья, лишь около 2% каждого побега, становятся FBOPF Extra Special, самым тонким и дорогим сортом. Лист, расположенный ниже, становится крепкими сортами вроде BOP и Pekoe. Самый зрелый, нижний лист становится Dust, а непригодные стебли и обрезки отбраковываются как Refuse.",
        "Та же сортировочная машина включает цветовой сепаратор с камерной системой, способной отличать частицы вроде листа и цветка, отфильтровывая всё лишнее. Поскольку производство на Шри-Ланке сосредоточено на чёрном чае, именно этот этап устраняет оставшиеся коричневые, не до конца ферментированные частицы и фрагменты стеблей. Сита с разным размером ячеек, измеряемым числом квадратных отверстий на дюйм, от 3 отверстий на дюйм как самого крупного до 60 как самого мелкого, дополнительно разделяют лист примерно на 21 отдельный сорт по размеру частиц за несколько проходов. Электростатический сепаратор придаёт статический заряд на роликах оставшимся коричневым фрагментам стеблей, чтобы их можно было отделить, а специальные машины полностью удаляют из партии отбракованный чай. Ни цвет, ни характер здесь не связаны с красителями или добавками, только с естественной обработкой.",
        "Ценность зависит от положения на побеге, а не только от размера листа. Чем выше и нежнее лист, тем выше его сорт и цена. В ароматизированные чайные пакетики обычно попадает именно сорт Dust, а не премиальный лист. Лучшие сорта, такие как FBOPF Extra Special, редко продаются внутри страны из-за их высокой стоимости на экспортных рынках.",
        "Помимо положения на побеге и размера ячейки, отсортированный чай также делится на три рыночные категории: First Mark, Second Mark и Third Mark. Основные сорта, производимые здесь, включают OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1 и FF Special, тогда как менее ценный чай низших сортов относится к категориям вроде 1A, BM, BP, FNGS и BT.",
        "В среднем 100 кг зелёного листа дают около 21,5 кг готового упакованного чёрного чая, то есть выход составляет примерно 21,5%, а остальное теряется из-за испарения влаги и отбраковки в процессе сортировки. Согласно стандартным методическим указаниям Совета по чаю, на 1 кг готового чая требуется около 4,65 кг зелёного листа. Фабрика стремится к тому, чтобы не менее 65% продукции приходилось на основные сорта, доля низших сортов не превышала 20%, а остальное относилось к Second Mark и подобным категориям.",
      ],
      duration: "Сортировка проводится непрерывно на оборудовании и занимает примерно 30–45 минут на партию.",
    },
    packing: {
      name: "Упаковка",
      heroTagline: "Гости на собственном участке упаковки поместья.",
      sectionHeadings: ["Взвешивание, дегустация и запечатывание", "Сорта на участке упаковки", "Вес мешков по сортам", "От фабрики до аукциона", "Почему герметичная упаковка важна", "Соответствие сортов рынкам"],
      sectionBodies: [
        "Отсортированный чай взвешивают, пробуют на качество и запечатывают во влагостойкую упаковку с алюминиевой фольгой внутри, с напечатанным названием и логотипом фабрики, её регистрационным номером, символом цейлонского чая и сертификатом безопасности пищевых продуктов.",
        "В зоне упаковки бок о бок хранятся несколько готовых сортов: Dust (в основном для чайных пакетиков), OP1, Pekoe, BOP (Broken Orange Pekoe) и OP (Orange Pekoe). OP1 и OP особенно популярны на арабоязычных рынках, а Pekoe хорошо известен в России и Иране. Самый редкий и ценный сорт, который здесь производят, — SFOPE1, сорт «Flowery Tippy», названный так за бледные серебристые кончиковые частицы с самой верхушки побега. Его ценят скорее за тонкий характер, чем за крепость.",
        "Вес мешков тоже различается в зависимости от сорта: мешок фиксированного размера вмещает намного больше тонкого, плотного сорта вроде Dust (около 58 кг), чем более объёмного, лиственного сорта вроде OPE (около 30 кг).",
        "В основном фабрика передаёт готовый чай брокерам в Коломбо, среди которых упоминались такие имена, как Forbes & Walker, Akbar Brothers и Finlays, которые доставляют его на чайный аукцион в Коломбо, где покупатели его приобретают и часто экспортируют под собственным брендом после дополнительной обработки. Прямой экспорт под именем Athukorala тоже случается, но в основном для отдельных специальных заказов от зарубежных покупателей.",
        "Герметичная упаковка защищает чай от влаги и посторонних запахов, сохраняя вкус, который тщательно формировался на каждом предыдущем этапе процесса.",
        "Разные страны хотят от своего чая разного. Одни предпочитают крепкий, терпкий настой, другие нет, поэтому то, из какой части побега получен сорт, фактически подбирается под вкус каждого экспортного рынка. Арабоязычные рынки, например, специально запрашивают сорта, которые не входят в повседневные привычки питья у себя дома. Продажа в основном через брокеров, а не прямой экспорт, означает, что дальнейшую международную доставку и брендинг обычно берут на себя внешние покупатели.",
      ],
      duration: "Финальная партия упаковывается и готова к отправке в тот же день, когда проходит сортировку.",
    },
    cinnamon: {
      name: "Плантация корицы",
      heroTagline: "От ароматного вечнозелёного дерева до фирменного коричного чая фабрики.",
      sectionHeadings: ["О коричном дереве", "Характеристики", "Очистка корицы: инструменты и процесс", "Польза", "Чайная продукция с корицей"],
      sectionBodies: [
        "Cinnamomum verum, которую продают как «настоящую корицу» или цейлонскую корицу, — это небольшое вечнозелёное дерево семейства Лавровые, произрастающее в Шри-Ланке и Южной Индии. Коммерческую ценность представляет внутренняя кора дерева. Её очищают, сушат и скручивают в привычные палочки корицы. При хорошо дренированной почве и стабильных тропических дождях дерево также даёт листья и эфирное масло, ценимые по всему миру в кулинарии и традиционной медицине.",
        "Коротко о самом дереве:",
        "Собранным побегам дают отлежаться около суток, чтобы кора размягчилась перед началом очистки. Это навык, передаваемый из поколения в поколение сборщиков. Используемые инструменты просты, но незаменимы:",
        "Польза корицы выходит далеко за пределы кухни:",
        "Вместо того чтобы продавать всю свою корицу как сырую пряность, фабрика также использует её как продукт с добавленной стоимостью в собственном ассортименте чая, добавляя её в две премиальные смеси чая с корицей из натуральной шри-ланкийской корицы для чистого, ароматного вкуса. В более широком смысле, отрасль по производству корицы обычно превращает кору и листья и в другие продукты с добавленной стоимостью: масло коры и листьев для кулинарии, косметики и ароматерапии, молотую корицу и пищевой олеорезин.",
      ],
      itemHeadings: [
        [],
        ["Высота", "Листья", "Цветки", "Плод", "Среда обитания"],
        ["Каттха (большой нож)", "Гаана Кокаттха (скребок)", "Талана Кокаттха (нож для чистки)", "Питтхала Данда (латунный стержень)", "Катхура (ножницы)", "Ангили Копува (защита для пальцев)", "Мерная рейка"],
        ["Кулинарное применение", "Лечебные свойства", "Экологическое значение"],
        ["Чай с корицей", "Ароматизированный чай с корицей"],
      ],
      itemBodies: [
        [],
        [
          "До 10–15 метров в высоту.",
          "Блестящие овальные листья длиной 7–18 см, на каждом из которых чётко видны три жилки, а при растирании ощущается пряный аромат.",
          "Мелкие зеленовато-белые или жёлтые цветки, собранные в рыхлые слабо ароматные метёлки.",
          "Небольшая тёмно-фиолетово-чёрная костянка длиной около сантиметра с одним семенем.",
          "Влажный тропический вечнозелёный лес, тёплые условия и хорошо дренированная суглинистая почва.",
        ],
        [
          "Большой нож в форме крюка, используемый для нарезки собранных побегов по длине и продольного раскалывания коры перед началом тонкой работы по очистке.",
          "Крюкообразный инструмент с коротким черенком, которым проводят вдоль побега, чтобы соскоблить тонкую грубую наружную кору перед началом настоящей очистки. «Гаанава» на сингальском означает «скоблить».",
          "Небольшое изогнутое лезвие, которым надрезают размягчённую внутреннюю кору по всей длине и снимают её со древесного стебля единой полосой. «Таланава» на сингальском означает «очищать».",
          "Гладкий округлый металлический стержень, вводимый под надрезанную кору, чтобы бережно отделить её от древесины по всей длине побега, не разорвав.",
          "Используются для обрезки очищенных полос коры до одинаковой длины перед скручиванием и сушкой.",
          "Защитный чехол, надеваемый на пальцы для защиты от порезов при работе с острыми инструментами для очистки в течение долгих часов.",
          "Калиброванный стержень, используемый для измерения и разметки одинаковой длины при нарезке и подготовке полос коры к скручиванию.",
        ],
        [
          "Используется в сладких и солёных блюдах, напитках и выпечке. Цейлонская корица обладает более мягким, деликатным сладковатым вкусом по сравнению с более резкими сортами кассии с толстой корой, которые продаются на многих рынках.",
          "Обладает антиоксидантными, противовоспалительными и антимикробными свойствами, традиционно используется для регулирования уровня сахара в крови, улучшения пищеварения и поддержания здоровья сердца. Её эфирное масло имеет долгую историю применения в традиционной медицине и ароматерапии.",
          "Деревья способствуют биоразнообразию тропических лесов, обеспечивают нектаром опылителей и поддерживают агролесоводческие системы, позволяющие местным фермерам устойчиво выращивать корицу вместе с другими культурами.",
        ],
        [
          "Чистая цейлонская корица в сочетании с высококачественными чайными листьями создаёт тёплый, успокаивающий напиток с тонкими пряными нотками. Идеален для отдыха после еды или бодрого начала утра.",
          "Уникальная смесь с натуральным ароматом корицы и душистыми травами, раскрывающая гармонию сладости, пряности и аромата. Один из фирменных купажей фабрики.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100% натуральный | Без искусственных ароматизаторов | Насыщенный аромат", "С натуральным ароматом | Мягкий и освежающий | Премиум-качество"],
      ],
    },
    "ginger-turmeric": {
      name: "Плантация имбиря",
      heroTagline: "От ароматного тропического корневища до фирменного имбирного чая фабрики.",
      sectionHeadings: ["Об имбире", "Характеристики", "Польза", "Чайная продукция с имбирем"],
      sectionBodies: [
        "Имбирь (Zingiber officinale) — многолетнее травянистое растение семейства Имбирные. Его широко выращивают в тропических и субтропических регионах, включая Шри-Ланку и Индию. Наибольшую ценность представляет подземное корневище. На протяжении веков его используют как пряность и лекарство. Имбирь хорошо растёт в тёплом влажном климате на богатой, хорошо дренированной почве. Он играет центральную роль в традиционной кухне и травяной медицине многих культур.",
        "Коротко о самом растении:",
        "Польза имбиря выходит далеко за пределы кухни:",
        "Фабрика производит две смеси имбирного чая из высококачественного шри-ланкийского имбиря для естественно пряного и освежающего вкуса.",
      ],
      itemHeadings: [
        [],
        ["Высота", "Листья", "Цветки", "Плод", "Среда обитания"],
        ["Кулинарное применение", "Лечебные свойства", "Экологическое значение"],
        ["Имбирный чай", "Ароматизированный имбирный чай"],
      ],
      itemBodies: [
        [],
        [
          "До 1–1,5 метра в высоту.",
          "Длинные, узкие, ланцетовидные листья длиной 15–30 см, расположенные поочерёдно вдоль стебля.",
          "Мелкие желтовато-зелёные цветки с пурпурными губами, растущие на отдельных побегах, выходящих из корневища.",
          "Редко образуется при выращивании. Небольшая коробочка с несколькими семенами.",
          "Тёплый, влажный климат с частичной тенью и плодородной, хорошо дренированной почвой.",
        ],
        [
          "Свежий и сушёный имбирь — незаменимые ингредиенты кухонь всего мира, используемые в карри, супах, сладостях, напитках и соусах за их острый, пряный вкус и аромат.",
          "Содержит биоактивные соединения, такие как гингерол, обладающие противовоспалительными, антиоксидантными и пищеварительными свойствами. Часто используется для облегчения тошноты, улучшения пищеварения и уменьшения симптомов простуды.",
          "Выращивание имбиря поддерживает устойчивые системы земледелия, обогащает биоразнообразие почвы и обеспечивает доход мелким фермерам в тропических регионах.",
        ],
        [
          "Чистый цейлонский чай с натуральным экстрактом имбиря создаёт бодрящий и ароматный напиток. Прекрасно успокаивает горло и помогает пищеварению.",
          "Восхитительное сочетание имбиря и травяных вкусов, дарящее тепло, свежесть и баланс в каждом глотке. Настоящая гармония природы и вкуса.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100% натуральный | Без искусственных ароматизаторов | Насыщенный аромат", "С натуральным ароматом | Мягкий и освежающий | Премиум-качество"],
      ],
    },
    turmeric: {
      name: "Плантация куркумы",
      heroTagline: "От золотистого корневища в земле до специи, красителя и средства народной медицины.",
      sectionHeadings: ["О растении куркумы", "Характеристики", "Применение и польза"],
      sectionBodies: [
        "Куркума длинная (Curcuma longa) — многолетнее травянистое растение семейства имбирных (Zingiberaceae), родом из Южной Азии. Её выращивают в первую очередь ради корневищ, которые варят, сушат и перемалывают в ярко-жёлтый порошок, известный как куркума. Растение хорошо растёт в тёплом влажном климате на плодородных, хорошо дренированных почвах и веками ценится как пряность, натуральный краситель и средство традиционной медицины.",
        "Краткий обзор самого растения:",
        "Ценность куркумы выходит далеко за рамки цвета её корневища:",
      ],
      itemHeadings: [
        [],
        ["Высота", "Листья", "Цветки", "Плод", "Среда обитания"],
        ["Кулинарное применение", "Лекарственные свойства", "Экологическое значение"],
      ],
      itemBodies: [
        [],
        [
          "До 1 метра высотой.",
          "Крупные, ярко-зелёные, продолговатые листья с длинными черешками, отрастающие от основания корневища.",
          "Бледно-жёлтые или белые цветки, собранные в плотные конические колосья, окружённые зелёными прицветниками.",
          "Мелкая сухая коробочка с многочисленными семенами. На культивируемых растениях встречается редко.",
          "Тропические и субтропические регионы с умеренными осадками и частичной тенью.",
        ],
        [
          "Широко используемая как пряность в карри, супах, рисовых блюдах и соусах, куркума придаёт пище тёплый, землистый вкус и золотистый цвет, а также используется в напитках, таких как куркумовое молоко и куркумовый чай.",
          "Куркума содержит куркумин — природное соединение с сильными антиоксидантными и противовоспалительными свойствами, традиционно используемое для поддержки здоровья суставов, улучшения пищеварения, укрепления иммунитета и здоровья кожи.",
          "Выращивание куркумы способствует устойчивому земледелию. Её густая листва помогает уменьшить эрозию почвы, а само растение часто выращивают в смешанных посадках с другими культурами для улучшения здоровья почвы и биоразнообразия.",
        ],
      ],
      duration: "5–10 минут",
    },
    bee: {
      name: "Медоносные пчёлы",
      heroTagline: "Неутомимый опылитель природы, трудящийся по всему поместью.",
      sectionHeadings: ["О медоносной пчеле", "Характеристики", "Среда обитания и поведение"],
      sectionBodies: [
        "Медоносная пчела (Apis mellifera) — один из важнейших опылителей в мире, известная своей замечательной командной работой, производством мёда и незаменимой ролью в экосистемах повсюду. Небольшое полосатое насекомое с двумя парами крыльев, жалом и отличным обонянием, приспособленное к жизни в высокоорганизованных колониях, встречающихся почти на всех континентах.",
        "Коротко о том, что делает медоносную пчелу особенной:",
        "Где живут пчёлы и почему они важны:",
      ],
      itemHeadings: [
        [],
        ["Общее название", "Скорость", "Частота сердечных сокращений", "Крылья", "Память", "Основные особенности"],
        ["Естественная среда обитания", "Питание и поведение", "Статус сохранности"],
      ],
      itemBodies: [
        [],
        [
          "Известна просто как медоносная пчела.",
          "Может летать со скоростью до 24 км/ч (15 миль/ч).",
          "Очень высокий метаболизм обеспечивает частоту сердечных сокращений около 150–200 ударов в минуту.",
          "Две пары прозрачных крыльев машут до 230 раз в секунду.",
          "Отличная память помогает пчёлам распознавать цветы, местоположение улья и запахи.",
          "Небольшое тело с жёлто-чёрными полосками, две пары крыльев, жало, сложные глаза и сильное обоняние.",
        ],
        [
          "Встречаются по всему миру на лугах, в садах, лесах, фруктовых садах и на фермах, устраивая гнёзда в дуплах деревьев, искусственных сооружениях или подземных полостях в зависимости от вида.",
          "Питаются в основном нектаром для энергии и пыльцой для белка. Это высокосоциальные насекомые, живущие в колониях с маткой, рабочими пчёлами и трутнями, играющие решающую роль в опылении.",
          "Численность многих популяций пчёл сокращается из-за использования пестицидов, утраты среды обитания, болезней и изменения климата, поэтому усилия по сохранению теперь сосредоточены на устойчивом земледелии, сокращении использования пестицидов и защите природных мест обитания.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "Ремесленные сорта чая",
      heroTagline: "Собственная табличка поместья «Ремесленные сорта чая».",
      sectionHeadings: [
        "Ремесленные сорта чая",
        "Golden Tip и Silver Tip",
        "White Tea и Purple Tea",
        "Pink Tea и Vita Glow",
        "Смеси и редкость",
        "Flower Chakra и Tea Coin",
      ],
      sectionBodies: [
        "Помимо стандартного чёрного чая, поместье производит также редкие, изготовленные вручную ремесленные сорта чая. Большинство из них дорабатывается вручную на отдельной Фабрике ручного чая, а не на основной линии чёрного чая. Именно поэтому эти сорта также называют «ремесленными сортами чая»: это ближе к ремеслу, чем к массовому производству. Многие из них получают из отличительного фиолетового побега, TRI 2043, клона Института чайных исследований. Его цвет обусловлен антоцианом. Это низкоурожайный сорт, поэтому его выращивают не в каждом поместье Шри-Ланки.",
        "Golden Tip делают из полностью созревшей почки этого побега, а Silver Tip — из более светлой, ещё незрелой почки того же побега. Именно тонкие серебристые волоски дают этому сорту его название и лёгкий блеск. Только почку взвешивают, вялят несколько часов и сушат. Это более простой процесс, чем для полностью ферментированных сортов, и в результате получается чуть сладковатый, цветочный настой с бархатистой текстурой.",
        "White Tea берёт с побега два с половиной листа и полностью пропускает вяление. Его пропаривают и сушат, а не ферментируют и скручивают, как чёрный чай. В итоге получается очень легко обработанный, естественно сладкий вкус со светлым настоем, бархатистой текстурой, цветочным ароматом и природным богатством антиоксидантов. Purple Tea использует тот же сбор, но, в отличие от White Tea, проходит полный процесс чёрного чая: вяление, скручивание и ферментацию. Это даёт вкус, близкий к улуну: легче чёрного чая, но менее травянистого, чем зелёный, сравнительно небольшое содержание кофеина и естественная насыщенность антиоксидантами.",
        "Pink Tea изначально практически бесцветен, как White Tea, и приобретает розовый оттенок только после добавления пары капель лайма. Цитрус вызывает изменение цвета того же пигмента антоциана, который придаёт побегу его окраску. Он также хорошо сочетается с парой капель мёда, его рекомендуют подавать как холодный чай, и он тоже естественно богат антиоксидантами. Vita Glow, напротив, делают из почки обычного зелёного побега, а не фиолетового.",
        "Поместье также создаёт смеси с добавленной ценностью, например чай с лотосом, а также связанный вручную Blooming Tea из тех же побегов. Эти ремесленные сорта собираются и обрабатываются в гораздо меньших количествах, чем стандартный чёрный чай, что и делает их более редкими и ценными. Спросите на дегустационной стойке, чтобы попробовать их. Для большинства этих сортов можно использовать как побег с фиолетовым оттенком, так и обычный зелёный побег, хотя поместье чаще использует именно фиолетовый.",
        "Самые трудоёмкие изделия, которые здесь делают, — это две мелкосерийные специальности: Flower Chakra, скрученное вручную кольцо из чёрного чая, на которое уходит примерно два побега, и Tea Coin. Один человек может скрутить вручную лишь около 25 граммов любого из них в день, поэтому они так дороги, и их чаще покупают как сувенир состоятельные любители чая, а не для повседневного питья. Большая часть ручного производства, включая Purple Tea, делается на заказ небольшими партиями, а не непрерывно в больших объёмах.",
      ],
      duration: "5 минут",
    },
    "pahatharata-manufacturing": {
      name: "Производство чая (Юг)",
      heroTagline: "Гости осматривают цех собственной фабрики поместья.",
      sectionHeadings: ["Переработка на низинных и высокогорных плантациях", "CTC: дробление-разрыв-скручивание"],
      sectionBodies: [
        "Низинные («Пахатарата») плантации, как эта, обрабатывают чай иначе, чем высокогорные плантации дальше вглубь острова. Собственный производственный процесс поместья, показанный этап за этапом ранее в этом туре, подтверждает это: скручивание здесь превращает лист в мелкие плотные частицы, а не скручивает его в цельный ортодоксальный лист. Это отличительная черта CTC-обработки (Crush-Tear-Curl). Эта остановка — краткое резюме того, что означает такой низинный подход для сбора листа, обработки и сортировки.",
        "CTC (Crush-Tear-Curl — «дробление-разрыв-скручивание») механически превращает лист в мелкие плотные гранулы, придавая низинному цейлонскому чаю характерную крепость и резкость. Это те же самые частицы листа, что были видны ранее на остановках скручивания и сортировки в этом туре.",
      ],
      duration: "10–15 минут",
    },
    "organic-cultivation": {
      name: "Органическое выращивание чая",
      heroTagline: "Более близкий взгляд на собственные органически выращиваемые кусты чая TRI 2043 поместья.",
      sectionHeadings: ["TRI 2043: выращивается органически в поместье"],
      sectionBodies: ["Сорт чая, который выращивается органически в этом поместье, — это TRI 2043, китайская разновидность, выведенная Институтом чайных исследований и известная фиолетовым побегом, окрашенным пигментом антоцианом вместо обычного зелёного цвета. Зрелые кусты TRI 2043 здесь, выращиваемые без синтетических пестицидов и удобрений, уже дают такие особые сорта, как Golden Tip, Silver Tip, White Tea, Purple Tea и Pink Tea. Это отличается от более молодых черенков TRI 2043 в Чайном питомнике: они всё ещё проходят испытания и пока не одобрены для посадки в промышленных масштабах. TRI 2043 от природы низкоурожаен, поэтому особые сорта, изготавливаемые из него, остаются столь ограниченными в поставках. Органическая сертификация обычно требует несколько лет выращивания без химикатов, прежде чем участок может быть сертифицирован, при этом урожайность на всём этом протяжении ниже, чем на обычных землях."],
      duration: "5–10 минут",
    },
    "clonal-tea": {
      name: "Клоновый чай",
      heroTagline: "Несколько собственных подписанных пробных растений клоновых сортов поместья.",
      sectionHeadings: ["Клоновый чай", "Почему клоновый чай стоит дороже", "Культивары Чая", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["Некоторые из самых востребованных сортов чая получают из клоновых растений: черенков, размноженных от одного исключительного маточного куста, а не выращенных из семян. Эта остановка рассказывает о том, как размножают клоновый чай и почему он может стоить дорого. Институт чайных исследований (TRI) выводит клоновые сорта для разных целей. Одни для устойчивости к засухе или дождям и высокой урожайности, другие ради характерных красно- или зеленоконечных молодых почек, ценимых в ручном производстве элитного чая. Широко высаживаемые высокоурожайные сорта, такие как TRI 2023, TRI 2025 и TRI 2026, распространены как на плантациях, так и в приусадебных садах, тогда как более редкие специальные сорта в основном выращивают на крупных плантациях для чая ручной работы, а не для повседневного возделывания. Хотя эти номера TRI похожи на годы, на самом деле это просто присвоенные идентификаторы, а не год выпуска каждого сорта.", "Клоновое размножение сохраняет точные характеристики выдающегося растения. Лучшие клоновые чаи часто производятся в очень ограниченных количествах. Почки редких сортов с красными или зелёными кончиками собирают вручную для таких редких сортов, как Golden Tips и Silver Tips, и плантации обычно платят за них примерно на 100 рупий больше за килограмм, чем за обычный сорванный лист.", "Поместье отдаёт предпочтение высокоурожайным, устойчивым к вредителям клонам, выведенным Институтом исследований чая (TRI), включая сорта серии TRI 2000 и T65, за их надёжность в местной почве и климате. TRI 4049 — высокоурожайный сорт чая, выведенный Институтом чая Шри-Ланки, идеально подходящий для средних и низких высот. Это вегетативно размножаемая разновидность Camellia sinensis, известная энергичным ростом, тёмно-зелёными листьями и устойчивостью к распространённым болезням. TRI 4049 даёт яркие, ароматные настои, подходящие как для чая CTC, так и для ортодоксального чая, что делает его популярным выбором для пересадки и промышленного выращивания.", "Через несколько рядов растёт помеченное табличкой растение — это TRI 3069, ещё один зарегистрированный Институтом чая сорт, посаженный рядом с TRI 4049, чтобы питомник мог сравнить, как каждый из них ведёт себя именно на этой почве, прежде чем высаживать в промышленных масштабах.", "TRI 3055 растёт в тех же испытательных рядах. Каждый участок с сортом здесь помечен и отслеживается отдельно. Именно так фабрика накапливает собственные данные о том, какие сорта действительно стоит расширять, а не полагается только на репутацию.", "TRI 4053 завершает показанные здесь испытательные участки сортов. Выращивание нескольких зарегистрированных сортов бок о бок, каждый с чёткой маркировкой, — стандартная практика на плантации перед тем, как отдать под один сорт целое поле.", "TRI 2022 посажен в том же испытательном участке сортов, его табличка помечена и отслеживается так же, как у соседей. Выращивание нескольких зарегистрированных сортов рядом на одной и той же почве позволяет питомнику собирать реальные доказательства того, какие из них показывают себя здесь лучше всего.", "TRI 2043 стоит чуть дальше по ряду. Как и другие пронумерованные растения на этом испытательном участке, он выращивается и отслеживается, прежде чем будет принято какое-либо решение о посадке в промышленных масштабах.", "TRI 4006 — ещё одно растение в том же испытании сортов. Питомник держит каждый сорт на своём чётко обозначенном месте, что упрощает отслеживание и сравнение роста со временем.", "TRI 3025 отмечает край испытательного участка, рядом с двуязычной табличкой «Сорта чая» и датированной памятной табличкой о посадке. Вместе помеченные здесь растения составляют реальную базу данных питомника о том, какие сорта стоит расширять."],
      duration: "5–10 минут",
    },
    "shade-management": {
      name: "Управление затеняющими деревьями",
      heroTagline: "Два собственных, маркированных затеняющих дерева поместья, растущих прямо среди чайных кустов.",
      sectionHeadings: ["Управление затеняющими деревьями"],
      sectionBodies: ["Чайным растениям нужен сбалансированный солнечный свет: слишком яркий обжигает листья, слишком слабый мешает росту. Поэтому поместье регулирует это двумя ярусами теневых деревьев, высаженных среди кустов. Низкое теневое дерево, известное в этих краях как макулата (ладаппа, ватамара), высаживают ближе к чайным кустам, чтобы смягчать температуру почвы, удерживать влагу и служить естественной ветрозащитой. Высокие теневые деревья, такие как альбиция, — это высокие деревья с широкой кроной, которые фильтруют интенсивный прямой солнечный свет на больших участках поместья, одновременно обогащая почву опадающей органикой. Управляющие поместьем регулярно обрезают оба яруса, чтобы точно настроить условия затенения в зависимости от сезона и высоты, отслеживая ботанические названия и характеристики каждого теневого вида наряду с сортами чая для защиты биоразнообразия и здоровья урожая."],
      duration: "5 минут",
    },
    "unique-fruits": {
      name: "Уникальные фрукты Шри-Ланки",
      heroTagline: "От собственных садов острова к более близкому знакомству с некоторыми из его самых ярких культур.",
      sectionHeadings: ["Фрукты Шри-Ланки","Знакомство с фруктами"],
      sectionBodies: [
        "Климат Шри-Ланки благоприятствует широкому разнообразию фруктов, редко встречающихся в других местах, многие из которых выращиваются прямо рядом с чаем и другими плантационными культурами. Выберите фрукт ниже, чтобы поближе познакомиться с одним из тех, что выращивают здесь.",
        "Выберите фрукт, чтобы увидеть полную информацию о нём:",
      ],
      fruitNames: ["Драконий фрукт","Ананас","Цейлонская олива (Вералу)","Папайя","Гуава","Карамбола (звёздный фрукт)","Рамбутан"],
      fruitSectionHeadings: [
        ["О растении драконий фрукт","Характеристики","Применение и польза"],
        ["О растении ананас","Характеристики","Применение и польза","Ананасовые чайные продукты"],
        ["О дереве цейлонской оливы","Характеристики","Применение и польза"],
        ["О дереве папайи","Характеристики","Применение и польза"],
        ["О дереве гуавы","Характеристики","Применение и польза"],
        ["О дереве карамболы","Характеристики","Применение и польза"],
        ["О дереве рамбутана","Характеристики","Применение и польза"],
      ],
      fruitSectionBodies: [
        [
          "Hylocereus undatus, растение драконьего фрукта, также известное как питайя или земляничная груша, это лазающий кактус, родом из Центральной и Южной Америки, теперь выращиваемый в тёплых климатических зонах по всему миру, включая это поместье. Выращиваемые с опорой на столб, его трёхгранные, колючие, мясистые зелёные стебли могут достигать 5–10 метров. Его крупные белые цветки распускаются только ночью и снова закрываются к утру, за что растение получило прозвище «королева ночи».",
          "Краткий обзор самого растения:",
          "Ценность драконьего фрукта выходит далеко за рамки его эффектного вида:",
        ],
        [
          "Ananas comosus, ананас, тропическое плодовое растение семейства бромелиевых, родом из Южной Америки, теперь широко выращиваемое в тропических и субтропических регионах по всему миру, включая это поместье. Растение образует розетку колючих, мечевидных листьев вокруг центрального стебля, на котором формируется характерный плод. Оно процветает в тёплом влажном климате с хорошо дренированной почвой и ценится за сладкий, терпкий вкус.",
          "Краткий обзор самого растения:",
          "Ценность ананаса выходит далеко за рамки его сладкой мякоти:",
          "Поместье также использует ананас как ингредиент с добавленной ценностью в собственной линейке чая, добавляя его в премиальный ароматизированный чай, изготовленный из натуральной ананасовой эссенции и высококачественных листьев цейлонского чая.",
        ],
        [
          "Elaeocarpus serratus, цейлонская олива, местное название Вералу, это вечнозелёное дерево от среднего до крупного размера семейства элеокарповых, родом с Индийского субконтинента и из Юго-Восточной Азии, растёт и на этом поместье. Известно своим гладким, оливково-зелёным плодом и мелкими белыми колокольчатыми цветками, процветает в тропическом климате и часто встречается в шри-ланкийских приусадебных садах и низменных тропических лесах.",
          "Краткий обзор самого дерева:",
          "Ценность цейлонской оливы выходит далеко за рамки её терпкого плода:",
        ],
        [
          "Carica papaya, папайя, небольшое, слабоветвящееся дерево семейства кариковых, родом из Америки, теперь выращиваемое по всему тропическому миру, включая это поместье. Известна своим сладким, похожим на дыню плодом и ферментом папаином, который способствует пищеварению. Папайя быстро растёт и плодоносит круглый год в подходящем климате.",
          "Краткий обзор самого дерева:",
          "Ценность папайи выходит далеко за рамки её сладкой мякоти:",
        ],
        [
          "Psidium guajava, гуава, небольшой тропический вечнозелёный кустарник или дерево семейства миртовых, родом из Америки, теперь выращиваемое в тропических и субтропических регионах по всему миру, включая это поместье. Известна своей твёрдой древесиной и отслаивающейся корой, приносит плод, являющийся кладезем питательных веществ, особенно витамина C, и листья, которые веками использовались в традиционной медицине.",
          "Краткий обзор самого дерева:",
          "Ценность гуавы выходит далеко за рамки её ароматного плода:",
        ],
        [
          "Averrhoa carambola, карамбола, также известная как звёздный фрукт, это дерево, родом из тропической Юго-Восточной Азии, теперь выращиваемое и здесь, в поместье. Названо так за характерные рёбра, образующие идеальную форму звезды при поперечном разрезе плода. Весь плод съедобен, включая кожицу, и обладает хрустящей текстурой со вкусом от терпкого до сладкого.",
          "Краткий обзор самого дерева:",
          "Ценность карамболы выходит далеко за рамки её характерной формы:",
        ],
        [
          "Nephelium lappaceum, рамбутан, это тропическое дерево среднего размера из семейства сапиндовых (Sapindaceae), родом из Юго-Восточной Азии, теперь выращиваемое и здесь, в поместье. Оно близкий родственник нескольких других съедобных тропических фруктов, в том числе личи, лонгана, пуласана и мамончилло. Название происходит от малайско-индонезийского слова «rambut», что означает «волос», по многочисленным волосовидным шипам, покрывающим плод. Дерево хорошо растёт в тёплом влажном климате с равномерно распределёнными осадками.",
          "Краткий обзор самого дерева:",
          "Ценность рамбутана выходит далеко за рамки его необычной «волосатой» кожицы:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["Форма роста","Стебли","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Лечебные свойства","Экологическое значение"],
        ],
        [
          [],
          ["Высота","Листья","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Лечебные свойства","Экологическое значение"],
          ["Ароматизированный ананасовый чай"],
        ],
        [
          [],
          ["Высота","Листья","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Медицина и уход за волосами","Экологическое значение"],
        ],
        [
          [],
          ["Высота","Листья","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Лечебные свойства","Экологическое значение"],
        ],
        [
          [],
          ["Высота","Листья","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Лечебные свойства","Экологическое значение"],
        ],
        [
          [],
          ["Высота","Листья","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Польза для здоровья","Экологическое значение"],
        ],
        [
          [],
          ["Высота","Листья","Цветки","Плод","Среда обитания"],
          ["Кулинарное применение","Лечебные свойства","Экологическое значение"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["Лазающий или вьющийся кактус, достигающий 5–10 метров с опорой.","Трёхгранные, зелёные, мясистые стебли с небольшими шипами по краям.","Крупные, белые, ароматные, распускающиеся ночью цветки длиной до 30 сантиметров.","Овальный или грушевидный плод с ярко-розовой или красной кожурой и белой или красной мякотью, усеянной крошечными чёрными семенами.","Тропический и субтропический климат. Предпочитает хорошо дренированную песчаную или суглинистую почву и полное солнце."],
          ["Едят свежим, добавляют во фруктовые салаты, смузи и десерты или перерабатывают в соки и джемы. Его слегка сладкий вкус и хрустящая текстура делают его освежающим тропическим лакомством.","Богатый антиоксидантами, витамином C и клетчаткой, драконий фрукт поддерживает иммунитет, пищеварение и здоровье кожи. Его семена содержат полезные для сердца жирные кислоты.","Его цветки дают нектар ночным опылителям, таким как летучие мыши и мотыльки, а его засухоустойчивость поддерживает устойчивое земледелие в засушливых регионах."],
        ],
        [
          [],
          ["Высотой до 1–1,5 метра.","Длинные, мечевидные, жёсткие листья с колючими краями, образующие плотную розетку.","Мелкие фиолетовые или красноватые цветки, собранные в компактное спиральное соцветие, которое позже срастается, формируя плод.","Сложный плод, состоящий из сросшихся ягод, золотисто-жёлтый при созревании, увенчанный пучком колючих листьев.","Тропический и субтропический климат при полном солнце и хорошо дренированной песчаной или суглинистой почве."],
          ["Едят свежим, выжимают сок, используют в блюдах, десертах и напитках. Также распространён в джемах, конфетах и как топпинг для пиццы или салата.","Богатый витамином C, марганцем и ферментом бромелайном, ананас поддерживает пищеварение, укрепляет иммунитет и помогает уменьшить воспаление.","Его выращивание способствует сохранению почвы и агролесоводческим системам. Густая листва растения помогает предотвратить эрозию, а его побочные продукты можно использовать для корма животных и компостирования.","Тропический напиток, сочетающий сладость спелого ананаса с мягкой насыщенностью цейлонского чёрного чая, предлагающий баланс фруктового вкуса и чайного тепла. Вкусен как горячим, так и со льдом."],
        ],
        [
          [],
          ["Обычно высотой 15–20 метров.","Зубчатые, тёмно-зелёные листья, некоторые из которых становятся ярко-красными перед опадением.","Мелкие белые колокольчатые цветки, свисающие изящными гроздьями.","Гладкий, овальный, оливково-зелёный плод с терпким или вяжущим вкусом и твёрдой косточкой.","Низменные тропические леса, вечнозелёные леса и приусадебные сады. Предпочитает хорошо дренированную почву."],
          ["Популярно есть в сыром виде, готовить в карри или мариновать для приготовления известного шри-ланкийского «Вералу Ачхару». Богат витамином C и антиоксидантами.","Листья вералу — традиционное натуральное средство для гладких, блестящих волос. Различные части дерева также используются для здоровья пищеварения и противовоспалительных свойств.","Дерево поддерживает местное биоразнообразие, обеспечивая пищей плодоядных птиц и насекомых, и является жизненно важной частью тропических лесных экосистем."],
        ],
        [
          [],
          ["Высотой 5–10 метров.","Крупные, глубоко лопастные листья, расположенные по спирали на верхушке ствола.","Мясистые, восковые, слегка ароматные цветки. Могут быть мужскими, женскими или обоеполыми.","Крупная ягода с мягкой оранжевой или жёлтой мякотью и центральной полостью, заполненной чёрными семенами.","Тропические и субтропические регионы. Требует хорошо дренированной почвы и полного солнца."],
          ["Спелую папайю едят свежей или в салатах, а зелёную готовят как овощ. Семена съедобны с перечным вкусом, а фермент папаин используют для размягчения мяса.","Богатая витаминами C и A, папаин папайи способствует пищеварению. В некоторых культурах экстракты листьев используют для лечения лихорадки денге и кожных заболеваний.","Дерево обеспечивает быстрорастущий полог и источник пищи для различных птиц, плодоядных летучих мышей и насекомых в тропических экосистемах."],
        ],
        [
          [],
          ["Обычно высотой 3–10 метров.","Супротивные, простые, от эллиптических до яйцевидных листья, длиной 5–15 сантиметров с выраженными жилками.","Белые цветки, одиночные или в кистях, с четырьмя-пятью лепестками и многочисленными тычинками.","Круглая или грушевидная ягода со съедобной кожицей, белой или розовой мякотью и множеством мелких семян.","Тропический и субтропический климат. Процветает на хорошо дренированных почвах, но приспосабливается к различным условиям."],
          ["Едят свежей или перерабатывают в джемы, желе, соки и пасты. Плод исключительно богат витамином C и пектином.","Листья гуавы заваривают как чай для лечения диареи и проблем с пищеварением. Кора и плод также обладают антимикробными и антиоксидантными свойствами.","Деревья гуавы обеспечивают пищей различных птиц и млекопитающих, которые помогают распространять семена, и достаточно устойчивы, чтобы служить видом-пионером на деградированных землях."],
        ],
        [
          [],
          ["Высотой 5–12 метров.","Сложные листья, длиной 15–30 сантиметров, с чувствительными листочками.","Мелкие, колокольчатые, розовые до сиреневых цветки, собранные в кисти.","Мясистая, звездообразная костянка, длиной 5–15 сантиметров, желтеющая при созревании.","Тропические и субтропические регионы. Процветает на хорошо дренированной почве при полном солнце."],
          ["Обычно едят свежей, добавляют во фруктовые салаты или используют как украшение. Также отжимают сок, делают варенье или готовят в пикантных азиатских блюдах.","Богата витамином C, калием и антиоксидантами. Поддерживает иммунную систему и обладает противовоспалительными свойствами.","Дерево обеспечивает пищей и средой обитания различных тропических птиц и полезных насекомых, способствуя местному биоразнообразию."],
        ],
        [
          [],
          ["Высотой 12–20 метров.","Вечнозелёные, очередные листья, длиной 10–30 сантиметров, с 3–11 листочками.","Мелкие безлепестковые дисковидные цветки размером 2,5–5 миллиметров, собранные в прямостоячие метёлки на концах ветвей.","Округлая или овальная односемянная костянка длиной 3–6 сантиметров. Её красноватая (редко оранжевая или жёлтая) кожица покрыта мягкими мясистыми шипами.","Тропические низменности с высокой влажностью и обильными осадками. Процветает на плодородных, глубоких, хорошо дренированных почвах."],
          ["Сладкую сочную мякоть чаще всего едят свежей. Из неё также делают джемы и желе или консервируют в сиропе. Семена горькие, но в некоторых культурах их иногда обжаривают и едят.","Листья, кору и кожицу плодов использовали в народной медицине для лечения лихорадки и диареи, а также для здоровья кожи.","Деревья рамбутана поддерживают местное биоразнообразие, служа пищей для различных птиц и насекомых. Они также важны в агролесоводческих системах Юго-Восточной Азии."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["С натуральным ароматом | Мягкий и освежающий | Премиальное качество"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10–15 минут",
    },
    "tea-factory": {
      name: "Чайная фабрика",
      heroTagline: "Собственное здание главной фабрики поместья.",
      sectionHeadings: ["Чайная фабрика"],
      sectionBodies: ["В главном здании фабрики собранный лист превращается в готовый чай: от взвешивания до упаковки. Эта остановка даёт общее представление о работающем цехе фабрики и оборудовании, используемом на каждом этапе: взвешивание, завяливание, скручивание, ферментация (окисление), сушка, сортировка чая (калибровка) и финальная упаковка, именно в этом порядке. Работающая чайная фабрика выполняет всю последовательность от взвешивания до упаковки под одной крышей, тесно синхронизированную с ежедневным поступлением листа. Поступающий лист взвешивают при прибытии, чтобы зафиксировать дневной сбор, прежде чем начинается обработка. Посетителям, осматривающим цех фабрики, предлагается надеть сетку для волос, маску и защитную обувь в соответствии с санитарными нормами предприятия."],
      duration: "10–15 минут",
    },
    "handmade-factory": {
      name: "Фабрика ручного чая",
      heroTagline: "Стеллаж с лотками с собственной Фабрики ручного чая поместья.",
      sectionHeadings: [
        "Фабрика ручного чая",
        "Вяление и скручивание",
        "Зелёный чай, сушка и здание",
        "Чем ручной чай отличается от фабричного",
      ],
      sectionBodies: [
        "Помимо механизированного производства, часть чая на каждом этапе обрабатывается полностью вручную, без машин. Большинство особых ремесленных сортов поместья, включая Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow, связанный вручную Blooming Tea и смеси с цветами, такие как чай с лотосом, дорабатываются здесь, а не на основной фабрике чёрного чая. (Vita Glow делают из почки зелёного побега, в отличие от фиолетового побега Golden и Silver Tip.)",
        "Вяление здесь происходит естественным путём, в небольшом лотке, под контролем гигрометра, без вентиляторов принудительной подачи воздуха основной фабрики, и влажность снижается примерно до 50% перед скручиванием. Затем лист скручивают вручную на подносе, оценивая на ощупь, а не по часам. Для крупных оптовых заказов ту же роль выполняют небольшие механические скручиватели, поскольку одно только ручное скручивание не поспевает за объёмом.",
        "Отдельная машина для зелёного чая, пропаривающая и прессующая лист, обрабатывает этот сорт отдельно, хотя сейчас она не работает из-за небольшого ремонта. После пропаривания лист отлёживается на воздухе, теряя поверхностную влагу, затем его вытягивают и скручивают вручную, чтобы раскрыть цвет, крепость, аромат и вкус, прежде чем отправить в сушилку. Время сушки варьируется от одного мелкого производителя к другому. Небольшая печь в здании также служит пекарней для чайных закусок вроде печенья. Сушка, которую проводят сразу после скручивания, здесь идёт на двух отдельных сушилках: одна традиционная, на дровах, другая электрическая. Каждая вмещает 34 подноса, и обе также используются для других мелкосерийных продуктов: кардамона, гвоздики, имбиря.",
        "Эта остановка рассказывает о том, что отличает ручной чай от фабричного поточного производства. Ручное скручивание и ручная обработка дают более мелкие партии с большей вариативностью между листьями, что часто ценится за неповторимый характер. Ручной чай делится на две большие категории. Первая — ферментированные, в стиле чёрного чая (их можно узнать по чёрному цвету), к которым относится и Purple Tea, несмотря на его необычный исходный побег. Вторая — неферментированные, как White Tea, которые полностью пропускают ферментацию и сразу идут на сушку.",
      ],
      duration: "10 минут",
    },
    "tea-center": {
      name: "Чайный центр",
      heroTagline: "Посетители дегустируют чай за собственной дегустационной стойкой поместья.",
      sectionHeadings: [
        "Чайный центр",
        "Заваривание и дегустация",
        "Повседневные сорта и супермаркетный чай",
        "Самые тонкие сорта и экспортные рынки",
        "Травяные и пряные смеси",
      ],
      sectionBodies: [
        "Экскурсия заканчивается в чайном центре, где дегустационная комиссия проверяет каждую партию, не только здесь, но и раньше, всякий раз когда чай покидает основную фабрику для местного рынка или поступает на упаковку, на дефекты вроде переферментации, недоферментации или подгорания. Всё, что не проходит проверку, отбраковывается ещё до продажи, а даже незначительные проблемы фиксируются, чтобы учесть их в будущем производстве. Здесь же выставлены ещё две мелкосерийные специальности с ручной фабрики: Flower Chakra и Tea Coin.",
        "Такой ремесленный чай можно заваривать повторно до трёх раз, используя воду с температурой около 80°C вместо кипятка. Каждая заварка занимает примерно 2, 5 и 8 минут, каждый раз со свежей горячей водой, в отличие от обычного чёрного чая, который заваривают один раз крутым кипятком. Дегустация проходит по методу, похожему на дегустацию вина: сначала нюхают, затем шумно втягивают чай вместе с воздухом, чтобы провести его по вкусовым рецепторам по бокам языка. Комиссия сплёвывает, а не глотает, пробуя до 50 сортов чая в день, хотя посетителям предлагают действительно выпить то, что они пробуют. Правильно заваренный чёрный чай требует около 2,5–3 минут настаивания под крышкой, а не просто быстрого погружения.",
        "BOPF и BOPF Special — это сорта, которые большинство шри-ланкийцев пьют каждый день. Dust и Dust 1, самые низкие сорта, никогда не отправляют на экспортные рынки. Именно они, обычно с добавлением красителя, оказываются в дешёвых супермаркетных чайных пакетиках, поэтому цвет появляется сразу при погружении пакетика, а не после нормального заваривания. Многое из того, что продаётся в супермаркетах, также смешано с более дешёвым чаем, закупленным на стороне, в отличие от несмешанного чая одного происхождения из этого поместья.",
        "Самые тонкие сорта, а именно FF Extra Special, FF Special, FBOP, получают лишь из примерно 1% урожая, самой незрелой части почки, и продают примерно по 25 долларов за 100 г. Более объёмные сорта вроде OPA и OP стоят около 5–6 долларов за 200 г. Белые кончики, заметные в лучших сортах, добавляют дополнительную сладость и в основном идут европейским покупателям, тогда как арабские рынки предпочитают более крепкий напиток.",
        "Помимо чая, поместье смешивает собственный зелёный и чёрный чай (около 90%) с местными травами (около 10%), готуколой, хинбовитией и морингой, и делает пряный чай Masala, коричный и имбирный из собственных специй. В рецепте Masala используются семь шри-ланкийских специй, включая кардамон, корицу, имбирь и чёрный перец (остальные держатся в секрете). Для чая с молоком рекомендуют Masala или BOP.",
      ],
      duration: "10–15 минут",
    },
    "coconut-field": {
      name: "Кокосовое поле",
      heroTagline: "«Дерево жизни», прибрежный гигант, у которого почти ничего не пропадает даром.",
      sectionHeadings: ["О кокосовой пальме", "Характеристики", "Применение и польза", "Кокосовое угощение"],
      sectionBodies: [
        "Кокосовая пальма (Cocos nucifera) — высокая пальма семейства Арековые. Её широко культивируют в тропических прибрежных регионах по всему миру. Известная как «дерево жизни», она полезна каждой своей частью: от питательного плода и освежающей воды до древесины, листьев и волокна. Дерево хорошо растёт на песчаных, хорошо дренированных почвах и выдерживает высокую засолённость, поэтому оно так распространено вдоль побережий.",
        "Краткий обзор самой пальмы:",
        "Ценность кокосовой пальмы выходит далеко за рамки самого плода:",
        "Эта остановка сопровождается практической дегустацией только что описанного. Посетителям предлагают свежий королевский кокос (king coconut), который вскрывают прямо на месте и пьют через трубочку, пока он ещё прохладный, только что с дерева.",
      ],
      itemHeadings: [
        [],
        ["Высота", "Листья", "Цветки", "Плод", "Среда обитания"],
        ["Кулинарное применение", "Лекарственные свойства", "Экологическое значение"],
      ],
      itemBodies: [
        [],
        [
          "До 30 метров высотой.",
          "Крупные перистые листья длиной от 4 до 6 метров.",
          "Мелкие желтоватые цветки, собранные в разветвлённые соцветия.",
          "Крупная однокостянка (кокосовый орех) с волокнистой шелухой и твёрдой скорлупой, скрывающей белую мякоть и кокосовую воду.",
          "Тропические прибрежные районы. Хорошо растёт на песчаных, солёных почвах при полном солнечном освещении.",
        ],
        [
          "Кокосовая вода — освежающий напиток, а белая мякоть (копра) используется в кулинарии, выпечке и для производства масла. Кокосовое молоко и сливки незаменимы в тропической кухне.",
          "Кокосовое масло обладает антимикробными и увлажняющими свойствами. Кокосовая вода увлажняет организм и богата электролитами, поддерживая здоровье почек и сердца.",
          "Кокосовые пальмы помогают стабилизировать прибрежные почвы и предотвращать эрозию. Они дают тень и среду обитания множеству прибрежных организмов и поддерживают местные экосистемы.",
        ],
      ],
      duration: "5–10 минут",
    },
    introduction: {
      name: "Введение в цейлонский чай",
      heroTagline: "Знак качества цейлонского чая на табличке в поместье.",
      sectionHeadings: [
        "Цейлонский чай: Знак качества",
        "От кофе к чаю",
        "Рождение отрасли",
        "Низинный цейлонский чай",
        "Традиционное приветствие",
      ],
      sectionBodies: [
        "С начала 1800-х годов название «Цейлон» стало синонимом чая. История цейлонского чая восходит к британскому правлению в Шри-Ланке, более двухсот лет назад.",
        "Первое зарегистрированное чайное растение в Шри-Ланке появилось в 1824 году, когда британцы привезли чайный куст из Китая и высадили его в Королевском ботаническом саду Перадении для некоммерческого использования. В 1839 году из Ассама и Калькутты завезли новые чайные культуры для экспериментальной посадки. Однако подлинное рождение чайных плантаций на Шри-Ланке пришло вместе с упадком кофейной отрасли, единственной успешной на тот момент отрасли острова. В 1869 году процветавшие кофейные плантации Шри-Ланки поразила новая болезнь растений под названием кофейная ржавчина, и кофейная отрасль на острове была полностью уничтожена менее чем за десятилетие. Так началось массовое возделывание чая на Шри-Ланке.",
        "История цейлонского чая началась в 1867 году с участка в 19 акров на плантации Лулекондера в Канди. Его засадил шотландец Джеймс Тейлор, бывший плантатор кофе, в рамках эксперимента по диверсификации. С годами плантация выросла в семь чаепроизводящих регионов Шри-Ланки: Канди, Уву, Рухуну (Юг), Удапуссельлаву, Нувара-Элию, Димбулу и Сабарагамуву.",
        "Высокогорный чай (выше примерно 1200 м, как в Нувара-Элии и Уве) обычно нежный и ароматный. Низинный чай (ниже примерно 600 м, как здесь) обычно крепче и темнее. Эта плантация относится к низинным производителям, или «Пахатарата», и находится именно в чаепроизводящем регионе Рухуна, одном из трёх географических делений цейлонского чая, наряду с высокогорьем («Ударата») и среднегорьем («Медарата»).",
        "Гостей традиционно приветствуют словом «Аюбован», сингальским приветствием, означающим «долгих лет жизни». Иногда это делает лично сам председатель поместья, Анура Атукорала.",
      ],
      duration: "5–10 минут",
    },
    "jaggery-palm": {
      name: "Пальма Джаггери (Китул)",
      heroTagline: "От высокой рыбохвостой пальмы до традиционной шри-ланкийской патоки и джаггери.",
      sectionHeadings: ["О пальме китул", "Характеристики", "Применение и польза"],
      sectionBodies: [
        "Пальма китул (Caryota urens), или рыбохвостая пальма, — высокая, изящная пальма, встречающаяся в Шри-Ланке, Индии и других тропических странах Азии, ценимая за разностороннее применение. Её самый заметный продукт — сладкий сок, собираемый из цветоносов, который вываривают до традиционной китульской патоки и джаггери. Дерево также известно своим крепким, волокнистым стволом и красивыми, похожими на рыбий хвост листьями.",
        "Краткий обзор самой пальмы:",
        "Ценность пальмы китул выходит далеко за рамки её патоки и джаггери:",
      ],
      itemHeadings: [
        [],
        ["Высота", "Листья", "Цветки", "Плод", "Среда обитания"],
        ["Кулинарное применение", "Лекарственные свойства", "Экологическое значение"],
      ],
      itemBodies: [
        [],
        [
          "От 12 до 20 метров высотой.",
          "Крупные дважды перистые листья с похожими на рыбий хвост листочками, длиной от 3 до 5 метров.",
          "Кремово-белые цветки образуют длинные свисающие соцветия, растущие от верхушки ствола вниз.",
          "Мелкий круглый плод с раздражающими кристаллами на поверхности. Несъедобен.",
          "Тропические дождевые леса, сырые долины и затенённые горные склоны Шри-Ланки и Южной Индии.",
        ],
        [
          "Сладкий сок вываривается до состояния китульской патоки и джаггери, традиционных шри-ланкийских подсластителей. Тот же сок можно также сбраживать в тодди или перегонять в арак, а внутренняя сердцевина может давать крахмал, похожий на саго.",
          "В шри-ланкийской традиции китульская патока считается природным источником энергии и, как считается, обладает антиоксидантными и противовоспалительными свойствами. Сок используется в традиционной медицине для улучшения пищеварения и снижения усталости.",
          "Пальма китул поддерживает биоразнообразие, обеспечивая среду обитания и тень в тропических лесах. Её глубокие корни помогают предотвращать эрозию почвы в холмистых, влажных регионах и способствуют устойчивости водосборов.",
        ],
      ],
      duration: "5–10 минут",
    },
    pruning: {
      name: "Обрезка",
      heroTagline: "Собственные таблички поместья, отмечающие два этапа обрезки.",
      sectionHeadings: ["Обрезка"],
      sectionBodies: ["Перед обрезкой поместье намеренно оставляет чайный куст расти в течение некоторого времени, вместо того чтобы сразу его обрезать. Новому приросту дают полностью развиться, чтобы куст накопил питательные вещества. Обрезка начинается только после того, как это накопление завершено, и куст обрезают примерно до высоты колена. Таблички на месте отмечают это как два поименованных этапа: первая перекрёстная обрезка (Palamu Haras Kapuma) снижает куст примерно до 9-12 дюймов (22-30 см), а вторая перекрёстная обрезка (Dewana Haras Kapuma) снова поднимает его примерно до 16-18 дюймов (40-45 см). Позволяя кусту сначала подрасти, а не обрезая его по фиксированному графику независимо от состояния, растению дают время направить питательные вещества вверх перед обрезкой."],
      duration: "5 минут",
    },
    polytunnel: {
      name: "Тоннель и теплица",
      heroTagline: "Собственный плёночный тоннель поместья, где уже растут его первые культуры.",
      sectionHeadings: ["О тоннеле и теплице", "Полив и орошение", "Сроки сбора урожая", "Блок управления поливом и удобрением", "Малу Мирис (болгарский перец)", "Аму Мирис (перец чили)", "Наи Мирис", "Геди Гова (капуста)", "Атху Гова (красная капуста)", "Бончи (стручковая фасоль)", "Раабу (редис)", "Морковь", "Лук-порей", "Огурец", "Рассада помидора"],
      sectionBodies: [
        "Рядом с уже существующей теплицей поместье строит плёночный тоннель для выращивания целого набора собственных овощей. Среди них перец чили сорта Scotch Bonnet и зелёного чили, болгарского перца, корнишонов, помидоров, сладкого перца, капусты, редиса, зелёной фасоли, лука-порея, зелёного лука и моркови. После завершения строительства гости, проживающие на вилле или в кабане, смогут сами собирать свежие овощи, выращенные прямо здесь. Полупрозрачное покрытие плёночного тоннеля работает почти как стекло теплицы: удерживает тепло и пропускает свет, но не пускает внутрь сильные муссонные дожди и многих распространённых вредителей. Эти условия позволяют поместью выращивать овощи, которые иначе не удалось бы надёжно вырастить в открытом грунте, и продлевают период выращивания по сравнению с открытыми грядками.",
        "Каждая культура выращивается по собственному графику полива, чередуя капельный полив у корней с верхним распылением в зависимости от стадии роста. Распыление в основном помогает прорастанию и охлаждению на ранних этапах для таких культур, как морковь и редис, тогда как капельный полив становится основным методом, как только начинается плодоношение, например у помидоров. Эти два способа полива служат разным целям. Распыление поддерживает достаточную влажность воздуха и поверхности почвы, чтобы молодые семена и рассада укоренились. Капельный полив, после того как растения подрастут, доставляет воду прямо к корневой зоне, расходуя меньше воды в целом и оставляя листья сухими, что снижает риск грибковых заболеваний.",
        "Время до первого урожая сильно варьируется в зависимости от культуры: от всего 25–35 дней для редиса до 90–120 дней для лука-порея, так что в тоннеле почти всегда должно найтись что собрать в любой момент сезона. Выращивание такого широкого набора быстро- и медленно созревающих овощей бок о бок само по себе является осознанным выбором: оно естественным образом растягивает урожай во времени, вместо того чтобы всё созревало или заканчивалось одновременно.",
        "Этот блок управления подаёт воду в капельные линии, идущие к каждому мешку для выращивания. В него входят фильтр для задержки осадка, манометр, запорные клапаны для отключения отдельных участков трубопровода и два бака с удобрением, оснащённые эжектором Вентури, который дозирует жидкое удобрение прямо в поливную воду по мере её прохождения, так что каждое растение получает воду и питание за один проход.",
        "С глянцевыми заострёнными овальными листьями, растущими супротивными парами, этот сеянец — Малу Мирис, сорт болгарского перца (Capsicum annuum). Он выращивается здесь в мешке, заполненном кокосовым волокном, с капельной трубкой, уже подведённой к его основанию.",
        "Этот сеянец — Аму Мирис, сорт перца чили (Capsicum annuum). На этой ранней стадии его листья почти неотличимы от листьев болгарского перца, поскольку оба относятся к одному виду, выращиваемому для разных целей.",
        "Название Наи Мирис на сингальском языке означает «кобра-перец». Это Capsicum chinense, отдельный и обычно более острый вид, чем другие перцы поместья, близкий к таким сортам, как хабанеро и Scotch Bonnet.",
        "Более округлые, слегка восковатые на вид листья этого сеянца принадлежат Геди Гова, что буквально означает «шаровидная капуста». Это обычная кочанная капуста (Brassica oleracea var. capitata), высаженная здесь задолго до того, как начнёт формироваться кочан.",
        "Красновато-фиолетовые листья этого сеянца принадлежат Атху Гова, что буквально означает «ветвистая капуста». Это более рыхлый, некочанный сорт капусты (Brassica oleracea var. acephala), в отличие от шаровидного типа.",
        "Эти широкие, сердцевидные листья принадлежат Бончи, стручковой фасоли (Phaseolus vulgaris). Как только она начинает расти, это вьющаяся культура, с совсем иной формой роста по сравнению с низкорослыми овощами вокруг неё.",
        "Этот крошечный сеянец, всё ещё на стадии семядолей, — Раабу, редис (Raphanus sativus). Это одна из самых быстрых культур в тоннеле, готовая к сбору всего за 25–35 дней.",
        "Морковь (Daucus carota subsp. sativus) можно узнать уже на этой ранней стадии по тонким, похожим на траву первым листьям, совершенно непохожим на широкие семядольные листья остальных овощей, выращиваемых здесь.",
        "Лук-порей (Allium ampeloprasum) появляется в виде одного тонкого листа-стрелки и относится к самым медленным культурам тоннеля по времени созревания. Ему требуется до 90–120 дней с момента посадки.",
        "Два широких округлых семядольных листа этого сеянца — семядоли салатного огурца (Cucumis sativus), которые появляются до его настоящих, более сердцевидных листьев.",
        "Этот сеянец помидора уже показывает характерные для растения лопастные, зубчатые, слегка опушённые листья. Помидор — именно та культура, которая упоминалась ранее как пример перехода с распыления на капельный полив после начала плодоношения.",
      ],
      duration: "5 минут",
    },
    "mushroom-hut": {
      name: "Грибной домик",
      sectionHeadings: ["Другой вид сада", "Сорта вёшенки", "Субстрат и мицелий", "Цикл сбора урожая", "Питательная ценность и польза для здоровья"],
      sectionBodies: [
        "Наряду с чаем, специями и фруктами поместье содержит отдельный грибной домик. Это небольшое затенённое строение, построенное для поддержания тёмных, прохладных и влажных условий, необходимых грибам для плодоношения, в отличие от солнца и циркуляции воздуха, для которых выращивается остальная часть садов.",
        "В домике выращивают несколько сортов вёшенки: американскую вёшенку (Pleurotus pulmonarius), бутанскую, чёрную и розовую вёшенку (Pleurotus djamor), а также гриб абалон (Pleurotus cystidiosus). Все они растут на субстрате из соломы или опилок, а не в почве, и относятся к роду Pleurotus. Узнать их можно по веерообразным или похожим на раковину устрицы шляпкам, растущим плотными, налегающими друг на друга гроздьями прямо из субстрата, а не на отдельных ножках. Главное, что отличает один сорт от другого, — это цвет: от белого и серого до розового, золотистого или почти чёрного. Мягкий, слегка пикантный вкус при этом остаётся практически одинаковым у всех сортов.",
        "Выращивание начинается с самого субстрата: соломы или опилок, того же материала, на котором основан недорогой подход поместья, использующий отходы. Его замачивают и пастеризуют горячим паром, чтобы уничтожить конкурирующие плесени и бактерии, а затем смешивают с посевным мицелием (зерном, полностью заселённым грибным мицелием) и упаковывают в перфорированные пакеты или блоки. Затем эти блоки на две-три недели оставляют в темноте для «периода обрастания», в течение которого белый мицелий распространяется по всему субстрату. Только после этого тёмные, прохладные и влажные условия домика запускают плодоношение.",
        "Выращивание грибов таким образом — недорогой и устойчивый способ для хозяйства диверсифицироваться за пределы основной культуры, часто с использованием сельскохозяйственных отходов, таких как солома, в качестве субстрата для выращивания. Одна партия субстрата даёт несколько урожаев в течение нескольких недель. Обычно один блок даёт от двух до четырёх таких волн плодоношения с интервалом примерно в одну-две недели, при этом первая волна оказывается самой обильной, а последующие постепенно становятся меньше. Грибы не срезают, а аккуратно откручивают целыми гроздьями, поскольку оставшиеся пеньки могут загнить и вызвать заражение, которое испортит следующую волну.",
        "На собственных табличках поместья отмечена питательная ценность каждого сорта: американская вёшенка, розовая вёшенка и гриб абалон описаны как богатые белком, витаминами и антиоксидантами, с пользой для иммунитета, здоровья сердца и пищеварения, снижения воспаления и уровня холестерина.",
      ],
      duration: "5 минут",
    },
  },
  de: {
    plucking: {
      name: "Pflücken",
      heroTagline: "Besucher pflücken eigenhändig Tee im Garten des Anwesens.",
      sectionHeadings: ["Pflücken"],
      sectionBodies: ["Jedes Blatt beginnt im Teegarten, wo die Pflücker jeden Trieb von Hand bis zu dem pflücken, was das Personal 'deka hamara' nennt, also zweieinhalb Blätter, oft dreieinhalb, statt der strengen Regel von zwei Blättern und einer Knospe. Dieser feine Pflückstandard verleiht Ceylon-Tee seinen zarten Charakter. Gröbere Blätter bleiben am Strauch. Die genaue Anzahl der gepflückten Blätter unterscheidet sich zwischen Schwarztee und Grüntee. Es wird nur der jüngste Wuchs verwendet. Handpflücken schützt den Strauch und wählt die Blätter mit der höchsten Konzentration an Aromastoffen aus. Das ist etwas, das Maschinen auf diesem Qualitätsniveau nicht nachbilden können."],
      duration: "Die Blätter werden das ganze Jahr über täglich gepflückt und innerhalb weniger Stunden zur Fabrik gebracht, um frisch zu bleiben.",
    },
    withering: {
      name: "Welken",
      sectionHeadings: ["Beladen der Tröge", "Der 12-Stunden-Zyklus", "Feuchtigkeitsverlust", "Warum Welken wichtig ist"],
      sectionBodies: [
        "Das vom Feld ankommende Blatt wird zunächst gewogen, um die Tagesernte zu erfassen. Dann wird es dünn auf langen Trögen ausgebreitet, die 85 Fuß lang und 6 Fuß breit sind. Jeder Trog ist mit einem 46-Zoll-Ventilator mit 960 U/min ausgestattet, der Luft durch das Blatt presst und so stetig Feuchtigkeit entzieht. Das Anwesen nennt dies den 'modernen' Welkeprozess. Bei einer Beladungsrate von etwa 2,5 kg pro Quadratfuß fasst ein Trog etwa 1.250 kg frisches Blatt.",
        "Das Blatt bleibt 12 Stunden im Trog und wird alle 4 Stunden von Hand gewendet. Während dieses Zyklus wird 3 bis 4 Stunden lang von unten Wärme zugeführt, und ein letztes Mal wird es aufgelockert, bevor es am frühen Morgen ausgeladen wird. Das gewelkte Blatt wird erneut gewogen, bevor es zum Rollen weitergeht.",
        "Aus je 100 kg frischem Blatt werden etwa 43 kg Wasser entfernt. Das wird überprüft, indem 2,5 kg Blatt in einer ein Quadratfuß großen Kiste getestet werden. Am Ende hat das Blatt eine Feuchtigkeit von etwa 57 bis 58 % und ist welk und geschmeidig, bereit zum Rollen, ohne zu zerbrechen.",
        "Das Welken gleicht die Feuchtigkeit im Blatt aus und lässt natürliche Enzyme die chemischen Veränderungen beginnen, die später Aroma und Farbe des Tees erzeugen.",
      ],
      duration: "Diese Phase dauert volle 12 Stunden, wobei das Blatt alle 4 Stunden gewendet wird.",
    },
    rolling: {
      name: "Rollen",
      sectionHeadings: ["Verdrehen und Aufbrechen des Blattes", "Der erste Rollgang", "Der zweite Rollgang", "Warum Rollen wichtig ist"],
      sectionBodies: [
        "Welkes Blatt durchläuft Rollmaschinen, die die Zellwände des Blattes verdrehen und aufbrechen, so die darin eingeschlossenen Säfte und Öle freisetzen und das Blatt in kleine Partikel zerlegen. Hier entstehen die Form des Blattes und die Kraft des Tees.",
        "Zwei Beschickungswalzen nehmen jeweils 280 kg welkes Blatt auf. Der erste Rollgang dauert 20 Minuten bei 30 bis 32 U/min. Die entstehenden Doolies (gerollte Blattpartikel) laufen über ein Förderband zu einem mit Drahtgeflecht ausgestatteten Rollbrecher, der die kleinsten Partikel als 'ersten Dool' durchfallen lässt, der zur Fermentation weitergeht.",
        "Blatt, das nicht durchfällt, wandert über das Förderband zu zwei sekundären Walzen, mit einer um 12 bis 14 % reduzierten Zuführung gegenüber den ursprünglichen 280 kg. Hier folgt ein zweiter, weitere 20 Minuten dauernder Rollgang bei 32 U/min, wonach der 'zweite Dool' ohne Siebung direkt zur Fermentation geht.",
        "Das Aufbrechen der Zellwände setzt Enzyme dem Sauerstoff aus und leitet die Oxidation ein. Wie stark und wie lange das Blatt gerollt wird, bestimmt Stärke und Aussehen des fertigen Tees. Der erste von mehreren Durchgängen, ein sanftes 'Vorroll', soll die verdrehten Partikel mit dem eigenen Saft des Blattes überziehen, bevor kräftigeres Rollen folgt.",
      ],
      duration: "Zwei Rollgänge zu je 20 Minuten (insgesamt 40 Minuten): der erste bei 30 bis 32 U/min, der zweite bei 32 U/min.",
    },
    fermentation: {
      name: "Fermentation (Oxidation)",
      sectionHeadings: ["Oxidation des Blattes", "Sauberkeit des Raumes", "Von Grün zu Kupferbraun", "Präzises Timing", "Schwarzer, grüner, weißer Tee und Oolong"],
      sectionBodies: [
        "Gerolltes Blatt, sowohl der erste als auch der zweite Dool, wird in einem kühlen, feuchten Raum ausgebreitet, der bei etwa 25 bis 30 °C gehalten wird, und 2,5 Stunden lang zur Oxidation stehen gelassen. Ein Luftbefeuchter hält die Luft dabei feucht genug, damit die Reaktion ablaufen kann.",
        "Der Raum muss vollständig sauber bleiben, frei von Bakterien, stehendem Wasser oder altem Blatt, da Bakterien die Enzymaktivität stoppen und Farbe, Stärke und Aufgussqualität verderben würden.",
        "Innerhalb dieser 2,5 Stunden verfärbt sich das grüne Blatt allmählich kupferbraun und entwickelt vollständig Farbe, Körper und Aroma des Schwarztees. Das geschieht ausschließlich durch natürliche Oxidation, ohne Farbstoffe oder Zusätze.",
        "Dies ist der wichtigste Schritt für den Geschmack. Das Timing muss präzise beurteilt werden: zu wenig, und der Tee ist dünn, zu viel, und er wird flach und fade.",
        "Genau das unterscheidet auch die hier hergestellten Teesorten. Schwarzer Tee durchläuft Welken, Rollen, Fermentation, dann Darren. Grüner Tee lässt die Fermentation vollständig aus, durchläuft nur Welken, Rollen und Trocknen, und ist milder: Er wird meist wegen seines sanfteren, fast medizinischen Charakters getrunken. Weißer Tee lässt sowohl Welken als auch Fermentation aus und geht direkt vom frischen Blatt zum Dämpfen und Trocknen über. Oolong-Tee wird in dieser Fabrik nicht hergestellt. Der Guide beschreibt ihn als eine dem Schwarztee ähnliche fermentierte Sorte, die durch wiederholtes Dämpfen und Handbürsten statt maschinelles Rollen entsteht.",
      ],
      duration: "Die Fermentation dauert für den ersten wie den zweiten Dool jeweils 2,5 Stunden, bevor das Blatt zum Trocknen weitergeht.",
    },
    drying: {
      name: "Trocknen (Darren)",
      sectionHeadings: ["Einfahrt in den Trockner", "6 Abschnitte, 21 Minuten", "Das richtige Gleichgewicht finden", "Das Ergebnis", "Frische bewahren", "Eine Kette von Bedingungen"],
      sectionBodies: [
        "Bevor es in den Trockner gelangt, wird das fermentierte Blatt aufgelockert. Danach durchläuft es Heißlufttrockner: durch Brennholz erzeugte Wärme wird von einem Hauptventilator angesaugt, wobei die Eintrittstemperatur bei 120 bis 130 °C gehalten wird. Diese Trockner stoppen die Oxidation sofort und halten den Charakter des Tees fest.",
        "Im Inneren ist der Trockner in 6 Abschnitte unterteilt. Das Blatt fällt vom obersten Tablett durch diese Abschnitte auf die unteren Tabletts, wobei es sich beim Vorwärts- und Rückwärtsbewegen umwälzt, und verlässt den Trockner nach genau 21 Minuten. Dann sollte die Austrittstemperatur etwa 80 °C (rund 140 bis 150 °F) betragen.",
        "Genau diese Kombination, 120–130 °C Eintritt, 80 °C Austritt, 21 Minuten, ist es, worauf der Trockner ausgelegt ist, und sie sorgt dafür, dass das Blatt richtig schwarz wird. Sinkt die Eintrittstemperatur unter 120 °C, kommt das Blatt unzureichend getrocknet und bräunlich heraus, selbst wenn die Austrittstemperatur durch eine dünnere Blattschicht 100 °C erreicht. Steigt dagegen die Eintrittstemperatur auf 150 °C, während die Austrittstemperatur auf 75 °C fällt, wird das Blatt stattdessen matschig und wie gedünstet.",
        "Bei den richtigen Einstellungen kommt am anderen Ende das bekannte schwarze, knackige Teeblatt heraus. Besucher spüren die Hitze sofort: Es ist einer der heißesten Bereiche auf dem Fabrikboden.",
        "Das Darren stoppt die chemischen Veränderungen genau im richtigen Moment und reduziert die Feuchtigkeit von etwa 45–50 % auf etwa 2–3 %, was für die Frischhaltung des Tees bei Lagerung und Versand unerlässlich ist.",
        "Gewicht und Qualität des fertigen Tees hängen aber nicht allein vom Trockner ab. Sie ergeben sich aus einer ganzen Kette von Bedingungen: hochwertiges grünes Blatt, richtiges Welken, korrekter Herstellungsprozess, erfolgreiche Fermentation (der entscheidendste Schritt von allen) und schließlich die richtige Verarbeitung im Trockner.",
      ],
      duration: "Das Blatt durchläuft den Trockner in genau 21 Minuten, nach einem eng eingehaltenen Zyklus aus Eintritts- und Austrittstemperatur.",
    },
    sorting: {
      name: "Sortieren & Klassifizieren",
      heroTagline: "Die eigenen Teesorten-Schilder des Anwesens, die zeigen, wie jede Sorte klassifiziert wird.",
      sectionHeadings: [
        "Sortieren & Klassifizieren",
        "Klassifizierung nach Position am Trieb",
        "Die Sortiermaschinen",
        "Sorte, Wert und Export",
        "Marktklassen und Sortennamen",
        "Ausbeute und Ertragsquote",
      ],
      sectionBodies: [
        "Grüner und schwarzer Tee starten beide von genau demselben Strauch und derselben Blattqualität. Was sie wirklich trennt, ist die Fermentation (Oxidation): ein Schritt, den schwarzer Tee durchläuft und grüner Tee überspringt. Die Produktion dieser Fabrik ist größtenteils schwarzer Tee.",
        "Wenn getrocknetes Blatt durch die Sortiermaschine läuft, wird es in einem einzigen Durchgang danach getrennt, aus welchem Teil des ursprünglichen Triebs es stammt: die zarte, leicht abbrechende Spitze und die obersten Blätter, nur etwa 2% jedes Triebs, werden zu FBOPF Extra Special, der feinsten und teuersten Sorte. Weiter unten liegendes Blatt wird zu kräftigen Sorten wie BOP und Pekoe. Das reifste, unterste Blatt wird zu Dust, und unbrauchbare Stängel und Reste werden als Ausschuss aussortiert.",
        "Diese Sortiermaschine umfasst einen Farbseparator mit einem Kamerasystem, das Partikel wie Blatt und Blüte unterscheiden kann und alles Fremde herausfiltert. Da sich die Produktion in Sri Lanka auf schwarzen Tee konzentriert, entfernt genau dieser Schritt verbleibende braune, nicht vollständig fermentierte Partikel und Stängelfragmente. Siebe mit unterschiedlicher Maschenweite, gemessen an der Anzahl quadratischer Löcher pro Zoll, von grob mit 3 Löchern pro Zoll bis fein mit 60, trennen das Blatt in mehreren Durchgängen weiter nach Partikelgröße in etwa 21 verschiedene Sorten. Ein elektrostatischer Separator gibt verbleibenden braunen Stängelfragmenten auf Walzen eine statische Ladung, sodass sie ausgesondert werden können, und eigene Maschinen entfernen Ausschusstee vollständig aus der Charge. Nichts von dieser Farbe oder diesem Charakter stammt von Farbstoffen oder Zusätzen, sondern allein von der natürlichen Verarbeitung.",
        "Der Wert richtet sich nach der Position am Trieb, nicht nur nach der Blattgröße. Je höher und zarter das Blatt, desto höher seine Sorte und sein Preis. Dust-Qualität, nicht das edle Blatt, landet meist in aromatisierten Teebeuteln. Die feinsten Sorten wie FBOPF Extra Special werden wegen ihres Werts auf den Exportmärkten nur selten im Inland verkauft.",
        "Neben der Position am Trieb und der Maschenweite wird sortierter Tee auch in drei Marktkategorien eingeteilt: First Mark, Second Mark und Third Mark. Zu den hier hergestellten Hauptsorten zählen OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1 und FF Special, während geringerwertiger Tee in Kategorien wie 1A, BM, BP, FNGS und BT fällt.",
        "Im Schnitt ergeben 100 kg grünes Blatt etwa 21,5 kg fertigen, verpackten schwarzen Tee, eine Ausbeute von rund 21,5 %, wobei der Rest durch Feuchtigkeitsverdunstung und beim Sortieren entfernten Ausschuss verloren geht. Nach den Standard-Testrichtlinien des Tea Board werden dafür etwa 4,65 kg grünes Blatt pro kg fertigem Tee benötigt. Die Fabrik strebt an, mindestens 65 % der Produktion in den Hauptsorten zu erzielen, Ausschusstee auf höchstens 20 % zu begrenzen, während der Rest auf Second Mark und ähnliche Kategorien entfällt.",
      ],
      duration: "Das Sortieren läuft kontinuierlich auf Maschinen und dauert etwa 30 bis 45 Minuten pro Charge.",
    },
    packing: {
      name: "Verpacken",
      heroTagline: "Besucher im eigenen Verpackungsbereich des Anwesens.",
      sectionHeadings: ["Wiegen, Verkosten und Versiegeln", "Die Sorten im Verpackungsbereich", "Beutelgewicht nach Sorte", "Von der Fabrik zur Auktion", "Warum luftdichte Verpackung wichtig ist", "Sorten passend zu den Märkten"],
      sectionBodies: [
        "Sortierter Tee wird gewogen, zur Qualitätsprüfung verkostet und in feuchtigkeitsdichte, mit Aluminiumfolie ausgekleidete Verpackungen versiegelt, bedruckt mit dem Namen und Logo der Fabrik, ihrer Registrierungsnummer, dem Ceylon-Tee-Symbol und dem Lebensmittelsicherheitszertifikat.",
        "Im Verpackungsbereich stehen mehrere fertige Sorten nebeneinander: Dust (hauptsächlich für Teebeutel), OP1, Pekoe, BOP (Broken Orange Pekoe) und OP (Orange Pekoe). OP1 und OP sind besonders in arabischsprachigen Märkten beliebt, und Pekoe ist in Russland und im Iran gut bekannt. Die seltenste und wertvollste hier hergestellte Sorte ist SFOPE1, eine 'Flowery Tippy'-Sorte, benannt nach den blassen, silbrigen Spitzenstücken, die sie von ganz oben im Trieb enthält. Sie wird eher für ihren feinen Charakter als für ihre Stärke geschätzt.",
        "Auch das Beutelgewicht variiert je nach Sorte: Ein Beutel fester Größe fasst deutlich mehr von einer feinen, dichten Sorte wie Dust (etwa 58kg) als von einer voluminöseren, blattreicheren Sorte wie OPE (etwa 30kg).",
        "Meist übergibt die Fabrik ihren fertigen Tee an Teemakler in Colombo, darunter Namen wie Forbes & Walker, Akbar Brothers und Finlays, die ihn zur Colombo-Teeauktion bringen, wo Käufer ihn erwerben und oft nach weiterer Wertschöpfung unter eigener Marke exportieren. Direktexport unter dem Namen Athukorala selbst kommt ebenfalls vor, aber hauptsächlich für gelegentliche Sonderbestellungen von Käufern im Ausland.",
        "Luftdichte Verpackung schützt den Tee vor Feuchtigkeit und Gerüchen und bewahrt den Geschmack, der in jeder vorherigen Phase des Prozesses sorgfältig aufgebaut wurde.",
        "Verschiedene Länder wollen unterschiedliche Dinge von ihrem Tee. Manche bevorzugen eine kräftige, herbe Tasse, andere nicht, weshalb abgestimmt darauf ist, aus welchem Teil des Triebs eine Sorte stammt, passend zum Geschmack jedes Exportmarkts. Arabischsprachige Märkte etwa fragen gezielt Sorten nach, die zuhause nicht Teil der alltäglichen Trinkgewohnheiten sind. Der Verkauf hauptsächlich über Makler statt Direktexport bedeutet, dass externe Käufer üblicherweise den weiteren internationalen Versand und das Branding übernehmen.",
      ],
      duration: "Die letzte Charge wird noch am Tag der Klassifizierung verpackt und versandbereit gemacht.",
    },
    cinnamon: {
      name: "Zimtplantage",
      heroTagline: "Von einem duftenden immergrünen Baum zu den eigenen Zimttees der Fabrik.",
      sectionHeadings: ["Über den Zimtbaum", "Merkmale", "Zimt Schälen: Werkzeuge und Ablauf", "Vorteile", "Zimttee-Produkte"],
      sectionBodies: [
        "Cinnamomum verum, verkauft als „echter Zimt“ oder Ceylon-Zimt, ist ein kleiner immergrüner Baum aus der Familie der Lorbeergewächse, beheimatet in Sri Lanka und Südindien. Kommerziell zählt vor allem die innere Rinde des Baums. Sie wird geschält, getrocknet und zu den bekannten Zimtstangen gerollt. Bei gut durchlässigem Boden und beständigem tropischem Regen liefert der Baum außerdem Blätter und ein ätherisches Öl, das weltweit in der Küche und in der traditionellen Medizin geschätzt wird.",
        "Ein kurzer Blick auf den Baum selbst:",
        "Die geernteten Triebe lässt man etwa einen Tag ruhen, damit sich die Rinde löst, bevor das Schälen beginnt. Es ist eine Fertigkeit, die über Generationen von Schälern weitergegeben wurde. Die dabei verwendeten Werkzeuge sind einfach, aber unverzichtbar:",
        "Der Wert von Zimt reicht weit über die Küche hinaus:",
        "Statt seinen gesamten Zimt als Rohgewürz zu verkaufen, verwendet die Fabrik ihn auch als wertschöpfende Zutat in der eigenen Teereihe. Sie mischt ihn in zwei Premium-Zimttee-Mischungen, hergestellt aus natürlichem sri-lankischem Zimt für ein reines, aromatisches Erlebnis. Allgemeiner betrachtet verarbeitet die Zimtindustrie Rinde und Blätter typischerweise auch zu anderen wertschöpfenden Produkten: Rinden- und Blattöl für Küche, Kosmetik und Aromatherapie, gemahlenem Zimtpulver und lebensmitteltauglichem Oleoresin.",
      ],
      itemHeadings: [
        [],
        ["Höhe", "Blätter", "Blüten", "Frucht", "Lebensraum"],
        ["Kaththa (Großes Messer)", "Gaana Kokaththa (Schaber)", "Thalana Kokaththa (Schälmesser)", "Piththala Danda (Messingstab)", "Kathura (Schere)", "Angili Kopuwa (Fingerschutz)", "Messstab"],
        ["Kulinarische Verwendung", "Heilwirkungen", "Ökologische Bedeutung"],
        ["Zimttee", "Aromatisierter Zimttee"],
      ],
      itemBodies: [
        [],
        [
          "Bis zu 10 bis 15 Meter hoch.",
          "Glänzende, ovale Blätter von 7 bis 18 Zentimetern Länge, die jeweils drei markante Adern aufweisen und beim Zerreiben würzig duften.",
          "Kleine grünlich-weiße bis gelbe Blüten, in lockeren, leicht duftenden Rispen angeordnet.",
          "Eine kleine, dunkel violett-schwarze Steinfrucht von etwa einem Zentimeter Länge mit einem einzigen Samen.",
          "Feuchter, tropischer immergrüner Wald, mit warmen Bedingungen und gut durchlässigem, lehmigem Boden.",
        ],
        [
          "Ein großes, hakenförmiges Messer, mit dem die geernteten Triebe auf Länge geschnitten und die Rinde der Länge nach aufgespalten wird, bevor die feine Schälarbeit beginnt.",
          "Ein hakenförmiges Werkzeug mit kurzem Griff, das am Trieb entlanggezogen wird, um die dünne, raue äußere Rinde abzuschaben, bevor das eigentliche Schälen beginnt. 'Gaanawa' bedeutet auf Singhalesisch 'schaben'.",
          "Eine kleine, gebogene Klinge, mit der die gelockerte innere Rinde der Länge nach eingeritzt und in einem einzigen Streifen vom holzigen Stiel gelöst wird. 'Thalanawa' bedeutet auf Singhalesisch 'schälen'.",
          "Ein glatter, runder Metallstab, der unter die eingeritzte Rinde geschoben wird, um sie über die gesamte Länge des Triebs vorsichtig vom Holz zu lösen, ohne sie zu zerreißen.",
          "Wird verwendet, um die geschälten Rindenstreifen auf eine einheitliche Länge zu schneiden, bevor sie gerollt und getrocknet werden.",
          "Eine Schutzhülle, die über die Finger gezogen wird, um sie beim stundenlangen Umgang mit den scharfen Schälwerkzeugen vor Schnitten zu schützen.",
          "Ein kalibrierter Stab, mit dem einheitliche Längen gemessen und markiert werden, während die Rindenstreifen zugeschnitten und für das Rollen vorbereitet werden.",
        ],
        [
          "Verwendet in süßen wie herzhaften Gerichten, Getränken und Gebäck. Ceylon-Zimt hat eine mildere, feinere Süße als die kräftigeren, dickrindigeren Cassia-Sorten, die auf vielen Märkten verkauft werden.",
          "Besitzt antioxidative, entzündungshemmende und antimikrobielle Eigenschaften, traditionell verwendet, um den Blutzucker zu regulieren, die Verdauung zu unterstützen und die Herzgesundheit zu fördern. Sein ätherisches Öl hat eine lange Geschichte in der traditionellen Medizin und Aromatherapie.",
          "Die Bäume tragen zur Artenvielfalt tropischer Wälder bei, liefern Nektar für Bestäuber und stützen Agroforstsysteme, die es lokalen Bauern ermöglichen, Zimt nachhaltig neben anderen Kulturen anzubauen.",
        ],
        [
          "Reiner Ceylon-Zimt kombiniert mit feinen Teeblättern ergibt ein warmes, beruhigendes Getränk mit dezenten Gewürznoten. Ideal zum Entspannen nach dem Essen oder für einen erfrischenden Start in den Morgen.",
          "Eine einzigartige Mischung mit natürlichem Zimtaroma und duftenden Kräutern, die eine Harmonie aus Süße, Würze und Duft hervorbringt. Eine der charakteristischen Mischungen der Fabrik.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100 % natürlich | Keine künstlichen Aromen | Reiches Aroma", "Natürlich aromatisiert | Mild und erfrischend | Premiumqualität"],
      ],
    },
    "ginger-turmeric": {
      name: "Ingwerplantage",
      heroTagline: "Von einem aromatischen tropischen Rhizom zu den eigenen Ingwertees der Fabrik.",
      sectionHeadings: ["Über die Ingwerpflanze", "Merkmale", "Vorteile", "Ingwertee-Produkte"],
      sectionBodies: [
        "Ingwer (Zingiber officinale) ist eine mehrjährige krautige Pflanze aus der Familie der Ingwergewächse. Er wird in tropischen und subtropischen Regionen weit verbreitet angebaut, darunter Sri Lanka und Indien. Am wichtigsten ist das unterirdische Rhizom. Es wird seit Jahrhunderten als Gewürz und Heilmittel verwendet. Ingwer gedeiht in warmem, feuchtem Klima mit nährstoffreichem, gut durchlässigem Boden. In vielen Kulturen spielt er eine zentrale Rolle in der traditionellen Küche und Kräutermedizin.",
        "Ein kurzer Blick auf die Pflanze selbst:",
        "Der Wert von Ingwer reicht weit über die Küche hinaus:",
        "Die Fabrik stellt zwei Ingwertee-Mischungen her, hergestellt aus hochwertigem sri-lankischem Ingwer für ein natürlich scharfes, erfrischendes Erlebnis.",
      ],
      itemHeadings: [
        [],
        ["Höhe", "Blätter", "Blüten", "Frucht", "Lebensraum"],
        ["Kulinarische Verwendung", "Heilwirkungen", "Ökologische Bedeutung"],
        ["Ingwertee", "Aromatisierter Ingwertee"],
      ],
      itemBodies: [
        [],
        [
          "Bis zu 1 bis 1,5 Meter hoch.",
          "Lange, schmale, lanzettliche Blätter von 15 bis 30 Zentimetern Länge, abwechselnd entlang des Stängels angeordnet.",
          "Kleine gelblich-grüne Blüten mit violetten Lippen, die an separaten Trieben aus dem Rhizom entstehen.",
          "Wird im Anbau selten gebildet. Eine kleine Kapsel mit mehreren Samen.",
          "Warmes, feuchtes Klima mit Halbschatten und fruchtbarem, gut durchlässigem Boden.",
        ],
        [
          "Frischer und getrockneter Ingwer sind unverzichtbare Zutaten in Küchen weltweit, verwendet in Currys, Suppen, Süßspeisen, Getränken und Saucen für ihren scharfen, würzigen Geschmack und Duft.",
          "Enthält bioaktive Verbindungen wie Gingerol mit entzündungshemmenden, antioxidativen und verdauungsfördernden Vorteilen. Wird häufig zur Linderung von Übelkeit, Verbesserung der Verdauung und Reduzierung von Erkältungssymptomen eingesetzt.",
          "Der Ingweranbau unterstützt nachhaltige Landwirtschaftssysteme, bereichert die Bodenbiodiversität und schafft Einkommen für Kleinbauern in tropischen Regionen.",
        ],
        [
          "Reiner Ceylon-Tee mit natürlichem Ingwerextrakt ergibt ein belebendes, aromatisches Getränk. Perfekt zur Beruhigung des Halses und zur Unterstützung der Verdauung.",
          "Eine köstliche Fusion aus Ingwer- und Kräutergeschmack, die Wärme, Frische und Ausgewogenheit in jedem Schluck bietet. Eine wahre Harmonie aus Natur und Geschmack.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100 % natürlich | Keine künstlichen Aromen | Reiches Aroma", "Natürlich aromatisiert | Mild und erfrischend | Premiumqualität"],
      ],
    },
    turmeric: {
      name: "Kurkuma-Plantage",
      heroTagline: "Von einem goldenen Rhizom im Boden zu Gewürz, Farbstoff und traditionellem Heilmittel.",
      sectionHeadings: ["Über die Kurkumapflanze", "Merkmale", "Verwendung und Nutzen"],
      sectionBodies: [
        "Curcuma longa, die Kurkumapflanze, ist eine mehrjährige Staude aus der Ingwerfamilie (Zingiberaceae) mit Ursprung in Südasien. Sie wird hauptsächlich wegen ihrer Rhizome angebaut, die gekocht, getrocknet und zu dem leuchtend gelben Pulver namens Kurkuma gemahlen werden. Die Pflanze gedeiht in warmem, feuchtem Klima auf gut durchlässigem, fruchtbarem Boden und wird seit Jahrhunderten als Gewürz, natürlicher Farbstoff und traditionelles Heilmittel geschätzt.",
        "Ein kurzer Blick auf die Pflanze selbst:",
        "Der Wert der Kurkumapflanze geht weit über die Farbe ihres Rhizoms hinaus:",
      ],
      itemHeadings: [
        [],
        ["Höhe", "Blätter", "Blüten", "Frucht", "Lebensraum"],
        ["Kulinarische Nutzung", "Medizinische Eigenschaften", "Ökologische Bedeutung"],
      ],
      itemBodies: [
        [],
        [
          "Bis zu 1 Meter hoch.",
          "Große, leuchtend grüne, längliche Blätter mit langen Stielen, die aus der Basis des Rhizoms wachsen.",
          "Blassgelbe bis weiße Blüten in dichten, kegelförmigen Ähren, umgeben von grünen Hochblättern.",
          "Eine kleine, trockene Kapsel mit zahlreichen Samen. Bei Kulturpflanzen selten zu sehen.",
          "Tropische und subtropische Regionen mit mäßigem Niederschlag und Halbschatten.",
        ],
        [
          "Kurkuma wird häufig als Gewürz in Currys, Suppen, Reisgerichten und Saucen verwendet, verleiht Speisen einen warmen, erdigen Geschmack und eine goldene Farbe und wird auch in Getränken wie Kurkuma-Milch und Kurkuma-Tee eingesetzt.",
          "Kurkuma enthält Curcumin, eine natürliche Verbindung mit starken antioxidativen und entzündungshemmenden Eigenschaften, die traditionell zur Unterstützung der Gelenkgesundheit, der Verdauung, der Immunabwehr und des Hautwohlbefindens eingesetzt wird.",
          "Der Kurkumaanbau unterstützt nachhaltige Landwirtschaft. Sein dichtes Laub hilft, Bodenerosion zu verringern, und die Pflanze wird oft zusammen mit anderen Kulturen angebaut, um Bodengesundheit und Biodiversität zu verbessern.",
        ],
      ],
      duration: "5-10 Minuten",
    },
    bee: {
      name: "Honigbienen",
      heroTagline: "Der unermüdliche Bestäuber der Natur, überall auf dem Anwesen im Einsatz.",
      sectionHeadings: ["Über die Honigbiene", "Merkmale", "Lebensraum & Verhalten"],
      sectionBodies: [
        "Die Honigbiene (Apis mellifera) ist einer der wichtigsten Bestäuber der Welt, bewundert für ihre bemerkenswerte Teamarbeit, Honigproduktion und ihre unverzichtbare Rolle in Ökosystemen überall. Ein kleines, gestreiftes Insekt mit zwei Flügelpaaren, einem Stachel und einem ausgezeichneten Geruchssinn, das sich an das Leben in hochorganisierten Kolonien angepasst hat, die auf fast jedem Kontinent vorkommen.",
        "Ein kurzer Blick darauf, was eine Honigbiene ausmacht:",
        "Wo Bienen leben und warum sie wichtig sind:",
      ],
      itemHeadings: [
        [],
        ["Gebräuchlicher Name", "Geschwindigkeit", "Herzfrequenz", "Flügel", "Gedächtnis", "Hauptmerkmale"],
        ["Natürlicher Lebensraum", "Ernährung & Verhalten", "Erhaltungszustand"],
      ],
      itemBodies: [
        [],
        [
          "Einfach als Honigbiene bekannt.",
          "Kann mit Geschwindigkeiten von bis zu 24 km/h (15 mph) fliegen.",
          "Ein sehr hoher Stoffwechsel treibt eine Herzfrequenz von etwa 150 bis 200 Schlägen pro Minute an.",
          "Zwei Paar durchsichtige Flügel schlagen bis zu 230 Mal pro Sekunde.",
          "Ein ausgezeichnetes Gedächtnis hilft Bienen, Blumen, Bienenstockstandorte und Düfte wiederzuerkennen.",
          "Ein kleiner Körper mit gelb-schwarzen Streifen, zwei Flügelpaaren, einem Stachel, Facettenaugen und einem starken Geruchssinn.",
        ],
        [
          "Weltweit in Wiesen, Gärten, Wäldern, Obstgärten und auf Bauernhöfen zu finden. Sie bauen ihre Stöcke je nach Art in Baumhöhlen, von Menschen geschaffenen Strukturen oder unterirdischen Hohlräumen.",
          "Bienen ernähren sich hauptsächlich von Nektar als Energiequelle und von Pollen als Proteinquelle. Sie sind hochsoziale Insekten, die in Kolonien mit einer Königin, Arbeiterinnen und Drohnen leben, und spielen eine entscheidende Rolle bei der Bestäubung.",
          "Viele Bienenpopulationen gehen aufgrund von Pestizideinsatz, Lebensraumverlust, Krankheiten und Klimawandel zurück, weshalb sich Erhaltungsbemühungen nun auf nachhaltige Landwirtschaft, reduzierten Pestizideinsatz und den Schutz natürlicher Lebensräume konzentrieren.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "Handwerkliche Teesorten",
      heroTagline: "Das eigene Schild „Handwerkliche Teesorten“ des Anwesens.",
      sectionHeadings: [
        "Handwerkliche Teesorten",
        "Golden Tip & Silver Tip",
        "White Tea und Purple Tea",
        "Pink Tea & Vita Glow",
        "Mischungen und Seltenheit",
        "Flower Chakra & Tea Coin",
      ],
      sectionBodies: [
        "Neben dem gewöhnlichen schwarzen Tee stellt das Anwesen auch seltene, handgefertigte Kunsttees her. Die meisten davon werden in der separaten Handwerklichen Teefabrik von Hand fertiggestellt, nicht an der Hauptlinie für schwarzen Tee. Deshalb werden diese Sorten auch 'handwerkliche Teesorten' genannt: Es ist eher Handwerk als Massenproduktion. Viele von ihnen stammen von einem markanten violetten Trieb, dem TRI 2043, einem Klon des Tea Research Institute. Seine Farbe stammt vom Pigment Anthocyan. Es handelt sich um eine ertragsschwache Sorte, weshalb nicht jedes Anwesen in Sri Lanka sie anbaut.",
        "Golden Tip wird aus der voll ausgereiften Knospe dieses Triebs hergestellt, während Silver Tip aus der helleren, noch unreifen Knospe desselben Triebs stammt. Ihre feinen silbrigen Härchen geben der Sorte ihren Namen und einen leichten Schimmer. Nur die Knospe wird gewogen, einige Stunden welken gelassen und getrocknet. Das ist ein einfacherer Prozess als bei den voll fermentierten Sorten und ergibt eine leicht süße, blumige Tasse mit samtiger Textur.",
        "White Tea nimmt zweieinhalb Blätter vom Trieb und überspringt das Welken vollständig. Er wird gedämpft und getrocknet statt fermentiert und gerollt wie schwarzer Tee. Das Ergebnis ist ein sehr leicht verarbeiteter, natürlich süßer Geschmack mit hellem Aufguss, samtiger Textur, blumigem Aroma und natürlichem Reichtum an Antioxidantien. Purple Tea nutzt dieselbe Pflückung, durchläuft aber im Gegensatz zu White Tea den vollständigen Schwarztee-Prozess: Welken, Rollen und Fermentieren. Das ergibt einen Geschmack, der Oolong nahekommt: leichter als schwarzer Tee, aber weniger grasig als grüner Tee, vergleichsweise koffeinarm und natürlich reich an Antioxidantien.",
        "Pink Tea beginnt praktisch farblos wie White Tea und färbt sich erst rosa, wenn ein paar Tropfen Limette hinzugefügt werden. Die Zitrusfrucht löst einen Farbwechsel im selben Anthocyan-Pigment aus, das dem Trieb seine Farbe verleiht. Er verträgt sich auch gut mit ein paar Tropfen Honig, wird als Eistee empfohlen und ist ebenfalls natürlich reich an Antioxidantien. Vita Glow wird stattdessen aus der Knospe des gewöhnlichen grünen Triebs hergestellt statt aus dem violetten.",
        "Das Anwesen kreiert außerdem wertschöpfende Mischungen, etwa mit Lotusblüten aufgegossenen Tee, sowie handgebundenen Blooming Tea aus denselben Trieben. Diese handwerklichen Sorten werden in deutlich geringeren Mengen gepflückt und verarbeitet als Standard-Schwarztee, was sie seltener und wertvoller macht. Fragen Sie am Verkostungsstand, um sie zu probieren. Für die meisten dieser Sorten kann sowohl der violett getönte als auch der gewöhnliche grüne Trieb verwendet werden, wobei das Anwesen meist den violetten nimmt.",
        "Die arbeitsintensivsten hier hergestellten Artikel sind zwei Kleinserien-Spezialitäten: Flower Chakra, ein von Hand gerollter Ring aus schwarzem Tee, für den etwa zwei Triebe verwendet werden, und Tea Coin. Eine Person kann pro Tag nur etwa 25 Gramm von einem der beiden von Hand rollen, weshalb sie so teuer sind und meist als Souvenir von wohlhabenden Teeliebhabern gekauft werden statt für den Alltagsgebrauch. Der Großteil der handgemachten Produktion, einschließlich Purple Tea, wird auf Bestellung in kleinen Chargen hergestellt statt fortlaufend in großen Mengen.",
      ],
      duration: "5 Minuten",
    },
    "pahatharata-manufacturing": {
      name: "Teeherstellung (Süden)",
      heroTagline: "Besucher bei einem Rundgang durch die eigene Fabrikhalle des Anwesens.",
      sectionHeadings: ["Verarbeitung im Tiefland gegenüber dem Hochland", "CTC: Crush-Tear-Curl"],
      sectionBodies: [
        "Tiefland-Plantagen ('Pahatharata') wie diese verarbeiten Tee anders als Hochlandplantagen weiter im Landesinneren. Der eigene Herstellungsprozess des Anwesens, der zuvor auf dieser Tour Schritt für Schritt gezeigt wurde, bestätigt das: Das Rollen zerkleinert das Blatt hier zu kleinen, dichten Partikeln, statt es zu einem ganzen orthodoxen Blatt zu rollen. Das ist das Kennzeichen der CTC-Verarbeitung (Crush-Tear-Curl). Diese Station fasst kurz zusammen, was dieser Tiefland-Ansatz für Pflücken, Verarbeitung und Sortierung bedeutet.",
        "CTC (Crush-Tear-Curl) verarbeitet das Blatt maschinell zu kleinen, dichten Granulaten und erzeugt den kräftigen, spritzigen Charakter, für den Tiefland-Ceylon-Tee bekannt ist. Es sind dieselben Blattpartikel, die zuvor an den Stationen Rollen und Sortieren auf dieser Tour zu sehen waren.",
      ],
      duration: "10-15 Minuten",
    },
    "organic-cultivation": {
      name: "Biologischer Teeanbau",
      heroTagline: "Ein genauerer Blick auf die eigenen, biologisch angebauten TRI-2043-Teesträucher des Anwesens.",
      sectionHeadings: ["TRI 2043: Biologisch Angebaut auf dem Anwesen"],
      sectionBodies: ["Die hier biologisch angebaute Teesorte ist TRI 2043, eine chinesische Sorte, gezüchtet vom Tea Research Institute und bekannt für ihren violetten Trieb, der durch das Pigment Anthocyan statt des üblichen Grüns gefärbt wird. Ausgewachsene TRI-2043-Sträucher hier, angebaut ohne synthetische Pestizide oder Dünger, liefern bereits Spezialsorten wie Golden Tip, Silver Tip, White Tea, Purple Tea und Pink Tea. Das ist etwas anderes als die jüngeren TRI-2043-Stecklinge in der Tee-Baumschule. Die werden noch erprobt und sind noch nicht für den großflächigen Anbau freigegeben. TRI 2043 liefert von Natur aus einen niedrigen Ertrag, weshalb die daraus hergestellten Spezialsorten so begrenzt verfügbar bleiben. Für eine Bio-Zertifizierung sind in der Regel mehrere Jahre chemikalienfreier Anbau erforderlich, bevor eine Fläche zertifiziert werden kann, wobei der Ertrag während dieser ganzen Zeit niedriger ausfällt als auf konventionell bewirtschafteten Flächen."],
      duration: "5-10 Minuten",
    },
    "clonal-tea": {
      name: "Klontee",
      heroTagline: "Einige der eigenen ausgeschilderten Klonsorten-Versuchspflanzen des Anwesens.",
      sectionHeadings: ["Klontee", "Warum Klontee Mehr Kostet", "Teekultursorten", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["Einige der begehrtesten Tees stammen von Klonpflanzen: Stecklingen, die von einem einzigen außergewöhnlichen Mutterstrauch vermehrt wurden, statt aus Samen gezogen zu werden. Diese Station erklärt, wie Klontee vermehrt wird und warum er einen Höchstpreis erzielen kann. Das Tea Research Institute (TRI) züchtet Klonsorten für unterschiedliche Zwecke. Manche für Trocken- oder Regentoleranz und höheren Ertrag, andere wegen der charakteristischen rot- oder grünspitzigen jungen Blattknospen, die für handgefertigte Spezialtees geschätzt werden. Weit verbreitete, ertragreiche Sorten wie TRI 2023, TRI 2025 und TRI 2026 sind sowohl auf Plantagen als auch in Hausgärten verbreitet, während die selteneren Spezialsorten meist auf größeren Plantagen für handgefertigten Tee statt für den alltäglichen Anbau wachsen. Auch wenn diese TRI-Nummern wie Jahreszahlen wirken, sind es lediglich zugewiesene Kennungen und nicht das Jahr, in dem die jeweilige Sorte veröffentlicht wurde.", "Die Klonvermehrung bewahrt die exakten Eigenschaften einer erlesenen Pflanze. Die besten Klontees werden oft nur in sehr begrenzten Mengen produziert. Knospen der speziellen rot- oder grünspitzigen Sorten werden von Hand für seltene Qualitäten wie Golden Tips und Silver Tips gepflückt, wofür Plantagen in der Regel rund 100 Rupien mehr pro Kilogramm zahlen als für normal gepflücktes Blatt.", "Das Anwesen bevorzugt ertragreiche, schädlingsresistente Klone, die vom Tea Research Institute (TRI) gezüchtet wurden, darunter Sorten der TRI-2000-Serie und T65, wegen ihrer zuverlässigen Leistung im lokalen Boden und Klima. TRI 4049 ist eine ertragsstarke Teesorte, die vom Tea Research Institute of Sri Lanka entwickelt wurde und sich ideal für mittlere bis niedrige Höhenlagen eignet. Es handelt sich um eine vegetativ vermehrte Sorte von Camellia sinensis, bekannt für kräftiges Wachstum, dunkelgrüne Blätter und Widerstandsfähigkeit gegen verbreitete Krankheiten. TRI 4049 liefert helle, aromatische Aufgüsse, die sowohl für CTC- als auch für orthodoxen Tee geeignet sind, was sie zu einer beliebten Wahl für Nachpflanzungen und den kommerziellen Anbau macht.", "Ein paar Reihen weiter steht diese beschilderte Pflanze: TRI 3069, eine weitere beim Tea Research Institute registrierte Sorte, die neben TRI 4049 gepflanzt wird, damit die Baumschule vergleichen kann, wie sich jede Sorte auf genau diesem Boden entwickelt, bevor eine davon großflächig ausgepflanzt wird.", "TRI 3055 steht in denselben Testreihen. Jede Sortenparzelle hier ist einzeln markiert und wird verfolgt. So sammelt die Fabrik ihre eigenen Belege dafür, welche Sorten sich wirklich lohnen auszuweiten, statt sich nur auf den Ruf zu verlassen.", "TRI 4053 rundet die hier gezeigten Sorten-Testparzellen ab. Mehrere registrierte Sorten nebeneinander wachsen zu lassen, jede deutlich beschildert, ist auf dem Anwesen gängige Praxis, bevor eine Sorte einem ganzen Feld zugewiesen wird.", "TRI 2022 steht im selben Sorten-Testabschnitt, sein Schild wird ebenso markiert und verfolgt wie das seiner Nachbarn. Mehrere registrierte Sorten nebeneinander auf demselben Boden anzubauen, ist die Art, wie die Baumschule echte Belege dafür sammelt, welche hier am besten abschneidet.", "TRI 2043 steht etwas weiter hinten in der Reihe. Wie die anderen nummerierten Pflanzen auf dieser Testparzelle wird es angebaut und beobachtet, bevor über eine großflächige Auspflanzung entschieden wird.", "TRI 4006 ist ein weiterer Eintrag im selben Sortenversuch. Die Baumschule hält jede Sorte an ihrem eigenen, klar markierten Platz, was es leicht macht, das Wachstum über die Zeit zu verfolgen und zu vergleichen.", "TRI 3025 markiert den Rand der Testparzelle, neben einem zweisprachigen Schild „Tee-Sorten\" und einer datierten Pflanzgedenktafel. Zusammen bilden die hier beschilderten Pflanzen die tatsächliche Aufzeichnung der Baumschule darüber, welche Sorten es wert sind, ausgeweitet zu werden."],
      duration: "5-10 Minuten",
    },
    "shade-management": {
      name: "Schattenbaum-Management",
      heroTagline: "Zwei eigene, beschilderte Schattenbäume des Anwesens, die mitten zwischen den Teesträuchern wachsen.",
      sectionHeadings: ["Schattenbaum-Management"],
      sectionBodies: ["Teepflanzen benötigen ausgewogenes Sonnenlicht: Ist es zu intensiv, verbrennen die Blätter. Ist es zu dunkel, wachsen sie nicht. Deshalb steuert das Anwesen dies mit zwei Schichten von Schattenbäumen, die zwischen den Sträuchern gepflanzt werden. Der niedrige Schattenbaum, vor Ort als Makulatha (Ladappa, Vatamara) bekannt, wird näher an den Teesträuchern gepflanzt, um die Bodentemperatur zu regulieren, die Bodenfeuchtigkeit zu speichern und als natürlicher Windschutz zu dienen. Hohe Schattenbäume wie die Albizie sind hoch aufragende Bäume mit breiter Krone, die intensives direktes Sonnenlicht über große Bereiche des Anwesens filtern und dabei den Boden mit herabfallendem organischem Material anreichern. Die Plantagenleiter beschneiden beide Schichten regelmäßig, um die Beschattung je nach Jahreszeit und Höhenlage fein abzustimmen, und erfassen die botanischen Namen und Merkmale jeder Schattenbaumart zusammen mit den Teesorten, um Biodiversität und Erntequalität zu schützen."],
      duration: "5 Minuten",
    },
    "unique-fruits": {
      name: "Einzigartige Früchte Sri Lankas",
      heroTagline: "Von den eigenen Obstgärten der Insel zu einem genaueren Blick auf einige ihrer auffälligsten Kulturen.",
      sectionHeadings: ["Früchte Sri Lankas","Die Früchte entdecken"],
      sectionBodies: [
        "Das Klima Sri Lankas begünstigt eine breite Palette an Früchten, die anderswo selten zu finden sind, viele davon direkt neben Tee und anderen Plantagenkulturen angebaut. Wählen Sie unten eine Frucht aus, um sich eine hier angebaute genauer anzusehen.",
        "Wählen Sie eine Frucht aus, um alle Details dazu zu sehen:",
      ],
      fruitNames: ["Drachenfrucht","Ananas","Ceylon-Olive (Weralu)","Papaya","Guave","Sternfrucht","Rambutan"],
      fruitSectionHeadings: [
        ["Über die Drachenfrucht-Pflanze","Merkmale","Verwendung und Vorteile"],
        ["Über die Ananas-Pflanze","Merkmale","Verwendung und Vorteile","Ananas-Teeprodukte"],
        ["Über den Ceylon-Oliven-Baum","Merkmale","Verwendung und Vorteile"],
        ["Über den Papaya-Baum","Merkmale","Verwendung und Vorteile"],
        ["Über den Guaven-Baum","Merkmale","Verwendung und Vorteile"],
        ["Über den Sternfrucht-Baum","Merkmale","Verwendung und Vorteile"],
        ["Über den Rambutan-Baum","Merkmale","Verwendung und Vorteile"],
      ],
      fruitSectionBodies: [
        [
          "Hylocereus undatus, die Drachenfrucht-Pflanze, auch als Pitaya oder Erdbeerbirne bekannt, ist ein kletternder Kaktus, der ursprünglich aus Mittel- und Südamerika stammt und heute weltweit in warmen Klimazonen angebaut wird, auch auf diesem Anwesen. An einem Stützpfahl gezogen, können ihre dreikantigen, stacheligen, fleischigen grünen Triebe 5 bis 10 Meter erreichen. Ihre großen weißen Blüten öffnen sich nur nachts und schließen sich bis zum Morgen wieder, was ihr den Beinamen 'Königin der Nacht' eingebracht hat.",
          "Ein kurzer Blick auf die Pflanze selbst:",
          "Der Wert der Drachenfrucht geht weit über ihr auffälliges Erscheinungsbild hinaus:",
        ],
        [
          "Ananas comosus, die Ananas, ist eine tropische Fruchtpflanze aus der Familie der Bromeliengewächse, ursprünglich aus Südamerika, heute weit verbreitet in tropischen und subtropischen Regionen weltweit angebaut, auch auf diesem Anwesen. Die Pflanze bildet eine Rosette aus stacheligen, schwertförmigen Blättern um einen zentralen Stiel, der die charakteristische Frucht hervorbringt. Sie gedeiht in warmem, feuchtem Klima mit gut durchlässigem Boden und wird für ihren süßen, würzigen Geschmack geschätzt.",
          "Ein kurzer Blick auf die Pflanze selbst:",
          "Der Wert der Ananas geht weit über ihr süßes Fruchtfleisch hinaus:",
          "Das Anwesen verwendet Ananas auch als wertschöpfende Zutat in der eigenen Teepalette und mischt sie zu einem hochwertigen aromatisierten Tee aus natürlichem Ananas-Extrakt und feinen Ceylon-Teeblättern.",
        ],
        [
          "Elaeocarpus serratus, die Ceylon-Olive, lokal als Weralu bekannt, ist ein mittelgroßer bis großer immergrüner Baum aus der Familie der Elaeocarpaceae, ursprünglich aus dem indischen Subkontinent und Südostasien, auch hier auf dem Anwesen. Bekannt für seine glatte, olivgrüne Frucht und kleine weiße, glockenförmige Blüten, gedeiht er in tropischem Klima und ist ein häufiger Anblick in sri-lankischen Hausgärten und Tiefland-Regenwäldern.",
          "Ein kurzer Blick auf den Baum selbst:",
          "Der Wert der Ceylon-Olive geht weit über ihre herbe Frucht hinaus:",
        ],
        [
          "Carica papaya, der Papaya-Baum, ist ein kleiner, spärlich verzweigter Baum aus der Familie der Caricaceae, ursprünglich aus Amerika, heute in der gesamten tropischen Welt angebaut, auch auf diesem Anwesen. Er ist berühmt für seine süße, melonenartige Frucht und das Enzym Papain, das die Verdauung unterstützt. Papayas wachsen schnell und tragen in geeigneten Klimazonen das ganze Jahr über Früchte.",
          "Ein kurzer Blick auf den Baum selbst:",
          "Der Wert der Papaya geht weit über ihr süßes Fruchtfleisch hinaus:",
        ],
        [
          "Psidium guajava, der Guaven-Baum, ist ein kleiner tropischer immergrüner Strauch oder Baum aus der Familie der Myrtengewächse, ursprünglich aus Amerika, heute in tropischen und subtropischen Regionen weltweit angebaut, auch auf diesem Anwesen. Bekannt für sein hartes Holz und seine abblätternde Rinde, bringt er eine Frucht hervor, die ein Kraftpaket an Nährstoffen ist, insbesondere Vitamin C, sowie Blätter, die seit Jahrhunderten in der traditionellen Medizin verwendet werden.",
          "Ein kurzer Blick auf den Baum selbst:",
          "Der Wert der Guave geht weit über ihre aromatische Frucht hinaus:",
        ],
        [
          "Averrhoa carambola, die Sternfrucht, auch Karambole genannt, ist ein Baum, der ursprünglich aus dem tropischen Südostasien stammt und heute auch hier auf dem Anwesen angebaut wird. Sie ist nach ihren markanten Rippen benannt, die beim Querschneiden der Frucht eine perfekte Sternform ergeben. Die gesamte Frucht ist essbar, einschließlich der Schale, und bietet eine knackige Textur mit einem Geschmack von herb bis süß.",
          "Ein kurzer Blick auf den Baum selbst:",
          "Der Wert der Sternfrucht geht weit über ihre markante Form hinaus:",
        ],
        [
          "Nephelium lappaceum, die Rambutan, ist ein mittelgroßer tropischer Baum aus der Familie der Seifenbaumgewächse (Sapindaceae). Er stammt ursprünglich aus Südostasien und wird heute auch hier auf dem Anwesen angebaut. Er ist eng mit mehreren anderen essbaren tropischen Früchten verwandt, darunter Litschi, Longan, Pulasan und Mamoncillo. Der Name leitet sich vom malaiisch-indonesischen Wort 'rambut' für 'Haar' ab, nach den vielen haarartigen Stacheln, die die Frucht bedecken. Der Baum gedeiht gut in warmem, feuchtem Klima mit gleichmäßig verteilten Niederschlägen.",
          "Ein kurzer Blick auf den Baum selbst:",
          "Der Wert der Rambutan geht weit über ihre auffällige behaarte Schale hinaus:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["Wuchsform","Triebe","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Medizinische Eigenschaften","Ökologische Bedeutung"],
        ],
        [
          [],
          ["Höhe","Blätter","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Medizinische Eigenschaften","Ökologische Bedeutung"],
          ["Ananas-Aromatisierter Tee"],
        ],
        [
          [],
          ["Höhe","Blätter","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Medizin & Haarpflege","Ökologische Bedeutung"],
        ],
        [
          [],
          ["Höhe","Blätter","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Medizinische Eigenschaften","Ökologische Bedeutung"],
        ],
        [
          [],
          ["Höhe","Blätter","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Medizinische Eigenschaften","Ökologische Bedeutung"],
        ],
        [
          [],
          ["Höhe","Blätter","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Gesundheitliche Vorteile","Ökologische Bedeutung"],
        ],
        [
          [],
          ["Höhe","Blätter","Blüten","Frucht","Lebensraum"],
          ["Kulinarische Verwendung","Medizinische Eigenschaften","Ökologische Bedeutung"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["Ein kletternder oder rankender Kaktus, der mit Stütze 5 bis 10 Meter erreichen kann.","Dreikantige, grüne, fleischige Triebe mit kleinen Stacheln entlang der Kanten.","Große, weiße, duftende, nachts blühende Blüten von bis zu 30 Zentimetern Länge.","Ovale oder birnenförmige Frucht mit leuchtend rosa oder roter Schale und weißem oder rotem Fruchtfleisch, gesprenkelt mit winzigen schwarzen Kernen.","Tropisches und subtropisches Klima. Bevorzugt gut durchlässigen sandigen oder lehmigen Boden und volle Sonne."],
          ["Wird frisch gegessen, zu Obstsalaten, Smoothies und Desserts hinzugefügt oder zu Säften und Marmeladen verarbeitet. Ihr leicht süßer Geschmack und ihre knackige Textur machen sie zu einem erfrischenden tropischen Genuss.","Reich an Antioxidantien, Vitamin C und Ballaststoffen, unterstützt die Drachenfrucht Immunsystem, Verdauung und Hautvitalität. Ihre Kerne enthalten herzgesunde Fettsäuren.","Ihre Blüten liefern Nektar für nächtliche Bestäuber wie Fledermäuse und Nachtfalter, und ihre Trockenheitstoleranz unterstützt nachhaltige Landwirtschaft in trockenen Regionen."],
        ],
        [
          [],
          ["Bis zu 1 bis 1,5 Meter hoch.","Lange, schwertförmige, zähe Blätter mit stacheligen Rändern, die eine dichte Rosette bilden.","Kleine violette oder rötliche Blüten, angeordnet in einem kompakten spiralförmigen Cluster, die später verschmelzen, um die Frucht zu bilden.","Eine zusammengesetzte Frucht aus verschmolzenen Beeren, goldgelb bei Reife, gekrönt von einem Büschel stacheliger Blätter.","Tropisches und subtropisches Klima mit voller Sonneneinstrahlung und gut durchlässigem sandigem oder lehmigem Boden."],
          ["Wird frisch gegessen, gepresst, oder in Gerichten, Desserts und Getränken verwendet. Auch verbreitet in Marmeladen, Bonbons und als Belag für Pizza oder Salat.","Reich an Vitamin C, Mangan und dem Enzym Bromelain, unterstützt Ananas die Verdauung, stärkt das Immunsystem und hilft, Entzündungen zu reduzieren.","Ihr Anbau unterstützt den Bodenschutz und Agroforstsysteme. Das dichte Laub der Pflanze hilft, Erosion zu verhindern, und ihre Nebenprodukte können als Tierfutter und zum Kompostieren verwendet werden.","Ein tropischer Aufguss, der die Süße reifer Ananas mit der sanften Fülle von Ceylon-Schwarztee verbindet und eine Balance aus fruchtigem Geschmack und Teewärme bietet. Köstlich heiß oder eisgekühlt."],
        ],
        [
          [],
          ["Typischerweise 15 bis 20 Meter hoch.","Gezähnte, dunkelgrüne Blätter, von denen manche vor dem Abfallen leuchtend rot werden.","Kleine, weiße, glockenförmige Blüten, die in zarten Trauben hängen.","Glatte, ovale, olivgrüne Frucht mit herbem oder adstringierendem Geschmack und hartem Kern.","Tiefland-Regenwälder, immergrüne Wälder und Hausgärten. Bevorzugt gut durchlässigen Boden."],
          ["Beliebt roh gegessen, in Currys gekocht, oder eingelegt für das bekannte sri-lankische 'Weralu Achcharu'. Reich an Vitamin C und Antioxidantien.","Weralu-Blätter sind eine traditionelle natürliche Haarbehandlung für glattes, glänzendes Haar. Verschiedene Teile des Baumes werden auch für die Verdauungsgesundheit und entzündungshemmende Eigenschaften verwendet.","Der Baum unterstützt die lokale Biodiversität, liefert Nahrung für fruchtfressende Vögel und Insekten und ist ein wichtiger Teil tropischer Waldökosysteme."],
        ],
        [
          [],
          ["5 bis 10 Meter hoch.","Große, tief gelappte Blätter, spiralförmig an der Stammspitze angeordnet.","Fleischige, wachsartige, leicht duftende Blüten. Können männlich, weiblich oder zwittrig sein.","Eine große Beere mit weichem orangefarbenem oder gelbem Fruchtfleisch und einer zentralen Höhle voller schwarzer Kerne.","Tropische und subtropische Regionen. Benötigt gut durchlässigen Boden und volle Sonne."],
          ["Reife Papaya wird frisch oder in Salaten gegessen, grüne Papaya wird als Gemüse gekocht. Die Kerne sind mit einem pfeffrigen Geschmack essbar, und das Enzym Papain wird als Fleischzartmacher verwendet.","Reich an Vitamin C und A, unterstützt das Papain der Papaya die Verdauung. Blattextrakte werden in manchen Kulturen zur Behandlung von Dengue-Fieber und Hautkrankheiten verwendet.","Der Baum bietet ein schnell wachsendes Blätterdach und eine Nahrungsquelle für verschiedene Vögel, Flughunde und Insekten in tropischen Ökosystemen."],
        ],
        [
          [],
          ["Meist 3 bis 10 Meter hoch.","Gegenständige, einfache, elliptische bis eiförmige Blätter, 5 bis 15 Zentimeter lang mit deutlichen Adern.","Weiße Blüten, einzeln oder in Büscheln, mit vier oder fünf Blütenblättern und zahlreichen Staubblättern.","Eine runde oder birnenförmige Beere mit essbarer Schale, weißem oder rosafarbenem Fruchtfleisch und vielen kleinen Kernen.","Tropisches bis subtropisches Klima. Gedeiht auf gut durchlässigen Böden, ist aber an verschiedene Bedingungen anpassungsfähig."],
          ["Wird frisch gegessen oder zu Marmeladen, Gelees, Säften und Pasten verarbeitet. Die Frucht ist außergewöhnlich reich an Vitamin C und Pektin.","Guavenblätter werden zu Tee aufgebrüht, um Durchfall und Verdauungsprobleme zu behandeln. Rinde und Frucht besitzen zudem antimikrobielle und antioxidative Eigenschaften.","Guavenbäume bieten Nahrung für verschiedene Vögel und Säugetiere, die bei der Samenverbreitung helfen, und sind robust genug, um als Pionierart auf degradiertem Land zu dienen."],
        ],
        [
          [],
          ["5 bis 12 Meter hoch.","Zusammengesetzte Blätter, 15 bis 30 Zentimeter lang, mit empfindlichen Fiederblättchen.","Kleine, glockenförmige, rosa bis fliederfarbene Blüten in Büscheln.","Eine fleischige, sternförmige Steinfrucht, 5 bis 15 Zentimeter lang, die bei Reife gelb wird.","Tropische und subtropische Regionen. Gedeiht in gut durchlässigem Boden bei voller Sonne."],
          ["Wird meist frisch gegessen, in Obstsalaten verwendet oder als Garnitur. Auch gepresst, zu Marmelade verarbeitet oder in herzhaften asiatischen Gerichten gekocht.","Reich an Vitamin C, Kalium und Antioxidantien. Unterstützt das Immunsystem und besitzt entzündungshemmende Eigenschaften.","Der Baum bietet Nahrung und Lebensraum für verschiedene tropische Vögel und nützliche Insekten und trägt so zur lokalen Biodiversität bei."],
        ],
        [
          [],
          ["12 bis 20 Meter hoch.","Immergrüne, wechselständige Blätter, 10 bis 30 Zentimeter lang, mit 3 bis 11 Fiederblättchen.","Kleine, kronblattlose, scheibenförmige Blüten von 2,5 bis 5 Millimetern, in aufrechten Rispen an den Zweigspitzen.","Eine runde bis ovale, einsamige Steinfrucht, 3 bis 6 Zentimeter lang. Ihre rötliche (selten orange oder gelbe) Schale ist mit weichen, fleischigen Stacheln bedeckt.","Tropisches Tiefland mit hoher Luftfeuchtigkeit und reichlich Niederschlag. Gedeiht in nährstoffreichen, tiefen, gut durchlässigen Böden."],
          ["Das süße, saftige Fruchtfleisch wird meist frisch gegessen. Es wird auch zu Marmelade und Gelee verarbeitet oder in Sirup eingemacht. Die Samen sind bitter, werden aber in manchen Kulturen geröstet und gegessen.","Blätter, Rinde und Fruchtschale wurden in der traditionellen Medizin gegen Fieber und Durchfall sowie für eine gesunde Haut verwendet.","Rambutan-Bäume fördern die lokale Artenvielfalt und bieten verschiedenen Vögeln und Insekten Nahrung. In Agroforstsystemen Südostasiens spielen sie zudem eine wichtige Rolle."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["Natürlich Aromatisiert | Sanft & Erfrischend | Premium-Qualität"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15 Minuten",
    },
    "tea-factory": {
      name: "Die Teefabrik",
      heroTagline: "Das eigene Hauptfabrikgebäude des Anwesens.",
      sectionHeadings: ["Die Teefabrik"],
      sectionBodies: ["Im Hauptfabrikgebäude wird gepflücktes Blatt vom Wiegen bis zur Verpackung zu fertigem Tee verarbeitet. Diese Station bietet einen Überblick über die arbeitende Fabrikhalle und die in jeder Phase verwendeten Geräte: Wiegen, Welken, Rollen, Fermentation (Oxidation), Trocknen, Teetrennung (Klassifizierung) und abschließendes Verpacken, in dieser Reihenfolge. Eine arbeitende Teefabrik führt die gesamte Abfolge vom Wiegen bis zur Verpackung unter einem Dach durch, eng abgestimmt auf den täglichen Blattertrag. Ankommendes Blatt wird bei der Anlieferung gewogen, um die Tagesernte zu erfassen, bevor die Verarbeitung beginnt. Besucher, die die Fabrikhalle besichtigen, werden gebeten, gemäß den Hygienestandards des Betriebs ein Haarnetz, einen Mundschutz und Schutzschuhe zu tragen."],
      duration: "10-15 Minuten",
    },
    "handmade-factory": {
      name: "Handgefertigte Teefabrik",
      heroTagline: "Ein Tablett-Gestell aus der eigenen Handgemachten Teefabrik des Anwesens.",
      sectionHeadings: [
        "Handgefertigte Teefabrik",
        "Welken und Rollen",
        "Grüntee, Trocknen und das Gebäude",
        "Was handgemachten Tee unterscheidet",
      ],
      sectionBodies: [
        "Neben der maschinellen Produktion wird ein Teil des Tees auf jeder Stufe komplett von Hand verarbeitet, ohne Maschinen. Die meisten der besonderen handwerklichen Sorten des Anwesens, darunter Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow, handgebundener Blooming Tea und Blütenmischungen wie Lotustee, werden hier statt in der Hauptfabrik für schwarzen Tee fertiggestellt. (Vita Glow wird aus der Knospe des grünen Triebs hergestellt, anders als der violette Trieb von Golden und Silver Tip.)",
        "Das Welken geschieht hier auf natürliche Weise, in einem kleinen Trog, überwacht mit einem Hygrometer, ohne die Zwangsbelüftungsventilatoren der Hauptfabrik, und die Feuchtigkeit sinkt vor dem Rollen auf etwa 50%. Das Blatt wird dann von Hand auf einem Tablett gerollt, beurteilt eher nach Gefühl als nach der Uhr. Für größere Großbestellungen übernehmen kleine mechanische Roller denselben Zweck, da das Handrollen allein mit der Menge nicht mithalten kann.",
        "Eine eigene Grünteemaschine, die das Blatt dämpft und presst, übernimmt diese Sorte separat, ist derzeit aber wegen einer kleinen Reparatur außer Betrieb. Nach dem Dämpfen ruht das Blatt draußen, um die Oberflächenfeuchtigkeit zu verlieren, wird dann von Hand gerollt, um Farbe, Kraft, Aroma und Geschmack herauszuarbeiten, bevor es abschließend durch den Trockner läuft. Die Trockenzeit variiert von einem kleinen Produzenten zum nächsten. Der kleine Ofen des Gebäudes dient auch als Backofen für teebasierte Snacks wie Kekse. Das Trocknen, das direkt nach dem Rollen erfolgt, läuft hier auf zwei separaten Trocknern: einer traditionell holzbefeuert, einer elektrisch. Beide haben jeweils 34 Tabletts und werden auch für andere Kleinserienprodukte wie Kardamom, Nelken und Ingwer genutzt.",
        "Diese Station zeigt, was handgemachten Tee von der Fabriklinienproduktion unterscheidet. Handrollen und Handverarbeitung ergeben kleinere Chargen mit mehr Variation zwischen den Blättern, oft geschätzt für ihren unverwechselbaren Charakter. Handgemachte Tees fallen in zwei große Kategorien. Die erste sind fermentierte, schwarztee-artige Sorten (erkennbar an ihrer schwarzen Farbe), zu denen trotz seines ungewöhnlichen Ausgangstriebs auch Purple Tea zählt. Die zweite sind nicht fermentierte wie White Tea, die die Fermentation vollständig überspringen und direkt zum Trocknen übergehen.",
      ],
      duration: "10 Minuten",
    },
    "tea-center": {
      name: "Teezentrum",
      heroTagline: "Besucher, die Tee an der eigenen Verkostungstheke des Anwesens probieren.",
      sectionHeadings: [
        "Teezentrum",
        "Aufbrühen und Verkostung",
        "Alltägliche Sorten und Supermarkt-Tee",
        "Die feinsten Sorten und Exportmärkte",
        "Kräuter- und Gewürzmischungen",
      ],
      sectionBodies: [
        "Die Tour endet im Teezentrum, wo ein Verkostungsteam jede Charge prüft, nicht nur hier, sondern auch schon früher, immer wenn Tee die Hauptfabrik in Richtung lokaler Markt verlässt oder zum Verpacken eintrifft, auf Fehler wie Über- oder Unterfermentierung oder Anbrennen. Alles, was vor dem Verkauf durchfällt, wird aussortiert, und selbst kleinere Probleme werden notiert, um die künftige Produktion zu informieren. Hier ausgestellt sind zwei weitere Kleinserien-Spezialitäten aus der Handwerksfabrik: Flower Chakra und Tea Coin.",
        "Solche handwerklichen Tees können bis zu dreimal mit etwa 80°C heißem statt kochendem Wasser erneut aufgegossen werden. Jeder Aufguss dauert etwa 2, 5 und 8 Minuten mit frischem heißem Wasser, anders als gewöhnlicher schwarzer Tee, der nur einmal mit sprudelnd kochendem Wasser aufgegossen wird. Die Verkostung folgt einer Methode ähnlich der Weinverkostung: zuerst riechen, dann schlürfen, um den Tee mit einem Luftzug über die Geschmacksknospen an den Zungenrändern zu ziehen. Das Team spuckt statt zu schlucken, während es bis zu 50 Tees am Tag verkostet, doch Besucher sind eingeladen, das Probierte tatsächlich zu trinken. Richtig aufgebrühter schwarzer Tee braucht etwa 2,5 bis 3 Minuten zugedeckte Ziehzeit, nicht nur ein kurzes Eintauchen.",
        "BOPF und BOPF Special sind die Sorten, die die meisten Sri Lanker alltäglich trinken. Dust und Dust 1, die niedrigsten Sorten, gehen nie in den Export und landen typischerweise, mit zugesetzter Farbe, in billigen Supermarkt-Teebeuteln, weshalb die Farbe sofort beim Eintauchen erscheint statt erst nach richtigem Ziehen. Ein Großteil dessen, was im Supermarkt verkauft wird, ist zudem mit billigerem, anderswo eingekauftem Tee gemischt, anders als die eigenen, unvermischten Herkunftstees des Anwesens.",
        "Die feinsten Sorten, also FF Extra Special, FF Special, FBOP, stammen aus nur etwa 1% der Ernte, dem unreifsten Teil der Knospe, und werden für rund 25 Dollar pro 100g verkauft. Voluminösere Sorten wie OPA und OP liegen eher bei 5-6 Dollar pro 200g. Die in den feinsten Sorten sichtbaren weißen Spitzenpartikel geben zusätzliche Süße und gehen meist an europäische Käufer, während arabische Märkte eher eine kräftigere Tasse bevorzugen.",
        "Neben Tee mischt das Anwesen seinen eigenen grünen und schwarzen Tee (etwa 90%) mit lokalen Kräutern (etwa 10%), Gotukola, Heenbovitiya und Moringa, und stellt aus eigenen Gewürzen Masala-, Zimt- und Ingwer-Gewürztees her. Das Masala-Rezept verwendet sieben sri-lankische Gewürze, darunter Kardamom, Zimt, Ingwer und schwarzen Pfeffer (der Rest bleibt geheim). Für Milchtee wird Masala oder BOP empfohlen.",
      ],
      duration: "10-15 Minuten",
    },
    "coconut-field": {
      name: "Kokosnussfeld",
      heroTagline: "Der „Baum des Lebens“, ein Küstenriese, bei dem fast nichts verschwendet wird.",
      sectionHeadings: ["Über die Kokospalme", "Merkmale", "Verwendung und Nutzen", "Eine Kokosnuss-Erfrischung"],
      sectionBodies: [
        "Die Kokospalme (Cocos nucifera) ist eine hohe Palme aus der Familie der Arecaceae. Sie wird weltweit in tropischen Küstenregionen weit verbreitet angebaut. Als „Baum des Lebens“ bekannt, ist jeder Teil von ihr nützlich: von der nahrhaften Frucht und dem erfrischenden Wasser bis hin zu Holz, Blättern und Fasern. Der Baum gedeiht auf sandigen, gut durchlässigen Böden und verträgt hohe Salzgehalte, weshalb er entlang von Küsten so verbreitet ist.",
        "Ein kurzer Blick auf die Palme selbst:",
        "Der Wert der Kokospalme geht weit über die Frucht selbst hinaus:",
        "Diese Station bringt eine praktische Kostprobe dessen, was gerade beschrieben wurde. Besucher werden mit einer frischen King Coconut verwöhnt, die vor Ort aufgeschnitten und direkt mit einem Strohhalm getrunken wird, noch kühl vom Baum.",
      ],
      itemHeadings: [
        [],
        ["Höhe", "Blätter", "Blüten", "Frucht", "Lebensraum"],
        ["Kulinarische Nutzung", "Medizinische Eigenschaften", "Ökologische Bedeutung"],
      ],
      itemBodies: [
        [],
        [
          "Bis zu 30 Meter hoch.",
          "Große, federartige Wedel, 4 bis 6 Meter lang.",
          "Kleine, gelbliche Blüten in verzweigten Blütenständen.",
          "Eine große, einsamige Steinfrucht (die Kokosnuss) mit faseriger Schale und harter Schale, die das weiße Fruchtfleisch und das Kokoswasser umschließt.",
          "Tropische Küstengebiete. Gedeiht auf sandigen, salzigen Böden bei voller Sonneneinstrahlung.",
        ],
        [
          "Kokoswasser ist ein erfrischendes Getränk, und das weiße Fruchtfleisch (Kopra) wird zum Kochen, Backen und zur Ölgewinnung verwendet. Kokosmilch und -sahne sind in der tropischen Küche unverzichtbar.",
          "Kokosöl hat antimikrobielle und feuchtigkeitsspendende Eigenschaften. Kokoswasser spendet Flüssigkeit und ist reich an Elektrolyten, was die Nieren- und Herzgesundheit unterstützt.",
          "Kokospalmen helfen, Küstenböden zu stabilisieren und Erosion vorzubeugen. Sie bieten zahlreichen Küstenorganismen Schatten und Lebensraum und unterstützen lokale Ökosysteme.",
        ],
      ],
      duration: "5-10 Minuten",
    },
    introduction: {
      name: "Einführung in Ceylon-Tee",
      heroTagline: "Das Ceylon-Tee-Gütesiegel, zu sehen auf einem Schild auf dem Anwesen.",
      sectionHeadings: [
        "Ceylon-Tee: Gütesiegel",
        "Vom Kaffee zum Tee",
        "Die Geburt einer Industrie",
        "Tiefland-Ceylon-Tee",
        "Eine traditionelle Begrüßung",
      ],
      sectionBodies: [
        "Seit Anfang der 1800er-Jahre ist der Name „Ceylon“ ein Synonym für Tee. Die Geschichte des Ceylon-Tees reicht bis in die Zeit der britischen Kolonialherrschaft in Sri Lanka zurück, vor über zweihundert Jahren.",
        "Die erste in Sri Lanka verzeichnete Teepflanze traf 1824 ein, als die Briten eine Teepflanze aus China mitbrachten und sie im Königlichen Botanischen Garten von Peradeniya zu nichtkommerziellen Zwecken pflanzten. 1839 folgten weitere Teekulturen aus Assam und Kalkutta zu Versuchszwecken. Die eigentliche Geburtsstunde der Teeplantagen in Sri Lanka kam jedoch erst mit dem Niedergang der Kaffeeindustrie, der bis dahin einzigen erfolgreichen Industrie der Insel. 1869 wurden die blühenden Kaffeeplantagen Sri Lankas von einer neuen Pflanzenkrankheit namens Kaffeerost befallen, und die Kaffeeindustrie wurde innerhalb weniger als eines Jahrzehnts vollständig ausgelöscht. So begann der großflächige Teeanbau in Sri Lanka.",
        "Die Geschichte des Ceylon-Tees begann 1867 auf einer 19 Acres großen Fläche auf dem Loolecondera-Anwesen in Kandy. Gepflanzt wurde sie von dem schottischen ehemaligen Kaffeepflanzer James Taylor im Rahmen eines Diversifizierungsexperiments. Im Laufe der Jahre wuchs sie zu Sri Lankas sieben Tee-Anbauregionen heran: Kandy, Uva, Ruhuna (Süden), Udapussellawa, Nuwara Eliya, Dimbula und Sabaragamuwa.",
        "Hochlandtee (oberhalb von etwa 1.200 m, wie in Nuwara Eliya und Uva) ist tendenziell fein und aromatisch. Tieflandtee (unterhalb von etwa 600 m, wie hier produziert) ist typischerweise kräftiger und dunkler. Dieses Anwesen ist ein Tiefland-, oder 'Pahatharata'-Produzent, und liegt speziell in der Tee-Anbauregion Ruhuna, einer von drei geografischen Einteilungen des Ceylon-Tees, neben Hochland ('Udarata') und Mittelland ('Medarata').",
        "Besucher werden traditionell mit 'Ayubowan' begrüßt, einem singhalesischen Gruß, der 'mögest du lange leben' bedeutet, manchmal persönlich vom Vorsitzenden des Anwesens selbst, Anura Athukorala.",
      ],
      duration: "5-10 Minuten",
    },
    "jaggery-palm": {
      name: "Jaggery-Palme (Kithul)",
      heroTagline: "Von einer hoch aufragenden Fischschwanzpalme zu Sri Lankas traditionellem Sirup und Jaggery.",
      sectionHeadings: ["Über die Kithul-Palme", "Merkmale", "Verwendung und Nutzen"],
      sectionBodies: [
        "Die Kithul-Palme (Caryota urens), auch Fischschwanzpalme genannt, ist eine hohe, elegante Palme, die in Sri Lanka, Indien und anderen tropischen asiatischen Ländern vorkommt und für ihre vielseitige Nutzung geschätzt wird. Ihr bemerkenswertestes Produkt ist der süße Saft, der aus ihren Blütenstielen gewonnen und zu traditionellem Kithul-Sirup und Jaggery eingekocht wird. Der Baum ist außerdem für seinen kräftigen, faserigen Stamm und seine schönen fischschwanzförmigen Blätter bekannt.",
        "Ein kurzer Blick auf die Palme selbst:",
        "Der Wert der Kithul-Palme geht weit über ihren Sirup und Jaggery hinaus:",
      ],
      itemHeadings: [
        [],
        ["Höhe", "Blätter", "Blüten", "Frucht", "Lebensraum"],
        ["Kulinarische Nutzung", "Medizinische Eigenschaften", "Ökologische Bedeutung"],
      ],
      itemBodies: [
        [],
        [
          "12 bis 20 Meter hoch.",
          "Große, doppelt gefiederte Blätter mit fischschwanzförmigen Fiederblättchen, 3 bis 5 Meter lang.",
          "Cremeweiße Blüten in langen, hängenden Trauben, die von der Stammspitze abwärts wachsen.",
          "Kleine, runde Frucht mit reizenden Kristallen auf der Oberfläche. Nicht essbar.",
          "Tropischer Regenwald, feuchte Täler und schattige Hügelhänge in Sri Lanka und Südindien.",
        ],
        [
          "Der süße Saft wird zu Kithul-Sirup und Jaggery eingekocht, traditionellen sri-lankischen Süßungsmitteln. Derselbe Saft kann auch zu Toddy vergoren oder zu Arrak destilliert werden, und das innere Mark kann eine sagoartige Stärke liefern.",
          "Kithul-Sirup gilt in der sri-lankischen Tradition als natürlicher Energiespender und soll antioxidative und entzündungshemmende Eigenschaften besitzen. Der Saft wird in der traditionellen Medizin zur Unterstützung der Verdauung und zur Verringerung von Müdigkeit eingesetzt.",
          "Die Kithul-Palme unterstützt die Biodiversität, indem sie Lebensraum und Schatten in tropischen Wäldern bietet. Ihre tiefen Wurzeln helfen, Bodenerosion in hügeligen, feuchten Regionen vorzubeugen, und tragen zur Stabilität der Wassereinzugsgebiete bei.",
        ],
      ],
      duration: "5-10 Minuten",
    },
    pruning: {
      name: "Beschneiden",
      heroTagline: "Die eigenen Schilder des Anwesens, die seine beiden Rückschnittstufen markieren.",
      sectionHeadings: ["Beschneiden"],
      sectionBodies: ["Vor dem Beschneiden lässt das Anwesen den Teestrauch bewusst eine Zeit lang weiterwachsen, anstatt ihn sofort zurückzuschneiden. So darf sich der neue Trieb vollständig entwickeln, damit der Strauch Nährstoffe aufbaut. Erst wenn dieser Aufbau abgeschlossen ist, beginnt das Beschneiden, bei dem der Strauch auf etwa Kniehöhe zurückgeschnitten wird. Schilder vor Ort kennzeichnen dies als zwei benannte Stufen: Der erste Kreuzschnitt (Palamu Haras Kapuma) bringt den Strauch auf etwa 9-12 Zoll (22-30 cm) herunter, und der zweite Kreuzschnitt (Dewana Haras Kapuma) lässt ihn wieder auf etwa 16-18 Zoll (40-45 cm) heranwachsen. Den Strauch zunächst wachsen zu lassen, anstatt ihn nach einem festen Zeitplan unabhängig vom Zustand zu beschneiden, gibt der Pflanze Zeit, Nährstoffe nach oben zu leiten, bevor sie zurückgeschnitten wird."],
      duration: "5 Minuten",
    },
    polytunnel: {
      name: "Folientunnel & Gewächshaus",
      heroTagline: "Der eigene Folientunnel des Anwesens, in dem bereits die ersten Kulturen wachsen.",
      sectionHeadings: ["Über den Folientunnel & das Gewächshaus", "Bewässerung", "Erntezeiten", "Fertigations-Steuerkopf", "Malu Miris (Paprika)", "Amu Miris (Chili)", "Nai Miris", "Gedi Gowa (Kohl)", "Athu Gowa (Rotkohl)", "Bonchi (Grüne Bohnen)", "Raabu (Radieschen)", "Karotte", "Lauch", "Gurke", "Tomaten-Sämling"],
      sectionBodies: [
        "Neben einem bereits vorhandenen Gewächshaus baut das Anwesen einen Folientunnel für den Anbau einer eigenen Gemüsevielfalt. Darunter sind Scotch-Bonnet- und grüne Chilischoten, Paprika, Gewürzgurken, Tomaten, Gemüsepaprika, Kohl, Radieschen, grüne Bohnen, Lauch, Frühlingszwiebeln und Karotten. Sobald er fertiggestellt ist, können Gäste, die in der Villa oder Cabana wohnen, das hier angebaute Gemüse selbst frisch ernten. Die halbdurchlässige Abdeckung eines Folientunnels funktioniert ähnlich wie das Glas eines Gewächshauses: Sie hält die Wärme und lässt Licht durch, während sie starken Monsunregen und viele verbreitete Schädlinge fernhält. Diese Bedingungen ermöglichen es dem Anwesen, Gemüse anzubauen, das im offenen Feld nicht zuverlässig gedeihen würde, und die Anbausaison über das hinaus zu verlängern, was offene Beete erlauben.",
        "Jede Kultur folgt ihrem eigenen Bewässerungsplan, der je nach Wachstumsphase zwischen Tröpfchenbewässerung an der Wurzel und Beregnung von oben wechselt. Die Beregnung unterstützt vor allem die frühe Keimung und Kühlung bei Kulturen wie Karotten und Radieschen, während die Tröpfchenbewässerung zur Hauptmethode wird, sobald die Fruchtbildung einsetzt, etwa bei Tomaten. Die beiden Methoden erfüllen unterschiedliche Zwecke. Die Beregnung hält Luft und Bodenoberfläche feucht genug, damit junge Samen und Sämlinge anwachsen können. Sobald die Pflanzen größer sind, bringt die Tröpfchenbewässerung das Wasser direkt zur Wurzelzone, verbraucht insgesamt weniger Wasser und hält die Blätter trocken, um das Risiko von Pilzkrankheiten zu verringern.",
        "Die Zeit bis zur ersten Ernte variiert je nach Kultur stark, von nur 25-35 Tagen bei Radieschen bis zu 90-120 Tagen bei Lauch, sodass im Folientunnel fast zu jedem Zeitpunkt der Saison etwas erntereif sein sollte. Eine derart breite Mischung aus schnell und langsam reifendem Gemüse nebeneinander anzubauen, ist selbst eine bewusste Entscheidung, da sie die Ernten auf natürliche Weise staffelt, statt alles gleichzeitig reif oder abgeerntet werden zu lassen.",
        "Dieser Steuerkopf versorgt die Tropfleitungen, die zu jedem Anzuchtsack führen. Dazu gehören ein Filter zum Zurückhalten von Sediment, ein Manometer, Absperrventile zum Isolieren einzelner Leitungsabschnitte und zwei Düngertanks mit einem Venturi-Injektor, der flüssigen Dünger direkt in das durchfließende Bewässerungswasser dosiert, sodass jede Pflanze in einem Arbeitsgang gegossen und gedüngt wird.",
        "Mit seinen glänzenden, spitz zulaufenden, gegenständig wachsenden ovalen Blättern ist dieser Sämling Malu Miris, eine Paprikasorte (Capsicum annuum). Er wächst hier in einem mit Kokosfaser gefüllten Anzuchtsack, mit einem Tropfschlauch, der bereits bis zu seiner Basis verlegt ist.",
        "Dieser Sämling ist Amu Miris, eine Chilisorte (Capsicum annuum). In diesem frühen Stadium sind seine Blätter kaum von denen der Paprika zu unterscheiden, da beide zur selben Art gehören, die für unterschiedliche Zwecke angebaut wird.",
        "Der Name Nai Miris bedeutet auf Singhalesisch 'Kobra-Chili'. Es ist Capsicum chinense, eine andere und in der Regel schärfere Art als die übrigen Paprika- und Chilisorten des Anwesens, verwandt mit Sorten wie Habanero und Scotch Bonnet.",
        "Die runderen, leicht wachsig wirkenden Blätter dieses Sämlings gehören zu Gedi Gowa, was wörtlich 'Kugelkohl' bedeutet. Es ist der gewöhnliche kopfbildende Kohl (Brassica oleracea var. capitata), der hier lange gepflanzt wird, bevor sich überhaupt ein Kopf bildet.",
        "Die rötlich-violetten Blätter dieses Sämlings gehören zu Athu Gowa, was wörtlich 'Astkohl' bedeutet. Es ist eine lockerere, kopflose Kohlsorte (Brassica oleracea var. acephala) statt der kugelförmigen Art.",
        "Diese breiten, herzförmigen Blätter gehören zu Bonchi, grünen Bohnen (Phaseolus vulgaris). Sobald sie erst einmal in Fahrt kommt, ist es eine Kletterkultur, mit einem ganz anderen Wuchsverhalten als das niedrig wachsende Gemüse ringsum.",
        "Dieser winzige Sämling, noch im Keimblattstadium, ist Raabu, Radieschen (Raphanus sativus). Es ist eine der schnellsten Kulturen im Folientunnel bis zur Ernte, bereits nach nur 25-35 Tagen erntereif.",
        "Karotte (Daucus carota subsp. sativus) ist schon in diesem frühen Stadium an ihren dünnen, grasähnlichen ersten Blättern zu erkennen, die sich deutlich von den breiten Keimblättern der anderen hier angebauten Gemüsesorten unterscheiden.",
        "Lauch (Allium ampeloprasum) erscheint als einzelne dünne Klinge und zählt zu den langsamsten Kulturen im Folientunnel bis zur Ernte. Er benötigt bis zu 90-120 Tage ab der Pflanzung.",
        "Die beiden breiten, runden Keimblätter dieses Sämlings sind die Keimblätter einer Salatgurke (Cucumis sativus), bevor ihre echten, eher herzförmigen Blätter erscheinen.",
        "Dieser Tomaten-Sämling zeigt bereits die für die Pflanze typischen gelappten, gezähnten, leicht behaarten Blätter. Tomate ist genau die Kultur, die zuvor als Beispiel dafür genannt wurde, dass sie nach Beginn der Fruchtbildung von Beregnung auf Tröpfchenbewässerung umgestellt wird.",
      ],
      duration: "5 Minuten",
    },
    "mushroom-hut": {
      name: "Pilzhütte",
      sectionHeadings: ["Ein anderer Garten", "Die Austernpilzsorten", "Substrat und Pilzbrut", "Erntezyklus", "Nährwert und gesundheitliche Vorteile"],
      sectionBodies: [
        "Neben Tee-, Gewürz- und Obstkulturen unterhält das Anwesen eine eigene Pilzhütte. Es ist ein kleines, schattiges Gebäude, das gebaut wurde, um die dunklen, kühlen, feuchten Bedingungen zu halten, die Pilze zum Fruchten brauchen, statt der Sonne und Luftzirkulation, für die der Rest der Gärten angebaut wird.",
        "Die Hütte ist darauf ausgelegt, mehrere Austernpilzsorten anzubauen: Amerikanischer Austernpilz (Pleurotus pulmonarius), Bhutan-Austernpilz, Schwarzer Austernpilz, Rosa Austernpilz (Pleurotus djamor) und Abalonepilz (Pleurotus cystidiosus). Alle werden auf einem Stroh- oder Sägemehlsubstrat statt in Erde kultiviert. Alle gehören zur Gattung Pleurotus und sind an ihren fächer- oder austernförmigen Hüten zu erkennen, die dicht gedrängt und übereinanderliegend direkt aus dem Substrat wachsen statt an einzelnen Stielen. Die Farbe ist dabei das Hauptmerkmal, das eine Sorte von der anderen unterscheidet, von Weiß und Grau bis Rosa, Gold oder nahezu Schwarz, während der milde, leicht würzige Geschmack bei allen weitgehend gleich bleibt.",
        "Der Anbau beginnt beim Substrat selbst: Stroh oder Sägemehl, dasselbe Material, auf dem der kostengünstige, abfallbasierte Ansatz des Anwesens beruht. Dieses wird eingeweicht und mit Hitze pasteurisiert, um konkurrierende Schimmelpilze und Bakterien abzutöten, bevor es mit Pilzbrut vermischt wird, also Getreide, das vollständig vom Pilzmyzel besiedelt ist, und in perforierte Beutel oder Blöcke gepackt wird. Diese Blöcke bleiben dann zwei bis drei Wochen lang im Dunkeln für den sogenannten 'Durchwuchs', währenddessen sich das weiße Myzel über das gesamte Substrat ausbreitet. Erst danach lösen die dunklen, kühlen, feuchten Bedingungen der Hütte die Fruchtbildung aus.",
        "Pilze auf diese Weise anzubauen ist eine kostengünstige, nachhaltige Möglichkeit für einen Betrieb, sich über seine Hauptkultur hinaus zu diversifizieren, wobei oft landwirtschaftliche Abfälle wie Stroh als Anbaumedium genutzt werden. Eine einzige Substratcharge liefert über mehrere Wochen mehrere Ernten. Jeder Block liefert in der Regel zwei bis vier solcher Erntewellen im Abstand von etwa ein bis zwei Wochen, wobei die erste Welle am ergiebigsten ausfällt und der Ertrag danach abnimmt. Die Pilze werden im Ganzen als Büschel abgedreht statt geschnitten, da zurückbleibende Stümpfe faulen und eine Kontamination begünstigen können, die die nächste Welle verderben würde.",
        "Die eigenen Schilder des Anwesens heben den Nährwert jeder Sorte hervor: Amerikanischer Austernpilz, Rosa Austernpilz und Abalonepilz werden jeweils als reich an Protein, Vitaminen und Antioxidantien beschrieben, mit Vorteilen für die Immunfunktion, Herz- und Verdauungsgesundheit, die Verringerung von Entzündungen und die Senkung des Cholesterinspiegels.",
      ],
      duration: "5 Minuten",
    },
  },
  es: {
    plucking: {
      name: "Recolección",
      heroTagline: "Visitantes recolectando té a mano en el propio jardín de la finca.",
      sectionHeadings: ["Recolección"],
      sectionBodies: ["Cada hoja comienza en el jardín de té, donde los recolectores recogen a mano cada brote hasta lo que el personal llama 'deka hamara', dos hojas y media, a menudo tres y media, en lugar de la estricta regla de dos hojas y un brote. Este estándar de recolección fina es lo que le da al té de Ceilán su carácter delicado. Las hojas más gruesas se dejan en el arbusto. El número exacto de hojas recolectadas difiere entre el té negro y el té verde. Solo se utiliza el crecimiento más joven. La recolección manual protege el arbusto y selecciona las hojas con mayor concentración de compuestos de sabor, algo que las máquinas no pueden replicar a este nivel de calidad."],
      duration: "Las hojas se recolectan a diario, durante todo el año, y se llevan rápidamente a la fábrica en cuestión de horas para mantenerse frescas.",
    },
    withering: {
      name: "Marchitado",
      sectionHeadings: ["Carga de los Canales", "El Ciclo de 12 Horas", "Pérdida de Humedad", "Por Qué el Marchitado es Importante"],
      sectionBodies: [
        "La hoja recién llegada del campo se pesa primero para registrar la cosecha del día. Luego se extiende en capas finas sobre largos canales de 85 pies de largo y 6 pies de ancho. Cada canal está equipado con un ventilador de 46 pulgadas que gira a 960 RPM para forzar el paso del aire y eliminar gradualmente la humedad, lo que la finca llama el proceso de marchitado 'moderno'. Con una carga de aproximadamente 2,5 kg por pie cuadrado, un canal contiene alrededor de 1.250 kg de hoja verde.",
        "La hoja permanece en el canal durante 12 horas y se voltea a mano cada 4 horas. Dentro de ese ciclo recibe calor desde abajo durante 3 a 4 horas, y se afloja una última vez antes de descargarse a primera hora de la mañana. La hoja marchitada se pesa de nuevo antes de pasar al enrollado.",
        "Por cada 100 kg de hoja verde se eliminan cerca de 43 kg de agua, una cifra comprobada probando 2,5 kg de hoja en una caja de un pie cuadrado. La hoja queda así con una humedad de entre el 57% y el 58%, volviéndose flexible y maleable, lista para el enrollado sin quebrarse.",
        "El marchitado uniforma la humedad en toda la hoja y permite que las enzimas naturales comiencen los cambios químicos que más tarde crearán el aroma y el color del té.",
      ],
      duration: "Esta etapa dura 12 horas completas, con la hoja volteada cada 4 horas.",
    },
    rolling: {
      name: "Enrollado",
      sectionHeadings: ["Retorcer y Romper la Hoja", "El Primer Enrollado", "El Segundo Enrollado", "Por Qué el Enrollado es Importante"],
      sectionBodies: [
        "Las hojas marchitas pasan por máquinas enrolladoras que retuercen y rompen las paredes celulares de la hoja, liberando los jugos y aceites encerrados en su interior y reduciéndola a pequeñas partículas. Aquí es donde se forman la forma de la hoja y la fuerza del té.",
        "Dos rodillos de carga reciben cada uno 280 kg de hoja marchita. El primer enrollado dura 20 minutos a 30-32 RPM. Las 'doolies' resultantes (partículas de hoja enrollada) pasan por una cinta transportadora hasta un separador equipado con malla metálica, que deja caer las partículas más pequeñas como 'primer dool', enviado a fermentación.",
        "La hoja que no pasa sube por la cinta hasta dos rodillos secundarios, con la carga reducida entre un 12% y un 14% respecto a los 280 kg originales. Allí se realiza un segundo enrollado de otros 20 minutos a 32 RPM, tras el cual el 'segundo dool' va directo a fermentación sin cribar.",
        "Al romper las paredes celulares, las enzimas quedan expuestas al oxígeno, iniciando la oxidación. La intensidad y duración del enrollado determinan la fuerza y el aspecto final del té. La primera de varias pasadas, un suave enrollado de 'preacondicionamiento', busca cubrir las partículas retorcidas con el propio jugo de la hoja antes de un enrollado más firme.",
      ],
      duration: "Dos enrollados de 20 minutos cada uno (40 minutos en total): el primero a 30-32 RPM, el segundo a 32 RPM.",
    },
    fermentation: {
      name: "Fermentación (Oxidación)",
      sectionHeadings: ["Oxidación de la Hoja", "Manteniendo la Sala Limpia", "De Verde a Cobrizo", "Un Momento Preciso", "Té Negro, Verde, Blanco y Oolong"],
      sectionBodies: [
        "La hoja enrollada, tanto el primer como el segundo dool, se extiende en una sala fresca y húmeda, mantenida a unos 25-30°C, y se deja oxidar durante 2,5 horas. Un humidificador mantiene el aire lo bastante húmedo para que ocurra la reacción.",
        "La sala debe permanecer totalmente limpia, sin bacterias, agua estancada ni hoja vieja, ya que las bacterias detienen la actividad enzimática y arruinarían el color, la fuerza y la calidad del licor.",
        "En esas 2,5 horas, la hoja verde se va tornando de un color cobrizo a medida que desarrolla plenamente el color, cuerpo y aroma propios del té negro. Todo ello ocurre por oxidación natural, sin tintes ni aditivos.",
        "Este es el paso más importante para el sabor. El tiempo debe calcularse con precisión: muy poco y el té queda ligero, demasiado y se vuelve plano y sin vida.",
        "Esto es también lo que diferencia los tipos de té que se elaboran aquí. El té negro sigue marchitado, enrollado, fermentación y luego tostado. El té verde se salta la fermentación por completo, pasando solo por marchitado, enrollado y secado, y es más suave: se bebe sobre todo por su carácter más ligero y casi medicinal. El té blanco se salta tanto el marchitado como la fermentación, pasando directamente de la hoja fresca al vapor y al secado. Esta fábrica no produce té Oolong, que el guía describe como un tipo fermentado similar al té negro, elaborado mediante vaporizado y cepillado a mano repetidos en lugar de enrollado mecánico.",
      ],
      duration: "La fermentación dura 2,5 horas tanto para el primer como para el segundo dool, antes de que la hoja pase al secado.",
    },
    drying: {
      name: "Secado (Tostado)",
      sectionHeadings: ["Entrada al Secador", "Seis Secciones, 21 Minutos", "Encontrando el Equilibrio Correcto", "El Resultado", "Preservando la Frescura", "Una Cadena de Condiciones"],
      sectionBodies: [
        "Antes de entrar en el secador, la hoja fermentada se afloja. Luego pasa por secadoras de aire caliente, con calor generado por leña y aspirado por un ventilador principal, que mantienen una temperatura de entrada de entre 120 y 130 °C. Esto detiene la oxidación al instante y fija el carácter del té.",
        "En su interior, el secador está dividido en 6 secciones. La hoja cae de la bandeja superior a través de estas secciones hasta las bandejas inferiores, dando vueltas hacia adelante y hacia atrás a medida que avanza, y sale exactamente a los 21 minutos. En ese momento, la temperatura de salida debería rondar los 80 °C (aproximadamente 140-150 °F).",
        "Es esa combinación, 120-130 °C de entrada, 80 °C de salida, 21 minutos, la que el secador está diseñado para mantener, y la que hace que la hoja se vuelva correctamente negra. Si la temperatura de entrada baja de 120 °C, la hoja sale poco seca y parduzca, incluso si la de salida llega a 100 °C al adelgazar la capa de hoja. Si la de entrada sube a 150 °C mientras la de salida cae a 75 °C, la hoja termina blanda y como estofada en lugar de bien seca.",
        "Con los ajustes correctos, lo que sale al otro extremo es la conocida hoja de té negra y crujiente. Los visitantes notan el calor de inmediato: es una de las zonas más calurosas de toda la planta.",
        "El tostado detiene los cambios químicos en el momento exacto y reduce la humedad de aproximadamente un 45-50% a un 2-3%, algo esencial para que el té se mantenga fresco durante el almacenamiento y el transporte.",
        "Sin embargo, el peso y la calidad finales del té no dependen solo del secador. Dependen de toda una cadena de condiciones: hoja verde de buena calidad, un marchitado correcto, un proceso de fabricación adecuado, una fermentación exitosa (el paso más crucial de todos) y, por último, un procesamiento correcto en el secador.",
      ],
      duration: "La hoja pasa por el secador en exactamente 21 minutos, siguiendo un ciclo de temperaturas de entrada y salida estrictamente controlado.",
    },
    sorting: {
      name: "Clasificación y Graduación",
      heroTagline: "Los propios carteles de grados de té de la finca, que muestran cómo se clasifica cada grado.",
      sectionHeadings: [
        "Clasificación y Graduación",
        "Clasificación por Posición en el Brote",
        "La Maquinaria de Clasificación",
        "Grado, Valor y Exportación",
        "Marcas de Mercado y Nombres de Grados",
        "Rendimiento y Tasa de Producción",
      ],
      sectionBodies: [
        "Tanto el té verde como el té negro comienzan exactamente con el mismo arbusto y la misma hoja. Lo que realmente los separa es la fermentación (oxidación), una etapa que atraviesa el té negro y que el té verde se salta. La producción de esta fábrica es en su mayoría té negro.",
        "Cuando la hoja seca pasa por la maquinaria de clasificación, se separa en un solo paso según de qué parte del brote original proviene: la punta tierna y fácil de romper y las hojas más altas, solo alrededor del 2% de cada brote, se convierten en FBOPF Extra Special, el grado más fino y caro. La hoja de más abajo se convierte en grados fuertes como BOP y Pekoe. La hoja más madura y más baja se convierte en Dust, y los tallos y restos inservibles se descartan como Refuse.",
        "Esa maquinaria de clasificación incluye un separador de color con un sistema de cámara capaz de distinguir partículas como hoja y flor, filtrando todo lo que no corresponde. Como la producción de Sri Lanka se centra en el té negro, este paso es lo que elimina las partículas marrones que no se fermentaron del todo y los fragmentos de tallo restantes. Tamices de distintos tamaños de malla, medidos por el número de agujeros cuadrados por pulgada, desde 3 agujeros por pulgada en el extremo más grueso hasta 60 en el más fino, separan aún más la hoja en unos 21 grados distintos por tamaño de partícula en varias pasadas. Un separador electrostático da una carga estática en rodillos a los fragmentos de tallo marrón restantes para poder apartarlos, y máquinas dedicadas retiran por completo el té de desecho del lote. Nada de este color o carácter proviene de tintes o aditivos, solo del procesamiento natural.",
        "El valor depende de la posición en el brote, no solo del tamaño de la hoja. Cuanto más alta y tierna es la hoja, mayor es su grado y precio. El grado Dust, no la hoja de primera calidad, es lo que suele terminar en las bolsitas de té aromatizadas. Los grados más finos, como el FBOPF Extra Special, rara vez se venden localmente debido a su alto valor en los mercados de exportación.",
        "Además de la posición en el brote y el tamaño de malla, el té clasificado también se divide en tres categorías de mercado: First Mark, Second Mark y Third Mark. Los grados principales producidos aquí incluyen OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1 y FF Special, mientras que el té de menor valor entra en categorías como 1A, BM, BP, FNGS y BT.",
        "En promedio, 100 kg de hoja verde producen unos 21,5 kg de té negro terminado y empacado, un rendimiento de aproximadamente el 21,5%, y el resto se pierde por evaporación de humedad y por el desecho eliminado durante la clasificación. Las pautas estándar de prueba del Tea Board sitúan esto en unos 4,65 kg de hoja verde necesarios por cada kg de té elaborado. La fábrica busca que al menos el 65% de la producción sea de los grados principales, mantener el té de grado inferior en un máximo del 20%, y que el resto quede dentro de Second Mark y categorías similares.",
      ],
      duration: "La clasificación se realiza de forma continua con maquinaria y tarda entre 30 y 45 minutos por lote.",
    },
    packing: {
      name: "Empaquetado",
      heroTagline: "Visitantes en la propia zona de envasado de la finca.",
      sectionHeadings: ["Pesaje, Cata y Sellado", "Los Grados en la Zona de Empaquetado", "Peso de las Bolsas por Grado", "De la Fábrica a la Subasta", "Por Qué el Sellado Hermético es Importante", "Ajustando los Grados a los Mercados"],
      sectionBodies: [
        "El té clasificado se pesa, se cata para comprobar su calidad, y se sella en envases a prueba de humedad forrados con papel de aluminio, impresos con el nombre y el logotipo de la fábrica, su número de registro, el Símbolo del Té de Ceilán y el certificado de seguridad alimentaria.",
        "En la zona de empaquetado hay varios grados terminados uno junto a otro: Dust (destinado sobre todo a bolsitas de té), OP1, Pekoe, BOP (Broken Orange Pekoe) y OP (Orange Pekoe). El OP1 y el OP son especialmente populares en los mercados de habla árabe, y el Pekoe es bien conocido en Rusia e Irán. El grado más raro y valioso que se produce aquí es el SFOPE1, un grado 'Flowery Tippy' llamado así por los pálidos fragmentos plateados de punta que contiene, procedentes de la parte más alta del brote. Se aprecia más por su carácter delicado que por su fuerza.",
        "El peso de las bolsas también varía según el grado: una bolsa de tamaño fijo contiene mucho más de un grado fino y denso como el Dust (unos 58kg) que de un grado más voluminoso y con más hoja como el OPE (unos 30kg).",
        "En su mayoría, la fábrica entrega su té terminado a corredores de té de Colombo, entre ellos nombres como Forbes & Walker, Akbar Brothers y Finlays, que lo llevan a la Subasta de Té de Colombo, donde los compradores lo adquieren y a menudo lo exportan bajo su propia marca tras añadirle más valor. También se da la exportación directa bajo el propio nombre Athukorala, pero sobre todo para pedidos especiales ocasionales de compradores extranjeros.",
        "El empaquetado hermético protege el té de la humedad y los olores, preservando el sabor construido con cuidado en cada etapa anterior del proceso.",
        "Los distintos países quieren cosas distintas de su té. Algunos prefieren una taza fuerte y astringente, otros no, así que qué parte del brote da origen a un grado se ajusta efectivamente al paladar de cada mercado de exportación. Los mercados de habla árabe, por ejemplo, solicitan específicamente grados que no forman parte de los hábitos cotidianos de consumo en sus países. Vender sobre todo a través de corredores en lugar de exportar directamente significa que los compradores externos suelen encargarse del envío internacional posterior y de la marca.",
      ],
      duration: "El lote final se empaqueta y queda listo para su despacho el mismo día en que se clasifica.",
    },
    cinnamon: {
      name: "Plantación de Canela",
      heroTagline: "De un árbol perenne y aromático a los tés de canela propios de la fábrica.",
      sectionHeadings: ["Sobre el Árbol de Canela", "Características", "Pelado de la Canela: Herramientas y Proceso", "Beneficios", "Productos de Té de Canela"],
      sectionBodies: [
        "Cinnamomum verum, vendida como \"canela verdadera\" o canela de Ceilán, es un pequeño árbol de hoja perenne de la familia de las lauráceas, originario de Sri Lanka y el sur de la India. Lo que importa comercialmente es la corteza interna del árbol, que se pela, se seca y se enrolla en los familiares rollos de canela. Con un suelo bien drenado y lluvias tropicales constantes, el árbol también produce hojas y un aceite esencial muy valorado en la cocina y la medicina tradicional de todo el mundo.",
        "Un vistazo rápido al árbol:",
        "Los brotes cosechados se dejan reposar durante aproximadamente un día para que la corteza se afloje antes de comenzar el pelado. Es una habilidad transmitida a través de generaciones de peladores. Las herramientas utilizadas son sencillas pero esenciales:",
        "El valor de la canela va mucho más allá de la cocina:",
        "En lugar de vender toda su canela como especia cruda, la fábrica también la utiliza como ingrediente de valor añadido en su propia línea de té, incorporándola en dos mezclas premium de té de canela elaboradas con canela natural de Sri Lanka para una experiencia pura y aromática. De forma más amplia, la industria de la canela suele transformar también la corteza y las hojas en otros productos de valor añadido: aceite de corteza y de hoja para cocina, cosmética y aromaterapia, canela molida en polvo y oleorresina de grado alimentario.",
      ],
      itemHeadings: [
        [],
        ["Altura", "Hojas", "Flores", "Fruto", "Hábitat"],
        ["Kaththa (Cuchillo Grande)", "Gaana Kokaththa (Raspador)", "Thalana Kokaththa (Cuchillo de Pelar)", "Piththala Danda (Varilla de Latón)", "Kathura (Tijeras)", "Angili Kopuwa (Protector de Dedos)", "Varilla de Medición"],
        ["Usos Culinarios", "Propiedades Medicinales", "Importancia Ecológica"],
        ["Té de Canela", "Té de Canela Saborizado"],
      ],
      itemBodies: [
        [],
        [
          "Hasta 10 a 15 metros de altura.",
          "Hojas brillantes y ovaladas de 7 a 18 centímetros de largo, cada una marcada por tres venas prominentes que desprenden un aroma especiado al aplastarlas.",
          "Pequeñas flores de color blanco verdoso a amarillo, agrupadas en panículas sueltas y levemente fragantes.",
          "Una pequeña drupa de color púrpura oscuro a negro de aproximadamente un centímetro, con una sola semilla.",
          "Bosque tropical húmedo siempre verde, con condiciones cálidas y suelo arcilloso bien drenado.",
        ],
        [
          "Un cuchillo grande en forma de gancho utilizado para cortar los brotes cosechados a la medida y partir la corteza a lo largo antes de que comience el trabajo fino de pelado.",
          "Una herramienta en forma de gancho con mango corto que se pasa a lo largo del brote para raspar la fina y áspera corteza exterior antes de que comience el pelado real. 'Gaanawa' significa 'raspar' en cingalés.",
          "Una pequeña hoja curva utilizada para marcar la corteza interior aflojada a lo largo de su longitud y separarla del tallo leñoso en una sola tira. 'Thalanawa' significa 'pelar' en cingalés.",
          "Una varilla metálica lisa y redondeada que se introduce bajo la corteza marcada para separarla suavemente de la madera a lo largo de todo el brote sin desgarrarla.",
          "Se usan para recortar las tiras de corteza pelada a una longitud uniforme antes de enrollarlas y secarlas.",
          "Una funda protectora que se usa en los dedos para protegerlos de cortes al manejar las afiladas herramientas de pelado durante horas seguidas.",
          "Una varilla calibrada utilizada para medir y marcar longitudes uniformes mientras las tiras de corteza se cortan y preparan para enrollarlas.",
        ],
        [
          "Se usa en platos dulces y salados, bebidas y productos horneados. La canela de Ceilán tiene un dulzor más suave y delicado que las variedades de casia, de corteza más gruesa y fuerte, que se venden en muchos mercados.",
          "Posee propiedades antioxidantes, antiinflamatorias y antimicrobianas, usada tradicionalmente para ayudar a regular el azúcar en sangre, favorecer la digestión y apoyar la salud del corazón. Su aceite esencial tiene una larga historia en la medicina tradicional y la aromaterapia.",
          "Los árboles contribuyen a la biodiversidad de los bosques tropicales, proporcionan néctar a los polinizadores y sostienen sistemas agroforestales que permiten a los agricultores locales cultivarla junto a otros cultivos de forma sostenible.",
        ],
        [
          "La canela pura de Ceilán combinada con hojas de té selectas ofrece una bebida cálida y reconfortante con sutiles notas especiadas. Ideal para relajarse después de las comidas o para empezar la mañana con un toque refrescante.",
          "Una mezcla única infundida con aroma natural de canela y hierbas aromáticas, que revela una armonía de dulzor, especias y fragancia. Una de las mezclas insignia de la fábrica.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100% Natural | Sin Saborizantes Artificiales | Aroma Intenso", "Con Sabor Natural | Suave y Refrescante | Calidad Premium"],
      ],
    },
    "ginger-turmeric": {
      name: "Plantación de Jengibre",
      heroTagline: "De un rizoma tropical aromático a los tés de jengibre propios de la fábrica.",
      sectionHeadings: ["Sobre la Planta de Jengibre", "Características", "Beneficios", "Productos de Té de Jengibre"],
      sectionBodies: [
        "El jengibre (Zingiber officinale) es una hierba perenne de la familia de las Zingiberáceas. Se cultiva ampliamente en regiones tropicales y subtropicales, incluidas Sri Lanka e India. Lo más importante es el rizoma subterráneo, usado como especia y medicina durante siglos. El jengibre prospera en climas cálidos y húmedos con suelo rico y bien drenado. Desempeña además un papel central en la cocina tradicional y la medicina herbal de muchas culturas.",
        "Un vistazo rápido a la planta:",
        "El valor del jengibre va mucho más allá de la cocina:",
        "La fábrica produce dos mezclas de té de jengibre, elaboradas con jengibre de alta calidad de Sri Lanka para una experiencia naturalmente picante y refrescante.",
      ],
      itemHeadings: [
        [],
        ["Altura", "Hojas", "Flores", "Fruto", "Hábitat"],
        ["Usos Culinarios", "Propiedades Medicinales", "Importancia Ecológica"],
        ["Té de Jengibre", "Té de Jengibre Saborizado"],
      ],
      itemBodies: [
        [],
        [
          "Hasta 1 a 1,5 metros de altura.",
          "Hojas largas, estrechas y lanceoladas de 15 a 30 centímetros de largo, dispuestas alternadamente a lo largo del tallo.",
          "Pequeñas flores de color verde amarillento con labios morados, que nacen en brotes separados que emergen del rizoma.",
          "Rara vez se produce en cultivo. Una pequeña cápsula que contiene varias semillas.",
          "Climas cálidos y húmedos con sombra parcial y suelo fértil y bien drenado.",
        ],
        [
          "El jengibre fresco y seco son ingredientes esenciales en las cocinas de todo el mundo, usados en curris, sopas, dulces, bebidas y salsas por su sabor picante y especiado y su aroma.",
          "Contiene compuestos bioactivos como el gingerol con beneficios antiinflamatorios, antioxidantes y digestivos. Comúnmente usado para aliviar las náuseas, mejorar la digestión y reducir los síntomas del resfriado.",
          "El cultivo del jengibre sostiene sistemas agrícolas sostenibles, enriquece la biodiversidad del suelo y proporciona ingresos a los pequeños agricultores en regiones tropicales.",
        ],
        [
          "El té de Ceilán puro infundido con extracto natural de jengibre ofrece una bebida revitalizante y aromática. Perfecta para calmar la garganta y ayudar a la digestión.",
          "Una deliciosa fusión de sabores de jengibre y hierbas, que aporta calidez, frescura y equilibrio en cada sorbo. Una verdadera armonía de naturaleza y sabor.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100% Natural | Sin Saborizantes Artificiales | Aroma Intenso", "Con Sabor Natural | Suave y Refrescante | Calidad Premium"],
      ],
    },
    turmeric: {
      name: "Plantación de Cúrcuma",
      heroTagline: "De un rizoma dorado en la tierra a una especia, un tinte y un remedio tradicional.",
      sectionHeadings: ["Sobre la Planta de Cúrcuma", "Características", "Usos y Beneficios"],
      sectionBodies: [
        "La cúrcuma (Curcuma longa) es una hierba perenne de la familia del jengibre, las Zingiberaceae, originaria del sur de Asia. Se cultiva principalmente por sus rizomas, que se hierven, se secan y se muelen hasta obtener el polvo amarillo brillante conocido como cúrcuma. La planta prospera en climas cálidos y húmedos con suelo fértil y bien drenado, y se ha valorado durante siglos como especia, tinte natural y remedio tradicional.",
        "Un vistazo rápido a la planta:",
        "El valor de la planta de cúrcuma va mucho más allá del color de su rizoma:",
      ],
      itemHeadings: [
        [],
        ["Altura", "Hojas", "Flores", "Fruto", "Hábitat"],
        ["Usos Culinarios", "Propiedades Medicinales", "Importancia Ecológica"],
      ],
      itemBodies: [
        [],
        [
          "Hasta 1 metro de altura.",
          "Hojas grandes, de un verde brillante, oblongas, con tallos largos que emergen de la base del rizoma.",
          "Flores de amarillo pálido a blanco, dispuestas en espigas cónicas densas rodeadas de brácteas verdes.",
          "Una pequeña cápsula seca con numerosas semillas. Rara vez se ve en las plantas cultivadas.",
          "Regiones tropicales y subtropicales con lluvias moderadas y sombra parcial.",
        ],
        [
          "Ampliamente usada como especia en curris, sopas, platos de arroz y salsas, la cúrcuma aporta un sabor cálido y terroso y un color dorado a los alimentos, y también se usa en bebidas como la leche de cúrcuma y el té de cúrcuma.",
          "La cúrcuma contiene curcumina, un compuesto natural con fuertes propiedades antioxidantes y antiinflamatorias, usado tradicionalmente para favorecer la salud articular, ayudar a la digestión, reforzar la inmunidad y promover el bienestar de la piel.",
          "El cultivo de la cúrcuma favorece la agricultura sostenible. Su follaje denso ayuda a reducir la erosión del suelo, y la planta suele cultivarse junto a otras para mejorar la salud del suelo y la biodiversidad.",
        ],
      ],
      duration: "5-10 minutos",
    },
    bee: {
      name: "Abejas Melíferas",
      heroTagline: "La incansable polinizadora de la naturaleza, trabajando por toda la finca.",
      sectionHeadings: ["Sobre la Abeja Melífera", "Características", "Hábitat y Comportamiento"],
      sectionBodies: [
        "La abeja melífera (Apis mellifera) es una de las polinizadoras más importantes del mundo, admirada por su notable trabajo en equipo, producción de miel y su papel esencial en los ecosistemas de todas partes. Un pequeño insecto rayado con dos pares de alas, un aguijón y un excelente sentido del olfato, se ha adaptado a vivir en colonias altamente organizadas presentes en casi todos los continentes.",
        "Un vistazo rápido a lo que hace especial a una abeja melífera:",
        "Dónde viven las abejas y por qué son importantes:",
      ],
      itemHeadings: [
        [],
        ["Nombre Común", "Velocidad", "Frecuencia Cardíaca", "Alas", "Memoria", "Características Principales"],
        ["Hábitat Natural", "Dieta y Comportamiento", "Estado de Conservación"],
      ],
      itemBodies: [
        [],
        [
          "Conocida simplemente como abeja melífera.",
          "Puede volar a velocidades de hasta 24 km/h (15 mph).",
          "Un metabolismo muy elevado impulsa una frecuencia cardíaca de alrededor de 150 a 200 latidos por minuto.",
          "Dos pares de alas transparentes baten hasta 230 veces por segundo.",
          "Una excelente memoria ayuda a las abejas a reconocer flores, ubicaciones de colmenas y olores.",
          "Un cuerpo pequeño con rayas amarillas y negras, dos pares de alas, un aguijón, ojos compuestos y un fuerte sentido del olfato.",
        ],
        [
          "Se encuentran en todo el mundo en praderas, jardines, bosques, huertos y granjas, construyendo colmenas en huecos de árboles, estructuras artificiales o cavidades subterráneas según la especie.",
          "Las abejas se alimentan principalmente de néctar para obtener energía y de polen para obtener proteínas. Son insectos altamente sociales, que viven en colonias con una reina, obreras y zánganos, y desempeñan un papel crucial en la polinización.",
          "Muchas poblaciones de abejas están disminuyendo debido al uso de pesticidas, la pérdida de hábitat, enfermedades y el cambio climático, por lo que los esfuerzos de conservación ahora se centran en la agricultura sostenible, la reducción del uso de pesticidas y la protección de los hábitats naturales.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "Tés Artesanales de Alta Gama",
      heroTagline: "El propio cartel de Grados de Té Artesanal de la finca.",
      sectionHeadings: [
        "Tés Artesanales de Alta Gama",
        "Golden Tip y Silver Tip",
        "White Tea y Purple Tea",
        "Pink Tea y Vita Glow",
        "Mezclas y Rareza",
        "Flower Chakra y Tea Coin",
      ],
      sectionBodies: [
        "Además del té negro estándar, la finca también produce tés artesanales raros, elaborados a mano. La mayoría se terminan a mano en la Fábrica de Té Hecho a Mano, separada de la línea principal de té negro. Por eso estos grados también se llaman 'tés artesanales': se acercan más a un oficio que a la producción en masa. Muchos de ellos provienen de un brote de color púrpura distintivo, el TRI 2043, un clon del Tea Research Institute. Su color proviene de la antocianina. Es una variedad de bajo rendimiento, por lo que no todas las fincas de Sri Lanka la cultivan.",
        "El Golden Tip se elabora con el brote ya completamente maduro de ese arbusto, mientras que el Silver Tip usa el brote más pálido y aún inmaduro del mismo arbusto. Sus finos pelillos plateados le dan al grado su nombre y un ligero brillo. Solo se pesa el brote, se marchita unas horas y se seca. Es un proceso más simple que el de los grados totalmente fermentados, y da como resultado una taza sutilmente dulce, floral y de textura aterciopelada.",
        "El White Tea toma dos hojas y media del brote y se salta el marchitado por completo. Se cuece al vapor y se seca en lugar de fermentarse y enrollarse como el té negro. El resultado es un sabor muy ligeramente procesado y naturalmente dulce, con un licor pálido, una textura aterciopelada, un aroma floral y una riqueza natural en antioxidantes. El Purple Tea usa la misma cosecha pero, a diferencia del White Tea, pasa por todo el proceso del té negro: marchitado, enrollado y fermentación. Esto da un sabor más cercano al oolong: más ligero que el té negro pero menos vegetal que el té verde, relativamente bajo en cafeína y naturalmente rico en antioxidantes.",
        "El Pink Tea comienza prácticamente incoloro como el White Tea, y solo se vuelve rosado tras añadir un par de gotas de lima. El cítrico desencadena un cambio de color en el mismo pigmento de antocianina que le da su tono al brote. También combina bien con un par de gotas de miel, se recomienda servido como té helado, y también es naturalmente rico en antioxidantes. El Vita Glow, en cambio, se elabora con el brote del arbusto verde ordinario en lugar del púrpura.",
        "La finca también crea mezclas de valor añadido, como té infusionado con flores de loto, además del Blooming Tea atado a mano a partir de los mismos brotes. Estos grados artesanales se recolectan y procesan en cantidades mucho menores que el té negro estándar, lo que los hace más raros y apreciados. Pregunte en el mostrador de degustación para probarlos. Para la mayoría de estos grados se puede usar tanto el brote de tono morado como el brote verde normal, aunque la finca suele usar el morado.",
        "Los artículos que más trabajo requieren aquí son dos especialidades de lote pequeño: el Flower Chakra, un anillo de té negro enrollado a mano que usa unos dos brotes cada uno, y el Tea Coin. Una sola persona puede enrollar a mano solo unos 25 gramos de cualquiera de los dos al día, por lo que son tan caros, y se compran sobre todo como recuerdo por parte de entusiastas del té adinerados, más que para el consumo diario. La mayor parte de la producción hecha a mano, incluido el Purple Tea, se elabora por encargo en lotes pequeños en lugar de producirse continuamente en grandes cantidades.",
      ],
      duration: "5 minutos",
    },
    "pahatharata-manufacturing": {
      name: "Fabricación de Té (Sur)",
      heroTagline: "Visitantes recorriendo la propia planta de la fábrica de la finca.",
      sectionHeadings: ["Procesamiento en Tierras Bajas frente a Tierras Altas", "CTC: Crush-Tear-Curl"],
      sectionBodies: [
        "Las fincas de tierras bajas ('Pahatharata') como esta procesan el té de forma diferente a las fincas de tierras altas más hacia el interior. El propio proceso de fabricación de la finca, cubierto etapa por etapa anteriormente en este recorrido, lo confirma: aquí el enrollado reduce la hoja a partículas pequeñas y densas en lugar de enrollarla en hoja entera al estilo ortodoxo. Ese es el sello distintivo del procesamiento CTC (Crush-Tear-Curl). Esta parada es un resumen rápido de lo que ese enfoque de tierras bajas significa para la recolección, el procesamiento y la clasificación.",
        "El CTC (Crush-Tear-Curl, o triturar-desgarrar-enrollar) procesa mecánicamente la hoja en gránulos pequeños y densos, produciendo el carácter fuerte y vivo por el que se conoce el té ceilanés de tierras bajas. Son las mismas partículas de hoja vistas antes en las paradas de enrollado y clasificación de este recorrido.",
      ],
      duration: "10-15 minutos",
    },
    "organic-cultivation": {
      name: "Cultivo de Té Orgánico",
      heroTagline: "Una mirada más de cerca a los propios arbustos de té TRI 2043 cultivados orgánicamente por la finca.",
      sectionHeadings: ["TRI 2043: Cultivada Orgánicamente en la Finca"],
      sectionBodies: ["La variedad de té que se cultiva de forma orgánica en esta finca es la TRI 2043, una variedad de tipo chino criada por el Tea Research Institute, conocida por su brote de color púrpura, coloreado por el pigmento antocianina en lugar del verde habitual. Los arbustos maduros de TRI 2043 aquí, cultivados sin pesticidas ni fertilizantes sintéticos, ya suministran grados especiales como Golden Tip, Silver Tip, White Tea, Purple Tea y Pink Tea. Eso es distinto de los esquejes más jóvenes de TRI 2043 en el Vivero de Té, que todavía se están probando y aún no han sido autorizados para plantarse a gran escala. La TRI 2043 tiene un rendimiento naturalmente bajo, por lo que los grados especiales elaborados a partir de ella siguen siendo tan limitados. La certificación orgánica generalmente requiere varios años de cultivo libre de químicos antes de que una parcela pueda certificarse, con rendimientos menores que en terrenos de manejo convencional durante todo ese tiempo."],
      duration: "5-10 minutos",
    },
    "clonal-tea": {
      name: "Té Clonal",
      heroTagline: "Algunas de las propias plantas de prueba de variedades clonales, señalizadas por la finca.",
      sectionHeadings: ["Té Clonal", "Por Qué el Té Clonal Cuesta Más", "Cultivares de Té", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["Algunos de los tés más codiciados provienen de plantas clonales: esquejes propagados de un único arbusto madre excepcional en lugar de crecer a partir de semilla. Esta parada explica cómo se propaga el té clonal y por qué puede alcanzar un precio elevado. El Instituto de Investigación del Té (TRI) desarrolla variedades clonales para distintas necesidades. Algunas para la tolerancia a la sequía o a la lluvia y un mayor rendimiento, otras por los característicos brotes jóvenes de punta roja o verde, apreciados en los tés artesanales elaborados a mano. Las variedades de alto rendimiento y ampliamente plantadas, como TRI 2023, TRI 2025 y TRI 2026, son comunes tanto en las plantaciones como en los huertos domésticos, mientras que las variedades especiales más raras se cultivan sobre todo en grandes plantaciones para té artesanal en lugar de para el cultivo cotidiano. Aunque parezcan años, estos números TRI son simplemente identificadores asignados, no el año en que se lanzó cada variedad.", "La propagación clonal conserva las características exactas de una planta destacada. Los mejores tés clonales suelen producirse en cantidades muy limitadas. Los brotes de las variedades especiales de punta roja o verde se recogen a mano para grados raros como los Golden Tips y los Silver Tips, y las plantaciones suelen pagar unas 100 rupias más por kilogramo que por las hojas recogidas normalmente.", "La finca prefiere clones de alto rendimiento y resistentes a plagas desarrollados por el Instituto de Investigación del Té (TRI), incluidas variedades de la serie TRI 2000 y T65, por su desempeño fiable en el suelo y el clima locales. TRI 4049 es un cultivar de té de alto rendimiento desarrollado por el Instituto de Investigación del Té de Sri Lanka, ideal para elevaciones medias y bajas. Es una variedad de Camellia sinensis propagada vegetativamente, conocida por su crecimiento vigoroso, hojas de un verde intenso y resistencia a enfermedades comunes. TRI 4049 produce licores brillantes y aromáticos, adecuados tanto para té CTC como ortodoxo, lo que lo convierte en una opción popular para la replantación y el cultivo comercial.", "Unas filas más allá, esta planta señalizada es TRI 3069, otro cultivar registrado por el Instituto de Investigación del Té, sembrado junto a TRI 4049 para que el vivero pueda comparar cómo se comporta cada uno en este suelo en particular antes de plantarlos a gran escala.", "TRI 3055 se encuentra en las mismas filas de ensayo. Cada parcela de cultivar aquí está etiquetada y monitoreada individualmente, que es como la fábrica reúne sus propias pruebas sobre qué variedades realmente vale la pena expandir, en lugar de guiarse solo por la reputación.", "TRI 4053 completa las parcelas de ensayo de cultivares que se ven aquí. Mantener varias variedades registradas creciendo una junto a otra, cada una claramente etiquetada, es una práctica habitual en la finca antes de destinar un cultivar a un campo completo.", "TRI 2022 está plantado en la misma sección de ensayo de cultivares, con su señal etiquetada y monitoreada igual que sus vecinos. Cultivar varias variedades registradas una junto a otra en el mismo terreno es cómo el vivero construye pruebas reales de cuáles rinden mejor aquí.", "TRI 2043 se encuentra un poco más adelante en la fila. Como las demás plantas numeradas de esta parcela de ensayo, se está cultivando y monitoreando antes de tomar cualquier decisión sobre plantarla a gran escala.", "TRI 4006 es una entrada más en el mismo ensayo de cultivares. El vivero mantiene cada variedad en su propio lugar claramente marcado, lo que facilita seguir y comparar su crecimiento con el tiempo.", "TRI 3025 marca el borde de la parcela de ensayo, junto a un cartel bilingüe de 'Cultivares de Té' y una placa de plantación con fecha. Juntas, las plantas etiquetadas aquí forman el registro real del vivero sobre qué cultivares vale la pena expandir."],
      duration: "5-10 minutos",
    },
    "shade-management": {
      name: "Gestión de Árboles de Sombra",
      heroTagline: "Dos de los propios árboles de sombra de la finca, etiquetados, creciendo entre los mismos arbustos de té.",
      sectionHeadings: ["Gestión de Árboles de Sombra"],
      sectionBodies: ["Las plantas de té necesitan luz solar equilibrada: demasiado intensa y las hojas se queman, demasiado escasa y no crecen. Por eso la finca gestiona esto con dos capas de árboles de sombra plantados entre los arbustos. El árbol de sombra bajo, conocido localmente como Makulatha (Ladappa, Vatamara), se planta más cerca de los arbustos de té para moderar la temperatura del suelo, retener la humedad y actuar como cortavientos natural. Los árboles de sombra altos, como el Albizia, son árboles imponentes de copa ancha que filtran la luz solar directa e intensa en grandes secciones de la finca, a la vez que enriquecen el suelo con materia orgánica caída. Los gestores de la finca podan regularmente ambas capas para ajustar las condiciones de sombra según la temporada y la altitud, registrando los nombres botánicos y las características de cada especie de sombra junto con las variedades de té para proteger la biodiversidad y la salud del cultivo."],
      duration: "5 minutos",
    },
    "unique-fruits": {
      name: "Frutas Únicas de Sri Lanka",
      heroTagline: "De los propios huertos de la isla a una mirada más de cerca a algunos de sus cultivos más llamativos.",
      sectionHeadings: ["Frutas de Sri Lanka","Descubre las Frutas"],
      sectionBodies: [
        "El clima de Sri Lanka favorece una amplia variedad de frutas poco comunes en otros lugares, muchas de ellas cultivadas justo junto al té y otros cultivos de la finca. Elige una fruta a continuación para ver más de cerca una de las que se cultivan aquí.",
        "Selecciona una fruta para ver todos sus detalles:",
      ],
      fruitNames: ["Fruta del Dragón","Piña","Aceituna de Ceilán (Weralu)","Papaya","Guayaba","Carambola","Rambután"],
      fruitSectionHeadings: [
        ["Sobre la Planta de la Fruta del Dragón","Características","Usos y Beneficios"],
        ["Sobre la Planta de Piña","Características","Usos y Beneficios","Productos de Té de Piña"],
        ["Sobre el Árbol de Aceituna de Ceilán","Características","Usos y Beneficios"],
        ["Sobre el Árbol de Papaya","Características","Usos y Beneficios"],
        ["Sobre el Árbol de Guayaba","Características","Usos y Beneficios"],
        ["Sobre el Árbol de Carambola","Características","Usos y Beneficios"],
        ["Sobre el Árbol de Rambután","Características","Usos y Beneficios"],
      ],
      fruitSectionBodies: [
        [
          "Hylocereus undatus, la planta de la fruta del dragón, también conocida como pitaya o pera fresa, es un cactus trepador originario de Centroamérica y Sudamérica, hoy cultivado en climas cálidos de todo el mundo, incluida esta finca. Guiada sobre un poste de soporte, sus tallos verdes, carnosos, espinosos y de sección triangular pueden alcanzar los 5 a 10 metros. Sus grandes flores blancas se abren solo de noche y vuelven a cerrarse por la mañana, lo que le ha valido el apodo de 'Reina de la Noche'.",
          "Una mirada rápida a la planta en sí:",
          "El valor de la fruta del dragón va mucho más allá de su llamativo aspecto:",
        ],
        [
          "Ananas comosus, la piña, es una planta frutal tropical de la familia Bromeliaceae, originaria de Sudamérica y hoy ampliamente cultivada en regiones tropicales y subtropicales de todo el mundo, incluida esta finca. La planta forma una roseta de hojas espinosas en forma de espada alrededor de un tallo central, que produce el fruto característico. Prospera en climas cálidos y húmedos con suelo bien drenado y es apreciada por su sabor dulce y ácido.",
          "Una mirada rápida a la planta en sí:",
          "El valor de la piña va mucho más allá de su pulpa dulce:",
          "La finca también utiliza la piña como ingrediente de valor añadido en su propia gama de té, mezclándola en un té saborizado premium elaborado con esencia natural de piña y finas hojas de té de Ceilán.",
        ],
        [
          "Elaeocarpus serratus, la aceituna de Ceilán, conocida localmente como Weralu, es un árbol de hoja perenne de tamaño mediano a grande de la familia Elaeocarpaceae, originario del subcontinente indio y el sudeste asiático, incluida esta finca. Es conocido por su fruto liso de color verde oliva y sus pequeñas flores blancas en forma de campana, prospera en climas tropicales y es una vista común en los jardines domésticos de Sri Lanka y en las selvas tropicales de tierras bajas.",
          "Una mirada rápida al árbol en sí:",
          "El valor de la aceituna de Ceilán va mucho más allá de su fruto ácido:",
        ],
        [
          "Carica papaya, el árbol de papaya, es un árbol pequeño, poco ramificado, de la familia Caricaceae, originario de las Américas pero hoy cultivado en todo el mundo tropical, incluida esta finca. Es famoso por su fruto dulce, parecido al melón, y por la enzima papaína, que ayuda a la digestión. Las papayas crecen rápidamente y dan fruto todo el año en climas adecuados.",
          "Una mirada rápida al árbol en sí:",
          "El valor de la papaya va mucho más allá de su pulpa dulce:",
        ],
        [
          "Psidium guajava, el árbol de guayaba, es un pequeño arbusto o árbol tropical de hoja perenne de la familia Myrtaceae, originario de las Américas pero hoy cultivado en regiones tropicales y subtropicales de todo el mundo, incluida esta finca. Conocido por su madera dura y su corteza que se desprende, produce un fruto que es una fuente poderosa de nutrientes, particularmente vitamina C, y hojas que se han usado en la medicina tradicional durante siglos.",
          "Una mirada rápida al árbol en sí:",
          "El valor de la guayaba va mucho más allá de su fruto aromático:",
        ],
        [
          "Averrhoa carambola, la carambola, también conocida como fruta estrella, es un árbol originario del sudeste asiático tropical, cultivado ahora también aquí en la finca. Recibe su nombre por sus distintivas crestas, que forman una estrella perfecta cuando la fruta se corta transversalmente. Toda la fruta es comestible, incluida la piel, y ofrece una textura crujiente con un sabor que va de ácido a dulce.",
          "Una mirada rápida al árbol en sí:",
          "El valor de la carambola va mucho más allá de su forma distintiva:",
        ],
        [
          "Nephelium lappaceum, el rambután, es un árbol tropical de tamaño mediano de la familia Sapindaceae, originario del sudeste asiático y cultivado ahora también aquí en la finca. Está estrechamente emparentado con varias otras frutas tropicales comestibles, como el lichi, el longan, el pulasán y el mamoncillo. Su nombre viene de la palabra malayo-indonesia 'rambut', que significa 'pelo', por las numerosas espinas parecidas a pelos que cubren la fruta. El árbol crece bien en climas cálidos y húmedos con lluvias bien distribuidas.",
          "Una mirada rápida al árbol en sí:",
          "El valor del rambután va mucho más allá de su llamativa piel peluda:",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["Hábito de Crecimiento","Tallos","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Propiedades Medicinales","Importancia Ecológica"],
        ],
        [
          [],
          ["Altura","Hojas","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Propiedades Medicinales","Importancia Ecológica"],
          ["Té Saborizado de Piña"],
        ],
        [
          [],
          ["Altura","Hojas","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Medicina y Cuidado del Cabello","Importancia Ecológica"],
        ],
        [
          [],
          ["Altura","Hojas","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Propiedades Medicinales","Importancia Ecológica"],
        ],
        [
          [],
          ["Altura","Hojas","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Propiedades Medicinales","Importancia Ecológica"],
        ],
        [
          [],
          ["Altura","Hojas","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Beneficios para la Salud","Importancia Ecológica"],
        ],
        [
          [],
          ["Altura","Hojas","Flores","Fruto","Hábitat"],
          ["Usos Culinarios","Propiedades Medicinales","Importancia Ecológica"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["Un cactus trepador o rastrero que puede alcanzar los 5 a 10 metros con soporte.","Tallos verdes, carnosos, de sección triangular, con pequeñas espinas a lo largo de los bordes.","Flores grandes, blancas, fragantes, que florecen de noche, de hasta 30 centímetros de largo.","Fruto ovalado o en forma de pera, con piel rosa o roja brillante y pulpa blanca o roja salpicada de diminutas semillas negras.","Climas tropicales y subtropicales. Prefiere suelo arenoso o arcilloso bien drenado y pleno sol."],
          ["Se come fresca, se añade a ensaladas de frutas, batidos y postres, o se procesa en jugos y mermeladas. Su sabor ligeramente dulce y su textura crujiente la convierten en un refrescante placer tropical.","Rica en antioxidantes, vitamina C y fibra, la fruta del dragón favorece la inmunidad, la digestión y la vitalidad de la piel. Sus semillas contienen ácidos grasos beneficiosos para el corazón.","Sus flores proporcionan néctar a polinizadores nocturnos como murciélagos y polillas, y su tolerancia a la sequía favorece la agricultura sostenible en regiones áridas."],
        ],
        [
          [],
          ["De hasta 1 a 1,5 metros de altura.","Hojas largas, en forma de espada, resistentes, con bordes espinosos, que forman una roseta densa.","Pequeñas flores moradas o rojizas dispuestas en un racimo espiral compacto que luego se fusionan para formar el fruto.","Un fruto compuesto formado por bayas fusionadas, de color amarillo dorado al madurar, coronado por un penacho de hojas espinosas.","Climas tropicales y subtropicales con pleno sol y suelo arenoso o arcilloso bien drenado."],
          ["Se come fresca, se exprime, o se usa en platos, postres y bebidas. También es común en mermeladas, caramelos, y como cobertura de pizza o ensalada.","Rica en vitamina C, manganeso, y la enzima bromelina, la piña favorece la digestión, refuerza la inmunidad, y ayuda a reducir la inflamación.","Su cultivo favorece la conservación del suelo y los sistemas agroforestales. El follaje denso de la planta ayuda a prevenir la erosión, y sus subproductos pueden usarse para alimento animal y compostaje.","Una infusión tropical que combina la dulzura de la piña madura con la suave riqueza del té negro de Ceilán, ofreciendo un equilibrio entre sabor afrutado y calidez del té. Delicioso caliente o helado."],
        ],
        [
          [],
          ["Normalmente de 15 a 20 metros de altura.","Hojas dentadas, verde oscuro, algunas de las cuales se vuelven rojo brillante antes de caer.","Pequeñas flores blancas en forma de campana que cuelgan en delicados racimos.","Fruto liso, ovalado, de color verde oliva, con sabor ácido o astringente y una semilla dura.","Selvas tropicales de tierras bajas, bosques de hoja perenne y jardines domésticos. Prefiere un suelo bien drenado."],
          ["Popular comerlo crudo, cocinado en curry, o encurtido para hacer el conocido 'Weralu Achcharu' de Sri Lanka. Rico en vitamina C y antioxidantes.","Las hojas de Weralu son un tratamiento natural tradicional para un cabello suave y brillante. Varias partes del árbol también se usan para la salud digestiva y propiedades antiinflamatorias.","El árbol favorece la biodiversidad local, proporcionando alimento a aves e insectos frugívoros, y es una parte vital de los ecosistemas de bosques tropicales."],
        ],
        [
          [],
          ["De 5 a 10 metros de altura.","Hojas grandes, profundamente lobuladas, dispuestas en espiral en la parte superior del tronco.","Flores carnosas, cerosas, ligeramente fragantes. Pueden ser masculinas, femeninas o hermafroditas.","Una baya grande con pulpa suave anaranjada o amarilla y una cavidad central llena de semillas negras.","Regiones tropicales y subtropicales. Requiere suelo bien drenado y pleno sol."],
          ["La papaya madura se come fresca o en ensaladas, y la papaya verde se cocina como verdura. Las semillas son comestibles con un sabor picante, y la enzima papaína se usa como ablandador de carne.","Rica en vitamina C y A, la papaína de la papaya ayuda a la digestión. Los extractos de hojas se usan en algunas culturas para tratar el dengue y afecciones de la piel.","El árbol proporciona un dosel de rápido crecimiento y una fuente de alimento para diversas aves, murciélagos frugívoros e insectos en los ecosistemas tropicales."],
        ],
        [
          [],
          ["Normalmente de 3 a 10 metros de altura.","Hojas opuestas, simples, de elípticas a ovadas, de 5 a 15 centímetros de largo con venas prominentes.","Flores blancas, solitarias o en racimos, con cuatro o cinco pétalos y numerosos estambres.","Una baya redonda o en forma de pera con piel comestible, pulpa blanca o rosada, y muchas semillas pequeñas.","Climas tropicales a subtropicales. Prospera en suelos bien drenados pero se adapta a diversas condiciones."],
          ["Se come fresca o se procesa en mermeladas, jaleas, jugos y pastas. El fruto es excepcionalmente rico en vitamina C y pectina.","Las hojas de guayaba se preparan como té para tratar la diarrea y problemas digestivos. La corteza y el fruto también tienen propiedades antimicrobianas y antioxidantes.","Los árboles de guayaba proporcionan alimento a diversas aves y mamíferos, que ayudan a dispersar las semillas, y son lo bastante resistentes como para servir de especie pionera en tierras degradadas."],
        ],
        [
          [],
          ["De 5 a 12 metros de altura.","Hojas compuestas, de 15 a 30 centímetros de largo, con folíolos sensibles.","Flores pequeñas, en forma de campana, de color rosa a lila, agrupadas en racimos.","Una drupa carnosa en forma de estrella, de 5 a 15 centímetros de largo, que se vuelve amarilla al madurar.","Regiones tropicales y subtropicales. Prospera en suelo bien drenado y pleno sol."],
          ["Se come comúnmente fresca, se usa en ensaladas de frutas, o como adorno. También se exprime, se convierte en mermeladas, o se cocina en platos asiáticos salados.","Rica en vitamina C, potasio, y antioxidantes. Favorece el sistema inmunológico y tiene propiedades antiinflamatorias.","El árbol proporciona alimento y hábitat a diversas aves tropicales e insectos beneficiosos, contribuyendo a la biodiversidad local."],
        ],
        [
          [],
          ["De 12 a 20 metros de altura.","Hojas perennes, alternas, de 10 a 30 centímetros de largo, con 3 a 11 folíolos.","Flores pequeñas, sin pétalos y en forma de disco, de 2,5 a 5 milímetros, agrupadas en panículas erectas en las puntas de las ramas.","Una drupa redonda u ovalada de una sola semilla, de 3 a 6 centímetros de largo. Su piel rojiza (rara vez naranja o amarilla) está cubierta de espinas blandas y carnosas.","Tierras bajas tropicales con alta humedad y lluvias abundantes. Prospera en suelos ricos, profundos y bien drenados."],
          ["La pulpa dulce y jugosa se come sobre todo fresca. También se usa en mermeladas y jaleas, o se envasa en almíbar. Las semillas son amargas, pero en algunas culturas a veces se tuestan y se comen.","Las hojas, la corteza y la piel del fruto se han usado en la medicina tradicional para tratar fiebres y diarrea, y para mantener la piel sana.","Los árboles de rambután favorecen la biodiversidad local, ya que dan alimento a diversas aves e insectos. También son importantes en los sistemas agroforestales del sudeste asiático."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["Saborizado Naturalmente | Suave y Refrescante | Calidad Premium"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15 minutos",
    },
    "tea-factory": {
      name: "La Fábrica de Té",
      heroTagline: "El propio edificio principal de la fábrica de la finca.",
      sectionHeadings: ["La Fábrica de Té"],
      sectionBodies: ["El edificio principal de la fábrica es donde la hoja recolectada se convierte en té terminado, desde el pesaje hasta el envasado. Esta parada ofrece una visión general de la planta de la fábrica en funcionamiento y el equipo utilizado en cada etapa: pesaje, marchitado, enrollado, fermentación (oxidación), secado, separación del té (clasificación) y envasado final, en ese orden. Una fábrica de té en funcionamiento ejecuta toda la secuencia de pesaje a envasado bajo un mismo techo, sincronizada de cerca con la cantidad de hoja recibida cada día. La hoja que llega se pesa a su llegada para registrar la cosecha del día antes de que comience el procesamiento. A los visitantes que recorren la planta de la fábrica se les pide que usen una redecilla para el cabello, una mascarilla y calzado protector, conforme a las normas de higiene de la instalación."],
      duration: "10-15 minutos",
    },
    "handmade-factory": {
      name: "Fábrica de Té Artesanal",
      heroTagline: "Un estante de bandejas de la propia Fábrica de Té Artesanal de la finca.",
      sectionHeadings: [
        "Fábrica de Té Artesanal",
        "Marchitado y Enrollado",
        "Té Verde, Secado y el Edificio",
        "Qué Distingue al Té Hecho a Mano",
      ],
      sectionBodies: [
        "Además de la producción mecanizada, parte del té se procesa por completo a mano en cada etapa, sin máquinas. La mayoría de los grados especiales artesanales de la finca, entre ellos el Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow, el Blooming Tea atado a mano y mezclas infusionadas con flores como el té de loto, se terminan aquí en lugar de en la fábrica principal de té negro. (El Vita Glow se hace con el brote del arbusto verde, a diferencia del brote púrpura del Golden y Silver Tip.)",
        "Aquí el marchitado ocurre de forma natural, en una pequeña artesa controlada con un higrómetro, sin los ventiladores de aire forzado de la fábrica principal, reduciendo la humedad a alrededor del 50% antes de enrollar. Luego la hoja se enrolla a mano sobre una bandeja, juzgando al tacto más que por el reloj. Para pedidos al por mayor más grandes, pequeños rodillos mecánicos cumplen la misma función, ya que el enrollado manual por sí solo no puede seguir el ritmo del volumen.",
        "Una máquina dedicada al té verde, que cuece al vapor y prensa la hoja, se encarga de ese grado por separado, aunque actualmente está fuera de servicio por una reparación menor. Tras el vapor, la hoja reposa afuera para perder la humedad superficial, luego se enrolla a mano para resaltar su color, fuerza, aroma y sabor, antes de un último paso por el secador. El tiempo de secado varía de un pequeño productor a otro. El pequeño horno del edificio también sirve como panadería para bocadillos a base de té, como galletas. El secado, que se hace justo después de enrollar, se realiza aquí en dos secadores independientes: uno tradicional a leña, otro eléctrico. Cada uno tiene capacidad para 34 bandejas, y ambos también se usan para otros productos de lotes pequeños, como cardamomo, clavo de olor y jengibre.",
        "Esta parada explica qué distingue al té hecho a mano de la producción en línea de fábrica. El enrollado y el procesamiento manuales producen lotes más pequeños con más variación entre hojas, a menudo apreciados por su carácter distintivo. Los tés hechos a mano se dividen en dos categorías amplias. La primera son los fermentados, al estilo del té negro (identificables por su color negro), que incluyen al Purple Tea pese a su inusual brote de origen. La segunda son los no fermentados como el White Tea, que se saltan la fermentación por completo y van directo al secado.",
      ],
      duration: "10 minutos",
    },
    "tea-center": {
      name: "Centro del Té",
      heroTagline: "Visitantes degustando té en el propio mostrador de cata de la finca.",
      sectionHeadings: [
        "Centro del Té",
        "Preparación y Cata",
        "Grados Cotidianos y Té de Supermercado",
        "Los Grados Más Finos y Mercados de Exportación",
        "Mezclas de Hierbas y Especias",
      ],
      sectionBodies: [
        "El recorrido termina en el centro de té, donde un panel de cata revisa cada lote, no solo aquí sino también antes, cada vez que el té sale de la fábrica principal hacia el mercado local o llega para el empaquetado, en busca de defectos como sobrefermentación, subfermentación o quemado. Descarta todo lo que no pasa la prueba antes de venderse, y anota incluso problemas menores para orientar la producción futura. Aquí se exhiben otras dos especialidades de lote pequeño de la fábrica artesanal, el Flower Chakra y el Tea Coin.",
        "Estos tés artesanales se pueden reinfusionar hasta tres veces usando agua calentada a unos 80°C en lugar de hirviendo. Cada infusión dura unos 2, 5 y 8 minutos respectivamente, con agua caliente fresca cada vez, a diferencia del té negro estándar, que se prepara una sola vez a punto de ebullición completo. La cata sigue un método parecido a la cata de vinos: primero se huele, luego se sorbe ruidosamente para llevar el té por las papilas gustativas en los laterales de la lengua con una bocanada de aire. El panel escupe en lugar de tragar mientras cata hasta 50 tés al día, aunque a los visitantes se les invita a beber de verdad lo que prueban. El té negro bien preparado necesita unos 2,5 a 3 minutos de infusión cubierta, no solo una inmersión rápida.",
        "El BOPF y el BOPF Special son los grados que la mayoría de los sri lankeses bebe a diario. El Dust y el Dust 1, los grados más bajos, nunca se envían a los mercados de exportación. Suelen terminar, con colorante añadido, en las bolsitas de té baratas de supermercado, por lo que el color aparece nada más sumergirlas, en vez de tras una infusión adecuada. Buena parte de lo que se vende en los supermercados también está mezclado con té más barato comprado en otro lugar, a diferencia de los tés de origen único y sin mezclar de la propia finca.",
        "Los grados más finos, FF Extra Special, FF Special, FBOP, provienen solo de cerca del 1% de la cosecha, la parte más inmadura del brote, y se venden por unos 25 dólares los 100g. Los grados más voluminosos, como OPA y OP, rondan en cambio los 5-6 dólares los 200g. Las partículas blancas de punta visibles en los mejores grados añaden dulzor extra y en su mayoría van a compradores europeos, mientras que los mercados árabes tienden a preferir una taza más fuerte.",
        "Además del té, la finca mezcla su propio té verde y negro (alrededor del 90%) con hierbas locales (alrededor del 10%): gotukola, heenbovitiya y moringa. También elabora tés especiados de Masala, Canela y Jengibre con sus propias especias. La receta del masala usa siete especias de Sri Lanka, entre ellas cardamomo, canela, jengibre y pimienta negra (el resto se mantiene en secreto). Para el té con leche se recomienda el masala o el BOP.",
      ],
      duration: "10-15 minutos",
    },
    "coconut-field": {
      name: "Campo de Cocoteros",
      heroTagline: "El «Árbol de la Vida», un gigante costero del que casi nada se desperdicia.",
      sectionHeadings: ["Sobre la Palma de Coco", "Características", "Usos y Beneficios", "Un Refrigerio de Coco"],
      sectionBodies: [
        "La palmera de coco (Cocos nucifera) es una palmera alta de la familia Arecaceae. Se cultiva ampliamente en regiones costeras tropicales de todo el mundo. Conocida como el «Árbol de la Vida», todas sus partes son útiles: desde su fruto nutritivo y su agua refrescante hasta su madera, hojas y fibra. El árbol prospera en suelos arenosos bien drenados y puede resistir una alta salinidad, lo que lo hace común a lo largo de las costas.",
        "Un vistazo rápido a la palmera:",
        "El valor de la palmera de coco va mucho más allá del propio fruto:",
        "Esta parada viene con una degustación práctica de lo que se acaba de describir. A los visitantes se les ofrece un coco rey (king coconut) fresco, abierto en el momento y bebido directamente con una pajita, todavía frío recién bajado del árbol.",
      ],
      itemHeadings: [
        [],
        ["Altura", "Hojas", "Flores", "Fruto", "Hábitat"],
        ["Usos Culinarios", "Propiedades Medicinales", "Importancia Ecológica"],
      ],
      itemBodies: [
        [],
        [
          "Hasta 30 metros de altura.",
          "Grandes frondas plumosas, de 4 a 6 metros de largo.",
          "Flores pequeñas y amarillentas dispuestas en inflorescencias ramificadas.",
          "Una drupa grande de una sola semilla (el coco) con una cáscara fibrosa y una cubierta dura que encierra la pulpa blanca y el agua de coco.",
          "Áreas costeras tropicales. Prospera en suelos arenosos y salinos con plena exposición al sol.",
        ],
        [
          "El agua de coco es una bebida refrescante, y la pulpa blanca (copra) se usa para cocinar, hornear y extraer aceite. La leche y la crema de coco son esenciales en las cocinas tropicales.",
          "El aceite de coco tiene propiedades antimicrobianas e hidratantes. El agua de coco hidrata y es rica en electrolitos, favoreciendo la salud renal y cardíaca.",
          "Las palmeras de coco ayudan a estabilizar los suelos costeros y a prevenir la erosión. Proporcionan sombra y hábitat a numerosos organismos costeros y sostienen los ecosistemas locales.",
        ],
      ],
      duration: "5-10 minutos",
    },
    introduction: {
      name: "Introducción al Té de Ceilán",
      heroTagline: "El Símbolo de Calidad del té de Ceilán, visto en un cartel de la finca.",
      sectionHeadings: [
        "Té de Ceilán: Símbolo de Calidad",
        "Del Café al Té",
        "El Nacimiento de una Industria",
        "Té de Ceilán de Tierras Bajas",
        "Una Bienvenida Tradicional",
      ],
      sectionBodies: [
        "Desde principios del siglo XIX, el nombre \"Ceilán\" ha sido sinónimo de té. La historia del té de Ceilán se remonta al dominio británico en Sri Lanka, hace más de doscientos años.",
        "La primera planta de té registrada en Sri Lanka llegó en 1824, cuando los británicos trajeron una planta de té desde China y la plantaron en el Jardín Botánico Real de Peradeniya para uso no comercial. En 1839 llegaron más cultivos de té desde Assam y Calcuta con fines experimentales. Sin embargo, el verdadero nacimiento de las plantaciones de té en Sri Lanka llegó con el declive de la única industria exitosa de la isla hasta entonces: la del café. En 1869, las florecientes plantaciones de café de Sri Lanka fueron golpeadas por una nueva enfermedad vegetal llamada roya del café, y la industria cafetalera fue arrasada por completo en menos de una década. Así comenzó el cultivo masivo de té en Sri Lanka.",
        "La historia del té de Ceilán comenzó en 1867, en un terreno de 19 acres en la finca Loolecondera, en Kandy. Lo plantó el escocés James Taylor, antiguo cultivador de café, como parte de un experimento de diversificación. Con los años, se convirtió en las siete regiones productoras de té de Sri Lanka: Kandy, Uva, Ruhuna (Sur), Udapussellawa, Nuwara Eliya, Dimbula y Sabaragamuwa.",
        "El té de tierras altas (por encima de aproximadamente 1.200 m, como en Nuwara Eliya y Uva) tiende a ser delicado y aromático. El té de tierras bajas (por debajo de unos 600 m, como el que se produce aquí) suele ser más fuerte y oscuro. Esta finca es una productora de tierras bajas, o 'Pahatharata', situada específicamente en la región productora de té de Ruhuna, una de las tres clasificaciones geográficas del té de Ceilán, junto con las tierras altas ('Udarata') y las tierras medias ('Medarata').",
        "Tradicionalmente se recibe a los visitantes con 'Ayubowan', un saludo cingalés que significa 'que vivas muchos años', a veces en persona por el propio presidente de la finca, Anura Athukorala.",
      ],
      duration: "5-10 minutos",
    },
    "jaggery-palm": {
      name: "Palma de Jaggery (Kithul)",
      heroTagline: "De una imponente palma de cola de pez a la melaza y el jaggery tradicionales de Sri Lanka.",
      sectionHeadings: ["Sobre la Palma Kithul", "Características", "Usos y Beneficios"],
      sectionBodies: [
        "La palma kithul (Caryota urens), o palma de cola de pez, es una palma alta y elegante que se encuentra en Sri Lanka, India y otros países tropicales de Asia, apreciada por su uso multipropósito. Su producto más destacado es la savia dulce extraída de sus tallos florales, que se hierve para producir la tradicional melaza y jaggery de kithul. El árbol también es conocido por su tronco fuerte y fibroso y sus hermosas hojas con forma de cola de pez.",
        "Un vistazo rápido a la palma:",
        "El valor de la palma kithul va mucho más allá de su melaza y jaggery:",
      ],
      itemHeadings: [
        [],
        ["Altura", "Hojas", "Flores", "Fruto", "Hábitat"],
        ["Usos Culinarios", "Propiedades Medicinales", "Importancia Ecológica"],
      ],
      itemBodies: [
        [],
        [
          "Entre 12 y 20 metros de altura.",
          "Hojas grandes y bipinnadas con foliolos con forma de cola de pez, de 3 a 5 metros de largo.",
          "Flores blanco cremoso que crecen en largos racimos colgantes desde la parte superior del tronco hacia abajo.",
          "Fruto pequeño y redondo con cristales irritantes en la superficie. No comestible.",
          "Selva tropical, valles húmedos y laderas de colinas sombreadas de Sri Lanka y el sur de la India.",
        ],
        [
          "La savia dulce se hierve para producir la melaza y el jaggery de kithul, edulcorantes tradicionales de Sri Lanka. La misma savia también puede fermentarse en toddy o destilarse en arrack, y la médula interior puede producir un almidón similar al sagú.",
          "La melaza de kithul se considera en la tradición de Sri Lanka un estimulante energético natural y se cree que tiene propiedades antioxidantes y antiinflamatorias. La savia se usa en la medicina tradicional para favorecer la digestión y reducir la fatiga.",
          "La palma kithul favorece la biodiversidad al proporcionar hábitat y sombra en los bosques tropicales. Sus raíces profundas ayudan a prevenir la erosión del suelo en regiones montañosas y húmedas y contribuyen a la estabilidad de las cuencas hidrográficas.",
        ],
      ],
      duration: "5-10 minutos",
    },
    pruning: {
      name: "Poda",
      heroTagline: "Los propios carteles de la finca que señalan sus dos etapas de poda.",
      sectionHeadings: ["Poda"],
      sectionBodies: ["Antes de la poda, la finca deja deliberadamente que el arbusto de té crezca durante un tiempo en lugar de cortarlo de inmediato. Así el nuevo crecimiento se desarrolla por completo y el arbusto acumula nutrientes. Solo una vez completada esa acumulación comienza la poda, que corta el arbusto hasta una altura aproximada de la rodilla. Los carteles del propio lugar marcan esto como dos etapas con nombre: el primer corte cruzado (Palamu Haras Kapuma) baja el arbusto a unas 9-12 pulgadas (22-30 cm), y el segundo corte cruzado (Dewana Haras Kapuma) lo deja crecer de nuevo hasta unas 16-18 pulgadas (40-45 cm). Dejar que el arbusto crezca primero, en lugar de podarlo según un calendario fijo sin importar su estado, le da a la planta tiempo para dirigir los nutrientes hacia arriba antes de ser cortada."],
      duration: "5 minutos",
    },
    polytunnel: {
      name: "Túnel de Cultivo e Invernadero",
      heroTagline: "El propio túnel de cultivo de la finca, ya con sus primeras hortalizas creciendo.",
      sectionHeadings: ["Sobre el Túnel de Cultivo y el Invernadero", "Riego", "Tiempos de Cosecha", "Cabezal de Control de Fertirriego", "Malu Miris (Pimiento)", "Amu Miris (Chile)", "Nai Miris", "Gedi Gowa (Repollo)", "Athu Gowa (Repollo Rojo)", "Bonchi (Judías Verdes)", "Raabu (Rábano)", "Zanahoria", "Puerro", "Pepino", "Plántula de Tomate"],
      sectionBodies: [
        "Junto a un invernadero ya existente, la finca está construyendo un túnel de cultivo para una variedad de verduras propias. Entre ellas hay chiles Scotch Bonnet y chiles verdes, pimiento, pepinillos, tomates, pimientos morrones, repollo, rábano, judías verdes, puerros, cebolletas y zanahorias. Una vez terminado, los huéspedes alojados en la villa o la cabaña podrán recoger ellos mismos, frescas, las verduras cultivadas aquí. La cubierta semitransparente de un túnel de cultivo funciona de forma parecida al cristal de un invernadero, reteniendo el calor y dejando pasar la luz mientras impide la entrada de las fuertes lluvias monzónicas y muchas plagas comunes. Estas condiciones permiten a la finca cultivar hortalizas que de otro modo no podría manejar de forma fiable a cielo abierto, y ampliar la temporada de cultivo más allá de lo que permiten los bancales al aire libre.",
        "Cada cultivo sigue su propia rutina de riego, alternando el riego por goteo a nivel de raíz con la nebulización aérea según la etapa de crecimiento. La nebulización ayuda sobre todo a la germinación temprana y al enfriamiento en cultivos como la zanahoria y el rábano, mientras que el goteo se convierte en el método principal una vez que comienza la fructificación en cultivos como el tomate. Los dos métodos cumplen propósitos distintos. La nebulización mantiene el aire y la superficie del suelo lo bastante húmedos para que las semillas jóvenes y los plantones arraiguen. El goteo lleva el agua directamente a la zona de las raíces una vez que las plantas son más grandes, usando menos agua en total y manteniendo las hojas secas para reducir el riesgo de enfermedades fúngicas.",
        "El tiempo hasta la primera cosecha varía mucho según el cultivo, desde apenas 25-35 días para el rábano hasta 90-120 días para el puerro, por lo que el túnel debería tener siempre algo listo para recoger en casi cualquier momento de la temporada. Cultivar una mezcla tan amplia de hortalizas de maduración rápida y lenta una junto a otra es en sí misma una decisión deliberada, ya que escalona las cosechas de forma natural en lugar de que todo esté listo o se acabe al mismo tiempo.",
        "Este cabezal de control alimenta las líneas de goteo que llegan a cada bolsa de cultivo. Incluye un filtro para retener sedimentos, un manómetro, válvulas de cierre para aislar tramos de tubería, y dos tanques de fertilizante equipados con un inyector venturi que dosifica fertilizante líquido directamente en el agua de riego a su paso, de modo que cada planta recibe agua y nutrientes en el mismo momento.",
        "Con sus hojas ovaladas brillantes y puntiagudas que crecen en pares opuestos, esta plántula es Malu Miris, una variedad de pimiento (Capsicum annuum). Se cultiva aquí en una bolsa de cultivo rellena de fibra de coco, con una línea de goteo ya instalada hasta su base.",
        "Esta plántula es Amu Miris, una variedad de chile (Capsicum annuum). En esta etapa temprana sus hojas son casi indistinguibles de las del pimiento, ya que ambos pertenecen a la misma especie cultivada para usos distintos.",
        "El nombre Nai Miris significa 'chile cobra' en cingalés. Es Capsicum chinense, una especie distinta y generalmente más picante que los otros pimientos de la finca, emparentada con variedades como el habanero y el Scotch Bonnet.",
        "Las hojas más redondeadas y de aspecto ligeramente ceroso de esta plántula pertenecen a Gedi Gowa, que significa literalmente 'repollo bola'. Es el repollo común que forma cabeza (Brassica oleracea var. capitata), plantado aquí mucho antes de que empiece a formarse su cabeza.",
        "Las hojas de tono rojo-violáceo de esta plántula pertenecen a Athu Gowa, que significa literalmente 'repollo de rama'. Es una variedad de repollo más suelta y sin cabeza (Brassica oleracea var. acephala), a diferencia del tipo que forma bola.",
        "Estas hojas anchas en forma de corazón pertenecen a Bonchi, judías verdes (Phaseolus vulgaris). Una vez que arranca es un cultivo trepador, con un hábito de crecimiento muy distinto al de las hortalizas bajas que la rodean.",
        "Esta pequeña plántula, todavía en fase de cotiledón, es Raabu, rábano (Raphanus sativus). Es uno de los cultivos más rápidos del túnel en llegar a la cosecha, listo para recoger en apenas 25-35 días.",
        "La zanahoria (Daucus carota subsp. sativus) se reconoce ya en esta etapa temprana por sus primeras hojas finas, parecidas a briznas de hierba, muy distintas de las anchas hojas cotiledóneas de las demás hortalizas cultivadas aquí.",
        "El puerro (Allium ampeloprasum) emerge como una sola hoja fina, uno de los cultivos más lentos del túnel en llegar a la cosecha. Puede tardar hasta 90-120 días desde la siembra.",
        "Las dos anchas hojas cotiledóneas redondeadas de esta plántula son las de un pepino de ensalada (Cucumis sativus), antes de que aparezcan sus hojas verdaderas, más parecidas a un corazón.",
        "Esta plántula de tomate ya muestra las hojas lobuladas, dentadas y ligeramente vellosas características de la planta. El tomate es el cultivo mencionado antes como ejemplo de los que pasan de la nebulización al riego por goteo una vez que comienza la fructificación.",
      ],
      duration: "5 minutos",
    },
    "mushroom-hut": {
      name: "Cabaña de Setas",
      sectionHeadings: ["Un Jardín Diferente", "Las Variedades de Setas Ostra", "Sustrato y Micelio", "Ciclo de Cosecha", "Valor Nutricional y Beneficios para la Salud"],
      sectionBodies: [
        "Junto con sus cultivos de té, especias y frutas, la finca mantiene una cabaña dedicada a las setas. Es una pequeña estructura sombreada construida para mantener las condiciones oscuras, frescas y húmedas que las setas necesitan para fructificar, en lugar del sol y la circulación de aire para los que se cultiva el resto de los jardines.",
        "La cabaña está preparada para cultivar varias variedades de setas ostra: Ostra Americana (Pleurotus pulmonarius), Ostra de Bután, Ostra Negra, Ostra Rosa (Pleurotus djamor) y Seta Abalón (Pleurotus cystidiosus). Todas se cultivan en un sustrato de paja o serrín en lugar de tierra, y pertenecen al género Pleurotus. Se reconocen por sus sombreros en forma de abanico u ostra que crecen en racimos densos y superpuestos directamente del sustrato en lugar de sobre tallos individuales. El color es lo que principalmente distingue una variedad de otra, desde blanco y gris hasta rosa, dorado o casi negro, mientras que el sabor suave y ligeramente sabroso se mantiene bastante similar en todas ellas.",
        "El cultivo comienza con el propio sustrato: paja o serrín, el mismo material detrás del enfoque económico y basado en residuos de la finca. Este se remoja y pasteuriza con calor para eliminar mohos y bacterias competidoras antes de mezclarlo con micelio semilla, grano completamente colonizado por el micelio del hongo, y empaquetarlo en bolsas o bloques perforados. Esos bloques se dejan luego en la oscuridad durante dos o tres semanas para la 'carrera del micelio', durante la cual el micelio blanco se extiende por todo el sustrato. Solo después, las condiciones oscuras, frescas y húmedas de la cabaña entran en acción para desencadenar la fructificación.",
        "Cultivar setas de esta manera es una forma económica y sostenible de que una finca se diversifique más allá de su cultivo principal, a menudo usando residuos agrícolas como la paja como medio de cultivo. Un solo lote de sustrato produce varias cosechas a lo largo de varias semanas. Cada bloque produce normalmente entre dos y cuatro de estas oleadas, espaciadas aproximadamente una o dos semanas entre sí, siendo la primera oleada la más abundante y disminuyendo el rendimiento después. Las setas se retuercen y se sacan en racimos enteros en lugar de cortarse, ya que los tocones que quedan pueden pudrirse y provocar una contaminación que echaría a perder la siguiente oleada.",
        "Los propios carteles de la finca destacan el valor nutricional de cada variedad: la Ostra Americana, la Ostra Rosa y la Seta Abalón se describen como ricas en proteínas, vitaminas y antioxidantes, con beneficios centrados en el apoyo inmunológico, la salud cardíaca y digestiva, la reducción de la inflamación y la disminución del colesterol.",
      ],
      duration: "5 minutos",
    },
  },
  fr: {
    plucking: {
      name: "Cueillette",
      heroTagline: "Des visiteurs cueillent le thé à la main dans le jardin du domaine.",
      sectionHeadings: ["Cueillette"],
      sectionBodies: ["Chaque feuille commence dans le jardin de thé, où les cueilleurs récoltent à la main chaque pousse jusqu'à ce que le personnel appelle « deka hamara », soit deux feuilles et demie, souvent trois et demie, plutôt que la règle stricte des deux feuilles et un bourgeon. Cette norme de cueillette fine est ce qui donne au thé de Ceylan son caractère délicat. Les feuilles plus grossières restent sur le buisson. Le nombre exact de feuilles cueillies diffère entre le thé noir et le thé vert. Seule la pousse la plus jeune est utilisée. La cueillette manuelle protège le buisson et sélectionne les feuilles à la plus forte concentration de composés aromatiques, ce que les machines ne peuvent reproduire à ce niveau de qualité."],
      duration: "Les feuilles sont cueillies quotidiennement, toute l'année, et acheminées à l'usine en quelques heures pour rester fraîches.",
    },
    withering: {
      name: "Flétrissage",
      sectionHeadings: ["Chargement des Bacs", "Le Cycle de 12 Heures", "Perte d'Humidité", "Pourquoi le Flétrissage est Important"],
      sectionBodies: [
        "La feuille arrivant des champs est d'abord pesée pour consigner la récolte du jour. Elle est ensuite étalée en fine couche sur de longs bacs de 85 pieds de long et 6 pieds de large. Chaque bac est équipé d'un ventilateur de 46 pouces tournant à 960 tr/min pour forcer l'air à travers elle et éliminer progressivement l'humidité. C'est ce que le domaine appelle le flétrissage 'moderne'. À un taux de chargement d'environ 2,5 kg par pied carré, un bac contient environ 1 250 kg de feuille verte.",
        "La feuille reste dans le bac pendant 12 heures et est retournée à la main toutes les 4 heures. Durant ce cycle, elle reçoit de la chaleur par le dessous pendant 3 à 4 heures, et elle est ameublie une dernière fois avant d'être déchargée tôt le matin. La feuille flétrie est pesée à nouveau avant de passer au roulage.",
        "Sur chaque 100 kg de feuille verte, environ 43 kg d'eau sont éliminés, une mesure vérifiée en testant 2,5 kg de feuille dans une boîte d'un pied carré. La feuille se retrouve ainsi à environ 57 à 58 % d'humidité, devenant souple et malléable, prête pour le roulage sans se briser.",
        "Le flétrissage uniformise l'humidité dans la feuille et permet aux enzymes naturelles d'amorcer les changements chimiques qui créeront plus tard l'arôme et la couleur du thé.",
      ],
      duration: "Cette étape dure 12 heures complètes, la feuille étant retournée toutes les 4 heures.",
    },
    rolling: {
      name: "Roulage",
      sectionHeadings: ["Tordre et Briser la Feuille", "Le Premier Roulage", "Le Second Roulage", "Pourquoi le Roulage est Important"],
      sectionBodies: [
        "Les feuilles flétries passent dans des machines à rouler qui tordent et brisent les parois cellulaires de la feuille, libérant les jus et huiles qui y sont enfermés et réduisant la feuille en petites particules. C'est là que se forment la forme de la feuille et la force du thé.",
        "Deux rouleaux de chargement reçoivent chacun 280 kg de feuille flétrie. Le premier roulage dure 20 minutes à 30-32 tr/min. Les 'doolies' obtenues (particules de feuille roulée) passent ensuite sur un convoyeur jusqu'à un brise-rouleau équipé d'un tamis métallique, qui laisse tomber les plus petites particules comme 'premier dool', envoyé à la fermentation.",
        "La feuille qui ne passe pas remonte le convoyeur jusqu'à deux rouleaux secondaires, avec un chargement réduit de 12 à 14 % par rapport aux 280 kg d'origine. Un second roulage y a lieu, de 20 minutes supplémentaires à 32 tr/min, après quoi le 'second dool' va directement à la fermentation sans tamisage.",
        "La rupture des parois cellulaires expose les enzymes à l'oxygène, déclenchant l'oxydation. L'intensité et la durée du roulage déterminent la force et l'aspect final du thé. Le premier de plusieurs passages, un roulage de 'préconditionnement' tout en douceur, vise à enrober les particules torsadées du propre jus de la feuille avant un roulage plus ferme.",
      ],
      duration: "Deux roulages de 20 minutes chacun (40 minutes au total) : le premier à 30-32 tr/min, le second à 32 tr/min.",
    },
    fermentation: {
      name: "Fermentation (Oxydation)",
      sectionHeadings: ["Oxydation de la Feuille", "Garder la Pièce Propre", "Du Vert au Cuivré", "Un Minutage Précis", "Thé Noir, Vert, Blanc et Oolong"],
      sectionBodies: [
        "La feuille roulée, à la fois le premier et le second dool, est étalée dans une pièce fraîche et humide maintenue à environ 25-30°C et laissée à oxyder pendant 2,5 heures. Un humidificateur maintient l'air suffisamment humide pour que la réaction se produise.",
        "La pièce doit rester parfaitement propre, sans bactéries, eau stagnante ni vieille feuille, car les bactéries stoppent l'activité enzymatique et gâteraient la couleur, la force et la qualité de la liqueur.",
        "Au cours de ces 2,5 heures, la feuille verte devient progressivement brun cuivré tout en développant pleinement la couleur, le corps et l'arôme associés au thé noir. Ce changement se fait entièrement grâce à l'oxydation naturelle, sans colorant ni additif.",
        "C'est l'étape la plus importante pour la saveur. Le minutage doit être jugé avec précision : trop peu et le thé est fade, trop et il devient plat et terne.",
        "C'est aussi ce qui distingue les types de thé fabriqués ici. Le thé noir suit flétrissage, roulage, fermentation, puis torréfaction. Le thé vert évite entièrement la fermentation, ne passant que par le flétrissage, le roulage et le séchage, et il est plus doux : il est surtout bu pour son caractère plus léger, presque médicinal. Le thé blanc évite à la fois le flétrissage et la fermentation, passant directement de la feuille fraîche à la cuisson à la vapeur puis au séchage. L'usine ne produit pas de thé Oolong, que le guide décrit comme un style fermenté proche du thé noir, obtenu par des cuissons à la vapeur et des brossages à la main répétés plutôt que par un roulage mécanique.",
      ],
      duration: "La fermentation dure 2,5 heures aussi bien pour le premier que pour le second dool, avant que la feuille ne passe au séchage.",
    },
    drying: {
      name: "Séchage (Torréfaction)",
      sectionHeadings: ["Entrée dans le Séchoir", "Six Sections, 21 Minutes", "Trouver le Bon Équilibre", "Le Résultat", "Préserver la Fraîcheur", "Une Chaîne de Conditions"],
      sectionBodies: [
        "Avant d'entrer dans le séchoir, la feuille fermentée est ameublie. Elle passe ensuite dans des séchoirs à air chaud : une chaleur produite par du bois de chauffage est aspirée par un ventilateur principal, la température d'entrée étant maintenue entre 120 et 130 °C. Ces séchoirs arrêtent instantanément l'oxydation et figent le caractère du thé.",
        "À l'intérieur, le séchoir est divisé en 6 sections. La feuille tombe du plateau supérieur à travers ces sections jusqu'aux plateaux inférieurs, culbutant vers l'avant et l'arrière au fil de sa progression, et sort après exactement 21 minutes. À ce moment, la température de sortie doit avoisiner les 80 °C (environ 140 à 150 °F).",
        "C'est cette combinaison, 120-130 °C en entrée, 80 °C en sortie, 21 minutes, que le séchoir est conçu pour maintenir, et c'est elle qui fait noircir correctement la feuille. Si la température d'entrée descend sous 120 °C, la feuille ressort mal séchée et brunâtre, même si la sortie atteint 100 °C en amincissant la couche de feuilles. Si la température d'entrée monte à 150 °C tandis que la sortie chute à 75 °C, la feuille finit détrempée et comme cuite à l'étouffée au lieu d'être bien séchée.",
        "Avec les bons réglages, ce qui en ressort est la feuille de thé noire et croustillante bien connue. Les visiteurs remarquent immédiatement la chaleur : c'est l'une des zones les plus chaudes de tout l'atelier.",
        "La torréfaction arrête les changements chimiques au moment exact et réduit l'humidité d'environ 45-50 % à environ 2-3 %, ce qui est essentiel pour que le thé reste frais pendant le stockage et l'expédition.",
        "Le poids et la qualité finaux du thé ne dépendent toutefois pas du séchoir seul. Ils résultent de toute une chaîne de conditions : une feuille verte de bonne qualité, un flétrissage correct, un procédé de fabrication adéquat, une fermentation réussie (l'étape la plus cruciale de toutes) et, enfin, un traitement correct dans le séchoir.",
      ],
      duration: "La feuille traverse le séchoir en exactement 21 minutes, selon un cycle de températures d'entrée et de sortie rigoureusement maintenu.",
    },
    sorting: {
      name: "Triage et Classification",
      heroTagline: "Les propres panneaux de grades de thé du domaine, montrant comment chaque grade est classé.",
      sectionHeadings: [
        "Triage et Classification",
        "Classification par Position sur la Pousse",
        "Les Machines de Tri",
        "Qualité, Valeur et Exportation",
        "Marques de Marché et Noms de Qualités",
        "Rendement et Taux de Production",
      ],
      sectionBodies: [
        "Le thé vert et le thé noir partent tous deux exactement du même théier et de la même feuille. Ce qui les sépare réellement, c'est la fermentation (oxydation), une étape que traverse le thé noir et que le thé vert saute. La production de cette fabrique est majoritairement du thé noir.",
        "Lorsque la feuille séchée passe dans la machine de tri, elle est séparée en un seul passage selon la partie du bourgeon d'origine dont elle provient : la pointe tendre et facile à casser ainsi que les feuilles les plus hautes, seulement environ 2 % de chaque bourgeon, deviennent du FBOPF Extra Special, la qualité la plus fine et la plus chère. La feuille plus bas devient des qualités robustes comme le BOP et le Pekoe. La feuille la plus mûre, la plus basse, devient du Dust, et les tiges et débris inutilisables sont écartés en tant que Refuse.",
        "Cette machine de tri comprend un séparateur de couleur avec un système de caméra capable de distinguer des particules comme la feuille et la fleur, filtrant tout ce qui n'y appartient pas. La production sri-lankaise étant centrée sur le thé noir, c'est cette étape qui élimine les particules brunes pas totalement fermentées et les fragments de tige restants. Des tamis de différentes tailles de maille, mesurées en nombre de trous carrés par pouce, allant de 3 trous par pouce pour les plus grossières jusqu'à 60 pour les plus fines, séparent encore la feuille en environ 21 qualités distinctes selon la taille des particules, sur plusieurs passages. Un séparateur électrostatique donne une charge statique sur des rouleaux aux fragments de tige brune restants afin qu'ils puissent être écartés, et des machines dédiées retirent entièrement le thé de rebut du lot. Rien de cette couleur ou de ce caractère ne vient de colorants ou d'additifs, seulement du traitement naturel.",
        "La valeur dépend de la position sur la pousse, pas seulement de la taille de la feuille. Plus la feuille est haute et tendre, plus sa qualité et son prix sont élevés. C'est la qualité Dust, et non la feuille de premier choix, qui se retrouve généralement dans les sachets de thé aromatisés. Les meilleures qualités comme le FBOPF Extra Special sont rarement vendues localement en raison de leur valeur sur les marchés d'exportation.",
        "Au-delà de la position sur la pousse et de la taille de maille, le thé trié est aussi classé en trois catégories de marché : First Mark, Second Mark et Third Mark. Les principales qualités produites ici comprennent l'OPA, l'OP, l'OP1, le BOP1, le FBOP, le FF1, le FF, le Pekoe, le Pekoe1, le BOP Special, le BOPA, le FF Extra Special, l'Extra Special 1 et le FF Special, tandis que le thé de moindre valeur relève de catégories comme le 1A, le BM, le BP, le FNGS et le BT.",
        "En moyenne, 100 kg de feuille verte donnent environ 21,5 kg de thé noir fini et emballé, un rendement d'environ 21,5 %, le reste étant perdu par évaporation de l'humidité et par le rebut retiré lors du triage. Les directives d'essai standard du Tea Board situent ce chiffre à environ 4,65 kg de feuille verte nécessaires par kg de thé fabriqué. La fabrique vise au moins 65 % de la production dans les qualités principales, limite le thé de rebut à 20 % maximum, le reste relevant du Second Mark et de catégories similaires.",
      ],
      duration: "Le triage s'effectue en continu sur des machines et prend environ 30 à 45 minutes par lot.",
    },
    packing: {
      name: "Emballage",
      heroTagline: "Des visiteurs dans la zone d'emballage du domaine.",
      sectionHeadings: ["Pesée, Dégustation et Scellage", "Les Qualités sur l'Aire d'Emballage", "Le Poids des Sacs par Qualité", "De la Fabrique à la Vente aux Enchères", "Pourquoi l'Emballage Hermétique est Important", "Adapter les Qualités aux Marchés"],
      sectionBodies: [
        "Le thé classé est pesé, dégusté pour en vérifier la qualité, et scellé dans des emballages étanches à l'humidité doublés de papier aluminium, imprimés avec le nom et le logo de la fabrique, son numéro d'enregistrement, le Symbole du Thé de Ceylan, et le certificat de sécurité alimentaire.",
        "Dans la zone d'emballage, plusieurs qualités finies se côtoient : Dust (destiné surtout aux sachets), OP1, Pekoe, BOP (Broken Orange Pekoe) et OP (Orange Pekoe). L'OP1 et l'OP sont particulièrement populaires sur les marchés arabophones, et le Pekoe est bien connu en Russie et en Iran. La qualité la plus rare et la plus précieuse produite ici est le SFOPE1, une qualité 'Flowery Tippy' ainsi nommée pour les fragments de pointe pâles et argentés qu'elle contient, provenant du tout haut du bourgeon. Elle est appréciée davantage pour son caractère délicat que pour sa force.",
        "Le poids des sacs varie aussi selon la qualité : un sac de taille fixe contient bien plus d'une qualité fine et dense comme le Dust (environ 58 kg) que d'une qualité plus volumineuse et feuillue comme l'OPE (environ 30 kg).",
        "La fabrique confie surtout son thé fini à des courtiers en thé de Colombo, parmi lesquels des noms comme Forbes & Walker, Akbar Brothers et Finlays, qui l'amènent à la Vente aux enchères de thé de Colombo, où des acheteurs l'acquièrent et l'exportent souvent sous leur propre marque après lui avoir ajouté de la valeur. L'exportation directe sous le nom Athukorala lui-même existe aussi, mais surtout pour des commandes spéciales occasionnelles d'acheteurs étrangers.",
        "L'emballage hermétique protège le thé de l'humidité et des odeurs, préservant le goût soigneusement construit à chaque étape antérieure du processus.",
        "Les pays veulent des choses différentes de leur thé. Certains préfèrent une tasse forte et astringente, d'autres non, donc la partie du bourgeon dont provient une qualité est en fait adaptée au palais de chaque marché d'exportation. Les marchés arabophones, par exemple, demandent spécifiquement des qualités qui ne font pas partie des habitudes quotidiennes de consommation chez eux. Vendre surtout via des courtiers plutôt qu'exporter directement signifie que des acheteurs extérieurs gèrent généralement l'expédition internationale ultérieure et le branding.",
      ],
      duration: "Le lot final est emballé et prêt à être expédié le jour même de son classement.",
    },
    cinnamon: {
      name: "Plantation de Cannelle",
      heroTagline: "D'un arbre persistant parfumé aux thés à la cannelle de l'usine.",
      sectionHeadings: ["À Propos du Cannelier", "Caractéristiques", "Éplucher la Cannelle : Outils et Processus", "Bienfaits", "Produits de Thé à la Cannelle"],
      sectionBodies: [
        "Le Cinnamomum verum, vendu sous le nom de « vraie cannelle » ou cannelle de Ceylan, est un petit arbre à feuilles persistantes de la famille des lauracées, originaire du Sri Lanka et du sud de l'Inde. Ce qui compte commercialement, c'est l'écorce interne de l'arbre, qui est pelée, séchée puis enroulée en bâtons de cannelle familiers. Avec un sol bien drainé et des pluies tropicales régulières, l'arbre fournit aussi des feuilles et une huile essentielle appréciées dans le monde entier en cuisine et en médecine traditionnelle.",
        "Un rapide aperçu de l'arbre lui-même :",
        "Les pousses récoltées sont laissées au repos environ une journée pour que l'écorce se détache avant le début de l'épluchage. C'est un savoir-faire transmis de génération en génération d'éplucheurs. Les outils utilisés sont simples mais essentiels :",
        "La valeur de la cannelle va bien au-delà de la cuisine :",
        "Plutôt que de vendre toute sa cannelle comme épice brute, l'usine l'utilise aussi comme ingrédient à valeur ajoutée dans sa propre gamme de thé, en l'intégrant à deux mélanges premium de thé à la cannelle élaborés à partir de cannelle naturelle du Sri Lanka pour une expérience pure et aromatique. Plus largement, l'industrie de la cannelle transforme aussi généralement l'écorce et les feuilles en d'autres produits à valeur ajoutée : huile d'écorce et de feuille pour la cuisine, la cosmétique et l'aromathérapie, de la cannelle moulue en poudre et de l'oléorésine de qualité alimentaire.",
      ],
      itemHeadings: [
        [],
        ["Hauteur", "Feuilles", "Fleurs", "Fruit", "Habitat"],
        ["Kaththa (Grand Couteau)", "Gaana Kokaththa (Grattoir)", "Thalana Kokaththa (Couteau à Éplucher)", "Piththala Danda (Tige en Laiton)", "Kathura (Ciseaux)", "Angili Kopuwa (Protège-doigts)", "Tige de Mesure"],
        ["Usages Culinaires", "Propriétés Médicinales", "Importance Écologique"],
        ["Thé à la Cannelle", "Thé à la Cannelle Aromatisé"],
      ],
      itemBodies: [
        [],
        [
          "Jusqu'à 10 à 15 mètres de hauteur.",
          "Feuilles ovales et brillantes de 7 à 18 centimètres de long, chacune marquée de trois nervures proéminentes et dégageant un parfum épicé lorsqu'on les froisse.",
          "Petites fleurs blanc verdâtre à jaunes, regroupées en panicules lâches et légèrement parfumées.",
          "Une petite drupe violet foncé à noire d'environ un centimètre, contenant une seule graine.",
          "Forêt tropicale humide et persistante, avec des conditions chaudes et un sol argileux bien drainé.",
        ],
        [
          "Un grand couteau en forme de crochet utilisé pour couper les pousses récoltées à la bonne longueur et fendre l'écorce dans le sens de la longueur avant que ne commence le travail minutieux d'épluchage.",
          "Un outil crochu à manche court, passé le long de la pousse pour racler la fine écorce externe rugueuse avant que l'épluchage proprement dit ne commence. « Gaanawa » signifie « gratter » en cingalais.",
          "Une petite lame courbe utilisée pour inciser l'écorce interne détachée sur toute sa longueur et la soulever de la tige ligneuse en une seule bande. « Thalanawa » signifie « éplucher » en cingalais.",
          "Une tige métallique lisse et arrondie insérée sous l'écorce incisée pour la séparer délicatement du bois sur toute la longueur de la pousse sans la déchirer.",
          "Utilisés pour couper les bandes d'écorce épluchée à une longueur uniforme avant de les enrouler et de les sécher.",
          "Une protection portée sur les doigts pour se prémunir des coupures lors de la manipulation des outils d'épluchage tranchants pendant des heures d'affilée.",
          "Une tige calibrée utilisée pour mesurer et marquer des longueurs uniformes lorsque les bandes d'écorce sont coupées et préparées pour l'enroulage.",
        ],
        [
          "Utilisée dans les plats sucrés comme salés, les boissons et la pâtisserie. La cannelle de Ceylan a une douceur plus délicate que les variétés de cassia, à l'écorce plus épaisse et plus forte, vendues sur de nombreux marchés.",
          "Possède des propriétés antioxydantes, anti-inflammatoires et antimicrobiennes, traditionnellement utilisée pour aider à réguler la glycémie, favoriser la digestion et soutenir la santé cardiaque. Son huile essentielle a une longue histoire en médecine traditionnelle et en aromathérapie.",
          "Les arbres contribuent à la biodiversité des forêts tropicales, fournissent du nectar aux pollinisateurs et soutiennent des systèmes agroforestiers qui permettent aux agriculteurs locaux de la cultiver aux côtés d'autres cultures de manière durable.",
        ],
        [
          "La cannelle pure de Ceylan associée à des feuilles de thé fines offre une boisson chaude et réconfortante aux notes épicées délicates. Idéale pour se détendre après les repas ou commencer la matinée avec un regain de fraîcheur.",
          "Un mélange unique infusé d'arôme naturel de cannelle et d'herbes aromatiques, révélant une harmonie de douceur, d'épices et de parfum. L'un des mélanges emblématiques de l'usine.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100 % Naturel | Sans Arôme Artificiel | Arôme Riche", "Aromatisé Naturellement | Doux et Rafraîchissant | Qualité Premium"],
      ],
    },
    "ginger-turmeric": {
      name: "Plantation de Gingembre",
      heroTagline: "D'un rhizome tropical parfumé aux thés au gingembre de l'usine.",
      sectionHeadings: ["À Propos du Gingembre", "Caractéristiques", "Bienfaits", "Produits de Thé au Gingembre"],
      sectionBodies: [
        "Le gingembre (Zingiber officinale) est une plante herbacée vivace de la famille des Zingibéracées. Il est largement cultivé dans les régions tropicales et subtropicales, notamment au Sri Lanka et en Inde. Ce qui compte le plus, c'est le rhizome souterrain, utilisé comme épice et remède depuis des siècles. Le gingembre prospère dans les climats chauds et humides avec un sol riche et bien drainé. Il joue en outre un rôle central dans la cuisine traditionnelle et la médecine par les plantes de nombreuses cultures.",
        "Un rapide aperçu de la plante elle-même :",
        "La valeur du gingembre va bien au-delà de la cuisine :",
        "L'usine produit deux mélanges de thé au gingembre, élaborés à partir de gingembre sri-lankais de haute qualité pour une expérience naturellement épicée et rafraîchissante.",
      ],
      itemHeadings: [
        [],
        ["Hauteur", "Feuilles", "Fleurs", "Fruit", "Habitat"],
        ["Usages Culinaires", "Propriétés Médicinales", "Importance Écologique"],
        ["Thé au Gingembre", "Thé au Gingembre Aromatisé"],
      ],
      itemBodies: [
        [],
        [
          "Jusqu'à 1 à 1,5 mètre de hauteur.",
          "Feuilles longues, étroites, lancéolées de 15 à 30 centimètres de long, disposées alternativement le long de la tige.",
          "Petites fleurs jaune verdâtre à lèvres violettes, portées sur des pousses séparées émergeant du rhizome.",
          "Rarement produit en culture. Une petite capsule contenant plusieurs graines.",
          "Climats chauds et humides avec ombre partielle et sol fertile et bien drainé.",
        ],
        [
          "Le gingembre frais et séché sont des ingrédients essentiels dans les cuisines du monde entier, utilisés dans les currys, soupes, sucreries, boissons et sauces pour leur saveur piquante et épicée et leur arôme.",
          "Contient des composés bioactifs comme le gingérol aux bienfaits anti-inflammatoires, antioxydants et digestifs. Couramment utilisé pour soulager les nausées, améliorer la digestion et réduire les symptômes du rhume.",
          "La culture du gingembre soutient des systèmes agricoles durables, enrichit la biodiversité des sols et procure des revenus aux petits exploitants des régions tropicales.",
        ],
        [
          "Le thé de Ceylan pur infusé d'extrait naturel de gingembre offre une boisson revitalisante et aromatique. Parfaite pour apaiser la gorge et aider la digestion.",
          "Une délicieuse fusion de saveurs de gingembre et d'herbes, apportant chaleur, fraîcheur et équilibre à chaque gorgée. Une véritable harmonie de nature et de saveur.",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100 % Naturel | Sans Arôme Artificiel | Arôme Riche", "Aromatisé Naturellement | Doux et Rafraîchissant | Qualité Premium"],
      ],
    },
    turmeric: {
      name: "Plantation de Curcuma",
      heroTagline: "D'un rhizome doré dans le sol à une épice, un colorant et un remède traditionnel.",
      sectionHeadings: ["À propos du Curcuma", "Caractéristiques", "Usages et Bienfaits"],
      sectionBodies: [
        "Curcuma longa, le curcuma, est une plante herbacée vivace de la famille du gingembre, les Zingiberaceae, originaire d'Asie du Sud. Il est principalement cultivé pour ses rhizomes, qui sont bouillis, séchés puis moulus en une poudre jaune vif connue sous le nom de curcuma. La plante prospère sous des climats chauds et humides, dans un sol fertile et bien drainé, et est appréciée depuis des siècles comme épice, colorant naturel et remède traditionnel.",
        "Un aperçu rapide de la plante elle-même :",
        "La valeur du curcuma va bien au-delà de la couleur de son rhizome :",
      ],
      itemHeadings: [
        [],
        ["Hauteur", "Feuilles", "Fleurs", "Fruit", "Habitat"],
        ["Usages Culinaires", "Propriétés Médicinales", "Importance Écologique"],
      ],
      itemBodies: [
        [],
        [
          "Jusqu'à 1 mètre de haut.",
          "Grandes feuilles oblongues, vert vif, aux longs pétioles émergeant de la base du rhizome.",
          "Fleurs jaune pâle à blanches, disposées en épis denses et coniques entourés de bractées vertes.",
          "Une petite capsule sèche contenant de nombreuses graines. Rarement observée sur les plants cultivés.",
          "Régions tropicales et subtropicales à pluviométrie modérée et ombre partielle.",
        ],
        [
          "Largement utilisé comme épice dans les currys, soupes, plats de riz et sauces, le curcuma apporte une saveur chaude et terreuse ainsi qu'une couleur dorée aux aliments, et sert aussi dans des boissons comme le lait au curcuma et le thé au curcuma.",
          "Le curcuma contient de la curcumine, un composé naturel aux propriétés antioxydantes et anti-inflammatoires marquées, traditionnellement utilisé pour soutenir la santé des articulations, favoriser la digestion, renforcer l'immunité et améliorer le bien-être de la peau.",
          "La culture du curcuma soutient une agriculture durable. Son feuillage dense aide à réduire l'érosion des sols, et la plante est souvent cultivée en association avec d'autres pour améliorer la santé du sol et la biodiversité.",
        ],
      ],
      duration: "5-10 minutes",
    },
    bee: {
      name: "Abeilles Mellifères",
      heroTagline: "L'infatigable pollinisatrice de la nature, à l'œuvre dans tout le domaine.",
      sectionHeadings: ["À Propos de l'Abeille Mellifère", "Caractéristiques", "Habitat et Comportement"],
      sectionBodies: [
        "L'abeille mellifère (Apis mellifera) est l'un des pollinisateurs les plus importants au monde, admirée pour son remarquable travail d'équipe, sa production de miel et son rôle essentiel dans les écosystèmes partout. Un petit insecte rayé avec deux paires d'ailes, un dard et un excellent odorat, elle s'est adaptée à la vie dans des colonies hautement organisées présentes sur presque tous les continents.",
        "Un rapide aperçu de ce qui rend une abeille mellifère spéciale :",
        "Où vivent les abeilles, et pourquoi elles sont importantes :",
      ],
      itemHeadings: [
        [],
        ["Nom Commun", "Vitesse", "Fréquence Cardiaque", "Ailes", "Mémoire", "Caractéristiques Principales"],
        ["Habitat Naturel", "Alimentation et Comportement", "État de Conservation"],
      ],
      itemBodies: [
        [],
        [
          "Connue simplement sous le nom d'abeille mellifère.",
          "Peut voler à des vitesses allant jusqu'à 24 km/h (15 mph).",
          "Un métabolisme très élevé entraîne une fréquence cardiaque d'environ 150 à 200 battements par minute.",
          "Deux paires d'ailes transparentes battent jusqu'à 230 fois par seconde.",
          "Une excellente mémoire aide les abeilles à reconnaître les fleurs, les emplacements des ruches et les odeurs.",
          "Un petit corps aux rayures jaunes et noires, deux paires d'ailes, un dard, des yeux composés et un odorat puissant.",
        ],
        [
          "Présentes dans le monde entier dans les prairies, jardins, bois, vergers et fermes, elles construisent leurs ruches dans des cavités d'arbres, des structures artificielles ou des cavités souterraines selon l'espèce.",
          "Les abeilles se nourrissent principalement de nectar pour l'énergie et de pollen pour les protéines. Ce sont des insectes hautement sociaux, vivant en colonies avec une reine, des ouvrières et des faux-bourdons, et jouant un rôle crucial dans la pollinisation.",
          "De nombreuses populations d'abeilles déclinent en raison de l'utilisation de pesticides, de la perte d'habitat, des maladies et du changement climatique. Les efforts de conservation se concentrent désormais sur l'agriculture durable, la réduction de l'utilisation de pesticides et la protection des habitats naturels.",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "Thés Artisanaux d'Exception",
      heroTagline: "Le propre panneau des Grades de Thé Artisanal du domaine.",
      sectionHeadings: [
        "Thés Artisanaux d'Exception",
        "Golden Tip et Silver Tip",
        "White Tea et Purple Tea",
        "Pink Tea et Vita Glow",
        "Mélanges et Rareté",
        "Flower Chakra et Tea Coin",
      ],
      sectionBodies: [
        "En plus du thé noir standard, le domaine produit aussi des thés artisanaux rares, façonnés à la main. La plupart sont finis à la main dans la Fabrique de Thé Fait Main séparée, et non sur la ligne principale de thé noir. C'est pourquoi ces qualités sont aussi appelées 'thés artisanaux d'exception' : c'est plus proche de l'artisanat que de la production de masse. Beaucoup d'entre eux proviennent d'un bourgeon violet distinctif, le TRI 2043, un clone du Tea Research Institute. Sa couleur vient de l'anthocyane. C'est un cultivar à faible rendement, ce qui explique que toutes les exploitations sri-lankaises ne le cultivent pas.",
        "Le Golden Tip utilise le bourgeon pleinement mûr de ce théier, tandis que le Silver Tip utilise le bourgeon plus pâle et encore immature du même théier. Ses fins poils argentés donnent son nom à cette qualité et un léger scintillement. Seul le bourgeon est pesé, flétri quelques heures, puis séché. C'est un procédé plus simple que celui des qualités entièrement fermentées, pour une tasse subtilement sucrée, florale, à la texture veloutée.",
        "Le White Tea prélève deux feuilles et demie sur le bourgeon et saute complètement le flétrissage. Il est cuit à la vapeur et séché plutôt que fermenté et roulé comme le thé noir. Le résultat est un goût très légèrement transformé, naturellement sucré, avec une liqueur pâle, une texture veloutée, un arôme floral et une richesse naturelle en antioxydants. Le Purple Tea utilise la même cueillette mais, contrairement au White Tea, traverse le processus complet du thé noir : flétrissage, roulage et fermentation. Cela donne un goût plus proche de l'oolong : plus léger que le thé noir mais moins végétal que le thé vert, relativement pauvre en caféine et naturellement riche en antioxydants.",
        "Le Pink Tea commence pratiquement incolore comme le White Tea, et ne devient rose qu'après l'ajout de quelques gouttes de citron vert. L'agrume déclenche un changement de couleur dans le même pigment anthocyane qui donne sa teinte au bourgeon. Il se marie aussi bien avec quelques gouttes de miel, se recommande servi en thé glacé, et est lui aussi naturellement riche en antioxydants. Le Vita Glow, lui, est fabriqué à partir du bourgeon du théier vert ordinaire plutôt que du violet.",
        "Le domaine crée aussi des mélanges à valeur ajoutée, comme du thé infusé aux fleurs de lotus, ainsi que du Blooming Tea noué à la main à partir des mêmes bourgeons. Ces qualités artisanales sont cueillies et transformées en quantités bien plus faibles que le thé noir standard, ce qui les rend plus rares et plus prisées. Demandez au comptoir de dégustation pour les goûter. La pousse à teinte violette ou la pousse verte ordinaire peuvent être utilisées pour la plupart de ces qualités, bien que le domaine utilise le plus souvent la pousse violette.",
        "Les articles les plus exigeants en travail fabriqués ici sont deux spécialités en petites séries : le Flower Chakra, un anneau de thé noir roulé à la main utilisant environ deux bourgeons chacun, et le Tea Coin. Une seule personne ne peut rouler à la main qu'environ 25 grammes de l'un ou l'autre par jour, ce qui explique leur prix élevé. Ils sont surtout achetés comme souvenir par des amateurs de thé fortunés plutôt que pour la consommation quotidienne. La majeure partie de la production faite main, y compris le Purple Tea, est réalisée sur commande en petites séries plutôt que produite en continu en grande quantité.",
      ],
      duration: "5 minutes",
    },
    "pahatharata-manufacturing": {
      name: "Fabrication du Thé (Sud)",
      heroTagline: "Des visiteurs parcourant l'atelier de l'usine du domaine.",
      sectionHeadings: ["Transformation en Basse Altitude vs. Haute Altitude", "CTC : Crush-Tear-Curl"],
      sectionBodies: [
        "Les plantations de basses terres (« Pahatharata ») comme celle-ci transforment le thé différemment des plantations de hautes terres situées plus à l'intérieur des terres. Le propre procédé de fabrication du domaine, présenté étape par étape plus tôt dans ce parcours, le confirme : ici, le roulage réduit la feuille en petites particules denses plutôt que de la rouler en feuille entière façon orthodoxe. C'est la marque distinctive du procédé CTC (Crush-Tear-Curl). Cette étape est un rapide résumé de ce que cette approche des basses terres signifie pour la cueillette, la transformation et le triage.",
        "Le CTC (Crush-Tear-Curl) transforme mécaniquement la feuille en granulés petits et denses, produisant le caractère fort et vif pour lequel le thé de Ceylan des basses terres est connu. Ce sont les mêmes particules de feuille observées plus tôt aux étapes du roulage et du triage de ce parcours.",
      ],
      duration: "10-15 minutes",
    },
    "organic-cultivation": {
      name: "Culture de Thé Biologique",
      heroTagline: "Un regard plus attentif sur les propres théiers TRI 2043 du domaine, cultivés biologiquement.",
      sectionHeadings: ["TRI 2043: Cultivé Biologiquement sur le Domaine"],
      sectionBodies: ["Le cultivar de thé cultivé biologiquement dans ce domaine est le TRI 2043, un cultivar de type chinois créé par le Tea Research Institute, connu pour son bourgeon violet, coloré par le pigment anthocyane plutôt que par le vert habituel. Les théiers TRI 2043 matures ici, cultivés sans pesticides ni engrais synthétiques, fournissent déjà des qualités spéciales comme le Golden Tip, le Silver Tip, le White Tea, le Purple Tea et le Pink Tea. C'est différent des boutures de TRI 2043 plus jeunes à la Pépinière de Thé, qui sont encore à l'essai et n'ont pas encore été validées pour une plantation à grande échelle. Le TRI 2043 a un rendement naturellement faible, ce qui explique pourquoi les qualités spéciales qui en sont issues restent si limitées. La certification biologique nécessite généralement plusieurs années de culture sans produits chimiques avant qu'une parcelle puisse être certifiée, avec des rendements plus faibles que sur des terres cultivées de manière conventionnelle pendant toute cette période."],
      duration: "5-10 minutes",
    },
    "clonal-tea": {
      name: "Thé Clonal",
      heroTagline: "Quelques-uns des plants d'essai de variétés clonales du domaine, signalés par leurs propres panneaux.",
      sectionHeadings: ["Thé Clonal", "Pourquoi le Thé Clonal Coûte Plus Cher", "Cultivars de Thé", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["Certains des thés les plus recherchés proviennent de plants clonaux : des boutures propagées à partir d'un seul plant mère exceptionnel plutôt que cultivées à partir de graines. Cette étape explique comment le thé clonal est propagé et pourquoi il peut atteindre un prix élevé. Le Tea Research Institute (TRI) sélectionne des variétés clonales selon différents besoins. Certaines pour la tolérance à la sécheresse ou à la pluie et un rendement plus élevé, d'autres pour les jeunes bourgeons caractéristiques à pointe rouge ou verte, prisés pour les thés artisanaux faits main. Les variétés à haut rendement largement plantées, comme TRI 2023, TRI 2025 et TRI 2026, sont courantes aussi bien dans les plantations que dans les jardins particuliers, tandis que les variétés spéciales plus rares sont surtout cultivées dans les grandes plantations pour le thé fait à la main plutôt que pour la culture courante. Bien qu'ils ressemblent à des années, ces numéros TRI sont simplement des identifiants attribués, et non l'année de sortie de chaque variété.", "La propagation clonale préserve les caractéristiques exactes d'un plant remarquable. Les meilleurs thés clonaux sont souvent produits en quantités très limitées. Les bourgeons des variétés spéciales à pointe rouge ou verte sont cueillis à la main pour des qualités rares comme les Golden Tips et les Silver Tips, et les plantations paient généralement environ 100 roupies de plus par kilogramme que pour les feuilles cueillies normalement.", "Le domaine privilégie des clones à haut rendement et résistants aux ravageurs mis au point par le Tea Research Institute (TRI), dont des variétés de la série TRI 2000 et T65, pour leur fiabilité dans le sol et le climat locaux. Le TRI 4049 est un cultivar de thé à haut rendement développé par l'Institut de recherche sur le thé du Sri Lanka, idéal pour les altitudes moyennes à basses. Il s'agit d'une variété de Camellia sinensis multipliée végétativement, reconnue pour sa croissance vigoureuse, ses feuilles vert foncé et sa résistance aux maladies courantes. Le TRI 4049 produit des liqueurs vives et aromatiques, adaptées aussi bien au thé CTC qu'au thé orthodoxe, ce qui en fait un choix populaire pour la replantation et la culture commerciale.", "Quelques rangs plus loin, cette plante étiquetée est le TRI 3069, un autre cultivar enregistré auprès de l'Institut de Recherche sur le Thé, planté aux côtés du TRI 4049 afin que la pépinière puisse comparer le comportement de chacun sur ce sol particulier avant toute plantation à grande échelle.", "Le TRI 3055 se trouve dans les mêmes rangées d'essai. Chaque parcelle de cultivar y est étiquetée et suivie individuellement, ce qui permet à l'usine de constituer ses propres preuves sur les variétés qui méritent vraiment d'être développées, plutôt que de se fier à la seule réputation.", "Le TRI 4053 complète les parcelles d'essai de cultivars illustrées ici. Faire pousser côte à côte plusieurs variétés enregistrées, chacune clairement étiquetée, est une pratique courante sur le domaine avant d'engager un cultivar sur un champ entier.", "Le TRI 2022 est planté dans la même section d'essai de cultivars, son écriteau étiqueté et suivi comme ses voisins. Cultiver plusieurs variétés enregistrées côte à côte sur le même sol permet à la pépinière de rassembler des preuves réelles de celles qui se comportent le mieux ici.", "Le TRI 2043 se trouve un peu plus loin dans la rangée. Comme les autres plants numérotés de cette parcelle d'essai, il est cultivé et surveillé avant toute décision de le planter à grande échelle.", "Le TRI 4006 est une entrée de plus dans le même essai de cultivars. La pépinière garde chaque variété dans un emplacement clairement marqué, ce qui facilite le suivi et la comparaison de sa croissance au fil du temps.", "Le TRI 3025 marque la limite de la parcelle d'essai, à côté d'un panneau bilingue « Cultivars de thé » et d'une plaque de plantation datée. Ensemble, les plants étiquetés ici constituent le registre concret de la pépinière sur les cultivars qui méritent d'être développés."],
      duration: "5-10 minutes",
    },
    "shade-management": {
      name: "Gestion des Arbres d'Ombrage",
      heroTagline: "Deux arbres d'ombrage du domaine, portant leur propre étiquette, poussant au milieu des théiers.",
      sectionHeadings: ["Gestion des Arbres d'Ombrage"],
      sectionBodies: ["Les théiers ont besoin d'un ensoleillement équilibré : s'il est trop intense, les feuilles brûlent. S'il est trop faible, elles ne poussent pas. C'est pourquoi le domaine gère cela avec deux niveaux d'arbres d'ombrage plantés parmi les théiers. L'arbre d'ombrage bas, connu localement sous le nom de Makulatha (Ladappa, Vatamara), est planté plus près des théiers pour modérer la température du sol, retenir l'humidité et servir de brise-vent naturel. Les arbres d'ombrage hauts comme l'Albizia sont de grands arbres à large canopée qui filtrent la lumière directe intense sur de vastes sections du domaine tout en enrichissant le sol grâce aux matières organiques tombées. Les gestionnaires du domaine taillent régulièrement les deux niveaux pour ajuster les conditions d'ombrage selon la saison et l'altitude, en suivant les noms botaniques et les caractéristiques de chaque espèce d'ombrage ainsi que des cultivars de thé afin de protéger la biodiversité et la santé des cultures."],
      duration: "5 minutes",
    },
    "unique-fruits": {
      name: "Fruits Uniques du Sri Lanka",
      heroTagline: "Des vergers de l'île elle-même à un regard plus attentif sur certaines de ses cultures les plus frappantes.",
      sectionHeadings: ["Fruits du Sri Lanka","Découvrir les Fruits"],
      sectionBodies: [
        "Le climat du Sri Lanka favorise une large variété de fruits peu courants ailleurs, dont beaucoup sont cultivés juste à côté du thé et d'autres cultures de la plantation. Choisissez un fruit ci-dessous pour découvrir de plus près l'un de ceux cultivés ici.",
        "Sélectionnez un fruit pour voir tous ses détails :",
      ],
      fruitNames: ["Fruit du Dragon","Ananas","Olivier de Ceylan (Weralu)","Papaye","Goyave","Carambole","Ramboutan"],
      fruitSectionHeadings: [
        ["À propos du Fruit du Dragon","Caractéristiques","Usages et Bienfaits"],
        ["À propos du Plant d'Ananas","Caractéristiques","Usages et Bienfaits","Produits de Thé à l'Ananas"],
        ["À propos de l'Olivier de Ceylan","Caractéristiques","Usages et Bienfaits"],
        ["À propos du Papayer","Caractéristiques","Usages et Bienfaits"],
        ["À propos du Goyavier","Caractéristiques","Usages et Bienfaits"],
        ["À propos du Carambolier","Caractéristiques","Usages et Bienfaits"],
        ["À propos du Ramboutanier","Caractéristiques","Usages et Bienfaits"],
      ],
      fruitSectionBodies: [
        [
          "Hylocereus undatus, le fruit du dragon, aussi appelé pitaya ou poire-fraise, est un cactus grimpant originaire d'Amérique centrale et du Sud, aujourd'hui cultivé sous climat chaud partout dans le monde, y compris sur ce domaine. Conduites sur un poteau de soutien, ses tiges vertes, charnues, épineuses et à section triangulaire peuvent atteindre 5 à 10 mètres. Ses grandes fleurs blanches ne s'ouvrent que la nuit et se referment le matin, ce qui lui a valu le surnom de 'Reine de la Nuit'.",
          "Un rapide aperçu de la plante elle-même :",
          "La valeur du fruit du dragon va bien au-delà de son apparence saisissante :",
        ],
        [
          "Ananas comosus, l'ananas, est une plante fruitière tropicale de la famille des Broméliacées, originaire d'Amérique du Sud et aujourd'hui largement cultivée dans les régions tropicales et subtropicales du monde entier, y compris sur ce domaine. La plante forme une rosette de feuilles épineuses en forme d'épée autour d'une tige centrale, qui produit le fruit caractéristique. Elle prospère sous climat chaud et humide avec un sol bien drainé et est appréciée pour sa saveur douce et acidulée.",
          "Un rapide aperçu de la plante elle-même :",
          "La valeur de l'ananas va bien au-delà de sa chair sucrée :",
          "Le domaine utilise également l'ananas comme ingrédient à valeur ajoutée dans sa propre gamme de thé, en le mélangeant à un thé aromatisé premium élaboré à partir d'essence naturelle d'ananas et de fines feuilles de thé de Ceylan.",
        ],
        [
          "Elaeocarpus serratus, l'olivier de Ceylan, appelé localement Weralu, est un arbre à feuilles persistantes de taille moyenne à grande de la famille des Elaeocarpaceae, originaire du sous-continent indien et de l'Asie du Sud-Est, y compris sur ce domaine. Il est connu pour son fruit lisse vert olive et ses petites fleurs blanches en forme de cloche, prospère sous climat tropical et est un spectacle courant dans les jardins familiaux sri-lankais et les forêts tropicales de basse altitude.",
          "Un rapide aperçu de l'arbre lui-même :",
          "La valeur de l'olivier de Ceylan va bien au-delà de son fruit acidulé :",
        ],
        [
          "Carica papaya, le papayer, est un petit arbre peu ramifié de la famille des Caricacées, originaire des Amériques mais aujourd'hui cultivé dans tout le monde tropical, y compris sur ce domaine. Il est célèbre pour son fruit sucré, semblable au melon, et pour l'enzyme papaïne, qui facilite la digestion. Les papayers poussent rapidement et portent des fruits toute l'année sous des climats adaptés.",
          "Un rapide aperçu de l'arbre lui-même :",
          "La valeur de la papaye va bien au-delà de sa chair sucrée :",
        ],
        [
          "Psidium guajava, le goyavier, est un petit arbuste ou arbre tropical à feuilles persistantes de la famille des Myrtacées, originaire des Amériques mais aujourd'hui cultivé dans les régions tropicales et subtropicales du monde entier, y compris sur ce domaine. Réputé pour son bois dur et son écorce qui se détache, il produit un fruit qui est une véritable mine de nutriments, en particulier de vitamine C, et des feuilles utilisées en médecine traditionnelle depuis des siècles.",
          "Un rapide aperçu de l'arbre lui-même :",
          "La valeur de la goyave va bien au-delà de son fruit aromatique :",
        ],
        [
          "Averrhoa carambola, la carambole, aussi appelée fruit étoile, est un arbre originaire d'Asie du Sud-Est tropicale, désormais cultivé ici aussi sur le domaine. Elle doit son nom à ses arêtes distinctives, qui forment une étoile parfaite lorsque le fruit est coupé transversalement. Le fruit entier est comestible, peau comprise, et offre une texture croquante avec une saveur allant de l'acidulé au sucré.",
          "Un rapide aperçu de l'arbre lui-même :",
          "La valeur de la carambole va bien au-delà de sa forme distinctive :",
        ],
        [
          "Nephelium lappaceum, le ramboutan, est un arbre tropical de taille moyenne de la famille des Sapindacées, originaire d'Asie du Sud-Est et désormais cultivé ici aussi sur le domaine. Il est proche parent de plusieurs autres fruits tropicaux comestibles, dont le litchi, le longane, le pulasan et le mamoncillo. Son nom vient du mot malais-indonésien 'rambut', qui signifie 'cheveu', en raison des nombreuses épines semblables à des poils qui recouvrent le fruit. L'arbre pousse bien sous les climats chauds et humides aux pluies bien réparties.",
          "Un rapide aperçu de l'arbre lui-même :",
          "La valeur du ramboutan va bien au-delà de sa peau chevelue si particulière :",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["Port de Croissance","Tiges","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Propriétés Médicinales","Importance Écologique"],
        ],
        [
          [],
          ["Hauteur","Feuilles","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Propriétés Médicinales","Importance Écologique"],
          ["Thé Aromatisé à l'Ananas"],
        ],
        [
          [],
          ["Hauteur","Feuilles","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Médecine et Soin des Cheveux","Importance Écologique"],
        ],
        [
          [],
          ["Hauteur","Feuilles","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Propriétés Médicinales","Importance Écologique"],
        ],
        [
          [],
          ["Hauteur","Feuilles","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Propriétés Médicinales","Importance Écologique"],
        ],
        [
          [],
          ["Hauteur","Feuilles","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Bienfaits pour la Santé","Importance Écologique"],
        ],
        [
          [],
          ["Hauteur","Feuilles","Fleurs","Fruit","Habitat"],
          ["Usages Culinaires","Propriétés Médicinales","Importance Écologique"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["Un cactus grimpant ou rampant pouvant atteindre 5 à 10 mètres avec un support.","Tiges vertes, charnues, à section triangulaire, avec de petites épines le long des bords.","Grandes fleurs blanches parfumées, s'épanouissant la nuit, pouvant atteindre 30 centimètres de long.","Fruit ovale ou en forme de poire, à la peau rose ou rouge vif et à la chair blanche ou rouge, mouchetée de minuscules graines noires.","Climats tropicaux et subtropicaux. Préfère un sol sableux ou argileux bien drainé et le plein soleil."],
          ["Se mange frais, s'ajoute aux salades de fruits, aux smoothies et aux desserts, ou se transforme en jus et confitures. Son goût légèrement sucré et sa texture croquante en font une friandise tropicale rafraîchissante.","Riche en antioxydants, en vitamine C et en fibres, le fruit du dragon favorise l'immunité, la digestion et la vitalité de la peau. Ses graines contiennent des acides gras bons pour le cœur.","Ses fleurs fournissent du nectar aux pollinisateurs nocturnes comme les chauves-souris et les papillons de nuit, et sa tolérance à la sécheresse favorise une agriculture durable dans les régions arides."],
        ],
        [
          [],
          ["Jusqu'à 1 à 1,5 mètre de hauteur.","Feuilles longues, en forme d'épée, coriaces, aux bords épineux, formant une rosette dense.","Petites fleurs violettes ou rougeâtres disposées en grappe spiralée compacte qui fusionnent ensuite pour former le fruit.","Un fruit composé formé de baies fusionnées, jaune doré à maturité, couronné d'une touffe de feuilles épineuses.","Climats tropicaux et subtropicaux en plein soleil avec un sol sableux ou argileux bien drainé."],
          ["Se mange frais, pressé, ou utilisé dans des plats, desserts et boissons. Également courant dans les confitures, bonbons, et comme garniture de pizza ou de salade.","Riche en vitamine C, en manganèse, et en enzyme bromélaïne, l'ananas favorise la digestion, renforce l'immunité, et aide à réduire l'inflammation.","Sa culture favorise la conservation des sols et les systèmes agroforestiers. Le feuillage dense de la plante aide à prévenir l'érosion, et ses sous-produits peuvent être utilisés pour l'alimentation animale et le compostage.","Une infusion tropicale alliant la douceur de l'ananas mûr à la richesse douce du thé noir de Ceylan, offrant un équilibre entre saveur fruitée et chaleur du thé. Délicieux chaud ou glacé."],
        ],
        [
          [],
          ["Généralement 15 à 20 mètres de hauteur.","Feuilles dentelées, vert foncé, dont certaines deviennent rouge vif avant de tomber.","Petites fleurs blanches en forme de cloche suspendues en grappes délicates.","Fruit lisse, ovale, vert olive, au goût acidulé ou astringent et à la graine dure.","Forêts tropicales de basse altitude, forêts persistantes et jardins familiaux. Préfère un sol bien drainé."],
          ["Souvent mangé cru, cuisiné dans des currys, ou mariné pour préparer le célèbre 'Weralu Achcharu' sri-lankais. Riche en vitamine C et en antioxydants.","Les feuilles de Weralu sont un traitement capillaire naturel traditionnel pour des cheveux lisses et brillants. Diverses parties de l'arbre sont également utilisées pour la santé digestive et leurs propriétés anti-inflammatoires.","L'arbre favorise la biodiversité locale, fournissant de la nourriture aux oiseaux et insectes frugivores, et constitue une partie vitale des écosystèmes forestiers tropicaux."],
        ],
        [
          [],
          ["5 à 10 mètres de hauteur.","Grandes feuilles profondément lobées, disposées en spirale au sommet du tronc.","Fleurs charnues, cireuses, légèrement parfumées. Peuvent être mâles, femelles ou hermaphrodites.","Une grosse baie à la chair tendre orange ou jaune et à la cavité centrale remplie de graines noires.","Régions tropicales et subtropicales. Nécessite un sol bien drainé et le plein soleil."],
          ["La papaye mûre se mange fraîche ou en salade, et la papaye verte se cuisine comme légume. Les graines sont comestibles avec un goût poivré, et l'enzyme papaïne est utilisée comme attendrisseur de viande.","Riche en vitamines C et A, la papaïne de la papaye facilite la digestion. Des extraits de feuilles sont utilisés dans certaines cultures pour traiter la dengue et les affections cutanées.","L'arbre offre une canopée à croissance rapide et une source de nourriture pour divers oiseaux, chauves-souris frugivores et insectes dans les écosystèmes tropicaux."],
        ],
        [
          [],
          ["Généralement 3 à 10 mètres de hauteur.","Feuilles opposées, simples, elliptiques à ovales, longues de 5 à 15 centimètres avec des nervures proéminentes.","Fleurs blanches, solitaires ou en grappes, avec quatre ou cinq pétales et de nombreuses étamines.","Une baie ronde ou en forme de poire à la peau comestible, à la chair blanche ou rose, et aux nombreuses petites graines.","Climats tropicaux à subtropicaux. Prospère dans les sols bien drainés mais s'adapte à diverses conditions."],
          ["Se mange fraîche ou se transforme en confitures, gelées, jus et pâtes. Le fruit est exceptionnellement riche en vitamine C et en pectine.","Les feuilles de goyavier sont infusées en thé pour traiter la diarrhée et les troubles digestifs. L'écorce et le fruit possèdent aussi des propriétés antimicrobiennes et antioxydantes.","Les goyaviers fournissent de la nourriture à divers oiseaux et mammifères, qui aident à la dispersion des graines, et sont assez robustes pour servir d'espèce pionnière sur des terres dégradées."],
        ],
        [
          [],
          ["5 à 12 mètres de hauteur.","Feuilles composées, longues de 15 à 30 centimètres, aux folioles sensibles.","Petites fleurs en forme de cloche, roses à lilas, groupées en grappes.","Une drupe charnue en forme d'étoile, longue de 5 à 15 centimètres, qui jaunit à maturité.","Régions tropicales et subtropicales. Prospère dans un sol bien drainé en plein soleil."],
          ["Généralement mangée fraîche, utilisée dans les salades de fruits, ou comme garniture. Également pressée, transformée en confiture, ou cuisinée dans des plats asiatiques salés.","Riche en vitamine C, en potassium, et en antioxydants. Soutient le système immunitaire et possède des propriétés anti-inflammatoires.","L'arbre fournit nourriture et habitat à divers oiseaux tropicaux et insectes utiles, contribuant à la biodiversité locale."],
        ],
        [
          [],
          ["12 à 20 mètres de hauteur.","Feuilles persistantes, alternes, longues de 10 à 30 centimètres, avec 3 à 11 folioles.","Petites fleurs sans pétales, en forme de disque, de 2,5 à 5 millimètres, groupées en panicules dressées au bout des rameaux.","Une drupe ronde à ovale à graine unique, longue de 3 à 6 centimètres. Sa peau rougeâtre (rarement orange ou jaune) est couverte d'épines charnues et souples.","Plaines tropicales à forte humidité et aux pluies abondantes. Prospère dans des sols riches, profonds et bien drainés."],
          ["La chair sucrée et juteuse se mange surtout fraîche. Elle sert aussi à faire des confitures et des gelées, ou se conserve au sirop. Les graines sont amères, mais dans certaines cultures, on les fait parfois griller pour les manger.","Les feuilles, l'écorce et la peau du fruit ont été utilisées en médecine traditionnelle contre la fièvre et la diarrhée, et pour garder une peau saine.","Les ramboutaniers favorisent la biodiversité locale en nourrissant divers oiseaux et insectes. Ils occupent aussi une place importante dans les systèmes agroforestiers d'Asie du Sud-Est."],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["Aromatisé Naturellement | Doux et Rafraîchissant | Qualité Premium"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15 minutes",
    },
    "tea-factory": {
      name: "La Fabrique de Thé",
      heroTagline: "Le propre bâtiment principal de l'usine du domaine.",
      sectionHeadings: ["La Fabrique de Thé"],
      sectionBodies: ["Le bâtiment principal de l'usine est l'endroit où la feuille cueillie devient du thé fini, de la pesée jusqu'à l'emballage. Cette étape offre un aperçu de l'atelier de production et des équipements utilisés à chaque étape : pesée, flétrissage, roulage, fermentation (oxydation), séchage, triage du thé (classification) et emballage final, dans cet ordre. Une usine de thé en activité fait fonctionner toute la séquence de la pesée à l'emballage sous un même toit, en synchronisation étroite avec l'arrivée quotidienne des feuilles. La feuille reçue est pesée à son arrivée pour consigner la récolte du jour avant que la transformation ne commence. Les visiteurs qui parcourent l'atelier de production sont priés de porter une charlotte, un masque et des chaussures de protection, conformément aux normes d'hygiène de l'établissement."],
      duration: "10-15 minutes",
    },
    "handmade-factory": {
      name: "Fabrique de Thé Artisanal",
      heroTagline: "Une étagère à plateaux de la propre Fabrique de Thé Artisanal du domaine.",
      sectionHeadings: [
        "Fabrique de Thé Artisanal",
        "Flétrissage et Roulage",
        "Thé Vert, Séchage et le Bâtiment",
        "Ce qui Distingue le Thé Fait Main",
      ],
      sectionBodies: [
        "En plus de la production mécanisée, une partie du thé est entièrement transformée à la main, à chaque étape, sans machine. La plupart des qualités artisanales spéciales du domaine, dont le Golden Tip, le Silver Tip, le White Tea, le Purple Tea, le Pink Tea, le Vita Glow, le Blooming Tea noué à la main, et des mélanges infusés de fleurs comme le thé au lotus, sont finies ici plutôt que dans la fabrique principale de thé noir. (Le Vita Glow est fait à partir du bourgeon du théier vert, contrairement au bourgeon violet du Golden et Silver Tip.)",
        "Ici, le flétrissage se fait naturellement, dans un petit bac surveillé avec un hygromètre, sans les ventilateurs à air forcé de la fabrique principale, faisant descendre l'humidité à environ 50 % avant le roulage. La feuille est ensuite roulée à la main sur un plateau, jugée au toucher plutôt qu'à l'horloge. Pour les grosses commandes en gros, de petits rouleaux mécaniques prennent le relais pour le même usage, le roulage manuel seul ne pouvant suivre le rythme des volumes.",
        "Une machine dédiée au thé vert, qui cuit la feuille à la vapeur et la presse, s'occupe séparément de cette qualité, bien qu'elle soit actuellement hors service pour une petite réparation. Une fois cuite à la vapeur, la feuille repose à l'extérieur pour perdre son humidité de surface, puis est étirée et roulée à la main pour en faire ressortir la couleur, la force, l'arôme et le goût, avant un dernier passage au séchoir. Le temps de séchage varie d'un petit producteur à l'autre. Le petit four du bâtiment sert aussi de fournil pour des en-cas à base de thé comme des biscuits. Le séchage, effectué juste après le roulage, se fait ici sur deux séchoirs distincts : l'un traditionnel au bois, l'autre électrique. Chacun peut contenir 34 plateaux, tous deux également utilisés pour d'autres produits en petites séries, de la cardamome au clou de girofle en passant par le gingembre.",
        "Cette étape explique ce qui distingue le thé fait main de la production en ligne de fabrique. Le roulage et la transformation à la main produisent des lots plus petits avec plus de variation entre les feuilles, souvent appréciés pour leur caractère distinctif. Les thés faits main se répartissent en deux grandes catégories. La première est celle des fermentés, façon thé noir (reconnaissables à leur couleur noire), qui incluent le Purple Tea malgré son bourgeon d'origine inhabituel. La seconde est celle des non fermentés comme le White Tea, qui sautent entièrement la fermentation et passent directement au séchage.",
      ],
      duration: "10 minutes",
    },
    "tea-center": {
      name: "Centre du Thé",
      heroTagline: "Des visiteurs dégustant du thé au comptoir de dégustation du domaine.",
      sectionHeadings: [
        "Centre du Thé",
        "Infusion et Dégustation",
        "Qualités Quotidiennes et Thé de Supermarché",
        "Les Qualités les Plus Fines et Marchés d'Exportation",
        "Mélanges d'Herbes et d'Épices",
      ],
      sectionBodies: [
        "La visite se termine au centre du thé, où un jury de dégustation contrôle chaque lot, pas seulement ici mais aussi plus tôt, chaque fois que le thé quitte la fabrique principale pour le marché local ou arrive pour l'emballage, à la recherche de défauts comme une sur-fermentation, une sous-fermentation ou un brûlage. Tout ce qui échoue avant la vente est écarté, et même les problèmes mineurs sont notés pour orienter la production future. Sont exposées ici deux autres spécialités en petites séries de la fabrique artisanale, le Flower Chakra et le Tea Coin.",
        "Ces thés artisanaux peuvent être réinfusés jusqu'à trois fois avec de l'eau chauffée à environ 80 °C plutôt que bouillante. Chaque infusion dure environ 2, 5 et 8 minutes respectivement, avec de l'eau chaude fraîche à chaque fois, contrairement au thé noir standard, infusé une seule fois à pleine ébullition. La dégustation suit une méthode proche de celle du vin : d'abord sentir, puis aspirer bruyamment pour faire passer le thé sur les papilles gustatives situées sur les côtés de la langue avec une bouffée d'air. Le jury crache plutôt que d'avaler en dégustant jusqu'à 50 thés par jour, même si les visiteurs sont invités à réellement boire ce qu'ils goûtent. Un thé noir correctement infusé nécessite environ 2,5 à 3 minutes d'infusion couverte, pas juste une immersion rapide.",
        "Le BOPF et le BOPF Special sont les qualités que la plupart des Sri-Lankais boivent au quotidien. Le Dust et le Dust 1, les qualités les plus basses, ne partent jamais vers les marchés d'exportation. Ils finissent typiquement, avec un colorant ajouté, dans les sachets de thé bon marché de supermarché, d'où la couleur qui apparaît dès l'immersion plutôt qu'après une infusion correcte. Une grande partie de ce qui se vend en supermarché est aussi mélangée à du thé moins cher acheté ailleurs, contrairement aux thés non mélangés et à origine unique du domaine.",
        "Les qualités les plus fines, FF Extra Special, FF Special, FBOP, ne proviennent que d'environ 1 % de la récolte, la partie la plus immature du bourgeon, et se vendent autour de 25 dollars les 100 g. Des qualités plus volumineuses comme l'OPA et l'OP tournent plutôt autour de 5-6 dollars les 200 g. Les particules blanches de pointe visibles dans les meilleures qualités ajoutent une douceur supplémentaire et vont surtout aux acheteurs européens, tandis que les marchés arabes préfèrent généralement une tasse plus forte.",
        "Au-delà du thé, le domaine mélange son propre thé vert et noir (environ 90 %) avec des herbes locales (environ 10 %) : gotukola, heenbovitiya et moringa. Il fabrique aussi des thés épicés Masala, Cannelle et Gingembre à partir de ses propres épices. La recette du masala utilise sept épices sri-lankaises, dont la cardamome, la cannelle, le gingembre et le poivre noir (le reste reste secret). Pour le thé au lait, le masala ou le BOP sont recommandés.",
      ],
      duration: "10-15 minutes",
    },
    "coconut-field": {
      name: "Champ de Cocotiers",
      heroTagline: "L'« Arbre de Vie », un géant côtier dont presque rien ne se perd.",
      sectionHeadings: ["À propos du Cocotier", "Caractéristiques", "Usages et Bienfaits", "Une Pause Noix de Coco"],
      sectionBodies: [
        "Le cocotier (Cocos nucifera) est un grand palmier de la famille des Arecaceae. Il est largement cultivé dans les régions côtières tropicales du monde entier. Connu comme l'« Arbre de Vie », chacune de ses parties est utile : de son fruit nourrissant et de son eau rafraîchissante à son bois, ses feuilles et ses fibres. L'arbre prospère dans les sols sableux et bien drainés et peut résister à une forte salinité, ce qui le rend courant le long des côtes.",
        "Un aperçu rapide du palmier lui-même :",
        "La valeur du cocotier va bien au-delà du fruit lui-même :",
        "Cette étape s'accompagne d'une dégustation pratique de ce qui vient d'être décrit. Les visiteurs se voient offrir une noix de coco royale (king coconut) fraîche, ouverte sur place et bue directement à la paille, encore fraîche de l'arbre.",
      ],
      itemHeadings: [
        [],
        ["Hauteur", "Feuilles", "Fleurs", "Fruit", "Habitat"],
        ["Usages Culinaires", "Propriétés Médicinales", "Importance Écologique"],
      ],
      itemBodies: [
        [],
        [
          "Jusqu'à 30 mètres de haut.",
          "Grandes frondes plumeuses, longues de 4 à 6 mètres.",
          "Petites fleurs jaunâtres disposées en inflorescences ramifiées.",
          "Une grande drupe à une seule graine (la noix de coco) avec une bourre fibreuse et une coque dure renfermant la chair blanche et l'eau de coco.",
          "Zones côtières tropicales. Prospère dans les sols sableux et salins en plein soleil.",
        ],
        [
          "L'eau de coco est une boisson rafraîchissante, et la chair blanche (coprah) est utilisée en cuisine, en pâtisserie et pour l'extraction d'huile. Le lait et la crème de coco sont essentiels dans les cuisines tropicales.",
          "L'huile de coco a des propriétés antimicrobiennes et hydratantes. L'eau de coco hydrate et est riche en électrolytes, favorisant la santé rénale et cardiaque.",
          "Les cocotiers aident à stabiliser les sols côtiers et à prévenir l'érosion. Ils offrent ombre et habitat à de nombreux organismes côtiers et soutiennent les écosystèmes locaux.",
        ],
      ],
      duration: "5-10 minutes",
    },
    introduction: {
      name: "Introduction au Thé de Ceylan",
      heroTagline: "Le Symbole de Qualité du thé de Ceylan, vu sur un panneau du domaine.",
      sectionHeadings: [
        "Thé de Ceylan : Symbole de Qualité",
        "Du Café au Thé",
        "La Naissance d'une Industrie",
        "Thé de Ceylan de Basses Terres",
        "Un Accueil Traditionnel",
      ],
      sectionBodies: [
        "Depuis le début des années 1800, le nom « Ceylan » est synonyme de thé. L'histoire du thé de Ceylan remonte à la domination britannique au Sri Lanka, il y a plus de deux cents ans.",
        "Le premier théier recensé au Sri Lanka est arrivé en 1824, lorsque les Britanniques ont rapporté un théier de Chine et l'ont planté dans le Jardin Botanique Royal de Peradeniya à des fins non commerciales. En 1839, d'autres cultures de thé sont arrivées d'Assam et de Calcutta à des fins expérimentales. La véritable naissance des plantations de thé au Sri Lanka est venue avec le déclin de l'unique industrie prospère de l'île jusqu'alors : celle du café. En 1869, les florissantes plantations de café du Sri Lanka ont été frappées par une nouvelle maladie végétale appelée rouille du caféier, et l'industrie caféière a été anéantie en moins d'une décennie. C'est ainsi qu'a commencé la culture massive du thé au Sri Lanka.",
        "L'histoire du thé de Ceylan a commencé en 1867, sur un terrain de 19 acres du domaine de Loolecondera à Kandy. Il a été planté par l'Écossais James Taylor, ancien planteur de café, dans le cadre d'une expérience de diversification. Au fil des années, elle s'est développée pour devenir les sept régions théicoles du Sri Lanka : Kandy, Uva, Ruhuna (Sud), Udapussellawa, Nuwara Eliya, Dimbula et Sabaragamuwa.",
        "Le thé de hautes terres (au-dessus d'environ 1 200 m, comme à Nuwara Eliya et Uva) tend à être délicat et aromatique. Le thé de basses terres (en dessous d'environ 600 m, comme celui produit ici) est généralement plus fort et plus foncé. Cette plantation est une productrice de basses terres, ou « Pahatharata », située précisément dans la région théicole de Ruhuna, l'une des trois classifications géographiques du thé de Ceylan, aux côtés des hautes terres (« Udarata ») et des terres moyennes (« Medarata »).",
        "Les visiteurs sont traditionnellement accueillis par « Ayubowan », une salutation cingalaise signifiant « puissiez-vous vivre longtemps », parfois en personne par le président du domaine lui-même, Anura Athukorala.",
      ],
      duration: "5-10 minutes",
    },
    "jaggery-palm": {
      name: "Palmier à Jaggery (Kithul)",
      heroTagline: "D'un imposant palmier à queue de poisson au sirop et au jaggery traditionnels du Sri Lanka.",
      sectionHeadings: ["À propos du Palmier Kithul", "Caractéristiques", "Usages et Bienfaits"],
      sectionBodies: [
        "Le palmier kithul (Caryota urens), ou palmier à queue de poisson, est un palmier grand et élégant que l'on trouve au Sri Lanka, en Inde et dans d'autres pays tropicaux d'Asie, apprécié pour ses usages multiples. Son produit le plus notable est la sève sucrée récoltée sur ses tiges florales, bouillie pour produire le sirop et le jaggery de kithul traditionnels. L'arbre est également connu pour son tronc solide et fibreux et ses belles feuilles en forme de queue de poisson.",
        "Un aperçu rapide du palmier lui-même :",
        "La valeur du palmier kithul va bien au-delà de son sirop et de son jaggery :",
      ],
      itemHeadings: [
        [],
        ["Hauteur", "Feuilles", "Fleurs", "Fruit", "Habitat"],
        ["Usages Culinaires", "Propriétés Médicinales", "Importance Écologique"],
      ],
      itemBodies: [
        [],
        [
          "De 12 à 20 mètres de haut.",
          "Grandes feuilles bipennées aux folioles en forme de queue de poisson, longues de 3 à 5 mètres.",
          "Fleurs blanc crème portées en longues grappes pendantes, du sommet du tronc vers le bas.",
          "Petit fruit rond portant des cristaux irritants à sa surface. Non comestible.",
          "Forêt tropicale humide, vallées humides et versants de collines ombragés du Sri Lanka et du sud de l'Inde.",
        ],
        [
          "La sève sucrée est bouillie pour produire le sirop et le jaggery de kithul, des édulcorants traditionnels sri-lankais. La même sève peut aussi être fermentée en toddy ou distillée en arrack, et la moelle intérieure peut fournir un amidon proche du sagou.",
          "Le sirop de kithul est considéré, dans la tradition sri-lankaise, comme un tonique énergétique naturel et on lui attribue des propriétés antioxydantes et anti-inflammatoires. La sève est utilisée en médecine traditionnelle pour favoriser la digestion et réduire la fatigue.",
          "Le palmier kithul soutient la biodiversité en offrant habitat et ombre dans les forêts tropicales. Ses racines profondes aident à prévenir l'érosion des sols dans les régions vallonnées et humides et contribuent à la stabilité des bassins versants.",
        ],
      ],
      duration: "5-10 minutes",
    },
    pruning: {
      name: "Taille",
      heroTagline: "Les propres panneaux du domaine, marquant ses deux étapes de taille.",
      sectionHeadings: ["Taille"],
      sectionBodies: ["Avant la taille, le domaine laisse délibérément le théier pousser pendant un certain temps plutôt que de le couper immédiatement. Ainsi, la nouvelle pousse peut se développer pleinement et l'arbuste accumule des réserves nutritives. La taille ne commence qu'une fois cette accumulation terminée, en coupant l'arbuste jusqu'à une hauteur d'environ le genou. Des panneaux sur place identifient cela comme deux étapes nommées : la première coupe croisée (Palamu Haras Kapuma) ramène le théier à environ 9-12 pouces (22-30 cm), et la seconde coupe croisée (Dewana Haras Kapuma) le laisse repousser jusqu'à environ 16-18 pouces (40-45 cm). Laisser d'abord l'arbuste pousser, plutôt que de le tailler selon un calendrier fixe sans tenir compte de son état, donne à la plante le temps d'acheminer les nutriments vers le haut avant d'être coupée."],
      duration: "5 minutes",
    },
    polytunnel: {
      name: "Tunnel de Culture et Serre",
      heroTagline: "Le propre tunnel maraîcher du domaine, déjà en train de faire pousser ses premières cultures.",
      sectionHeadings: ["À propos du Tunnel de Culture et de la Serre", "Arrosage et Irrigation", "Calendrier des Récoltes", "Tête de Contrôle de Fertirrigation", "Malu Miris (Poivron)", "Amu Miris (Piment)", "Nai Miris", "Gedi Gowa (Chou)", "Athu Gowa (Chou Rouge)", "Bonchi (Haricots Verts)", "Raabu (Radis)", "Carotte", "Poireau", "Concombre", "Plant de Tomate"],
      sectionBodies: [
        "À côté d'une serre déjà existante, le domaine construit un tunnel maraîcher pour cultiver tout un assortiment de légumes qui lui sont propres. On y trouve des piments Scotch Bonnet et piments verts, poivrons, cornichons, tomates, poivrons doux, choux, radis, haricots verts, poireaux, oignons nouveaux et carottes, entre autres. Une fois terminé, les hôtes séjournant à la villa ou au cabana pourront cueillir eux-mêmes, frais, les légumes cultivés ici. La couverture semi-transparente d'un tunnel maraîcher fonctionne un peu comme le verre d'une serre, retenant la chaleur et laissant passer la lumière tout en empêchant les fortes pluies de mousson et de nombreux nuisibles courants d'entrer. Ces conditions permettent au domaine de cultiver des légumes qu'il ne pourrait autrement pas gérer de façon fiable en plein champ, et de prolonger la saison de culture au-delà de ce que permettent les planches en plein air.",
        "Chaque culture suit son propre programme d'arrosage, alternant l'irrigation goutte à goutte au niveau des racines et la brumisation par le haut selon le stade de croissance. La brumisation aide surtout à la germination précoce et au rafraîchissement pour des cultures comme la carotte et le radis, tandis que le goutte-à-goutte devient la méthode principale une fois la fructification commencée, comme pour la tomate. Les deux méthodes répondent à des besoins différents. La brumisation maintient l'air et la surface du sol suffisamment humides pour que les jeunes graines et les semis s'établissent. Le goutte-à-goutte, une fois les plantes plus grandes, apporte l'eau directement à la zone racinaire, utilisant moins d'eau au total et gardant les feuilles sèches pour réduire le risque de maladies fongiques.",
        "Le temps avant la première récolte varie fortement selon la culture, d'à peine 25 à 35 jours pour le radis jusqu'à 90 à 120 jours pour le poireau, si bien qu'il devrait toujours y avoir quelque chose à cueillir dans le tunnel, presque à tout moment de la saison. Cultiver côte à côte un aussi large éventail de légumes à maturation rapide et lente est en soi un choix délibéré, puisque cela échelonne naturellement les récoltes plutôt que d'avoir tout prêt ou terminé en même temps.",
        "Cette tête de contrôle alimente les lignes goutte-à-goutte qui desservent chaque sac de culture. Elle comprend un filtre pour retenir les sédiments, un manomètre, des vannes d'arrêt pour isoler des sections de tuyauterie, et deux réservoirs d'engrais équipés d'un injecteur venturi qui dose l'engrais liquide directement dans l'eau d'irrigation à son passage, de sorte que chaque plante reçoit eau et nutriments en un seul passage.",
        "Avec ses feuilles ovales luisantes et pointues poussant en paires opposées, ce plant est Malu Miris, une variété de poivron (Capsicum annuum). Il pousse ici dans un sac de culture rempli de fibre de coco, avec un tuyau goutte-à-goutte déjà amené jusqu'à sa base.",
        "Ce plant est Amu Miris, une variété de piment (Capsicum annuum). À ce stade précoce, ses feuilles sont presque impossibles à distinguer de celles du poivron, puisque les deux appartiennent à la même espèce cultivée pour des usages différents.",
        "Le nom Nai Miris signifie 'piment cobra' en cingalais. C'est Capsicum chinense, une espèce différente et généralement plus piquante que les autres piments du domaine, apparentée à des variétés comme l'habanero et le Scotch Bonnet.",
        "Les feuilles plus rondes, à l'aspect légèrement cireux, de ce plant appartiennent à Gedi Gowa, ce qui signifie littéralement 'chou boule'. C'est le chou pommé commun (Brassica oleracea var. capitata), mis en terre ici bien avant que sa pomme ne commence à se former.",
        "Les feuilles rouge-violacé de ce plant appartiennent à Athu Gowa, ce qui signifie littéralement 'chou branchu'. C'est une variété de chou plus lâche, sans pomme (Brassica oleracea var. acephala), contrairement au type pommé.",
        "Ces larges feuilles en forme de cœur appartiennent à Bonchi, des haricots verts (Phaseolus vulgaris). Une fois lancée, c'est une culture grimpante, avec un port de croissance bien différent des légumes bas qui l'entourent.",
        "Ce minuscule plant, encore au stade cotylédon, est Raabu, un radis (Raphanus sativus). C'est l'une des cultures les plus rapides du tunnel à atteindre la récolte, prête en à peine 25 à 35 jours.",
        "La carotte (Daucus carota subsp. sativus) se reconnaît déjà à ce stade précoce à ses premières feuilles fines, semblables à des brins d'herbe, bien différentes des larges feuilles cotylédonaires des autres légumes cultivés ici.",
        "Le poireau (Allium ampeloprasum) émerge sous la forme d'une seule feuille fine, parmi les cultures les plus lentes du tunnel à atteindre la récolte. Cela peut prendre jusqu'à 90 à 120 jours après la plantation.",
        "Les deux larges feuilles cotylédonaires arrondies de ce plant sont celles d'un concombre de salade (Cucumis sativus), avant l'apparition de ses vraies feuilles, plus proches d'une forme de cœur.",
        "Ce plant de tomate présente déjà les feuilles lobées, dentées et légèrement duveteuses caractéristiques de la plante. La tomate est justement la culture citée plus tôt comme exemple de celles qui passent de la brumisation au goutte-à-goutte une fois la fructification commencée.",
      ],
      duration: "5 minutes",
    },
    "mushroom-hut": {
      name: "Cabane à Champignons",
      sectionHeadings: ["Un Jardin Différent", "Les Variétés de Pleurotes", "Substrat et Mycélium", "Cycle de Récolte", "Valeur Nutritionnelle et Bienfaits pour la Santé"],
      sectionBodies: [
        "Aux côtés de ses cultures de thé, d'épices et de fruits, le domaine entretient une cabane dédiée aux champignons. C'est une petite structure ombragée construite pour maintenir les conditions sombres, fraîches et humides dont les champignons ont besoin pour fructifier, plutôt que le soleil et la circulation d'air pour lesquels le reste des jardins est cultivé.",
        "La cabane est aménagée pour cultiver plusieurs variétés de pleurotes : le Pleurote Américain (Pleurotus pulmonarius), le Pleurote du Bhoutan, le Pleurote Noir, le Pleurote Rose (Pleurotus djamor), et le Champignon Abalone (Pleurotus cystidiosus). Tous sont cultivés sur un substrat de paille ou de sciure plutôt que dans la terre, et appartiennent au genre Pleurotus. On les reconnaît à leurs chapeaux en forme d'éventail ou d'huître qui poussent en étagères denses et superposées directement à partir du substrat plutôt que sur des tiges individuelles. La couleur est le principal élément distinguant une variété d'une autre, du blanc et gris au rose, à l'or ou au presque noir, tandis que la saveur douce et légèrement savoureuse reste globalement la même pour toutes.",
        "La culture commence par le substrat lui-même : paille ou sciure, le même matériau à la base de l'approche économique et fondée sur les déchets du domaine. Celui-ci est trempé et pasteurisé à la chaleur pour éliminer les moisissures et bactéries concurrentes, avant d'être mélangé avec du mycélium semence, du grain entièrement colonisé par le mycélium du champignon, puis emballé dans des sacs ou des blocs perforés. Ces blocs sont ensuite laissés dans le noir pendant deux à trois semaines pour la 'course du mycélium', durant laquelle le mycélium blanc se propage dans tout le substrat. Ce n'est qu'ensuite que les conditions sombres, fraîches et humides de la cabane prennent le relais pour déclencher la fructification.",
        "Cultiver des champignons de cette manière est un moyen économique et durable pour une exploitation de se diversifier au-delà de sa culture principale, utilisant souvent des déchets agricoles comme la paille comme milieu de culture. Un seul lot de substrat produit plusieurs récoltes sur plusieurs semaines. Chaque bloc produit généralement deux à quatre de ces vagues de récolte, espacées d'environ une à deux semaines, la première vague étant la plus abondante et les rendements diminuant ensuite. Les champignons sont détachés en grappes entières par torsion plutôt que coupés, car les moignons restants peuvent pourrir et favoriser une contamination qui gâcherait la vague suivante.",
        "La signalétique du domaine met en avant l'aspect nutritionnel de chaque variété : le Pleurote Américain, le Pleurote Rose et le Champignon Abalone sont chacun décrits comme riches en protéines, vitamines et antioxydants, avec des bienfaits axés sur le soutien immunitaire, la santé cardiaque et digestive, la réduction de l'inflammation et la baisse du cholestérol.",
      ],
      duration: "5 minutes",
    },
  },
  zh: {
    plucking: {
      name: "采摘",
      heroTagline: "游客在庄园自家茶园里亲手采茶。",
      sectionHeadings: ["采摘"],
      sectionBodies: ["每一片茶叶都始于茶园，采茶工会将每根新梢采到员工所称的\"deka hamara\"，即两叶半，常常是三叶半，而不是严格的\"一芽两叶\"标准。正是这种精细的采摘标准赋予了锡兰茶其细腻的特质。较粗老的叶片则留在茶树上。红茶与绿茶所采摘的确切叶片数量有所不同。只使用最嫩的新梢。手工采摘既保护茶树，又能挑选出风味物质浓度最高的叶片，这是机器在这种品质水平上无法替代的。"],
      duration: "茶叶全年每日采摘，并在数小时内送往工厂以保持新鲜。",
    },
    withering: {
      name: "萎凋",
      sectionHeadings: ["装填萎凋槽", "12小时周期", "水分流失", "萎凋为何重要"],
      sectionBodies: [
        "从茶园运来的茶叶会先称重，以记录当日采收量。之后薄薄地摊放在长85英尺、宽6英尺的萎凋槽中。每条萎凋槽都配有一台46英寸的风扇，以每分钟960转的速度运转，将空气强行送穿茶叶，持续带走水分，这就是庄园所称的“现代”萎凋工艺。以每平方英尺约2.5公斤的装载量计算，一条萎凋槽可容纳约1,250公斤鲜叶。",
        "茶叶在槽中停留12小时，每4小时人工翻动一次。在此周期内槽底会加热3至4小时，清晨卸出之前还会再松动一次。萎凋后的茶叶在送去揉捻之前会再次称重。",
        "每100公斤鲜叶大约要去除43公斤水分，这一数字是通过在一平方英尺的箱子里测试2.5公斤茶叶来验证的。这样一来，茶叶的水分含量会保持在57%至58%之间，变得柔软有韧性，可以揉捻而不会破碎。",
        "萎凋使叶片水分均匀分布，并使天然酶开始引发日后形成茶叶香气和色泽的化学变化。",
      ],
      duration: "此阶段持续整整12小时，茶叶每4小时翻动一次。",
    },
    rolling: {
      name: "揉捻",
      sectionHeadings: ["扭转与破壁", "第一次揉捻", "第二次揉捻", "揉捻为何重要"],
      sectionBodies: [
        "萎凋后的茶叶通过揉捻机，扭转并破坏叶片的细胞壁，释放出锁在其中的汁液和精油，并将茶叶揉碎成细小的颗粒。茶叶的外形和茶汤的浓度就在此阶段形成。",
        "两台进料揉捻机各自处理280公斤萎凋叶。第一次揉捻以每分钟30至32转的速度进行20分钟。产生的“朵利”（揉捻后的茶叶颗粒）随后经传送带送到装有金属网的解块机，最细小的颗粒作为“头子茶”落下并送去发酵。",
        "未能通过筛网的茶叶则沿传送带送至两台二级揉捻机，进料量比原本的280公斤减少12%至14%。这里会再进行一次20分钟、转速为每分钟32转的揉捻，之后产生的“二子茶”不经筛分直接送去发酵。",
        "破坏细胞壁使酶暴露于氧气中，从而引发氧化。揉捻的力度和时长决定了成品茶的浓度和外观。多次揉捻中的第一次是轻柔的“预处理”揉捻，目的是让扭转成形的茶叶颗粒先裹上茶叶自身的汁液，再进行更用力的揉捻。",
      ],
      duration: "共两次揉捻，每次20分钟（总计40分钟）：第一次转速为每分钟30至32转，第二次为每分钟32转。",
    },
    fermentation: {
      name: "发酵（氧化）",
      sectionHeadings: ["茶叶氧化", "保持房间洁净", "从绿转铜", "精准把控时间", "红茶、绿茶、白茶与乌龙茶"],
      sectionBodies: [
        "揉捻后的茶叶，头子茶和二子茶均包括在内，被摊放在保持25至30°C的凉爽潮湿房间中氧化2.5小时。加湿器会维持足够的空气湿度，以使反应顺利进行。",
        "房间必须保持绝对清洁，不得有细菌、积水或陈叶，因为细菌会终止酶的活性，破坏茶汤的色泽、浓度和品质。",
        "在这2.5小时内，绿色的叶片逐渐变成古铜色，充分形成红茶特有的色泽、口感和香气。这一变化完全来自天然氧化，不含任何染色剂或添加剂。",
        "这是决定风味最关键的一步。时间把控必须精准：氧化不足茶汤会寡淡，氧化过度则会使茶汤变得平淡无味。",
        "这也是本厂各类茶叶的区别所在。红茶依次经过萎凋、揉捻、发酵，再到烘焙。绿茶则完全跳过发酵，只经过萎凋、揉捻、干燥，口感更温和，主要因其更柔和、近乎药用的特质而被饮用。白茶则跳过萎凋和发酵这两道工序，直接从鲜叶进入蒸制和干燥。本厂不生产乌龙茶，导游将其描述为一种类似红茶的发酵茶，通过反复蒸制和手工揉搓而非机械揉捻制成。",
      ],
      duration: "头子茶和二子茶的发酵均需2.5小时，之后茶叶便进入干燥工序。",
    },
    drying: {
      name: "干燥（烘焙）",
      sectionHeadings: ["进入干燥机", "6个区段，21分钟", "找到恰当的平衡", "成果", "锁住新鲜度", "环环相扣的条件链"],
      sectionBodies: [
        "进入干燥机之前，发酵后的茶叶会先被松动。随后茶叶通过热风干燥机，由主风扇抽入柴火加热产生的热风，进风温度保持在120°C至130°C之间。这会瞬间停止氧化，并锁住茶叶的特质。",
        "干燥机内部分为6个区段。茶叶从最上层的托盘经这些区段逐层落到下方托盘，在前后翻动中向前移动，恰好在21分钟后出料。此时出风温度应约为80°C（约140°F至150°F）。",
        "正是这一组合，进风120-130°C、出风80°C、耗时21分钟，才是干燥机设计要维持的状态，也正是它让茶叶恰当地转黑。若进风温度低于120°C，即便通过减薄茶叶厚度使出风温度达到100°C，茶叶仍会干燥不足并偏褐色。若进风温度升至150°C而出风温度却降至75°C，茶叶则会变得潮湿、如同被闷煮，而非正常干燥。",
        "在正确的设定下，出来的便是我们熟悉的乌黑、干脆的茶叶。参观者会立刻感受到高温，这是整个厂区中最热的区域之一。",
        "烘焙在恰当的时刻停止化学变化，并将水分从约45-50%降至约2-3%，这对茶叶在储存和运输过程中保持新鲜至关重要。",
        "不过，成品茶叶的最终重量和品质并非仅取决于干燥机。它取决于一整条环环相扣的条件链：优质鲜叶、恰当的萎凋、正确的制作工艺、成功的发酵（这是其中最关键的一步），以及最后干燥机中的正确处理。",
      ],
      duration: "茶叶在严格保持的进风与出风温度循环下，恰好用21分钟通过烘干机。",
    },
    sorting: {
      name: "分级筛选",
      heroTagline: "庄园自家的茶叶等级标牌，展示每个等级是如何划分的。",
      sectionHeadings: [
        "分级筛选",
        "按新梢位置分级",
        "分级设备",
        "等级、价值与出口",
        "市场标记与等级名称",
        "产出率与成品比例",
      ],
      sectionBodies: [
        "绿茶和红茶都源自完全相同的茶树和茶叶。真正将它们区分开的是发酵（氧化）这一步骤：红茶要经过这一步，绿茶则跳过它。这家茶厂的产量大多是红茶。",
        "干燥的茶叶经过分级机时，会一次性根据它来自原始嫩芽的哪个部位而被分开：柔嫩、易折断的芽尖和最上层的叶片，仅占每根嫩芽的约2%，会成为FBOPF Extra Special，这是最优、也是最昂贵的等级。位置更靠下的叶片会成为BOP和Pekoe这类浓郁的等级。最成熟、位置最低的叶片会成为Dust，无法使用的茎梗和碎屑则作为废料被剔除。",
        "那台分级机还配备了一套带摄像系统的色选机，能够分辨出茶叶和花朵等颗粒，将不属于成品的东西过滤掉。由于斯里兰卡的产茶以红茶为主，这一步正是用来剔除残留的、发酵不完全的棕色颗粒和茎梗碎片。不同网目大小的筛网，以每英寸的方孔数量来衡量，从最粗的每英寸3孔到最细的每英寸60孔不等，会在多次筛选中进一步按颗粒大小把茶叶分成约21个不同的等级。一台静电分离器会给滚轴上残留的棕色茎梗碎片施加静电，以便将它们分拣出来，专用机械还会把废茶从批次中彻底剔除。这里的任何颜色或特性都不是来自染料或添加剂，而完全来自天然加工。",
        "茶叶的价值取决于它在新梢上的位置，而不仅仅是叶片大小。叶片位置越高、越嫩，等级和价格就越高。通常出现在加香茶包里的并不是优质茶叶，而是茶末（Dust）等级。像FBOPF Extra Special这样的顶级茶，由于在出口市场上价值极高，很少在本地销售。",
        "除了新梢位置和网目大小之外，分选后的茶叶还会被划分为三个市场类别：First Mark、Second Mark和Third Mark。这里生产的主要等级包括OPA、OP、OP1、BOP1、FBOP、FF1、FF、Pekoe、Pekoe1、BOP Special、BOPA、FF Extra Special、Extra Special 1和FF Special，而价值较低的次级茶则归入1A、BM、BP、FNGS和BT等类别。",
        "平均而言，100公斤鲜叶大约能产出21.5公斤成品、已包装的红茶，即约21.5%的产出率，其余部分则因水分蒸发和分选时剔除的废茶而损耗。根据标准茶叶局测试指南，每生产1公斤成品茶大约需要4.65公斤鲜叶。该厂力求主要等级至少占产量的65%，次级茶不超过20%，其余则归入Second Mark等类别。",
      ],
      duration: "分级在机器上连续进行，每批大约需要30至45分钟。",
    },
    packing: {
      name: "包装",
      heroTagline: "游客在庄园自家的包装区。",
      sectionHeadings: ["称重、试饮与封装", "包装区的各个等级", "各等级的袋重", "从茶厂到拍卖会", "密封包装为何重要", "等级与市场的匹配"],
      sectionBodies: [
        "分级后的茶叶经过称重、品质试饮，然后密封进衬有铝箔的防潮包装中，包装上印有茶厂的名称和标志、注册编号、锡兰茶标志以及食品安全证书。",
        "包装区并排存放着多个成品等级：Dust（主要用于茶包）、OP1、Pekoe、BOP（Broken Orange Pekoe）和OP（Orange Pekoe）。其中OP1和OP在阿拉伯语市场尤其受欢迎，Pekoe则在俄罗斯和伊朗广为人知。这里生产的最稀有、最珍贵的等级是SFOPE1，一种被称为「Flowery Tippy」的等级，因其中含有取自嫩芽最顶端的淡银色毫尖碎片而得名。它更多是因其细腻的品质而非浓烈口感而受到推崇。",
        "袋子的重量也因等级而异：同样大小的袋子能装下比Dust这类细密紧实的茶（约58公斤）多得多的重量，而像OPE这种更蓬松、多叶的等级则只能装约30公斤。",
        "茶厂大多将成品茶交给科伦坡的茶叶经纪公司，其中包括Forbes & Walker、Akbar Brothers和Finlays等名字，由他们送往科伦坡茶叶拍卖会，买家在那里购入，往往在进一步加值后以自己的品牌出口。以阿图科拉拉自己的名义直接出口的情况也存在，但主要是应海外买家偶尔的特殊订单。",
        "密封包装能保护茶叶免受潮气和异味影响，保留住整个工序中每一个环节精心积累而成的风味。",
        "不同国家对茶叶的需求各不相同。有些人偏好浓烈涩口的茶汤，有些人则不然，因此一款等级取自嫩芽的哪个部位，实际上是根据各个出口市场的口味来匹配的。例如，阿拉伯语市场专门要求那些在他们本国日常饮用习惯之外的特定等级。以经纪商销售为主而非直接出口，意味着后续的国际运输和品牌事务通常由外部买家来处理。",
      ],
      duration: "最后一批茶叶在分级当天即可完成包装，准备发货。",
    },
    cinnamon: {
      name: "肉桂种植园",
      heroTagline: "从芬芳的常绿树，到本厂自制的肉桂茶。",
      sectionHeadings: ["关于肉桂树", "特征", "剥取肉桂皮：工具与流程", "益处", "肉桂茶产品"],
      sectionBodies: [
        "肉桂（Cinnamomum verum）又称“真肉桂”或锡兰肉桂，是樟科的一种小型常绿乔木，原产于斯里兰卡和印度南部。真正具有商业价值的是树的内层树皮，经过剥皮、晒干后卷成人们熟悉的肉桂卷。只要有排水良好的土壤和稳定的热带降雨，这种树还能提供树叶和精油，两者都在全球烹饪和传统医学中备受推崇。",
        "简单了解一下这种树本身：",
        "采下的枝条要放置约一天，使树皮松动后才开始剥皮。这是历代剥皮工人传承下来的手艺。所用的工具简单却不可或缺：",
        "肉桂的价值远不止于厨房：",
        "本厂并未将全部肉桂作为原料香料出售，还将其作为增值原料用于自有茶系列，调配成两款高端肉桂茶，均以天然斯里兰卡肉桂精制而成，带来纯净芳香的品饮体验。更广泛地说，肉桂行业通常还会把树皮和树叶加工成其他增值产品，例如用于烹饪、化妆品和芳香疗法的树皮油和叶油、肉桂粉，以及食品级油树脂。",
      ],
      itemHeadings: [
        [],
        ["高度", "叶片", "花朵", "果实", "生境"],
        ["卡塔（大刀）", "加纳科卡塔（刮刀）", "塔拉纳科卡塔（剥皮刀）", "皮塔拉丹达（黄铜棒）", "卡图拉（剪刀）", "安吉利科普瓦（护指套）", "量尺"],
        ["食用价值", "药用价值", "生态意义"],
        ["肉桂茶", "风味肉桂茶"],
      ],
      itemBodies: [
        [],
        [
          "高约10至15米。",
          "叶片光亮呈椭圆形，长7至18厘米，每片叶子都有三条明显的主脉，揉搓后会散发辛香气味。",
          "淡绿白色至黄色的小花，簇生成松散、略带香气的圆锥花序。",
          "约一厘米长、深紫至黑色的小核果，内含单一种子。",
          "湿润的热带常绿林，气候温暖，土壤排水良好且富含黏土。",
        ],
        [
          "一种钩形大刀，用于将采下的枝条截成所需长度，并在进行精细剥皮工序前先沿树皮纵向劈开。",
          "一种带短柄的钩形工具，沿枝条刮去薄而粗糙的外层树皮，之后才开始真正的剥皮。僧伽罗语中'gaanawa'意为'刮'。",
          "一种小巧的弯刀，用来沿树皮长度划开已松动的内层树皮，并将其整条完整地从木质枝干上剥离下来。僧伽罗语中'thalanawa'意为'剥'。",
          "一根光滑的圆形金属棒，从划开的树皮下方伸入，沿枝条全长将树皮与木质部分轻轻分离，而不使其撕裂。",
          "用于将剥下的树皮条修剪成统一长度，之后再卷起晾干。",
          "套在手指上的保护罩，用于长时间使用锋利的剥皮工具时防止割伤。",
          "一种带刻度的量杆，用于在裁剪和准备卷制树皮条时测量并标记统一的长度。",
        ],
        [
          "广泛用于甜咸菜肴、饮品和烘焙食品中。与市面上常见的、树皮更厚更浓烈的桂皮品种相比，锡兰肉桂的甜味更为柔和细腻。",
          "具有抗氧化、抗炎和抗菌特性，传统上用于帮助调节血糖、促进消化和支持心脏健康。其精油在传统医学和芳香疗法中也有悠久的应用历史。",
          "这些树木有助于维持热带森林的生物多样性，为传粉昆虫提供花蜜，并支撑起让当地农民得以与其他作物一同可持续种植的农林复合系统。",
        ],
        [
          "纯正锡兰肉桂与优质茶叶相融合，带来温暖舒缓、香料味淡雅的饮品。适合餐后小憩，也适合清晨提神。",
          "融入天然肉桂风味与芳香草本的独特拼配，呈现甜、香、辛三者和谐之美。本厂招牌拼配之一。",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100%天然 | 不含人工香精 | 香气浓郁", "天然调味 | 顺滑清爽 | 高端品质"],
      ],
    },
    "ginger-turmeric": {
      name: "生姜种植园",
      heroTagline: "从芬芳的热带根茎，到本厂自制的生姜茶。",
      sectionHeadings: ["关于生姜", "特征", "益处", "生姜茶产品"],
      sectionBodies: [
        "生姜（Zingiber officinale）是姜科的一种多年生草本植物，在包括斯里兰卡和印度在内的热带及亚热带地区广泛种植。最具价值的是地下根茎，数百年来一直被用作香料和药材。生姜在温暖潮湿、土壤肥沃且排水良好的气候中生长旺盛，在众多文化的传统饮食和草药医学中都占据重要地位。",
        "简单了解一下这种植物本身：",
        "生姜的价值远不止于厨房：",
        "本厂出产两款生姜茶，均以优质斯里兰卡生姜精制而成，带来天然辛香、清爽提神的品饮体验。",
      ],
      itemHeadings: [
        [],
        ["高度", "叶片", "花朵", "果实", "生境"],
        ["食用价值", "药用价值", "生态意义"],
        ["生姜茶", "风味生姜茶"],
      ],
      itemBodies: [
        [],
        [
          "高约1至1.5米。",
          "叶片细长呈披针形，长15至30厘米，沿茎交替排列。",
          "淡黄绿色的小花，唇瓣呈紫色，生长在从根茎抽出的独立花茎上。",
          "在栽培中较少结果。果实为含有数枚种子的小蒴果。",
          "温暖潮湿的气候，半阴环境，土壤肥沃且排水良好。",
        ],
        [
          "新鲜与干燥的生姜是全球饮食中不可或缺的食材，因其辛辣香浓的风味与香气，广泛用于咖喱、汤品、甜点、饮品和酱汁中。",
          "含有姜辣素等生物活性成分，具有抗炎、抗氧化和助消化的功效，常用于缓解恶心、促进消化和减轻感冒症状。",
          "生姜种植支持可持续的农业系统，丰富土壤生物多样性，并为热带地区的小农提供了收入来源。",
        ],
        [
          "纯正锡兰茶浸入天然生姜精华，带来提神醒脑、香气四溢的饮品。非常适合舒缓喉咙、帮助消化。",
          "生姜与草本风味的美妙融合，每一口都带来温暖、清新与平衡之感。是自然与风味的真正和谐。",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100%天然 | 不含人工香精 | 香气浓郁", "天然调味 | 顺滑清爽 | 高端品质"],
      ],
    },
    turmeric: {
      name: "姜黄种植园",
      heroTagline: "从地下的金黄根茎，到调味料、染料与传统药材。",
      sectionHeadings: ["关于姜黄", "特征", "用途与益处"],
      sectionBodies: [
        "姜黄（Curcuma longa）是姜科多年生草本植物，原产于南亚。主要因其根茎而被种植，根茎经煮沸、晒干、磨成粉后即为人们熟知的鲜黄色姜黄粉。这种植物在温暖潮湿、排水良好且土壤肥沃的环境中长势良好，数百年来一直被视为香料、天然染料与传统药材而备受重视。",
        "植株本身的简要介绍：",
        "姜黄的价值远不止其根茎的色泽：",
      ],
      itemHeadings: [
        [],
        ["株高", "叶片", "花朵", "果实", "栖息地"],
        ["食用价值", "药用特性", "生态重要性"],
      ],
      itemBodies: [
        [],
        [
          "株高可达1米。",
          "大型鲜绿色长圆形叶片，从根茎基部长出，带有长长的叶柄。",
          "淡黄色至白色的花朵，密集排列成锥形花穗，外围有绿色苞片包裹。",
          "内含大量种子的小型干燥蒴果。在栽培植株上较为少见。",
          "降雨适中、有部分遮荫的热带及亚热带地区。",
        ],
        [
          "姜黄被广泛用作咖喱、汤品、米饭料理及酱汁中的香料，为食物增添温暖的泥土芳香与金黄色泽，也用于姜黄奶、姜黄茶等饮品中。",
          "姜黄含有姜黄素，这是一种具有强抗氧化和抗炎特性的天然化合物，传统上用于支持关节健康、帮助消化、增强免疫力，并促进皮肤健康。",
          "姜黄种植有助于可持续农业。其茂密的叶片有助于减少水土流失，且常与其他作物间作，以改善土壤健康和生物多样性。",
        ],
      ],
      duration: "5-10分钟",
    },
    bee: {
      name: "蜜蜂",
      heroTagline: "大自然不知疲倦的传粉者，在庄园各处辛勤劳作。",
      sectionHeadings: ["关于蜜蜂", "特征", "栖息地与习性"],
      sectionBodies: [
        "蜜蜂（Apis mellifera）是世界上最重要的传粉昆虫之一，以其卓越的团队协作、蜂蜜产量以及在各地生态系统中不可或缺的作用而备受赞誉。这种带条纹的小型昆虫拥有两对翅膀、一根蜇针和敏锐的嗅觉，早已适应了几乎遍布各大洲的高度组织化的群体生活。",
        "简单了解一下蜜蜂的特点：",
        "蜜蜂栖息于何处，以及它们为何如此重要：",
      ],
      itemHeadings: [
        [],
        ["俗称", "飞行速度", "心率", "翅膀", "记忆力", "主要特征"],
        ["自然栖息地", "食性与习性", "保护现状"],
      ],
      itemBodies: [
        [],
        [
          "俗称蜜蜂。",
          "飞行速度可达每小时24公里（约15英里）。",
          "极高的新陈代谢使其心率保持在每分钟约150至200次。",
          "两对透明翅膀每秒可振动多达230次。",
          "出色的记忆力帮助蜜蜂识别花朵、蜂巢位置和气味。",
          "身体较小，带有黄黑相间的条纹，拥有两对翅膀、一根蜇针、复眼，以及敏锐的嗅觉。",
        ],
        [
          "遍布世界各地的草地、花园、林地、果园和农场，根据种类不同，会在树洞、人造结构或地下洞穴中筑巢。",
          "蜜蜂主要以花蜜为能量来源，以花粉为蛋白质来源。它们是高度社会化的昆虫，与蜂王、工蜂和雄蜂一起群居生活，在传粉过程中发挥着至关重要的作用。",
          "由于农药使用、栖息地丧失、疾病和气候变化，许多蜜蜂种群数量正在下降，因此保护工作现集中于可持续农业、减少农药使用以及保护自然栖息地。",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "手工精品茶",
      heroTagline: "庄园自家的手工茶等级标牌。",
      sectionHeadings: [
        "手工精品茶",
        "Golden Tip与Silver Tip",
        "White Tea与Purple Tea",
        "Pink Tea与Vita Glow",
        "混合茶与稀有性",
        "Flower Chakra与Tea Coin",
      ],
      sectionBodies: [
        "除了标准红茶之外，庄园还生产稀有的手工精制茶。这些茶大多在独立的手工茶厂手工完成，而不是在主要的红茶生产线上。因此这些等级也被称为「手工精品茶」：它更接近一门手艺，而非批量生产。其中许多来自一种独特的紫色嫩芽，即TRI 2043，这是茶叶研究所培育的一个品种。它的颜色来自花青素。这是一个低产品种，因此并非每个斯里兰卡庄园都种植它。",
        "Golden Tip取自这种嫩芽完全成熟的芽头，Silver Tip则取自同一嫩芽颜色更浅、尚未成熟的芽头。细密的银色绒毛让Silver Tip得名，也带来一丝微光。只需称重芽头，萎凋几个小时，然后烘干。这是比全发酵茶更简单的工艺，能得到一杯略带甜味、花香、口感丝滑的茶汤。",
        "White Tea取自嫩芽的两叶半，完全不经过萎凋。它以蒸青和烘干代替发酵和揉捻，不像红茶那样处理。成品是一种加工程度很轻、天然带甜的味道，汤色浅淡，口感丝滑，带有花香，并天然富含抗氧化物质。Purple Tea采摘方式相同，但与White Tea不同，要经过完整的红茶工艺：萎凋、揉捻、发酵。风味更接近乌龙茶：比红茶清淡，但比绿茶少了几分青草味，咖啡因含量相对较低，天然富含抗氧化物质。",
        "Pink Tea起初几乎无色，就像White Tea一样，只有加入几滴青柠汁后才会变成粉红色。柑橘会触发同一种赋予嫩芽颜色的花青素色素发生变色。它也很适合加几滴蜂蜜，建议做成冰茶饮用，同样天然富含抗氧化物质。而Vita Glow则不是用紫色嫩芽，而是用普通绿色嫩芽的芽头制成。",
        "庄园还制作附加值混合茶，例如用莲花窨制的茶，以及用同样的嫩芽手工绑扎而成的绽放茶（Blooming Tea）。这些精品茶的采摘和加工数量远少于标准红茶，这正是它们更为稀有珍贵的原因。可在品茶柜台询问是否可以品尝。这些等级中的大多数既可以用紫色新梢，也可以用普通绿色新梢制作，不过庄园大多使用紫色新梢。",
        "这里制作最费工的两款产品是小批量特色茶：Flower Chakra，一种手工卷制的红茶环，每个约用两根嫩芽制成，以及Tea Coin。一个人一天只能手工卷制约25克其中一种，这也是它们如此昂贵的原因，它们大多被富裕的茶叶爱好者当作纪念品购买，而非日常饮用。包括Purple Tea在内，大部分手工产品都是按订单小批量制作，而非持续大批量生产。",
      ],
      duration: "5分钟",
    },
    "pahatharata-manufacturing": {
      name: "低地茶制作（南部）",
      heroTagline: "游客参观庄园自家的工厂车间。",
      sectionHeadings: ["低地与高地加工工艺对比", "CTC：压碎-撕裂-揉卷"],
      sectionBodies: [
        "像本庄园这样的低地（“Pahatharata”）庄园的制茶方式与内陆高地庄园不同。本次游览中此前逐一介绍过的庄园自身生产流程正印证了这一点：这里的揉捻是将茶叶揉碎成细小紧实的颗粒，而不是像正统工艺那样揉成完整的茶叶。这正是CTC（压碎-撕裂-揉卷）加工的标志性特征。本站是对低地这种方式在采茶、加工与分级方面所代表意义的简要回顾。",
        "CTC（压碎-撕裂-揉卷）通过机械方式将茶叶加工成细小紧实的颗粒，造就了低地锡兰红茶浓烈爽口的特点。这正是本次游览此前在揉捻和分级站点所见到的那种茶叶颗粒。",
      ],
      duration: "10-15分钟",
    },
    "organic-cultivation": {
      name: "有机茶种植",
      heroTagline: "近距离了解庄园自家有机种植的TRI 2043茶树。",
      sectionHeadings: ["TRI 2043：庄园的有机种植"],
      sectionBodies: ["这座庄园以有机方式种植的茶树品种是TRI 2043，一种由茶叶研究所培育的中国型品种，以紫色嫩芽著称，这种颜色来自花青素色素，而非通常的绿色。这里不使用合成农药或化肥种植的成熟TRI 2043茶树，已经在供应Golden Tip、Silver Tip、白茶（White Tea）、紫茶（Purple Tea）和粉茶（Pink Tea）等特色茶品。这与茶叶苗圃里较年幼的TRI 2043插条不同，那些插条仍在试种阶段，尚未获批大规模种植。TRI 2043天生产量偏低，这也是由它制成的特色茶品产量如此稀少的原因。有机认证通常需要连续数年无化学品种植才能获得认证，在此期间产量始终低于常规管理的茶园。"],
      duration: "5-10分钟",
    },
    "clonal-tea": {
      name: "克隆茶",
      heroTagline: "庄园自己挂牌标注的部分克隆品种试验茶树。",
      sectionHeadings: ["克隆茶", "克隆茶为何更贵", "茶树品种", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["一些备受追捧的茶叶来自克隆植株，即通过扦插繁殖自单一优良母株，而非种子繁殖。本站介绍克隆茶的繁殖方式，以及它为何能卖出高价。茶叶研究所（TRI）针对不同需求培育克隆品种。有些是为了耐旱或耐雨并提高产量，有些则是为了那些红尖或绿尖的嫩芽，这类嫩芽备受手工特色茶的青睐。像TRI 2023、TRI 2025、TRI 2026这样广泛种植、高产的品种，在茶园和家庭园圃中都很常见；而更稀有的特色品种则大多种植在大型茶园中，用于手工制茶，而非日常种植。尽管这些TRI编号看起来像年份，但它们其实只是分配的编号，并非各品种发布的年份。", "克隆繁殖能保留优良母株的确切特性。最优质的克隆茶往往产量非常有限。红尖或绿尖特色品种的嫩芽会被手工采摘，用于制作Golden Tips、Silver Tips等稀有茶品，茶园通常会为此多付约每公斤100卢比，高于普通采摘叶片的价格。", "庄园偏爱由茶叶研究所（TRI）培育的高产、抗病虫害克隆品种，包括TRI 2000系列和T65，因为它们在当地土壤和气候条件下表现稳定可靠。TRI 4049是由斯里兰卡茶叶研究所培育的高产茶树品种，适合中低海拔地区种植。它是山茶（Camellia sinensis）的无性繁殖品种，以生长旺盛、叶色深绿、抗病性强而著称。TRI 4049可制成滋味明亮、香气浓郁的茶汤，适用于CTC工艺和传统工艺茶叶生产，是补植和商业种植的热门选择。", "几行之外，这株挂牌的茶树是TRI 3069，另一个斯里兰卡茶叶研究所登记的品种，与TRI 4049种植在一起，以便苗圃比较两者在这片土壤上的表现，再决定是否大规模种植。", "TRI 3055也种植在同一片试验区内。这里每一株茶苗品种都单独挂牌记录，工厂正是借此积累自己的数据，判断哪些品种真正值得推广，而不仅仅依赖名声。", "TRI 4053是这片试验区中的最后一个品种。让多个登记品种并排种植、逐一挂牌，是茶园在正式大面积种植某一品种之前的标准做法。", "TRI 2022同样种植在这片品种试验区内，挂牌编号，和邻近的植株一样受到追踪记录。在同一块地上并排种植多个登记品种，正是苗圃借以积累哪些品种表现最好的真实证据的方法。", "TRI 2043 位于这一排稍靠后的位置。和这片试验地里的其他编号植株一样，它也在被培育和观察，尚未决定是否值得大面积种植。", "TRI 4006 是同一品种试验区中的又一株。苗圃为每个品种保留各自明确标记的位置，方便随时间追踪比较其生长情况。", "位于试验区边缘的TRI 3025，紧邻一块双语的“茶树品种”标牌和一块注明日期的种植纪念牌。这里挂牌标注的植株，共同构成了苗圃判断哪些品种值得推广的实际依据。"],
      duration: "5-10分钟",
    },
    "shade-management": {
      name: "遮荫树管理",
      heroTagline: "庄园自家两棵挂牌标注的遮荫树，就长在茶丛之间。",
      sectionHeadings: ["遮荫树管理"],
      sectionBodies: ["茶树需要均衡的阳光：过强会灼伤叶片，过暗则无法生长。因此庄园通过在茶丛间种植两层遮荫树来调节这一点。低层遮荫树，当地称为马库拉塔（拉达帕、瓦塔马拉），种植在靠近茶丛的位置，用以调节地表温度、保持土壤水分，并充当天然防风屏障。银合欢（Albizia）等高层遮荫树则是树冠宽阔的高大乔木，可在庄园大片区域内过滤强烈的直射阳光，同时通过落叶等有机物滋养土壤。庄园管理人员会根据季节和海拔定期修剪这两层遮荫树以精细调节遮荫程度，并记录每种遮荫树种与茶树品种的植物学名称和特征，以保护生物多样性和作物健康。"],
      duration: "5分钟",
    },
    "unique-fruits": {
      name: "斯里兰卡特色水果",
      heroTagline: "从岛屿自己的果园出发，近距离了解其中一些最引人注目的作物。",
      sectionHeadings: ["斯里兰卡的水果","认识水果"],
      sectionBodies: [
        "斯里兰卡的气候孕育了种类繁多、其他地方少见的水果，其中许多就种植在茶树和其他庄园作物旁边。请从下方选择一种水果，近距离了解这里种植的一种水果。",
        "选择一种水果查看完整详情：",
      ],
      fruitNames: ["火龙果","菠萝","锡兰橄榄（维拉鲁）","木瓜","番石榴","杨桃","红毛丹"],
      fruitSectionHeadings: [
        ["关于火龙果","特征","用途与益处"],
        ["关于菠萝植株","特征","用途与益处","菠萝茶产品"],
        ["关于锡兰橄榄树","特征","用途与益处"],
        ["关于木瓜树","特征","用途与益处"],
        ["关于番石榴树","特征","用途与益处"],
        ["关于杨桃树","特征","用途与益处"],
        ["关于红毛丹树","特征","用途与益处"],
      ],
      fruitSectionBodies: [
        [
          "火龙果植株，学名Hylocereus undatus，也叫红龙果或草莓梨，是一种原产于中美洲和南美洲的攀援仙人掌，如今在世界各地温暖气候地区广泛种植，包括这座庄园。借助支撑柱攀爬生长，其三棱形、带刺、肉质的绿色茎可长到5到10米。它硕大的白色花朵只在夜间绽放，清晨便重新闭合，因此得名「夜之女王」。",
          "简单了解一下这种植物：",
          "火龙果的价值远不止于它引人注目的外观：",
        ],
        [
          "菠萝（Ananas comosus）是凤梨科的一种热带结果植物，原产于南美洲，如今在世界各地热带和亚热带地区广泛种植，包括这座庄园。这种植株围绕中央茎干形成一圈带刺的剑形叶片，中央茎干上结出标志性的果实。它在温暖潮湿、排水良好的土壤中生长旺盛，因其香甜微酸的风味而备受推崇。",
          "简单了解一下这种植物：",
          "菠萝的价值远不止于它香甜的果肉：",
          "庄园还将菠萝用作自家茶系列的增值原料，将其与用天然菠萝精华和优质锡兰茶叶制成的高级调味茶混合在一起。",
        ],
        [
          "锡兰橄榄，学名Elaeocarpus serratus，当地称为维拉鲁（Weralu），是杜英科的一种中大型常绿乔木，原产于印度次大陆和东南亚，这座庄园也有种植。它以光滑的橄榄绿色果实和洁白的小铃铛状花朵著称，在热带气候中生长旺盛，是斯里兰卡家庭花园和低地雨林中常见的树种。",
          "简单了解一下这棵树：",
          "锡兰橄榄的价值远不止于它酸涩的果实：",
        ],
        [
          "木瓜，学名Carica papaya，是番木瓜科的一种小型、分枝稀疏的树，原产于美洲，如今在整个热带地区广泛种植，包括这座庄园。它以香甜、类似甜瓜的果实和有助消化的木瓜蛋白酶而闻名；在适宜的气候下，木瓜生长迅速，全年结果。",
          "简单了解一下这棵树：",
          "木瓜的价值远不止于它香甜的果肉：",
        ],
        [
          "番石榴，学名Psidium guajava，是桃金娘科的一种小型热带常绿灌木或乔木，原产于美洲，如今在世界各地热带和亚热带地区广泛种植，包括这座庄园。它以坚硬的木材和剥落的树皮著称，出产一种营养极为丰富的果实，尤其富含维生素C，其叶子几个世纪以来一直用于传统医药。",
          "简单了解一下这棵树：",
          "番石榴的价值远不止于它芳香的果实：",
        ],
        [
          "杨桃，学名Averrhoa carambola，是原产于东南亚热带地区的一种树木，如今在这座庄园也有种植。它因独特的棱角而得名，横切时会形成完美的星形。整个果实都可食用，包括果皮，口感爽脆，味道从酸到甜不等。",
          "简单了解一下这棵树：",
          "杨桃的价值远不止于它独特的外形：",
        ],
        [
          "红毛丹，学名Nephelium lappaceum，是无患子科的一种中型热带乔木，原产于东南亚，如今在这座庄园也有种植。它与荔枝、龙眼、葡萄桑和曼密罗等几种可食用的热带水果亲缘关系密切。其名称源于马来-印度尼西亚语“rambut”，意为“头发”，指的是果实表面覆盖的众多毛状软刺。这种树在温暖湿润、降雨分布均匀的气候下生长良好。",
          "简单了解一下这棵树：",
          "红毛丹的价值远不止于它醒目的毛茸茸外皮：",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["生长习性","茎","花朵","果实","生境"],
          ["烹饪用途","药用价值","生态重要性"],
        ],
        [
          [],
          ["高度","叶片","花朵","果实","生境"],
          ["烹饪用途","药用价值","生态重要性"],
          ["菠萝风味茶"],
        ],
        [
          [],
          ["高度","叶片","花朵","果实","生境"],
          ["烹饪用途","药用与护发","生态重要性"],
        ],
        [
          [],
          ["高度","叶片","花朵","果实","生境"],
          ["烹饪用途","药用价值","生态重要性"],
        ],
        [
          [],
          ["高度","叶片","花朵","果实","生境"],
          ["烹饪用途","药用价值","生态重要性"],
        ],
        [
          [],
          ["高度","叶片","花朵","果实","生境"],
          ["烹饪用途","健康益处","生态重要性"],
        ],
        [
          [],
          ["高度","叶片","花朵","果实","生境"],
          ["烹饪用途","药用价值","生态重要性"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["一种借助支撑物可长到5到10米的攀援或蔓生仙人掌。","三棱形、绿色、肉质的茎，边缘带有小刺。","硕大、白色、芳香、夜间开花，长度可达30厘米。","椭圆形或梨形果实，外皮呈鲜艳的粉红色或红色，内里是白色或红色果肉，点缀着细小的黑籽。","热带和亚热带气候。偏好排水良好的沙质或壤质土壤及充足的阳光。"],
          ["可生吃，也可加入水果沙拉、奶昔和甜点中，或加工成果汁和果酱。其略带甜味的口感和爽脆的质地使其成为清爽的热带美味。","火龙果富含抗氧化物质、维生素C和膳食纤维，有助于增强免疫力、促进消化和改善肌肤活力。其种子还含有对心脏有益的脂肪酸。","它的花朵为蝙蝠和飞蛾等夜行传粉者提供花蜜，其耐旱特性也有助于在干旱地区实现可持续农业发展。"],
        ],
        [
          [],
          ["高度可达1到1.5米。","细长、剑形、坚韧的叶片，边缘带刺，形成密集的莲座状叶丛。","细小的紫色或红色花朵，排列成紧密的螺旋状花簇，后来融合形成果实。","由多个融合的浆果组成的复合果实，成熟时呈金黄色，顶部有一簇带刺的叶子。","热带和亚热带气候，阳光充足，排水良好的沙质或壤质土壤。"],
          ["可生吃、榨汁，或用于菜肴、甜点和饮料。也常用于果酱、糖果，以及作为披萨或沙拉的配料。","菠萝富含维生素C、锰和菠萝蛋白酶，有助于促进消化、增强免疫力并有助于减轻炎症。","其种植有助于水土保持和农林复合系统。植株茂密的叶丛有助于防止水土流失，其副产品还可用作动物饲料和堆肥。","一款热带茶饮，将成熟菠萝的甜美与锡兰红茶的醇厚完美融合，在果香与茶香之间取得平衡。无论热饮还是冰饮都同样可口。"],
        ],
        [
          [],
          ["通常高15到20米。","锯齿状深绿色叶片，部分叶片在落叶前会变成鲜红色。","细小的白色铃铛状花朵，悬垂成精致的花簇。","光滑的椭圆形橄榄绿色果实，口感酸涩或收敛，内含坚硬的种子。","低地雨林、常绿森林和家庭花园。偏好排水良好的土壤。"],
          ["常生吃，或煮入咖喱菜肴，或腌制成著名的斯里兰卡「维拉鲁腌菜」（Weralu Achcharu）。富含维生素C和抗氧化物质。","维拉鲁的叶子是传统的天然护发方法，可使头发顺滑有光泽。树木的各个部位也用于促进消化健康和抗炎。","这种树支持当地的生物多样性，为食果鸟类和昆虫提供食物，是热带森林生态系统中不可或缺的一部分。"],
        ],
        [
          [],
          ["高5到10米。","大型、深裂的叶片，呈螺旋状排列在树干顶部。","肉质、蜡质、略带香气的花朵。可为雄花、雌花或两性花。","一种大型浆果，果肉柔软呈橙色或黄色，中央空腔内充满黑色种子。","热带和亚热带地区。需要排水良好的土壤和充足的阳光。"],
          ["成熟的木瓜可生吃或加入沙拉，青木瓜则作为蔬菜烹煮。种子可食用，带有胡椒般的辛辣味，木瓜蛋白酶则用作肉类嫩化剂。","木瓜富含维生素C和维生素A，其木瓜蛋白酶有助于消化。在一些文化中，叶片提取物被用于治疗登革热和皮肤病。","这种树为热带生态系统中的各种鸟类、食果蝙蝠和昆虫提供了快速生长的树冠和食物来源。"],
        ],
        [
          [],
          ["通常高3到10米。","对生、单叶，椭圆形至卵形，长5到15厘米，叶脉明显。","白色花朵，单生或簇生，有四到五片花瓣和众多雄蕊。","圆形或梨形浆果，果皮可食用，果肉呈白色或粉红色，内含许多小种子。","热带至亚热带气候。在排水良好的土壤中生长旺盛，但也能适应各种环境条件。"],
          ["可生吃，也可加工成果酱、果冻、果汁和果泥。果实中维生素C和果胶含量异常丰富。","番石榴叶可煮成茶用于治疗腹泻和消化问题。树皮和果实也具有抗菌和抗氧化特性。","番石榴树为多种鸟类和哺乳动物提供食物，帮助传播种子，并且足够顽强，可作为退化土地上的先锋物种。"],
        ],
        [
          [],
          ["高5到12米。","复叶，长15到30厘米，带有敏感的小叶。","小而呈铃铛状的花朵，粉红色至淡紫色，成簇生长。","肉质星形核果，长5到15厘米，成熟时变黄。","热带和亚热带地区；在排水良好的土壤和充足阳光下生长旺盛。"],
          ["通常生吃，用于水果沙拉，或作为装饰。也可榨汁、制成果酱，或用于烹制咸味亚洲菜肴。","富含维生素C、钾和抗氧化物质。有助于支持免疫系统，并具有抗炎特性。","这种树为各种热带鸟类和益虫提供食物和栖息地，为当地生物多样性做出贡献。"],
        ],
        [
          [],
          ["高12到20米。","常绿互生叶，长10到30厘米，具3到11片小叶。","小而无花瓣的盘状花朵，直径2.5到5毫米，生于枝端直立的圆锥花序上。","圆形至椭圆形的单籽核果，长3到6厘米。红色（少数为橙色或黄色）的果皮上覆盖着柔软的肉质软刺。","湿度高、降雨充沛的热带低地。在肥沃、深厚、排水良好的土壤中生长茂盛。"],
          ["甜美多汁的果肉最常直接鲜食。也可制成果酱和果冻，或做成糖水罐头。种子虽然味苦，但在某些文化中偶尔会烤熟后食用。","其叶子、树皮和果皮在传统医学中被用于治疗发烧和腹泻，以及保持皮肤健康。","红毛丹树为各种鸟类和昆虫提供食物，有助于当地的生物多样性。它们在东南亚的农林复合系统中也十分重要。"],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["天然调味 | 顺滑清爽 | 优质精选"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10-15分钟",
    },
    "tea-factory": {
      name: "茶厂",
      heroTagline: "庄园自家的主厂房。",
      sectionHeadings: ["茶厂"],
      sectionBodies: ["主厂房是采摘下来的茶叶经称重直至包装制成成品茶的地方。本站概览工厂车间及各阶段所用的设备，依次为称重、萎凋、揉捻、发酵（氧化）、干燥、茶叶分选（分级）以及最终包装。一座运转中的茶厂在同一屋檐下完成从称重到包装的全部流程，并需与每日采摘量紧密配合。运抵的茶叶会先称重以记录当日采收量，然后才开始加工。按照工厂的卫生标准，参观车间的访客需佩戴发网、口罩，并穿着防护鞋。"],
      duration: "10-15分钟",
    },
    "handmade-factory": {
      name: "手工制茶坊",
      heroTagline: "庄园自家手工茶厂的一个托盘架。",
      sectionHeadings: [
        "手工制茶坊",
        "萎凋与揉捻",
        "绿茶、烘干与建筑",
        "手工茶的独特之处",
      ],
      sectionBodies: [
        "除了机械化生产之外，部分茶叶在每个环节都完全依靠人工处理，不使用机器。庄园大多数手工特色茶品，包括Golden Tip、Silver Tip、White Tea、Purple Tea、Pink Tea、Vita Glow、手工绑扎的Blooming Tea，以及莲花茶等花香混合茶，都是在这里而非主要红茶厂完成的。（Vita Glow取自绿色嫩芽的芽头，与Golden Tip、Silver Tip所用的紫色嫩芽不同。）",
        "这里的萎凋是自然进行的，在一个小槽中用湿度计监测，不使用主厂那种强制通风的风扇，在揉捻前把水分降到约50%。之后茶叶在托盘上手工揉捻，凭手感判断，而不是靠时钟。对于较大的批量订单，会由小型机械揉捻机来完成同样的工作，因为单靠手工揉捻跟不上产量需求。",
        "一台专用的绿茶机，负责蒸青和压制茶叶，单独处理这个品类，不过目前因小故障暂停使用。蒸青之后，茶叶被放在室外散去表面水分，再经拉伸手工揉捻以激发其色泽、力度、香气和滋味，最后送入烘干机完成最后一道工序。烘干时间因小生产者而异。这座建筑里的小烤炉还兼作烘焙房，用来制作以茶为原料的小吃，比如饼干。揉捻后立即进行的烘干，在这里由两台独立的烘干机完成：一台传统柴火烘干机，一台电力烘干机。每台可容纳34个托盘，两台也都用于豆蔻、丁香、生姜等其他小批量产品。",
        "这一站介绍了手工茶与流水线生产茶的区别所在。手工揉捻和手工处理产出的批次更小，叶片之间差异更大，也因这种独特个性而常受青睐。手工茶大致分为两大类。一类是像红茶一样经过发酵的（可通过其黑色辨认），Purple Tea尽管原料嫩芽特殊，也属于这一类。另一类是不发酵的，例如White Tea，完全跳过发酵直接进入烘干。",
      ],
      duration: "10分钟",
    },
    "tea-center": {
      name: "茶叶中心",
      heroTagline: "游客在庄园自己的品茶柜台品尝茶叶。",
      sectionHeadings: [
        "茶叶中心",
        "冲泡与品鉴",
        "日常等级与超市茶",
        "最上乘的等级与出口市场",
        "草本与香料混合茶",
      ],
      sectionBodies: [
        "行程的终点是茶叶中心，一支品茶小组会在这里检查每一批茶，此前也是如此：每当茶叶离开主厂运往本地市场，或送来包装时，都要接受检查，查找过度发酵、发酵不足或烘焦等缺陷。任何在出售前未通过检验的茶叶都会被剔除，即使是细微的问题也会被记录下来，以指导未来的生产。这里还展出了手工茶厂的另外两款小批量特色产品：Flower Chakra和Tea Coin。",
        "这类手工茶可以用约80°C的热水（而非沸水）冲泡多达三次，每次用新鲜热水，分别约2、5、8分钟。这不同于标准红茶，后者只用滚沸的水冲泡一次。品茶遵循一种与品酒类似的方法：先闻香，再吸气啜饮，让茶汤掠过舌头两侧的味蕾。品茶小组一天最多品鉴50款茶，会吐出而不是咽下，不过访客倒是可以真正喝下自己品尝的茶。正确冲泡的红茶需要加盖浸泡约2.5到3分钟，而不只是快速一蘸。",
        "BOPF和BOPF Special是大多数斯里兰卡人日常饮用的等级。而最低等级的Dust和Dust 1从不出口，它们通常会加入色素，最终出现在廉价的超市茶包里。这也是为什么茶包一浸入水中颜色就立刻显现，而不是等到充分浸泡之后。超市里出售的许多茶叶还会与从别处购入的更便宜茶叶混合，不同于庄园自家未经混合的单一原产地茶叶。",
        "最上乘的等级（FF Extra Special、FF Special、FBOP）仅取自约1%的收成，是嫩芽中最不成熟的部分，每100克售价约25美元。而OPA、OP等更粗大的等级，每200克售价约5到6美元。最上乘等级中可见的白色芽尖颗粒增添了额外的甜味，大多销往欧洲买家，而阿拉伯市场则更偏好口感更浓的茶。",
        "除了茶叶，庄园还将自家的绿茶和红茶（约90%）与本地草本（约10%：积雪草、灰莉叶和辣木叶）混合，并用自家香料制作Masala、肉桂和姜味香料茶。Masala配方使用七种斯里兰卡香料，其中包括豆蔻、肉桂、姜和黑胡椒（其余成分保密）。奶茶推荐使用Masala茶或BOP茶。",
      ],
      duration: "10-15分钟",
    },
    "coconut-field": {
      name: "椰园",
      heroTagline: "「生命之树」，一种几乎全身都不会被浪费的海岸巨树。",
      sectionHeadings: ["关于椰子树", "特征", "用途与益处", "椰子款待"],
      sectionBodies: [
        "椰子树（Cocos nucifera）是棕榈科的一种高大棕榈树，广泛种植于世界各地的热带沿海地区。被誉为「生命之树」，它的每一部分都物尽其用，从营养丰富的果实、清凉解渴的椰子水，到木材、叶片与纤维。这种树在排水良好的沙质土壤中长势良好，并能耐受高盐分，因此在海岸线一带十分常见。",
        "棕榈树本身的简要介绍：",
        "椰子树的价值远不止果实本身：",
        "这一站带来一次亲身体验，正好呼应上文所述。游客会获赠一颗新鲜的王椰（king coconut），当场切开，插上吸管直接饮用，椰子仍带着刚从树上摘下的清凉。",
      ],
      itemHeadings: [
        [],
        ["株高", "叶片", "花朵", "果实", "栖息地"],
        ["食用价值", "药用特性", "生态重要性"],
      ],
      itemBodies: [
        [],
        [
          "株高可达30米。",
          "大型羽状叶片，长4至6米。",
          "小型淡黄色花朵，排列成分枝花序。",
          "一种大型单籽核果（椰子），外覆纤维状果皮，内有坚硬果壳，包裹着白色果肉与椰子水。",
          "热带沿海地区；在阳光充足、排水良好的沙质盐碱地中长势良好。",
        ],
        [
          "椰子水是一种清凉饮品，白色果肉（椰干）可用于烹饪、烘焙及榨油。椰奶与椰浆是热带菜肴中不可或缺的食材。",
          "椰子油具有抗菌与保湿特性。椰子水能补充水分并富含电解质，有助于肾脏与心脏健康。",
          "椰子树有助于稳固海岸土壤、防止水土流失。它们为众多沿海生物提供遮荫与栖息地，支持当地生态系统。",
        ],
      ],
      duration: "5-10分钟",
    },
    introduction: {
      name: "锡兰茶导览",
      heroTagline: "庄园招牌上可见的锡兰茶质量标志。",
      sectionHeadings: [
        "锡兰茶：品质的象征",
        "从咖啡到茶",
        "一个产业的诞生",
        "低地锡兰茶",
        "传统的迎接",
      ],
      sectionBodies: [
        "自19世纪初以来，“锡兰”这个名字便与茶叶密不可分。锡兰茶的历史可追溯至斯里兰卡的英国殖民统治时期，距今已有两百多年。",
        "斯里兰卡有记录的第一株茶树出现于1824年，当时英国人从中国带来一株茶树，种植在佩拉德尼亚皇家植物园内作非商业用途。1839年，又有更多茶叶作物从阿萨姆和加尔各答引入进行试种。然而，斯里兰卡茶园的真正诞生，源于该岛当时唯一成功产业咖啡业的衰落。1869年，斯里兰卡繁荣的咖啡种植园遭受一种名为咖啡锈病的新植物病害侵袭，斯里兰卡的咖啡产业在不到十年间彻底覆灭。斯里兰卡的大规模茶叶种植由此拉开序幕。",
        "锡兰茶的故事始于1867年，由苏格兰籍前咖啡种植园主詹姆斯·泰勒（James Taylor）在康提鲁勒康德拉庄园（Loolecondera Estate）的19英亩土地上进行的一次多元化种植试验。历经岁月，它发展成斯里兰卡如今的七大产茶区：康提、乌瓦、鲁哈纳（南部）、乌达普塞拉瓦、努沃勒埃利耶、丁布拉和萨伯拉加姆瓦。",
        "高地茶（海拔约1200米以上，如努沃勒埃利耶和乌瓦地区）通常口感细腻、香气高扬。低地茶（海拔约600米以下，如本庄园所产）则通常更为浓烈、色泽更深。本庄园属于低地（“Pahatharata”）茶产区，具体位于鲁哈纳产茶区内，这是锡兰茶三大地理分类之一，另两类为高地（“Udarata”）与中地（“Medarata”）。",
        "访客通常会以「Ayubowan」受到迎接，这是一句意为「愿您长寿」的僧伽罗语问候语，有时还会由庄园主席阿努拉·阿图科拉拉（Anura Athukorala）亲自接待。",
      ],
      duration: "5-10分钟",
    },
    "jaggery-palm": {
      name: "基图尔糖棕（贾格里糖）",
      heroTagline: "从高耸的鱼尾棕榈到斯里兰卡传统的糖浆与贾格里糖。",
      sectionHeadings: ["关于基图尔棕榈", "特征", "用途与益处"],
      sectionBodies: [
        "基图尔棕榈（Caryota urens），又称鱼尾棕榈，是一种高大优雅的棕榈树，广泛分布于斯里兰卡、印度及其他热带亚洲国家，因其多种用途而备受重视。其最著名的产物是从花梗中采集的甜树液，经熬煮后制成传统的基图尔糖浆与贾格里糖。这种树还以其粗壮的纤维状树干和美丽的鱼尾状叶片而闻名。",
        "棕榈树本身的简要介绍：",
        "基图尔棕榈的价值远不止其糖浆与贾格里糖：",
      ],
      itemHeadings: [
        [],
        ["株高", "叶片", "花朵", "果实", "栖息地"],
        ["食用价值", "药用特性", "生态重要性"],
      ],
      itemBodies: [
        [],
        [
          "株高12至20米。",
          "大型二回羽状叶，小叶呈鱼尾状，长3至5米。",
          "乳白色花朵呈长长的下垂花穗，从树干顶端向下依次开放。",
          "果实小巧浑圆，表面带有刺激性结晶。不可食用。",
          "斯里兰卡及南印度的热带雨林、湿润山谷及有遮荫的山坡。",
        ],
        [
          "甜树液经熬煮后制成基图尔糖浆与贾格里糖，均为斯里兰卡传统甜味剂。同样的树液也可以发酵成托迪酒或蒸馏成亚力酒，树干内部的髓心还可提取类似西谷米的淀粉。",
          "在斯里兰卡传统中，基图尔糖浆被视为天然滋补品，据信具有抗氧化和抗炎特性。树液在传统医学中用于帮助消化、缓解疲劳。",
          "基图尔棕榈通过为热带森林提供栖息地和遮荫，支持生物多样性。其深长的根系有助于防止多山潮湿地区的水土流失，并有助于维护流域的稳定性。",
        ],
      ],
      duration: "5-10分钟",
    },
    pruning: {
      name: "修剪",
      heroTagline: "庄园自家的标牌，标示出其两个修剪阶段。",
      sectionHeadings: ["修剪"],
      sectionBodies: ["在修剪之前，庄园会特意让茶树先生长一段时间，而不是立刻剪短。这样可以让新梢充分长出，使茶树积累养分。只有在这种养分积累完成之后，才会开始修剪，将茶树剪至大约膝盖的高度。现场的标牌将其标注为两个命名阶段：第一次十字修剪（Palamu Haras Kapuma）将茶丛剪至约9-12英寸（22-30厘米），第二次十字修剪（Dewana Haras Kapuma）则让它重新长到约16-18英寸（40-45厘米）。让茶树先自然生长，而不是不顾其状态按固定时间表修剪，可以让茶树有时间在被剪短之前把养分向上输送。"],
      duration: "5分钟",
    },
    polytunnel: {
      name: "塑料大棚与温室",
      heroTagline: "庄园自家的塑料大棚，已经种下了第一批作物。",
      sectionHeadings: ["关于塑料大棚与温室", "浇水与灌溉", "采收时间", "施肥灌溉控制头", "马鲁米里斯辣椒（灯笼椒）", "阿姆米里斯辣椒（青辣椒）", "奈米里斯辣椒", "格迪高瓦（卷心菜）", "阿图高瓦（红卷心菜）", "邦奇（四季豆）", "拉布（萝卜）", "胡萝卜", "韭葱", "黄瓜", "番茄幼苗"],
      sectionBodies: [
        "在现有温室之外，庄园正在搭建一座塑料大棚，用于种植自家的各种蔬菜。其中包括苏格兰帽椒和青辣椒、灯笼椒、小黄瓜、番茄、彩椒、卷心菜、萝卜、四季豆、韭葱、香葱以及胡萝卜等。建成后，入住别墅或小木屋的客人将能够亲手采摘这里新鲜种植的蔬菜。塑料大棚半透明的覆盖层的作用很像温室的玻璃，既能锁住温度、透进阳光，又能挡住强劲的季风雨水和许多常见害虫。正是这样的环境，让庄园得以种植那些在露天地里难以稳定生长的蔬菜，并比露天栽培延长了种植季节。",
        "每种作物都遵循自己的浇水方式，根据生长阶段在根部滴灌和上方喷雾之间交替进行。喷雾主要有助于胡萝卜、萝卜等作物的早期发芽和降温，而一旦番茄等作物开始结果，滴灌就会成为主要的浇水方式。这两种浇水方式各有用途。喷雾能让空气和土壤表面保持足够的湿度，帮助幼小的种子和秧苗扎根。滴灌则在植株长大后将水直接送到根部，既能整体节约用水，又能让叶片保持干燥，从而降低真菌病害的风险。",
        "不同作物达到首次采收所需的时间差异很大，短则萝卜只需25至35天，长则韭葱需要90至120天，因此大棚里几乎在整个种植季节的任何时候都应该有可采摘的蔬菜。将生长速度有快有慢的多种蔬菜混合种植在一起，本身就是一种有意的安排，因为这样可以让收成自然地错开，而不是所有作物同时成熟，或同时结束。",
        "这个控制头为通向每个种植袋的滴灌管供水，包括一个用于滤除沉积物的过滤器、一个压力表、用于隔离各段管道的截止阀，以及两个配备文丘里注入器的肥料罐，可在灌溉水流经时将液体肥料直接注入其中，让每株植物在同一次灌溉中同时获得水分和养分。",
        "这株幼苗叶片呈光滑的尖椭圆形，成对生长，是马鲁米里斯，一种灯笼椒（辣椒属，Capsicum annuum）。它种植在装满椰糠的种植袋中，根部已经接上了滴灌管。",
        "这株幼苗是阿姆米里斯，一种辣椒（Capsicum annuum）。在这个早期阶段，它的叶片与灯笼椒的叶片几乎无法区分，因为两者属于同一物种，只是种植用途不同。",
        "奈米里斯这个名字在僧伽罗语中意为'眼镜蛇辣椒'。它是Capsicum chinense，与庄园其他辣椒不同的一个物种，通常更为辛辣，与哈瓦那辣椒、苏格兰帽椒等品种关系密切。",
        "这株幼苗更圆、略带蜡质光泽的叶片属于格迪高瓦，字面意思是'球形卷心菜'。它就是常见的结球卷心菜（Brassica oleracea var. capitata），早在叶球开始形成之前很久就已经种下。",
        "这株幼苗红紫色的叶片属于阿图高瓦，字面意思是'分枝卷心菜'。它是一种更为松散、不结球的卷心菜品种（Brassica oleracea var. acephala），有别于结球型。",
        "这些宽大的心形叶片属于邦奇，即四季豆（Phaseolus vulgaris）。它一旦开始生长便会攀爬，生长习性与周围低矮的蔬菜截然不同。",
        "这株仍处于子叶阶段的小幼苗是拉布，即萝卜（Raphanus sativus）。它是大棚里生长最快、最早能采收的作物之一，最快只需25至35天就能采收。",
        "胡萝卜（Daucus carota subsp. sativus）即使在这个早期阶段也能通过其细长如草的最初叶片辨认出来，与这里种植的其他蔬菜宽大的子叶截然不同。",
        "韭葱（Allium ampeloprasum）只长出单片细长的叶片，是大棚里采收最慢的作物之一。从种下到采收可能需要90至120天。",
        "这株幼苗宽大、圆润的两片子叶是沙拉黄瓜（Cucumis sativus）的子叶，其真正的、更呈心形的叶片尚未长出。",
        "这株番茄幼苗已经长出了番茄植株特有的分裂、锯齿边缘、略带绒毛的叶片。番茄正是前文提到的、在开始结果后会从喷雾转为滴灌的那种作物。",
      ],
      duration: "5分钟",
    },
    "mushroom-hut": {
      name: "蘑菇棚",
      sectionHeadings: ["别具一格的花园", "平菇品种", "栽培基质与菌种", "收获周期", "营养与健康益处"],
      sectionBodies: [
        "除了茶叶、香料和水果作物外，庄园还设有一间专用的蘑菇棚。这是一座小型遮荫建筑，专为维持蘑菇长菇所需的阴暗、凉爽、潮湿环境而建，而不像庄园其他地方那样为了日照和通风而种植。",
        "这间蘑菇棚专门种植多个平菇品种：美国平菇（Pleurotus pulmonarius）、不丹平菇、黑平菇、粉红平菇（Pleurotus djamor），以及鲍鱼菇（Pleurotus cystidiosus）。全部种植在稻草或木屑基质上，而非土壤中，且都属于平菇属（Pleurotus）。其特征是呈扇形或蚝形的菌盖，密集地重叠成层，直接从基质中长出，而非依附于单独的菌柄。区分各品种的主要因素是颜色，从白色、灰色到粉红色、金色，乃至近乎黑色不等，而它们温和、略带鲜味的口感则大体相近。",
        "栽培从基质本身开始：稻草或木屑，正是庄园低成本、变废为宝理念背后所依赖的材料。先经过浸泡并用高温灭菌，以杀灭竞争性的霉菌和细菌，再与菌种（即已被蘑菇菌丝完全定植的谷粒）混合，装入带孔的袋子或菌包中。随后这些菌包会在黑暗中放置两到三周，进行所谓的“发菌”，白色菌丝会在这段时间里布满整个基质。之后，蘑菇棚阴暗、凉爽、潮湿的环境才会接管，促使菌菇出菇。",
        "以这种方式种植蘑菇，是农场在主要作物之外实现多元化经营的一种低成本、可持续方式，常利用稻草等农业废弃物作为栽培基质。一批基质可在数周内产出多次收成。每个菌包通常能产出两到四茬这样的收成，间隔大约一到两周，第一茬产量最大，之后逐渐减少。采摘时需整簇拧下而非切割，因为残留的菇柄断茬容易腐烂，招致污染，从而毁掉下一茬的收成。",
        "庄园自己的标牌上标明了每个品种的营养特点：美国平菇、粉红平菇和鲍鱼菇均富含蛋白质、维生素和抗氧化剂，有助于增强免疫力、促进心脏和消化系统健康、减轻炎症并帮助降低胆固醇。",
      ],
      duration: "5分钟",
    },
  },
  ja: {
    plucking: {
      name: "摘採",
      heroTagline: "農園自前の茶園で、自らの手で茶摘みを体験する訪問者たち。",
      sectionHeadings: ["摘採"],
      sectionBodies: ["すべての茶葉は茶園から始まります。摘み手はスタッフが「デカ・ハマラ」（葉2枚半）と呼ぶ基準まで、多くの場合は3枚半まで、厳格な「一芯二葉」のルールではなく、手摘みで各新芽を摘み取ります。この繊細な摘採基準こそがセイロンティーの繊細な個性を生み出しており、粗い葉は茶樹に残されます。摘み取る正確な葉の枚数は紅茶と緑茶で異なります。最も若い新芽のみが使用されます。手摘みは茶樹を保護し、風味成分の濃度が最も高い葉を選び取ります。これはこの品質レベルでは機械には再現できません。"],
      duration: "茶葉は一年を通して毎日摘まれ、鮮度を保つため数時間以内に工場へ運ばれます。",
    },
    withering: {
      name: "萎凋",
      sectionHeadings: ["萎凋槽への投入", "12時間のサイクル", "水分の減少", "萎凋が重要な理由"],
      sectionBodies: [
        "畑から届いた生葉はまずその日の収穫量を記録するために計量されます。その後、長さ85フィート、幅6フィートの長い萎凋槽に薄く広げられます。各槽には毎分960回転で回る46インチの送風機が備え付けられており、強制的に風を通すことで水分が徐々に取り除かれます。農園ではこれを「モダン」萎凋プロセスと呼んでいます。1平方フィートあたり約2.5kgという投入量で、1つの槽には約1,250kgの生葉が収容されます。",
        "葉は槽内に12時間置かれ、4時間ごとに手で裏返されます。その周期のうち3〜4時間は槽の下から熱が加えられ、早朝に取り出される前に最後にもう一度ほぐされます。萎凋を終えた葉は揉捻に送られる前に再び計量されます。",
        "生葉100kgごとに約43kgの水分が取り除かれます。これは1平方フィートの箱で2.5kgの葉をテストして確認された数値です。こうして葉は、崩れることなく揉捻できるしなやかな状態になる頃には水分量が57〜58%になります。",
        "萎凋は葉全体の水分を均一にし、天然の酵素が、後に紅茶の香りと色を生み出す化学変化を始めるきっかけとなります。",
      ],
      duration: "この工程は丸12時間続き、葉は4時間ごとに裏返されます。",
    },
    rolling: {
      name: "揉捻",
      sectionHeadings: ["葉をねじり破壊する", "最初の揉捻", "二回目の揉捻", "揉捻が重要な理由"],
      sectionBodies: [
        "萎凋した茶葉は揉捻機にかけられ、葉の細胞壁がねじられて破壊され、内部に閉じ込められていた液汁と油分が放出されるとともに、茶葉が細かい粒子に砕かれます。ここで茶葉の形と紅茶の濃さが形作られます。",
        "2基の投入ローラーはそれぞれ280kgの萎凋葉を受け入れます。最初の揉捻は毎分30〜32回転で20分間行われます。できあがった「ドゥーリー」（揉捻された茶葉粒子)はその後コンベアで金網付きのロールブレーカーへ送られ、最も細かい粒子が「一番ドール」として振るい落とされ、発酵工程へ送られます。",
        "ふるいを通らなかった葉はコンベアを上って2基の二次ローラーへ送られます。ここでは投入量が元の280kgから12〜14%減らされます。毎分32回転でさらに20分間の二回目の揉捻が行われた後、その「二番ドール」はふるい分けせずそのまま発酵工程へ送られます。",
        "細胞壁が破壊されることで酵素が酸素にさらされ、酸化が始まります。どれだけ強く、どれだけ長く揉むかが、最終的な紅茶の濃さと外観を決定します。複数回行われる揉捻のうち最初の一回は「予備揉捻」と呼ばれる優しい揉み方で、しっかりとした揉捻に入る前に、ねじれた茶葉の粒子を葉自身の液汁で覆うことを目的としています。",
      ],
      duration: "20分間の揉捻を2回（合計40分）: 最初は毎分30〜32回転、2回目は毎分32回転です。",
    },
    fermentation: {
      name: "発酵（酸化）",
      sectionHeadings: ["茶葉を酸化させる", "部屋を清潔に保つ", "緑から銅色へ", "正確なタイミング", "紅茶・緑茶・白茶・ウーロン茶"],
      sectionBodies: [
        "揉捻された茶葉は、一番ドールと二番ドールの両方とも、25〜30°Cに保たれた涼しく湿度の高い部屋に広げられ、2.5時間かけて酸化させられます。加湿器によって反応が進むのに十分な湿度が保たれます。",
        "部屋は完全に清潔でなければなりません。細菌、よどんだ水、古い茶葉があってはならず、細菌が酵素の働きを止め、色、濃さ、水色の品質を損なってしまうからです。",
        "この2.5時間のうちに、緑色の葉は次第に銅色がかった茶色に変わり、紅茶特有の色、コク、香りを十分に発達させます。これはすべて天然の酸化によるもので、着色料や添加物は一切使用されません。",
        "これは風味にとって最も重要な工程です。タイミングは正確に見極める必要があります。短すぎると水っぽくなり、長すぎると平板で鈍い味になります。",
        "これはまた、ここで作られる茶の種類を分けるものでもあります。紅茶は萎凋、揉捻、発酵、そして火入れという順序をたどります。緑茶は発酵を完全に省き、萎凋、揉捻、乾燥のみを経て、より穏やかな味わいとなり、主にその優しく薬用的な性質のために飲まれます。白茶は萎凋と発酵の両方を省き、生葉から直接蒸し、乾燥させます。この工場ではウーロン茶は作っていません。ガイドはこれを、機械による揉捻の代わりに蒸しと手もみを繰り返して作る、紅茶に似た発酵茶として説明しています。",
      ],
      duration: "一番ドールと二番ドールのいずれも発酵に2.5時間かかり、その後茶葉は乾燥工程へ進みます。",
    },
    drying: {
      name: "乾燥（火入れ）",
      sectionHeadings: ["乾燥機への投入", "6つの区画、21分間", "適切なバランスを見つける", "仕上がり", "鮮度を閉じ込める", "一連の条件の積み重ね"],
      sectionBodies: [
        "乾燥機に入る前に、発酵を終えた茶葉はほぐされます。その後、熱風乾燥機を通ります。薪を燃料とする熱源からメイン送風機で吸い込まれた熱風により、入口温度は120〜130°Cに保たれます。これにより酸化を瞬時に止め、紅茶の特性を閉じ込めます。",
        "内部では乾燥機は6つの区画に分かれています。茶葉は最上段のトレイからこれらの区画を通って下段のトレイへと落ち、前後にころがりながら進み、ちょうど21分後に排出されます。その時点での排気温度は約80°C（およそ140〜150°F）であるべきです。",
        "この入口120〜130°C、排気80°C、21分という組み合わせこそ、乾燥機が維持するよう設計されているものであり、茶葉を正しく黒く仕上げるものです。入口温度が120°Cを下回ると、たとえ茶葉の層を薄くして排気温度を100°Cまで上げても、茶葉は乾燥不足で茶色っぽく仕上がってしまいます。逆に入口温度を150°Cまで上げても排気温度が75°Cまで下がってしまうと、茶葉はしっかり乾燥せずべたついた蒸し煮のような状態になってしまいます。",
        "正しい設定であれば、出てくるのはおなじみの黒く、パリッとした茶葉です。見学者はすぐに熱気に気づきます。工場内でも屈指の暑さのエリアです。",
        "火入れはまさに適切な瞬間に化学変化を止め、水分を約45〜50%から約2〜3%まで減らします。これは保管・輸送中に紅茶の鮮度を保つために不可欠です。",
        "ただし、最終的な紅茶の重量と品質を決めるのは乾燥機だけではありません。良質な生葉、適切な萎凋、正しい製造工程、成功した発酵（すべての中で最も重要な工程）、そして最後に乾燥機での正しい処理という、一連の条件の積み重ねによって決まります。",
      ],
      duration: "茶葉は厳密に管理された入口・排気温度のサイクルのもと、ちょうど21分かけて乾燥機を通過します。",
    },
    sorting: {
      name: "選別・格付け",
      heroTagline: "各等級がどのように分類されるかを示す、この農園自前の茶葉等級看板。",
      sectionHeadings: [
        "選別・格付け",
        "新芽の位置による格付け",
        "選別機械",
        "等級、価値、輸出",
        "市場マークと等級名",
        "歩留まりと生産比率",
      ],
      sectionBodies: [
        "緑茶も紅茶も、まったく同じ茶樹、同じ葉から始まります。両者を実際に分けるのは発酵（酸化）という工程で、紅茶はこれを経ますが、緑茶は省きます。この工場の生産の大部分は紅茶です。",
        "乾燥した葉が選別機を通る際、元の新芽のどの部分から来たかによって一度の通過で分けられます。柔らかく折れやすい先端と一番上の葉、それぞれの新芽のわずか約2%は、FBOPF Extra Specialになります。これは最上級で最も高価な等級です。その下にある葉はBOPやPekoeのような力強い等級になります。最も成熟した一番下の葉はDustになり、使えない茎やくずはRefuseとして取り除かれます。",
        "その選別機には、葉や花のような粒子を見分けられるカメラシステムを備えた色選別機が組み込まれており、該当しないものはすべてろ過されます。スリランカの生産は紅茶中心であるため、この工程によって発酵が不十分な茶色の粒子や残った茎の破片が取り除かれます。異なる網目の篩は、1インチあたりの正方形の穴の数で測られ、最も粗いもので1インチあたり3穴、最も細かいもので60穴まで幅がありますが、複数回の工程でさらに粒子の大きさ別に葉を約21種類の等級に分けます。静電分離機はローラー上で残った茶色の茎の破片に静電気を帯びさせ、それらを取り除けるようにし、専用の機械がロット全体から廃棄茶をすべて取り除きます。ここでの色や個性はいずれも染料や添加物によるものではなく、天然の加工工程によるものだけです。",
        "価値は葉の大きさだけでなく、新芽のどの位置にあったかによって決まります。葉が上部にあり柔らかいほど、等級も価格も高くなります。香り付けした紅茶ティーバッグに通常入っているのは高級茶葉ではなく、Dust等級です。FBOPF Extra Specialのような最高級茶は、輸出市場での価値が非常に高いため、国内で販売されることはめったにありません。",
        "新芽の位置や網目の大きさに加えて、選別された茶葉はFirst Mark、Second Mark、Third Markという3つの市場区分にも分類されます。ここで生産される主要な等級にはOPA、OP、OP1、BOP1、FBOP、FF1、FF、Pekoe、Pekoe1、BOP Special、BOPA、FF Extra Special、Extra Special 1、FF Specialが含まれ、価値の低いオフグレード茶は1A、BM、BP、FNGS、BTといった区分に分類されます。",
        "平均すると、生葉100kgから完成・梱包された紅茶約21.5kgが得られます。歩留まりにしておよそ21.5%で、残りは水分の蒸発と選別時に取り除かれる廃棄茶によって失われます。標準的な茶業委員会の試験ガイドラインでは、仕上げ茶1kgあたり生葉約4.65kgが必要とされています。工場では、主要等級で少なくとも生産量の65%を確保し、オフグレード茶を最大20%に抑え、残りをSecond Markなどの区分に振り分けることを目標としています。",
      ],
      duration: "選別は機械で連続的に行われ、1バッチあたり約30〜45分かかります。",
    },
    packing: {
      name: "梱包",
      heroTagline: "農園自前の包装エリアを訪れた訪問者たち。",
      sectionHeadings: ["計量、試飲、密封", "梱包エリアの等級", "等級ごとの袋の重量", "工場からオークションへ", "気密包装が重要な理由", "等級と市場のすり合わせ"],
      sectionBodies: [
        "等級付けされた茶は計量され、品質のために試飲され、アルミ箔で裏打ちされた防湿包装に密封されます。そこには工場の名前とロゴ、登録番号、セイロンティーのシンボル、そして食品安全証明書が印刷されています。",
        "梱包エリアには複数の完成した等級が並んでいます。Dust（主にティーバッグ用）、OP1、Pekoe、BOP（Broken Orange Pekoe）、OP（Orange Pekoe）です。OP1とOPは特にアラビア語圏の市場で人気があり、Pekoeはロシアとイランでよく知られています。ここで作られる最も希少で価値の高い等級はSFOPE1で、「Flowery Tippy」等級と呼ばれています。新芽の最上部から得られる淡く銀色のチップの断片を含んでいることからこの名がつき、力強さよりもその繊細な個性のために評価されています。",
        "袋の重量も等級によって異なります。決まった大きさの袋には、Dustのような薄く密度の高い等級（約58キロ）の方が、OPEのようなよりかさばる葉の多い等級（約30キロ）よりもはるかに多く入ります。",
        "工場は主に完成した茶をコロンボの茶商に引き渡し、彼らがそれをコロンボ茶オークションに持ち込みます。挙げられる名前にはForbes & Walker、Akbar Brothers、Finlaysなどがあります。そこで買い手がそれを購入し、多くの場合さらに付加価値を加えた後、自社ブランドで輸出します。アトゥコララという名前自体での直接輸出も行われますが、それは主に海外の買い手からの臨時の特別注文向けです。",
        "気密包装は茶を湿気と匂いから守り、工程の各段階で丁寧に築き上げられた風味を保ちます。",
        "国によって茶に求めるものは異なります。強く渋みのある一杯を好む国もあれば、そうでない国もあります。そのため、ある等級が新芽のどの部分から得られるかは、実質的に各輸出市場の好みに合わせて調整されています。例えば、アラビア語圏の市場は、自国での日常的な飲用習慣には含まれない特定の等級を、名指しで求めます。直接輸出するのではなく主に仲介業者を通じて販売するということは、その後の国際輸送やブランディングを通常は外部の買い手が担うことを意味します。",
      ],
      duration: "最終ロットは格付けされた当日のうちに梱包され、出荷準備が整います。",
    },
    cinnamon: {
      name: "シナモン農園",
      heroTagline: "香り高い常緑樹から、工場自家製のシナモンティーへ。",
      sectionHeadings: ["シナモンの木について", "特徴", "シナモンの皮剥き：道具と工程", "効能", "シナモンティー製品"],
      sectionBodies: [
        "「本物のシナモン」またはセイロンシナモンとして売られているCinnamomum verumは、クスノキ科の小さな常緑樹で、スリランカと南インドが原産です。商業的に重要なのは木の内側の樹皮で、これを剥いで乾燥させ、おなじみのシナモンスティックへと巻き上げます。水はけの良い土壌と安定した熱帯の降雨があれば、木は葉や精油も生み出し、どちらも世界中で料理や伝統医療に重宝されています。",
        "木そのものについて簡単にご紹介します：",
        "収穫した枝は、皮を剥き始める前に樹皮が緩むよう、約1日休ませます。これは代々の皮剥き職人によって受け継がれてきた技術です。使用する道具はシンプルですが欠かせません。",
        "シナモンの価値は台所にとどまりません：",
        "工場では、収穫したシナモンのすべてを原料香辛料として販売するのではなく、自社の紅茶ラインナップにおける付加価値素材としても活用しています。天然のスリランカ産シナモンを使用した2種類のプレミアムシナモンティーにブレンドし、純粋で香り高い味わいをお届けしています。より広く見ると、シナモン産業では通常、樹皮や葉を他の付加価値製品にも加工します。料理、化粧品、アロマセラピー用の樹皮油・葉油、粉末シナモン、食品グレードのオレオレジンなどです。",
      ],
      itemHeadings: [
        [],
        ["高さ", "葉", "花", "果実", "生育環境"],
        ["カッタ（大型ナイフ）", "ガーナ・コカッタ（削り具）", "タラナ・コカッタ（皮剥きナイフ）", "ピッタラ・ダンダ（真鍮棒）", "カトゥラ（はさみ）", "アンギリ・コプワ（指カバー）", "計測棒"],
        ["料理での利用", "薬用効果", "生態学的な重要性"],
        ["シナモンティー", "フレーバードシナモンティー"],
      ],
      itemBodies: [
        [],
        [
          "高さ約10〜15メートルに達します。",
          "光沢のある楕円形の葉は長さ7〜18センチで、それぞれに3本の目立つ葉脈があり、揉むとスパイシーな香りを放ちます。",
          "小さな緑白色から黄色の花が、ゆるやかで淡い香りの円錐花序に咲きます。",
          "長さ約1センチの濃い紫がかった黒色の核果で、中に種子を一つ含みます。",
          "湿潤な熱帯常緑林で、暖かく水はけの良い粘土質の土壌を好みます。",
        ],
        [
          "収穫した枝を必要な長さに切り、本格的な皮剥き作業を始める前に樹皮を縦方向に割るために使う、フック状の大きなナイフです。",
          "本格的な皮剥きを始める前に、枝に沿って引いて薄くざらついた外皮を削り取る、短い柄の付いたフック状の道具です。シンハラ語で「gaanawa」は「削る」を意味します。",
          "緩んだ内側の樹皮をその長さに沿って切り込み、木質の茎から一本の帯状にはがし取るために使う、小さく湾曲した刃物です。シンハラ語で「thalanawa」は「剥く」を意味します。",
          "切り込みを入れた樹皮の下に差し込み、枝の全長にわたって樹皮を破らずに木部からそっと分離させるための、滑らかで丸みを帯びた金属の棒です。",
          "剥いた樹皮を巻いて乾燥させる前に、均一な長さに切りそろえるために使います。",
          "何時間も鋭い皮剥き道具を扱う際、切り傷から指を守るために装着する保護カバーです。",
          "樹皮を切って巻く準備をする際に、均一な長さを測って印を付けるために使う目盛り付きの棒です。",
        ],
        [
          "甘い料理にも塩気のある料理にも、飲み物や焼き菓子にも使われます。セイロンシナモンは、多くの市場で売られている、より樹皮が厚く強い味のカシア種に比べて、穏やかで繊細な甘みを持っています。",
          "抗酸化、抗炎症、抗菌作用があり、血糖値の調整、消化の促進、心臓の健康維持を助けるものとして伝統的に用いられてきました。その精油も伝統医療やアロマセラピーにおいて長い歴史を持っています。",
          "木々は熱帯林の生物多様性に貢献し、送粉者に蜜を提供し、地元の農家が他の作物と共に持続可能に栽培できる農林複合システムを支えています。",
        ],
        [
          "純粋なセイロンシナモンと上質な茶葉を組み合わせ、ほのかなスパイスの香りが漂う温かく落ち着いた一杯に仕上げました。食後のひとときにも、朝の爽やかなスタートにも最適です。",
          "天然のシナモンの風味と香り高いハーブをブレンドした独自のブレンドで、甘さ、スパイス、香りの調和を引き出します。工場を代表するブレンドの一つです。",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        [],
        ["100%天然 | 人工香料不使用 | 豊かな香り", "天然フレーバー | なめらかで爽やか | プレミアム品質"],
      ],
    },
    "ginger-turmeric": {
      name: "ジンジャー農園",
      heroTagline: "香り高い熱帯の根茎から、工場自家製のジンジャーティーへ。",
      sectionHeadings: ["ショウガについて", "特徴", "効能", "ジンジャーティー製品"],
      sectionBodies: [
        "ショウガ（Zingiber officinale）は、ショウガ科の多年草で、スリランカやインドをはじめとする熱帯・亜熱帯地域で広く栽培されています。最も重要なのは地下の根茎で、何世紀にもわたって香辛料や薬として利用されてきました。ショウガは温暖で湿潤な気候と豊かで水はけの良い土壌でよく育ち、多くの文化圏の伝統料理やハーブ医学において中心的な役割を果たしています。",
        "植物そのものについて簡単にご紹介します：",
        "ショウガの価値は台所にとどまりません：",
        "工場では、高品質なスリランカ産ショウガを使用した2種類のジンジャーティーを製造しており、自然な辛みと爽やかさをお楽しみいただけます。",
      ],
      itemHeadings: [
        [],
        ["高さ", "葉", "花", "果実", "生育環境"],
        ["料理での利用", "薬用効果", "生態学的な重要性"],
        ["ジンジャーティー", "フレーバードジンジャーティー"],
      ],
      itemBodies: [
        [],
        [
          "高さ約1〜1.5メートルに達します。",
          "長さ15〜30センチの細長い、槍状の葉が、茎に沿って互い違いに並びます。",
          "紫色の唇弁を持つ小さな黄緑色の花が、根茎から伸びる別の茎に咲きます。",
          "栽培下ではほとんど実をつけません。実った場合は数個の種子を含む小さな蒴果です。",
          "半日陰で、肥沃で水はけの良い土壌のある温暖で湿潤な気候。",
        ],
        [
          "生と乾燥のショウガは世界中の料理に欠かせない食材で、その辛くスパイシーな風味と香りから、カレー、スープ、菓子、飲み物、ソースに使われます。",
          "ジンゲロールなどの生理活性化合物を含み、抗炎症、抗酸化、消化促進の効果があります。吐き気の緩和、消化の改善、風邪の症状の軽減によく用いられます。",
          "ショウガ栽培は持続可能な農業システムを支え、土壌の生物多様性を豊かにし、熱帯地域の小規模農家に収入をもたらします。",
        ],
        [
          "純粋なセイロンティーに天然のショウガエキスを加えた、活力を与える香り高い一杯です。喉を癒し、消化を助けるのに最適です。",
          "ショウガとハーブの風味が織りなす心地よい融合で、一口ごとに温かさ、爽やかさ、バランスをもたらします。自然と風味の真の調和です。",
        ],
      ],
      itemTags: [
        [],
        [],
        [],
        ["100%天然 | 人工香料不使用 | 豊かな香り", "天然フレーバー | なめらかで爽やか | プレミアム品質"],
      ],
    },
    turmeric: {
      name: "ターメリック農園",
      heroTagline: "地中の黄金色の根茎から、香辛料、染料、そして伝統薬まで。",
      sectionHeadings: ["ターメリックについて", "特徴", "用途と効能"],
      sectionBodies: [
        "ウコン（Curcuma longa）は、ショウガ科（Zingiberaceae）に属する多年草で、南アジア原産です。主に根茎のために栽培され、その根茎は煮て乾燥させたのち挽かれ、ターメリックとして知られる鮮やかな黄色の粉になります。この植物は温暖で湿度の高い気候の、水はけのよい肥沃な土壌でよく育ち、何世紀にもわたって香辛料、天然染料、伝統薬として重宝されてきました。",
        "植物そのものを簡単に見てみましょう：",
        "ターメリックの価値は、根茎の色だけにとどまりません：",
      ],
      itemHeadings: [
        [],
        ["高さ", "葉", "花", "果実", "生息地"],
        ["食用としての利用", "薬用効果", "生態学的重要性"],
      ],
      itemBodies: [
        [],
        [
          "高さ1メートルほどになる。",
          "大きく鮮やかな緑色の長楕円形の葉で、根茎の基部から長い葉柄とともに伸びる。",
          "淡黄色から白色の花が、緑色の苞に囲まれた密な円錐形の穂状に咲く。",
          "多数の種子を含む小さな乾燥した蒴果だが、栽培された株ではめったに見られない。",
          "適度な降雨と半日陰のある熱帯・亜熱帯地域。",
        ],
        [
          "カレー、スープ、米料理、ソースなどに香辛料として広く使われるターメリックは、料理に温かみのある土っぽい風味と黄金色を加え、ターメリックミルクやターメリックティーなどの飲み物にも使われる。",
          "ターメリックには強い抗酸化作用と抗炎症作用を持つ天然化合物クルクミンが含まれており、伝統的に関節の健康を支え、消化を助け、免疫力を高め、肌の健康を促進するために用いられてきた。",
          "ターメリックの栽培は持続可能な農業を支えている。その密生した葉は土壌浸食を減らすのに役立ち、土壌の健康と生物多様性を高めるために他の作物と混植されることも多い。",
        ],
      ],
      duration: "5〜10分",
    },
    bee: {
      name: "ミツバチ",
      heroTagline: "農園各所で休むことなく働く、自然の花粉媒介者。",
      sectionHeadings: ["ミツバチについて", "特徴", "生息地と習性"],
      sectionBodies: [
        "セイヨウミツバチ（Apis mellifera）は、世界で最も重要な花粉媒介者の一つで、その見事なチームワーク、蜂蜜の生産、そしてあらゆる生態系における不可欠な役割で高く評価されています。2対の羽根、針、そして優れた嗅覚を持つこの縞模様の小さな昆虫は、ほぼすべての大陸に見られる高度に組織化されたコロニーでの生活に適応してきました。",
        "ミツバチの特徴を簡単にご紹介します：",
        "ミツバチがどこに生息し、なぜ重要なのか：",
      ],
      itemHeadings: [
        [],
        ["通称", "速度", "心拍数", "羽", "記憶力", "主な特徴"],
        ["自然生息地", "食性と習性", "保全状況"],
      ],
      itemBodies: [
        [],
        [
          "単にミツバチとして知られています。",
          "時速24km（約15マイル）まで飛行できます。",
          "非常に高い代謝により、心拍数は1分間に約150〜200回に達します。",
          "2対の透明な羽根が1秒間に最大230回羽ばたきます。",
          "優れた記憶力により、花や巣の場所、匂いを識別できます。",
          "黄色と黒の縞模様の小さな体、2対の羽根、針、複眼、そして鋭い嗅覚を持ちます。",
        ],
        [
          "草原、庭園、森林、果樹園、農場など世界中で見られ、種によって樹洞、人工建造物、地下の空洞などに巣を作ります。",
          "ミツバチは主にエネルギー源として花蜜を、タンパク質源として花粉を食べます。非常に社会性の高い昆虫で、女王蜂、働き蜂、雄蜂とともにコロニーで生活し、受粉において極めて重要な役割を果たします。",
          "農薬の使用、生息地の喪失、病気、気候変動により多くのミツバチの個体数が減少しており、保全活動は現在、持続可能な農業、農薬使用の削減、自然生息地の保護に重点を置いています。",
        ],
      ],
    },
    "artisanal-tea-grades": {
      name: "職人技の高級茶",
      heroTagline: "この農園自前の職人技特選茶グレード看板。",
      sectionHeadings: [
        "職人技の高級茶",
        "Golden TipとSilver Tip",
        "White TeaとPurple Tea",
        "Pink TeaとVita Glow",
        "ブレンドと希少性",
        "Flower ChakraとTea Coin",
      ],
      sectionBodies: [
        "標準的な紅茶に加えて、この農園では希少な手作りの職人技の茶も生産しています。その多くは主力の紅茶ラインではなく、別棟の手作り茶工場で手作業により仕上げられます。だからこそこれらの等級は「職人技の高級茶」とも呼ばれ、大量生産というより一つの手仕事に近いものです。その多くは特徴的な紫色の新芽、すなわち茶業研究所が開発したクローン品種TRI 2043に由来します。その色はアントシアニンによるものです。収量の少ない品種のため、スリランカのすべての農園がこれを栽培しているわけではありません。",
        "Golden Tipはこの新芽の完全に成熟した芽を使い、Silver Tipは同じ新芽のより淡く、まだ未熟な芽を使います。その細く銀色の産毛が、この等級に名前と淡い輝きを与えています。芽だけを計量し、数時間萎凋させてから乾燥させます。これは完全発酵させる等級よりも簡単な工程で、ほのかに甘く、花のような香り、なめらかな口当たりの一杯に仕上がります。",
        "White Teaは新芽から二枚半の葉を摘み、萎凋を完全に省きます。紅茶のように発酵させて揉むのではなく、蒸してから乾燥させます。その結果、非常に軽く加工された、自然な甘みのある味わいになり、淡い水色、なめらかな口当たり、花のような香り、そして天然の抗酸化物質の豊富さを備えています。Purple Teaは同じ茶摘みを使いますが、White Teaとは異なり、萎凋・揉捻・発酵という紅茶の全工程を経ます。その結果、ウーロン茶に近い風味になります。紅茶より軽く、緑茶より青臭さが少なく、カフェインは比較的少なく、天然の抗酸化物質を豊富に含みます。",
        "Pink Teaは最初はWhite Teaと同様にほぼ無色ですが、ライムを数滴加えると初めてピンク色に変わります。柑橘が、新芽に色を与えるのと同じアントシアニン色素に変色反応を起こすのです。蜂蜜を数滴加えるのにも合い、アイスティーとして飲むことが推奨されており、これも天然の抗酸化物質を豊富に含みます。Vita Glowはこれとは異なり、紫色の新芽ではなく、通常の緑色の新芽の芽から作られます。",
        "農園ではまた、蓮の花を使ったブレンドなど付加価値のあるブレンド茶や、同じ新芽から手で結んだBlooming Teaも作っています。これらの職人技の茶は、標準的な紅茶よりもはるかに少ない量で摘み取られ加工されるため、より希少で貴重なものとなっています。試飲カウンターでお尋ねください。これらの等級のほとんどには、紫がかった新芽と通常の緑の新芽のどちらも使用できますが、農園では主に紫がかった新芽を使用しています。",
        "ここで作られる最も手間のかかる品は二つの少量生産の特産品です。一つはFlower Chakraで、それぞれ約二本の新芽を使う手巻きの紅茶リングです。もう一つはTea Coinです。一人が一日に手で巻けるのはどちらか一方につきわずか約25グラムほどで、これが高価な理由であり、日常的に飲むためというより、裕福な茶愛好家によって記念品として購入されることがほとんどです。Purple Teaを含め、手作り生産の多くは継続的に大量生産されるのではなく、注文に応じて少量ずつ作られます。",
      ],
      duration: "5分",
    },
    "pahatharata-manufacturing": {
      name: "紅茶製造（南部）",
      heroTagline: "農園自前の工場フロアを見学する訪問者たち。",
      sectionHeadings: ["低地と高地の製法の違い", "CTC：クラッシュ・ティア・カール"],
      sectionBodies: [
        "この農園のような低地（「パハタラタ」）の農園は、内陸の高地農園とは異なる方法で茶を加工します。このツアーで先ほど段階ごとに紹介した農園自体の製造工程が、まさにそれを裏付けています。ここでの揉捻は、正統派の紅茶のように葉を丸ごと巻き上げるのではなく、小さく密な粒状に砕きます。これはCTC（クラッシュ・ティア・カール）加工の特徴です。このストップでは、この低地方式が摘採、加工、選別にとって何を意味するのかを簡単に振り返ります。",
        "CTC（クラッシュ・ティア・カール）は茶葉を機械的に小さく密な粒状に加工し、低地セイロン紅茶特有の力強くキレのある風味を生み出します。このツアーで先ほど揉捻や選別のストップで見た、まさにあの茶葉の粒です。",
      ],
      duration: "10〜15分",
    },
    "organic-cultivation": {
      name: "オーガニック茶栽培",
      heroTagline: "農園自身が有機栽培しているTRI 2043の茶の木を詳しく見てみましょう。",
      sectionHeadings: ["TRI 2043: 農園で有機栽培"],
      sectionBodies: ["この農園で有機栽培されている茶品種はTRI 2043です。茶業研究所によって育成された中国系の品種で、通常の緑色ではなく、アントシアニン色素によって紫色に染まった新芽で知られています。合成農薬や化学肥料を使わずに栽培されているここの成熟したTRI 2043の木は、すでにGolden Tip、Silver Tip、White Tea、Purple Tea、Pink Teaといった特選等級を供給しています。これは茶の苗床にあるより若いTRI 2043の挿し木とは異なり、そちらはまだ試験段階で、大規模な植え付けはまだ承認されていません。TRI 2043はもともと収量が少ない品種で、そのためこの品種から作られる特選等級の供給はこれほど限られています。有機認証を得るには通常、数年間の無化学栽培が必要で、その間ずっと収穫量は慣行栽培の農地より少なくなります。"],
      duration: "5〜10分",
    },
    "clonal-tea": {
      name: "クローン茶",
      heroTagline: "農園自前の看板が立つ、クローン品種の試験栽培株の数々。",
      sectionHeadings: ["クローン茶", "クローン茶が高価な理由", "茶の品種", "TRI 3069", "TRI 3055", "TRI 4053", "TRI 2022", "TRI 2043", "TRI 4006", "TRI 3025"],
      sectionBodies: ["最も人気のある茶の一部は、種からではなく、単一の優れた親株から挿し木で増やされたクローン株から作られます。このストップでは、クローン茶がどのように増殖され、なぜ高値がつくのかを紹介します。茶業研究所（TRI）は、目的に応じてさまざまなクローン品種を育成しています。干ばつや雨への耐性、高い収量を目的としたものもあれば、手作りの特選茶に珍重される赤色または緑色の芽先を持つ品種などです。TRI 2023、TRI 2025、TRI 2026のような広く植えられている高収量品種は、大農園でも家庭の庭でも一般的ですが、より希少な特選品種は主に大規模農園で、日常栽培ではなく手作り茶のために栽培されています。これらのTRI番号は年号のように見えますが、実際には単に割り当てられた識別番号であり、各品種が発表された年ではありません。", "クローン繁殖は優れた親株の特性をそのまま保持します。最高級のクローン茶は生産量が非常に限られていることが多いです。赤色または緑色の芽先を持つ特選品種の芽は、Golden TipやSilver Tipといった希少な等級のために手摘みされ、農園では通常、標準的に摘まれた葉よりも1キログラムあたり約100ルピー多く支払われます。", "この農園は、地元の土壤や気候で確実に育つことから、茶業研究所（TRI）が開発した高収量で耐病虫害性のクローン品種を好んで用いています。TRI 2000シリーズやT65もこれに含まれます。TRI 4049は、スリランカ茶業研究所が開発した高収量の茶品種で、中低標高地域に適しています。カメリア・シネンシス（Camellia sinensis）の栄養繁殖品種であり、旺盛な生育、濃い緑色の葉、そして一般的な病害への耐性で知られています。TRI 4049は明るく香り高い水色の紅茶を生み出し、CTC製法・オーソドックス製法のいずれにも適しているため、改植や商業栽培において人気の高い選択肢となっています。", "数列先に立てられた札にはTRI 3069とあります。これもスリランカ茶業研究所に登録された品種で、TRI 4049と並べて植えることで、この土壌でそれぞれがどう育つかを苗床で比較しています。", "TRI 3055も同じ試験列に植えられています。ここではすべての品種区画が個別に札を付けて記録されており、こうして工場は評判だけに頼らず、実際に拡大栽培する価値のある品種を自らのデータで見極めています。", "写真の試験区画の最後を飾るのがTRI 4053です。複数の登録品種をそれぞれ札を付けて並べて育てるのは、本格的に畑へ植える前にこの農園で行われている標準的なやり方です。", "TRI 2022も同じ品種試験区画に植えられており、隣の株と同様に札を付けて追跡されています。同じ土壌で複数の登録品種を並べて育てることが、ここでどの品種が一番よく育つかという実際の証拠を苗床が積み重ねる方法です。", "TRI 2043は列のもう少し先に立っています。この試験区画にある他の番号付きの株と同様、本格的に植える判断が下される前に、育成と観察が続けられています。", "TRI 4006も同じ品種試験のもう一株です。苗床では各品種をそれぞれ明確に印を付けた場所に保ち、時間の経過とともに成長を追跡・比較しやすくしています。", "TRI 3025は試験区画の端に位置し、バイリンガルの「茶品種」の看板と日付入りの植樹記念プレートのそばにあります。ここに札を付けられた株々が、どの品種を拡大する価値があるかという苗床の実際の記録を形作っています。"],
      duration: "5〜10分",
    },
    "shade-management": {
      name: "シェードツリー（日陰木）管理",
      heroTagline: "茶樹の間に立つ、この農園自前のラベル付きシェードツリー2本。",
      sectionHeadings: ["シェードツリー（日陰木）管理"],
      sectionBodies: ["茶樹には均衡の取れた日光が必要です。強すぎれば葉が焼け、暗すぎれば育ちません。そのため農園では茶樹の間に2層の遮光樹を植えてこれを管理しています。低木遮光樹は、現地ではマクラタ（ラダッパ、ヴァタマラ）として知られており、茶樹の近くに植えられ、地表温度を和らげ、土壌水分を保持し、天然の防風林として機能します。アルビジアなどの高木遮光樹は、樹冠が広く高い木で、農園の広い範囲にわたって強い直射日光を遮る一方、落ち葉などの有機物で土壌を豊かにします。農園の管理者は季節と標高に応じて遮光の状態を微調整するため、両方の層を定期的に剪定し、生物多様性と作物の健全性を守るために各遮光樹種と茶の品種の植物学名や特徴を記録しています。"],
      duration: "5分",
    },
    "unique-fruits": {
      name: "スリランカ固有の果物",
      heroTagline: "島自体の果樹園から、その中でも特に印象的な作物のいくつかを詳しく見てみましょう。",
      sectionHeadings: ["スリランカの果物","果物を見てみましょう"],
      sectionBodies: [
        "スリランカの気候は、他の地域ではあまり見られない幅広い種類の果物を育みますが、その多くは茶などの農園作物のすぐそばで栽培されています。ここで栽培されている果物を詳しく見るには、以下から一つ選んでください。",
        "果物を選ぶと詳細が表示されます：",
      ],
      fruitNames: ["ドラゴンフルーツ","パイナップル","セイロンオリーブ（ウェラル）","パパイヤ","グアバ","スターフルーツ","ランブータン"],
      fruitSectionHeadings: [
        ["ドラゴンフルーツの植物について","特徴","用途と効能"],
        ["パイナップルの植物について","特徴","用途と効能","パイナップル茶製品"],
        ["セイロンオリーブの木について","特徴","用途と効能"],
        ["パパイヤの木について","特徴","用途と効能"],
        ["グアバの木について","特徴","用途と効能"],
        ["スターフルーツの木について","特徴","用途と効能"],
        ["ランブータンの木について","特徴","用途と効能"],
      ],
      fruitSectionBodies: [
        [
          "ドラゴンフルーツの植物、学名Hylocereus undatusは、ピタヤやストロベリーペアーとも呼ばれ、中央アメリカと南アメリカ原産のつる性サボテンで、現在はこの農園を含む世界中の温暖な気候で栽培されています。支柱に沿って育てられ、その三稜形でとげのある多肉質の緑色の茎は5〜10メートルまで育ちます。その大きな白い花は夜にだけ咲き、朝には再び閉じてしまうことから「夜の女王」という愛称がついています。",
          "この植物についての簡単な紹介：",
          "ドラゴンフルーツの価値は、その印象的な見た目をはるかに超えています：",
        ],
        [
          "パイナップル（Ananas comosus）は、パイナップル科（Bromeliaceae）に属する熱帯の果樹で、南アメリカ原産ですが、現在ではこの農園を含む世界中の熱帯・亜熱帯地域で広く栽培されています。この植物は中央の茎の周りにとげのある剣状の葉のロゼットを形成し、その茎に特徴的な果実が実ります。温暖で湿潤な気候と水はけの良い土壤で育ちやすく、その甘くさわやかな風味で高く評価されています。",
          "この植物についての簡単な紹介：",
          "パイナップルの価値は、その甘い果肉をはるかに超えています：",
          "農園ではパイナップルも自社の茶製品ラインの付加価値素材として使用し、天然のパイナップルエキスと上質なセイロン茶葉を使った上質なフレーバーティーにブレンドしています。",
        ],
        [
          "セイロンオリーブ、学名Elaeocarpus serratusは、現地でウェラル（Weralu）と呼ばれ、ホルトノキ科に属する中型から大型の常緑樹で、インド亜大陸と東南アジア原産、この農園にも植えられています。滑らかなオリーブグリーンの果実と、小さな白い鐘形の花で知られ、熱帯気候で育ちやすく、スリランカの家庭菜園や低地の熱帯雨林でよく見られます。",
          "この木についての簡単な紹介：",
          "セイロンオリーブの価値は、その酸味のある果実をはるかに超えています：",
        ],
        [
          "パパイヤ、学名Carica papayaは、パパイヤ科に属する小型で枝分かれの少ない木で、アメリカ大陸原産ですが、現在ではこの農園を含む熱帯地域全体で栽培されています。甘くメロンのような果実と、消化を助ける酵素パパインで有名です。適した気候ではパパイヤは急速に成長し、一年中実をつけます。",
          "この木についての簡単な紹介：",
          "パパイヤの価値は、その甘い果肉をはるかに超えています：",
        ],
        [
          "グアバ、学名Psidium guajavaは、フトモモ科に属する小型の熱帯常緑低木または高木で、アメリカ大陸原産ですが、現在ではこの農園を含む世界中の熱帯・亜熱帯地域で栽培されています。硬い木材と剥がれる樹皮で知られ、特にビタミンCが豊富な栄養満点の果実と、何世紀にもわたり伝統医学で使われてきた葉をもたらします。",
          "この木についての簡単な紹介：",
          "グアバの価値は、その芳香のある果実をはるかに超えています：",
        ],
        [
          "スターフルーツ、学名Averrhoa carambolaは、カランボラとも呼ばれ、熱帯東南アジア原産の木で、現在ではこの農園でも栽培されています。横に切ると完璧な星形になる独特の稜（りょう）にちなんで名付けられました。果実全体が皮を含めて食用可能で、酸味から甘味までさまざまな風味とシャキシャキした食感を持っています。",
          "この木についての簡単な紹介：",
          "スターフルーツの価値は、その独特の形状をはるかに超えています：",
        ],
        [
          "ランブータン、学名Nephelium lappaceumは、ムクロジ科に属する中型の熱帯高木で、東南アジア原産ですが、現在ではこの農園でも栽培されています。ライチ、リュウガン、プラサン、マモンシロなど、いくつかの食用熱帯果実と近縁です。名前はマレー語・インドネシア語で「髪」を意味する「rambut」に由来し、果実を覆う毛のような多数の突起にちなんでいます。降水量が均等な温暖湿潤な気候でよく育ちます。",
          "この木についての簡単な紹介：",
          "ランブータンの価値は、その印象的な毛に覆われた果皮をはるかに超えています：",
        ],
      ],
      fruitItemHeadings: [
        [
          [],
          ["成長習性","茎","花","果実","生育環境"],
          ["料理での利用","薬効","生態学的重要性"],
        ],
        [
          [],
          ["高さ","葉","花","果実","生育環境"],
          ["料理での利用","薬効","生態学的重要性"],
          ["パイナップルフレーバーティー"],
        ],
        [
          [],
          ["高さ","葉","花","果実","生育環境"],
          ["料理での利用","医療と髪のケア","生態学的重要性"],
        ],
        [
          [],
          ["高さ","葉","花","果実","生育環境"],
          ["料理での利用","薬効","生態学的重要性"],
        ],
        [
          [],
          ["高さ","葉","花","果実","生育環境"],
          ["料理での利用","薬効","生態学的重要性"],
        ],
        [
          [],
          ["高さ","葉","花","果実","生育環境"],
          ["料理での利用","健康効果","生態学的重要性"],
        ],
        [
          [],
          ["高さ","葉","花","果実","生育環境"],
          ["料理での利用","薬効","生態学的重要性"],
        ],
      ],
      fruitItemBodies: [
        [
          [],
          ["支柱があれば5〜10メートルまで育つつる性・登はん性のサボテン。","縁に小さなとげのある三稜形で肉厚な緑色の茎。","夜に咲く、大きく白い香り高い花で、長さは30センチメートルに達する。","鮮やかなピンクまたは赤い皮を持ち、小さな黒い種が散らばる白または赤の果肉を含む、楕円形または洋梨形の果実。","熱帯および亜熱帯気候。水はけの良い砂質または壌土と十分な日照を好む。"],
          ["生で食べるほか、フルーツサラダ、スムージー、デザートに加えたり、ジュースやジャムに加工したりします。ほんのり甘い味わいとシャキシャキした食感が、爽やかな南国の味わいを生み出します。","抗酸化物質、ビタミンC、食物繊維が豊富なドラゴンフルーツは、免疫力、消化、肌の健康を支えます。種子には心臓に良い脂肪酸も含まれています。","その花はコウモリや蛾といった夜行性の花粉媒介者に蜜を提供し、乾燥への耐性は乾燥地域での持続可能な農業を支えています。"],
        ],
        [
          [],
          ["高さは1〜1.5メートルほど。","縁にとげのある、長く剣状で丈夫な葉が密なロゼット状に茂る。","小さな紫色または赤みがかった花が密集したらせん状のクラスターに並び、後に融合して果実になる。","融合した果実の集合体で、熟すと金色がかった黄色になり、とげのある葉の房を頂く複合果実。","十分な日照と水はけの良い砂質または壌土を好む熱帯および亜熱帯気候。"],
          ["生で食べるほか、ジュースにしたり、料理、デザート、飲み物に使われます。ジャムやキャンディー、ピザやサラダのトッピングとしてもよく使われます。","ビタミンC、マンガン、そして酵素ブロメラインが豊富なパイナップルは、消化を助け、免疫力を高め、炎症を軽減するのに役立ちます。","その栽培は土壌保全と混農林業システムを支えます。植物の密な葉は浸食を防ぐのに役立ち、副産物は動物飼料や堆肥化に利用できます。","熟したパイナップルの甘さとセイロン紅茶のなめらかなコクを組み合わせた南国風のブレンドティーで、フルーティーな風味と紅茶の温かみのバランスが取れています。ホットでもアイスでも楽しめます。"],
        ],
        [
          [],
          ["通常15〜20メートルほどの高さになる。","鋸歯状の濃い緑色の葉で、一部は落葉前に鮮やかな赤色に変わる。","繊細な房状に垂れ下がる、小さく白い鐘形の花。","滑らかな楕円形のオリーブグリーンの果実で、酸味または渋みのある味と硬い種を持つ。","低地の熱帯雨林、常緑樹林、家庭菜園。水はけの良い土壌を好む。"],
          ["生で食べたり、カレーに調理したり、有名なスリランカの「ウェラル・アチャル」を作るために漬け込んだりするのに人気があります。ビタミンCと抗酸化物質が豊富です。","ウェラルの葉は、なめらかで艶のある髪のための伝統的な天然ヘアトリートメントです。木のさまざまな部分は消化器系の健康や抗炎症作用にも使われます。","この木は地域の生物多様性を支え、果実を食べる鳥や昆虫に食料を提供し、熱帯林の生態系に欠かせない役割を果たしています。"],
        ],
        [
          [],
          ["高さ5〜10メートル。","大きく深く裂けた葉が、幹の先端にらせん状に配置される。","肉厚でロウ質、わずかに香りのある花。雄花、雌花、両性花のいずれかである。","柔らかいオレンジ色または黄色の果肉と、黒い種子で満たされた中央の空洞を持つ大きな液果。","熱帯および亜熱帯地域。水はけの良い土壌と十分な日照が必要。"],
          ["熟したパパイヤは生またはサラダで食べられ、青パパイヤは野菜として調理されます。種子はピリッとした辛味があり食用可能で、酵素パパインは肉を柔らかくするために使われます。","ビタミンCとAが豊富で、パパイヤのパパインは消化を助けます。一部の文化では葉の抽出物がデング熱や皮膚疾患の治療に使われます。","この木は熱帯生態系においてさまざまな鳥類、果実を食べるコウモリ、昆虫に急速に成長する樹冠と食料源を提供します。"],
        ],
        [
          [],
          ["通常高さ3〜10メートル。","対生する単葉で、楕円形から卵形、長さ5〜15センチメートル、葉脈が目立つ。","白い花で、単生またはクラスター状に咲き、4〜5枚の花弁と多数の雄しべを持つ。","食用可能な皮と、白またはピンク色の果肉、多数の小さな種子を持つ丸いまたは洋梨形の液果。","熱帯から亜熱帯気候。水はけの良い土壌でよく育つが、さまざまな条件に適応できる。"],
          ["生で食べるほか、ジャム、ゼリー、ジュース、ペーストに加工されます。果実はビタミンCとペクチンが非常に豊富です。","グアバの葉は下痢や消化器系の不調を治療するためにお茶として煎じられます。樹皮と果実も抗菌・抗酸化作用を持っています。","グアバの木はさまざまな鳥類や哺乳類に食料を提供し、種子の散布を助けます。また、荒廃した土地でパイオニア種として機能できるほど頑丈です。"],
        ],
        [
          [],
          ["高さ5〜12メートル。","複葉で、長さ15〜30センチメートル、繊細な小葉を持つ。","クラスター状に咲く、小さく鐘形のピンクから薄紫色の花。","熟すと黄色くなる、長さ5〜15センチメートルの肉厚な星形の核果。","熱帯および亜熱帯地域。水はけの良い土壌と十分な日照でよく育つ。"],
          ["一般的に生で食べられ、フルーツサラダに使われたり、飾り付けに使われたりします。ジュースにしたり、ジャムにしたり、アジアの塩味料理に調理されることもあります。","ビタミンC、カリウム、抗酸化物質が豊富で、免疫系を支え、抗炎症作用を持っています。","この木はさまざまな熱帯の鳥類や益虫に食料と生息地を提供し、地域の生物多様性に貢献しています。"],
        ],
        [
          [],
          ["高さ12〜20メートル。","常緑で互生する葉で、長さ10〜30センチメートル、3〜11枚の小葉を持つ。","花弁のない円盤状の小さな花で、直径2.5〜5ミリメートル。枝先に直立する円錐花序をつける。","長さ3〜6センチメートルの、円形から楕円形の種子が1つの核果。赤色（まれにオレンジ色や黄色）の果皮は、柔らかく肉厚なとげに覆われている。","湿度が高く降水量の多い熱帯の低地。肥沃で深く、水はけの良い土壌でよく育つ。"],
          ["甘くてジューシーな果肉は、生で食べるのが最も一般的です。ジャムやゼリーにしたり、シロップ漬けの缶詰にしたりもします。種子は苦いものの、一部の文化では煎って食べることもあります。","葉、樹皮、果皮は、伝統医学で発熱や下痢の治療、肌の健康維持に使われてきました。","ランブータンの木はさまざまな鳥や昆虫に食料を提供し、地域の生物多様性に貢献しています。東南アジアのアグロフォレストリー（森林農業）でも重要な役割を果たしています。"],
        ],
      ],
      fruitItemTags: [
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
          ["天然フレーバー | なめらかで爽やか | プレミアム品質"],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
        [
          [],
          [],
          [],
        ],
      ],
            duration: "10〜15分",
    },
    "tea-factory": {
      name: "紅茶工場",
      heroTagline: "この農園自前の本館工場の建物。",
      sectionHeadings: ["紅茶工場"],
      sectionBodies: ["本館の工場は、摘み取られた茶葉が計量から梱包まで経て仕上げの紅茶になる場所です。このストップでは、稼働中の工場フロアと各工程で使われる設備を概観します。順に計量、萎凋、揉捻、発酵（酸化）、乾燥、茶葉選別（格付け）、そして最終梱包です。稼働中の紅茶工場は、計量から梱包までの全工程を一つの屋根の下で行い、毎日の茶葉の搬入量に合わせて緊密にタイミングを調整します。搬入された茶葉はまず計量され、その日の収穫量が記録されてから加工が始まります。工場フロアを見学する訪問者は、施設の衛生基準に従い、ヘアネット、マスク、保護シューズの着用をお願いしています。"],
      duration: "10〜15分",
    },
    "handmade-factory": {
      name: "手作り紅茶工房",
      heroTagline: "この農園自前の手作り紅茶工場のトレイラック。",
      sectionHeadings: [
        "手作り紅茶工房",
        "萎凋と揉捻",
        "緑茶、乾燥、そして建物",
        "手作り茶を特別にするもの",
      ],
      sectionBodies: [
        "機械化された生産に加えて、一部の茶はすべての工程を機械を使わず完全に手作業で加工します。農園の職人技による特選等級の多く、Golden Tip、Silver Tip、White Tea、Purple Tea、Pink Tea、Vita Glow、手で結んだBlooming Tea、そして蓮茶のような花をブレンドした茶は、主力の紅茶工場ではなく、ここで仕上げられます。（Vita Glowは、Golden TipやSilver Tipの紫色の新芽とは異なり、緑色の新芽の芽から作られます。）",
        "ここでは萎凋は自然に行われ、小さな槽の中で湿度計を使って管理されます。主力工場の強制送風ファンは使わず、揉捻前に水分を約50%まで下げます。その後、葉はトレイの上で手作業により揉まれ、時計ではなく感触で判断されます。大量の卸売注文に対しては、小型の機械式ローラーが同じ役割を担います。手揉みだけでは量に追いつかないためです。",
        "専用の緑茶機械、葉を蒸して圧搾するものが、その等級を別途扱っていますが、現在は軽微な修理のため停止しています。蒸した後、葉は屋外に置かれて表面の水分を飛ばし、その後、色、力強さ、香り、味を引き出すために引き伸ばしながら手で揉まれ、最後に乾燥機を通ります。乾燥時間は小規模生産者ごとに異なります。この建物の小さなオーブンは、ビスケットのような茶を使った軽食を焼くパン焼き場としても使われています。揉捻の直後に行う乾燥は、ここでは二台の別々の乾燥機で行われます。一台は伝統的な薪式、もう一台は電気式で、それぞれ34枚のトレイを収容でき、両方ともカルダモン、クローブ、生姜といった他の少量生産品にも使われています。",
        "このストップでは、手作り茶が工場のライン生産とどう違うかを紹介しています。手揉みと手作業による加工は、葉ごとのばらつきが大きい、より小さなロットを生み出し、その独特な個性がしばしば高く評価されます。手作り茶は大きく二つのカテゴリーに分かれます。一つは紅茶タイプの発酵茶（黒い色で見分けられます）で、これには珍しい元となる新芽を持つPurple Teaも含まれます。もう一つは、White Teaのように発酵を完全に省いて直接乾燥に進む非発酵茶です。",
      ],
      duration: "10分",
    },
    "tea-center": {
      name: "ティーセンター",
      heroTagline: "農園自前のテイスティングカウンターでお茶を試飲する訪問者たち。",
      sectionHeadings: [
        "ティーセンター",
        "抽出とテイスティング",
        "日常の等級とスーパーの茶",
        "最高級の等級と輸出市場",
        "ハーブとスパイスのブレンド",
      ],
      sectionBodies: [
        "見学の最後は茶センターです。ここでは試飲チームがすべてのバッチを検査します。ここだけでなく、茶が主力工場から地元市場に向かう時や、包装のために届いた時にも、それ以前から検査されています。過発酵、発酵不足、焦げといった欠陥がないかを確認し、販売前に不合格となったものはすべて取り除き、些細な問題でも記録して今後の生産に活かします。ここには手作り工場のさらに二つの少量生産の特産品、Flower ChakraとTea Coinも展示されています。",
        "こうした職人技の茶は、沸騰したお湯ではなく約80°Cのお湯を使って最大三回まで淹れ直すことができます。毎回新しいお湯を使い、それぞれ約2分、5分、8分かけて淹れます。これは、完全な沸騰状態で一度だけ淹れる標準的な紅茶とは異なります。試飲はワインのテイスティングに似た方法で行われます。まず香りを嗅ぎ、次に空気を吸い込みながら音を立ててすすり、舌の両側にある味蕾に茶を通します。チームは一日に最大50種類の茶を試飲する間、飲み込まずに吐き出しますが、訪問者は実際に試飲したものを飲むことを歓迎されています。正しく淹れた紅茶には、覆いをして約2.5分から3分の抽出時間が必要で、単なる素早い浸漬では足りません。",
        "BOPFとBOPF Specialは、ほとんどのスリランカ人が日常的に飲んでいる等級です。DustとDust 1という最も低い等級は輸出市場に送られることは決してなく、通常は着色料を加えられて安価なスーパーの茶葉パックに使われます。だからこそ、正しく抽出した後ではなく、浸した瞬間に色が出るのです。スーパーで売られているものの多くも、農園自体の未ブレンド・単一産地の茶とは異なり、他所から仕入れた安価な茶とブレンドされています。",
        "最高級の等級（FF Extra Special、FF Special、FBOP）は収穫のわずか約1%、新芽の最も未熟な部分からしか得られず、100グラムあたり約25ドルで販売されます。OPAやOPのようなよりかさばる等級は200グラムあたり約5〜6ドルです。最高級の等級に見られる白いチップの粒は追加の甘みを加え、その多くはヨーロッパの買い手に渡り、一方でアラブ市場はより濃い味わいを好む傾向があります。",
        "茶以外にも、農園は自家製の緑茶と紅茶（約90%）を地元のハーブ（約10%：ゴツコラ、ヒーンボビティヤ、モリンガ）とブレンドし、自家製のスパイスからMasala、シナモン、ジンジャーのスパイスティーを作っています。Masalaのレシピにはカルダモン、シナモン、ジンジャー、黒胡椒を含む七種類のスリランカのスパイスが使われており（残りは秘密にされています）、ミルクティーにはMasalaかBOPが推奨されています。",
      ],
      duration: "10〜15分",
    },
    "coconut-field": {
      name: "ココナッツ畑",
      heroTagline: "「生命の木」、ほとんど無駄になる部分がない海岸の巨木。",
      sectionHeadings: ["ココナッツヤシについて", "特徴", "用途と効能", "ココナッツのおもてなし"],
      sectionBodies: [
        "ココナッツヤシ（Cocos nucifera）はヤシ科に属する背の高いヤシで、世界中の熱帯沿岸地域で広く栽培されています。「生命の木」として知られ、その全ての部分が役立ちます。栄養豊富な果実や爽やかなココナッツウォーターから、木材、葉、繊維まで無駄がありません。この木は水はけのよい砂質の土壤でよく育ち、高い塩分にも耐えられるため、海岸沿いでよく見られます。",
        "ヤシそのものを簡単に見てみましょう：",
        "ココナッツヤシの価値は、果実そのものだけにとどまりません：",
        "このストップでは、今説明した内容を実際に体験できます。訪問者にはその場でカットした新鮮なキングココナッツが振る舞われ、木からもぎたての冷たさが残るうちに、ストローでそのまま飲むことができます。",
      ],
      itemHeadings: [
        [],
        ["高さ", "葉", "花", "果実", "生息地"],
        ["食用としての利用", "薬用効果", "生態学的重要性"],
      ],
      itemBodies: [
        [],
        [
          "高さ30メートルに達する。",
          "大きな羽根状の葉で、長さ4〜6メートル。",
          "分枝した花序に咲く、小さく黄色がかった花。",
          "繊維質の果皮と硬い殻を持つ大きな一種子の核果（ココナッツ）で、白い果肉とココナッツウォーターを包む。",
          "熱帯沿岸地域。十分な日照のある砂質の塩性土壌でよく育つ。",
        ],
        [
          "ココナッツウォーターは爽やかな飲み物で、白い果肉（コプラ）は料理、製菓、搾油に利用される。ココナッツミルクとクリームは熱帯料理に欠かせない。",
          "ココナッツオイルには抗菌作用と保湿作用がある。ココナッツウォーターは水分補給になり、電解質が豊富で、腎臓と心臓の健康を支える。",
          "ココナッツヤシは沿岸の土壌を安定させ、浸食を防ぐのに役立つ。数多くの沿岸生物に日陰と生息地を提供し、地域の生態系を支えている。",
        ],
      ],
      duration: "5〜10分",
    },
    introduction: {
      name: "セイロンティー入門",
      heroTagline: "敷地内の看板に見られるセイロンティーの品質の証。",
      sectionHeadings: [
        "セイロンティー: 品質の証",
        "コーヒーから紅茶へ",
        "産業の誕生",
        "低地セイロンティー",
        "伝統的な歓迎",
      ],
      sectionBodies: [
        "1800年代初頭以来、「セイロン」という名前は紅茶の代名詞となってきました。セイロンティーの歴史は、200年以上前のスリランカにおける英国統治の時代にまでさかのぼります。",
        "スリランカで記録された最初の茶樹は1824年に到来しました。当時イギリス人が中国から茶樹を持ち込み、非営利用途としてペラデニヤ王立植物園に植えたのです。1839年には、試験栽培のためにアッサムやカルカッタからさらに茶の苗が運ばれました。しかし、スリランカにおける茶園の真の誕生は、当時島で唯一成功していたコーヒー産業の衰退の結果でした。1869年、スリランカの繁栄していたコーヒー農園はコーヒーさび病と呼ばれる新たな植物の病気に襲われ、その結果、スリランカのコーヒー産業は10年足らずで壊滅しました。こうしてスリランカでの茶の大規模栽培が始まったのです。",
        "セイロンティーの物語は1867年、キャンディのルーレコンデラ農園で、元コーヒー栽培者であったスコットランド人ジェームズ・テイラーが19エーカーの土地に茶を植えた多角化実験として始まりました。長い年月を経て、それはスリランカの7つの茶産地へと発展しました。キャンディ、ウバ、ルフナ（南部）、ウダプッセラワ、ヌワラエリヤ、ディンブラ、サバラガムワです。",
        "高地茶（ヌワラエリヤやウバなど、標高約1,200m以上）は繊細で香り高い傾向があります。低地茶（ここで生産されるような標高約600m未満）は一般により力強く色が濃くなります。この農園は低地（「パハタラタ」）産地で、特にルフナ茶産地に位置しており、これは高地（「ウダラタ」）、中地（「メダラタ」）と並ぶセイロンティーの3つの地理的分類の一つです。",
        "訪問者は伝統的に「アーユボーワン」で迎えられます。これは「長寿を」という意味のシンハラ語の挨拶で、時には農園の会長であるアヌラ・アトゥコララ氏自らが直接出迎えることもあります。",
      ],
      duration: "5〜10分",
    },
    "jaggery-palm": {
      name: "キトゥルヤシ（ジャガリー）",
      heroTagline: "そびえ立つフィッシュテールパームから、スリランカ伝統のシロップとジャガリーへ。",
      sectionHeadings: ["キトゥルヤシについて", "特徴", "用途と効能"],
      sectionBodies: [
        "キトゥルヤシ（Caryota urens）は、キトゥルパーム、またはフィッシュテールパームとも呼ばれ、スリランカ、インド、その他の熱帯アジア諸国に分布する背が高く優美なヤシで、その多目的な利用価値で重宝されています。最も注目すべき産物は花茎から採取される甘い樹液で、これを煮詰めて伝統的なキトゥルシロップとジャガリーを作ります。この木はまた、頑丈な繊維質の幹と美しい魚の尾のような形の葉でも知られています。",
        "ヤシそのものを簡単に見てみましょう：",
        "キトゥルヤシの価値は、シロップとジャガリーだけにとどまりません：",
      ],
      itemHeadings: [
        [],
        ["高さ", "葉", "花", "果実", "生息地"],
        ["食用としての利用", "薬用効果", "生態学的重要性"],
      ],
      itemBodies: [
        [],
        [
          "高さ12〜20メートル。",
          "大きな二回羽状複葉で、魚の尾のような形の小葉を持ち、長さ3〜5メートル。",
          "クリーム色がかった白い花が、幹の上部から下に向かって長く垂れ下がる房状に咲く。",
          "小さく丸い果実で、表面に刺激性のある結晶を持つ。食用にはならない。",
          "スリランカと南インドの熱帯雨林、湿った谷、日陰の丘陵斜面。",
        ],
        [
          "甘い樹液を煮詰めて、スリランカの伝統的な甘味料であるキトゥルシロップとジャガリーを作る。同じ樹液はトディ酒として発酵させたり、蒸留してアラックにすることもでき、内部の髄からはサゴでんぷんのような澱粉が得られる。",
          "キトゥルシロップはスリランカの伝統において天然の活力剤とされ、抗酸化作用や抗炎症作用があると信じられている。樹液は伝統医学において消化を助け、疲労を軽減するために用いられる。",
          "キトゥルヤシは熱帯林に生息地と日陰を提供することで生物多様性を支えている。その深い根系は、丘陵地の湿った地域での土壌浸食を防ぐのに役立ち、流域の安定性にも寄与している。",
        ],
      ],
      duration: "5〜10分",
    },
    pruning: {
      name: "剪定",
      heroTagline: "この農園自前の看板で、二つの剪定段階を示しています。",
      sectionHeadings: ["剪定"],
      sectionBodies: ["剪定を行う前に、農園ではすぐに刈り込むのではなく、あえて一定期間茶樹を伸ばすままにしておきます。これにより新しい芽が十分に育ち、茶樹に養分が蓄えられます。この養分の蓄積が完了して初めて剪定が始まり、茶樹はおよそ膝の高さまで刈り込まれます。現地の看板では、これを2つの名前の付いた段階として示しています。第一次十字剪定（Palamu Haras Kapuma）で茶樹は約9〜12インチ（22〜30cm）まで切り詰められ、第二次十字剪定（Dewana Haras Kapuma）で再び約16〜18インチ（40〜45cm）まで伸びるのを待ちます。状態に関係なく決まった予定で剪定するのではなく、まず茶樹を伸ばすままにしておくことで、刈り込まれる前に養分を上へ送る時間を植物に与えます。"],
      duration: "5分",
    },
    polytunnel: {
      name: "ビニールハウスと温室",
      heroTagline: "農園自前のビニールハウスで、すでに最初の作物が育っています。",
      sectionHeadings: ["ビニールハウスと温室について", "水やりと灌漑", "収穫までの期間", "施肥灌漑コントロールヘッド", "マル・ミリス（パプリカ）", "アム・ミリス（唐辛子）", "ナイ・ミリス", "ゲディ・ゴワ（キャベツ）", "アトゥ・ゴワ（赤キャベツ）", "ボンチ（さやいんげん）", "ラーブ（ラディッシュ）", "ニンジン", "リーキ", "キュウリ", "トマトの苗"],
      sectionBodies: [
        "既存の温室に加えて、農園では自家製のさまざまな野菜を栽培するためのビニールハウスを建設中です。その中にはスコッチボネットや青唐辛子、ピーマン、ガーキン、トマト、パプリカ、キャベツ、ラディッシュ、さやいんげん、リーキ、青ネギ、ニンジンなどが含まれます。完成すれば、ヴィラやキャビンに宿泊するゲストは、ここで栽培された新鮮な野菜を自分の手で収穫できるようになります。ビニールハウスの半透明の覆いは温室のガラスとよく似た働きをし、暖かさを保ちながら光を通す一方で、激しいモンスーンの雨や一般的な害虫の多くを遮ります。こうした環境のおかげで、農園は露地では安定して育てられない野菜も栽培でき、屋外の畑よりも栽培期間を延ばすことができます。",
        "それぞれの作物は生育段階に応じて、根元への点滴灌漑と上からのミスト散布を切り替える独自の水やりスケジュールに従います。ミストは主にニンジンやラディッシュなどの作物の発芽初期と冷却に役立ちます。トマトなどの作物では、結実が始まると点滴灌漑が主な方法になります。この2つの方法にはそれぞれ異なる役割があります。ミスト散布は、若い種や苗が根付くのに十分な湿度を空気と土の表面に保ちます。一方、点滴灌漑は植物が大きくなった後、水を根の部分に直接届け、全体の使用水量を抑えるとともに葉を乾いた状態に保ち、カビによる病気のリスクを減らします。",
        "最初の収穫までにかかる時間は作物によって大きく異なり、ラディッシュのわずか25〜35日から、リーキの90〜120日まで幅があるため、ビニールハウスではシーズンのほぼどの時期にも収穫できるものがあるはずです。生育の早い野菜と遅い野菜をこのように並べて育てること自体が意図的な工夫であり、すべてが同時に収穫期を迎えたり、同時に終わったりするのではなく、自然と収穫時期をずらすことにつながっています。",
        "このコントロールヘッドは、各栽培袋につながる点滴チューブに水を供給します。堆積物を取り除くフィルター、圧力計、配管の区画を個別に遮断できる止水バルブ、そして灌漑水が通過する際に液体肥料を直接注入するベンチュリー式インジェクターを備えた2基の肥料タンクから成り、これにより各株が同じ工程で水やりと施肥を同時に受けられます。",
        "対になって生える光沢のある先の尖った楕円形の葉を持つこの苗はマル・ミリス、パプリカの一種（Capsicum annuum）です。ヤシガラ繊維を詰めた栽培袋で育てられており、根元にはすでに点滴チューブが取り付けられています。",
        "この苗はアム・ミリス、唐辛子の一種（Capsicum annuum）です。この初期段階では、パプリカの葉とほとんど見分けがつきません。両者は同じ種に属し、異なる用途のために栽培されているためです。",
        "ナイ・ミリスという名前は、シンハラ語で「コブラ唐辛子」を意味します。これはCapsicum chinenseで、農園の他の唐辛子とは異なる、一般的により辛味の強い種であり、ハバネロやスコッチボネットなどの品種と近縁です。",
        "この苗のより丸みを帯びた、やや蝋質のような葉はゲディ・ゴワ（文字通り「玉キャベツ」）に属します。これは結球する一般的なキャベツ（Brassica oleracea var. capitata）で、結球が始まるずっと前からここに植えられています。",
        "この苗の赤紫色の葉はアトゥ・ゴワ（文字通り「枝キャベツ」）に属します。これは玉を結ばない、より緩やかなキャベツの品種（Brassica oleracea var. acephala）で、結球するタイプとは異なります。",
        "この幅広いハート形の葉はボンチ、さやいんげん（Phaseolus vulgaris）に属します。一度育ち始めるとつる性になり、周囲の低く育つ野菜とはまったく異なる成長の仕方をします。",
        "まだ子葉の段階にあるこの小さな苗はラーブ、ラディッシュ（Raphanus sativus）です。ビニールハウスの中でも収穫までが最も早い作物の一つで、わずか25〜35日で収穫できます。",
        "ニンジン（Daucus carota subsp. sativus）は、この早い段階でも、草のように細い最初の葉によって見分けることができ、ここで栽培されている他の野菜の幅広い子葉とはまったく異なります。",
        "リーキ（Allium ampeloprasum）は一枚の細い葉として現れ、ビニールハウスの中でも収穫までが最も遅い作物の一つです。植え付けから収穫まで90〜120日かかることもあります。",
        "この苗の幅広く丸みを帯びた2枚の子葉は、サラダキュウリ（Cucumis sativus）の子葉であり、より本来のハート形に近い本葉が現れる前の姿です。",
        "このトマトの苗はすでに、トマトの木に特徴的な、切れ込みのある鋸歯状でやや産毛のある葉を見せています。トマトはまさに、結実が始まるとミスト散布から点滴灌漑に切り替わる例として先に挙げた作物です。",
      ],
      duration: "5分",
    },
    "mushroom-hut": {
      name: "きのこ小屋",
      sectionHeadings: ["一味違う庭", "ヒラタケの品種", "培地と種菌", "収穫サイクル", "栄養と健康効果"],
      sectionBodies: [
        "茶、スパイス、果物の作物に加えて、農園にはきのこ専用の小屋があります。これは小さな日陰の建物で、庭の他の部分が日光と通気のために育てられているのとは異なり、きのこが実をつけるために必要な暗く涼しく湿った環境を保つために建てられています。",
        "この小屋では、アメリカンヒラタケ（Pleurotus pulmonarius）、ブータンヒラタケ、ブラックヒラタケ、ピンクヒラタケ（Pleurotus djamor）、アワビタケ（Pleurotus cystidiosus）という複数の品種が栽培されています。いずれも土ではなく藁やおがくずを基質として育てられ、すべてヒラタケ属（Pleurotus）に属しています。個々の茎ではなく基質から直接、扇形または貝殻状の傘が密集して重なり合うように育つのが特徴です。品種を分ける主な違いは色で、白や灰色からピンク、金色、ほぼ黒に近いものまで幅がありますが、いずれも穏やかでかすかにうま味のある風味はほとんど変わりません。",
        "栽培は基質そのものから始まります。藁やおがくずは、農園の低コストで廃棄物を活用する方針を支える同じ素材です。これを水に浸して熱で殺菌し、競合するカビや細菌を除去したうえで、きのこの菌糸が完全に行き渡った穀粒である種菌と混ぜ合わせ、通気穴のある袋やブロックに詰めます。そのブロックは2〜3週間ほど「菌糸の伸長期間」として暗所に置かれ、その間に白い菌糸が基質全体に広がります。その後ようやく、小屋の暗く涼しく湿った環境が引き継いで、きのこの発生を促します。",
        "このようにきのこを育てることは、農園が主要作物以外に多角化するための低コストで持続可能な方法であり、藁のような農業廃棄物を栽培基質として利用することが多くあります。一つの基質のバッチから数週間かけて何度も収穫できます。1つのブロックからは通常、1〜2週間ほどの間隔をあけて2〜4回ほどこうした収穫の波が得られ、最初の収穫が最も多く、その後は徐々に減っていきます。きのこは切り取るのではなく、株ごとひねって収穫します。残った切り株が腐ると、次の収穫を台無しにしかねない汚染を招くおそれがあるためです。",
        "農園自身の看板には、それぞれの品種の栄養面についての説明があります。アメリカンヒラタケ、ピンクヒラタケ、アワビタケはいずれもタンパク質、ビタミン、抗酸化物質が豊富とされ、免疫力のサポート、心臓や消化器系の健康、炎症の軽減、コレステロールの低下といった効果が挙げられています。",
      ],
      duration: "5分",
    },
  },
};

export const STATION_TRANSLATIONS: Record<string, Partial<Record<LanguageCode, StationTranslation>>> = {
  nursery: Object.fromEntries(
    (Object.keys(NURSERY_REAL) as Exclude<LanguageCode, "en">[]).map((lang) => [
      lang,
      { ...NURSERY_REAL[lang], sectionBodies: NURSERY_BODIES[lang] },
    ])
  ),
};

for (const lang of Object.keys(PLACEHOLDER_TRANSLATIONS) as Exclude<LanguageCode, "en">[]) {
  for (const stationId of Object.keys(PLACEHOLDER_TRANSLATIONS[lang]!)) {
    STATION_TRANSLATIONS[stationId] ??= {};
    STATION_TRANSLATIONS[stationId][lang] = PLACEHOLDER_TRANSLATIONS[lang]![stationId];
  }
}

