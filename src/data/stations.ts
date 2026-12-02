/** A single distinct item within a section, e.g. one product on a "products" page. */
export interface StationSubItem {
  heading: string;
  body: string;
  image?: string | string[];
  /** Short pipe-separated highlights, e.g. "100% Natural | No Artificial Flavors | Rich Aroma". */
  tags?: string;
}

export interface StationSection {
  heading: string;
  body: string;
  /** A single page can show one image, or a couple side by side (e.g. two product photos). */
  image?: string | string[];
  /** Where the image(s) render relative to the heading/body. Defaults to "top". */
  imagePosition?: "top" | "bottom";
  /** "cover" (default) crops to fill a fixed height; "contain" shows the whole image uncropped, at its own aspect ratio. */
  imageFit?: "cover" | "contain";
  /**
   * For a single (non-array) image: locks its box to this exact width/height ratio (e.g. "600/460")
   * instead of a fixed height, so the image always fills its box edge-to-edge with no cropping and
   * no empty gutters at any screen width — use when the fixed-height box's aspect ratio drifts too
   * far from the photo's own at some widths (e.g. a portrait photo in a wide, short box).
   */
  imageAspectRatio?: string;
  /** Small photo-credit line shown under the image, only needed for the rare licensed (non-CC0) photo that requires attribution. */
  imageCredit?: string;
  /** When set, renders each as its own card (image + heading + body + tags) instead of one blended paragraph. */
  items?: StationSubItem[];
  /** A process video specific to this one section, rendered inline below its body — unlike `Station.processVideo`, which plays once after the whole station's last section. */
  video?: string;
  /** Set to `false` to hide the "Watch the Process" heading above `video` for this section only. Defaults to shown. */
  videoHeading?: boolean;
  /**
   * When set, this section renders as a gallery of selectable cards (thumbnail +
   * name) instead of body/items. Clicking a card shows that one fruit's full
   * detail — all of its own `sections` stacked on a single page, not paginated —
   * with a "back to fruits" link to return to the gallery.
   */
  fruits?: FruitEntry[];
}

/** One selectable entry in a `StationSection.fruits` gallery — its own mini station page. */
export interface FruitEntry {
  id: string;
  name: string;
  /** Thumbnail shown on the gallery card. */
  image: string;
  /** Full detail, rendered stacked on one page (not paginated) once selected. */
  sections: StationSection[];
}

export interface Station {
  id: string;
  order: number;
  name: string;
  shortName: string;
  /** lucide-react icon name used on the station directory card. */
  icon: string;
  /** Real, verified content sourced from the factory's own site vs. generic placeholder copy. */
  verified: boolean;
  /** ISO date (YYYY-MM-DD) this station's facts were last checked against the source. Only set for `verified: true` stations. */
  lastVerified?: string;
  /** Simple stations (placeholder ones) use description/keyPoints/duration. */
  description?: string;
  keyPoints?: string;
  duration?: string;
  /** Rich stations (Tea Nursery) use a full-bleed hero video/image plus ordered sections. */
  heroVideo?: string;
  /** Same full-bleed treatment as heroVideo, for stations with a real photo but no video. */
  heroImage?: string;
  heroTagline?: string;
  sections?: StationSection[];
  processVideo?: string;
  virtualTourUrl?: string;
}

/**
 * Per-language overrides for a station's text. `sectionHeadings`/`sectionBodies`
 * line up by index with `Station.sections` — image and order stay the same
 * across languages, only the text swaps. See src/data/translations.ts for
 * which of these are real (factory-verified) vs. machine-translated.
 */
export interface StationTranslation {
  name?: string;
  heroTagline?: string;
  sectionHeadings?: string[];
  sectionBodies?: string[];
  /** Indexed [sectionIndex][itemIndex] — only needed for sections that use `items` (see StationSection). */
  itemHeadings?: string[][];
  itemBodies?: string[][];
  itemTags?: string[][];
  description?: string;
  keyPoints?: string;
  duration?: string;
  /**
   * Translations for a `StationSection.fruits` gallery, indexed by fruit
   * position within the section (only one such section exists per station
   * today, so a single flat index is enough). Each fruit's own sections are
   * then indexed the same way as the top-level `sectionHeadings`/`itemHeadings`.
   */
  fruitNames?: string[];
  fruitSectionHeadings?: string[][];
  fruitSectionBodies?: string[][];
  fruitItemHeadings?: string[][][];
  fruitItemBodies?: string[][][];
  fruitItemTags?: string[][][];
}

import prepaImg from "../assets/nursery/prepa-WnVZlTRI.jpeg";
import soil1Img from "../assets/nursery/soil1-CWcvC-F8.png";
import fillingImg from "../assets/nursery/filling-DzWgtuDC.png";
import preImg from "../assets/nursery/pre-Cw0O8LPA.png";
import netImg from "../assets/nursery/net-CeM99paf.png";
import transImg from "../assets/nursery/trans-_636LT1K.png";
// Real, factory-labelled photos of the specific TRI cultivars grown in this
// nursery — each signpost is legible in the photo itself.
import tri4049Img from "../assets/nursery/gallery/pla1-DxzHBDYN.jpg";
import tri3069Img from "../assets/nursery/gallery/pla2-DHcKY4nG.jpg";
import tri4053Img from "../assets/nursery/gallery/pla3-Dk5ZTCwz.jpg";
import tri3055Img from "../assets/nursery/gallery/pla4-CxT3mr36.jpg";
import tri2022Img from "../assets/nursery/gallery/pla5-BlOJ1RbK.jpg";
import tri2043Img from "../assets/nursery/gallery/pla9-moj4O07C.jpg";
import tri4006Img from "../assets/nursery/gallery/pla13-CsUH1VFU.jpg";
import tri3025Img from "../assets/nursery/gallery/pla17-CN4UIDLb.jpg";
// Real photos from the factory's own cinnamon plantation and product line.
import cinnamonFruitImg from "../assets/cinnamon/cinnamon-fruit.jpg";
import cinnamonPlantationImg from "../assets/cinnamon/cinnamon-plantation.jpg";
import cinnamonLeavesImg from "../assets/cinnamon/cinnamon-leaves.webp";
import cinnamonTeaBoxImg from "../assets/cinnamon/cinnamon-tea-box.jpg";
import flavouredCinnamonTeaImg from "../assets/cinnamon/flavoured-cinnamon-tea.jpg";
// Sourced from the factory's own kithul microsite (kithul-aft.netlify.app),
// but NOT the estate's own photography — generic Caryota urens photography
// (parks, roadsides, gardens), not photos of this estate's own trees or its
// tapping/boiling process. See the provenance note near the "jaggery-palm"
// station below for why these were used anyway and which of the site's ten
// images were skipped.
import kithulLeavesImg from "../assets/kithul/kithul-leaves.jpg";
import kithulInflorescence1Img from "../assets/kithul/kithul-inflorescence-1.jpg";
import kithulInflorescence2Img from "../assets/kithul/kithul-inflorescence-2.jpg";
// Sourced from the factory's own turmeric microsite (tumeric-atf.netlify.app,
// note the site's own spelling) — real photos of the estate's Curcuma longa
// crop, none carrying any visible third-party credit. See the provenance
// note near the "turmeric" station below.
import turmericFlowerImg from "../assets/turmeric/turmeric-flower.webp";
import turmericRhizomeImg from "../assets/turmeric/turmeric-rhizome.webp";
import turmericFieldImg from "../assets/turmeric/turmeric-field.jpg";
// Sourced from the factory's own dragon fruit microsite
// (dragon-fruit-atf.netlify.app) — real photos of the estate's Hylocereus
// undatus crop. One of the site's ten gallery images (a young-fruit close-up)
// carried a faint tiled stock-photo watermark and was excluded; these four
// did not. See the provenance note near the "unique-fruits" station below.
import dragonFruitPlantImg from "../assets/dragon-fruit/dragon-fruit-plant.jpg";
import dragonFruitFlowerImg from "../assets/dragon-fruit/dragon-fruit-flower.webp";
import dragonFruitHarvestImg from "../assets/dragon-fruit/dragon-fruit-harvest.jpg";
import dragonFruitVineImg from "../assets/dragon-fruit/dragon-fruit-vine.jpg";
// Sourced from the factory's own pineapple microsite
// (celebrated-youtiao-b19e52.netlify.app) — real photos of the estate's
// Ananas comosus crop, plus a genuine photo of the factory's own branded
// "Flavoured Ceylon Tea" product with pineapple. Of the site's eleven
// gallery images, two carried watermarks (one a tiled stock-photo mark
// across a full field shot, one a faint centred copyright mark) and were
// excluded; these five did not. See the provenance note near the
// "unique-fruits" station below.
import pineapplePlantImg from "../assets/pineapple/pineapple-plant.jpg";
import pineappleFlowerImg from "../assets/pineapple/pineapple-flower.jpg";
import pineappleFruitImg from "../assets/pineapple/pineapple-fruit.webp";
import pineappleHarvestImg from "../assets/pineapple/pineapple-harvest.webp";
import pineappleTeaBoxImg from "../assets/pineapple/pineapple-tea-box.jpg";
// Sourced from the factory's own Ceylon olive (Weralu) microsite
// (ceylon-olive-atf.netlify.app) — the real, original source of the
// "Weralu" alt-text template reused (as a leftover artifact) on several
// other crop microsites scraped earlier. Of its ten gallery images, one
// (a white flower cluster) carried a faint tiled stock-photo watermark and
// was excluded; these four did not. See the provenance note near the
// "unique-fruits" station below.
import ceylonOliveTreeImg from "../assets/ceylon-olive/ceylon-olive-tree.jpeg";
import ceylonOliveFlowerImg from "../assets/ceylon-olive/ceylon-olive-flower.jpg";
import ceylonOliveFruitImg from "../assets/ceylon-olive/ceylon-olive-fruit.png";
import ceylonOliveHarvestImg from "../assets/ceylon-olive/ceylon-olive-harvest.webp";
// Sourced from the factory's own papaya microsite (papaya-atf.netlify.app)
// — real photos of the estate's Carica papaya crop, none carrying any
// visible third-party credit. See the provenance note near the
// "unique-fruits" station below.
import papayaTreeImg from "../assets/papaya/papaya-tree.jpg";
import papayaFlowerImg from "../assets/papaya/papaya-flower.jpg";
import papayaFruitImg from "../assets/papaya/papaya-fruit.jpg";
import papayaHarvestImg from "../assets/papaya/papaya-harvest.jpg";
// Sourced from the factory's own guava microsite (guava-atf.netlify.app) —
// real photos of the estate's Psidium guajava crop, none carrying any
// visible third-party credit. See the provenance note near the
// "unique-fruits" station below.
import guavaTreeImg from "../assets/guava/guava-tree.jpg";
import guavaFlowerImg from "../assets/guava/guava-flower.webp";
import guavaFruitImg from "../assets/guava/guava-fruit.webp";
import guavaHarvestImg from "../assets/guava/guava-harvest.png";
// Sourced from the factory's own star fruit microsite
// (starfruit-aft.netlify.app, note the site's own "aft" spelling) — real
// photos of the estate's Averrhoa carambola crop, none carrying any
// visible third-party credit. See the provenance note near the
// "unique-fruits" station below.
import starfruitTreeImg from "../assets/starfruit/starfruit-tree.jpg";
import starfruitFlowerImg from "../assets/starfruit/starfruit-flower.jpg";
import starfruitFruitImg from "../assets/starfruit/starfruit-fruit.webp";
import starfruitHarvestImg from "../assets/starfruit/starfruit-harvest.webp";
// Sourced from the factory's own rambutan microsite (rabutan-atf.netlify.app,
// note the site's own spelling) — real photos of the estate's Nephelium
// lappaceum crop. Of the site's ten gallery images, two carried third-party
// marks (a tiled stock-photo watermark on the only flower close-up, and a
// "Lokalpedia" logo on a full-tree shot) and were excluded; these four did
// not. See the provenance note near the "unique-fruits" station below.
import rambutanTreeImg from "../assets/rambutan/rambutan-tree.jpg";
import rambutanBranchImg from "../assets/rambutan/rambutan-branch.webp";
import rambutanFruitImg from "../assets/rambutan/rambutan-fruit.jpg";
import rambutanHarvestImg from "../assets/rambutan/rambutan-harvest.webp";
// Real, user-supplied photo of the estate's own TRI 2043 bushes in the
// field, showing the cultivar's distinctive purple-red young shoot. See
// the provenance note near the "organic-cultivation" station below.
import tri2043ShootImg from "../assets/organic-cultivation/tri-2043-shoot.jpg";
import purpleShootCloseupImg from "../assets/organic-cultivation/purple-shoot-closeup.jpg";
import witheringTroughImg from "../assets/withering/withering-trough.jpg";
// CC BY-SA 4.0 photo (Wikimedia Commons, Rik Schuiling / TropCrop-TCS) of
// real trough withering at Rukuriri Tea Factory, Kenya — same CTC trough-
// withering method described in this station's text, chosen after several
// generic "tea factory" stock photos turned out to show unrelated Chinese
// pan-firing equipment. See the provenance note near "withering" below.
import witheringTroughsFactoryImg from "../assets/withering/withering-troughs-factory.jpg";
import rollingMachineryImg from "../assets/rolling/rolling-machinery.jpg";
// Real, user-supplied photo of the estate's own rolling room floor (the
// same rolling tables as rollingMachineryImg, a different angle). See the
// provenance note near "rolling" below.
import rollingRoomFloorImg from "../assets/rolling/rolling-room-floor.jpg";
import fermentationFloorImg from "../assets/fermentation/fermentation-floor.jpg";
// Real, user-supplied photo of the estate's own rolled leaf spread out on
// the fermentation floor, already turning coppery brown. See the
// provenance note near the "fermentation" station below.
import fermentingLeafCopperImg from "../assets/fermentation/fermenting-leaf-copper.jpg";
import dryerMachineImg from "../assets/drying/dryer-machine.jpg";
// Real, user-supplied photo of the estate's own dryer (the same "Dryer
// No.01" machine as dryerMachineImg, a closer view of the intake hopper).
// See the provenance note near "drying" below.
import dryerIntakeHopperImg from "../assets/drying/dryer-intake-hopper.jpg";
// A generated collage combining three real photos: the estate's own
// Ceylon Tea Symbol signboard, an AR-TEA Academy tea-culture card held up
// in the tea field, and a visitor holding two tea shoots. Visitor face is
// visible in the third; use confirmed with the user. Used as
// "introduction"'s heroImage. See the provenance note near the
// "introduction" station below.
import introductionCollageImg from "../assets/introduction/introduction-collage.jpg";
// Generic stock photos (not the estate's own photography) illustrating a few
// of "introduction"'s section topics — sourced free-license from Unsplash and
// Pexels. See the provenance note near the "introduction" station below.
import ceylonTeaFieldImg from "../assets/introduction/ceylon-tea-field.jpg";
import coffeeTeaCupsImg from "../assets/introduction/coffee-tea-cups.jpg";
// Generic illustrative Sri Lankan tea hillside (not confirmed to be Loolecondera itself) —
// free-license from Pexels, no attribution required, same sourcing as this station's other
// generic photos.
import teaEstateHillsideImg from "../assets/introduction/tea-estate-hillside.jpg";
// A generated collage combining two real photos of the estate's own
// low-country tea field (with a labelled shade tree) and its withering
// troughs. Used as "pahatharata-manufacturing"'s heroImage. See the
// provenance note near the "pahatharata-manufacturing" station below.
import pahatharataManufacturingCollageImg from "../assets/pahatharata-manufacturing/pahatharata-manufacturing-collage.jpg";
import factoryFloorWorkerImg from "../assets/pahatharata-manufacturing/leaf-baskets-factory-floor.jpg";
import ctcTeaGranulesImg from "../assets/pahatharata-manufacturing/ctc-tea-granules.jpg";
// Full-bleed hero banner images for stations that already have their own
// inline section images and text — these are purely additive (same
// treatment "nursery" gets from its heroVideo), reusing existing photos
// already used elsewhere in each station, with nothing removed or
// changed in the sections themselves. Each is a generated collage from
// that station's own images, except "unique-fruits", which collages one
// cover photo from each of its six fruits.
import cinnamonHeroCollageImg from "../assets/cinnamon/hero/cinnamon-hero-collage.jpg";
import gingerHeroCollageImg from "../assets/ginger/hero/ginger-hero-collage.jpg";
import turmericHeroCollageImg from "../assets/turmeric/hero/turmeric-hero-collage.jpg";
import beeHeroCollageImg from "../assets/bee/hero/bee-hero-collage.jpg";
import coconutHeroCollageImg from "../assets/coconut/hero/coconut-hero-collage.jpg";
import jaggeryPalmHeroCollageImg from "../assets/kithul/hero/jaggery-palm-hero-collage.jpg";
import uniqueFruitsHeroCollageImg from "../assets/unique-fruits/unique-fruits-hero-collage.jpg";
// A generated collage combining four real photos of the Handmade Tea
// Factory's own equipment (withering trough, tray rack, hand-roller,
// dryer unit), same treatment as "sorting"'s collage. Used as
// "handmade-factory"'s heroImage. See the provenance note near the
// "handmade-factory" station below.
import handmadeFactoryCollageImg from "../assets/handmade-factory/handmade-factory-collage.jpg";
import witheringRollingHandsImg from "../assets/handmade-factory/withering-rolling-hands.jpg";
import handRolledLeafVariationImg from "../assets/handmade-factory/hand-rolled-leaf-variation.jpg";
import chakraFlowerTeaCoinImg from "../assets/handmade-factory/chakra-flower-tea-coin.jpg";
import greenTeaDryingTraysImg from "../assets/handmade-factory/green-tea-drying-trays.jpg";
// A generated collage combining two real photos of labelled shade trees
// on the estate — a general "why shade trees" signboard, and a
// high-shade Albizia moluccana specimen. Used as "shade-management"'s
// heroImage. See the provenance note near the "shade-management" station
// below.
import shadeManagementCollageImg from "../assets/shade-management/shade-management-collage.jpg";
// A generated collage combining the estate's own two pruning-stage signs
// — "Palamu Haras Kapuma" (first cross-cut) and "Dewana Haras Kapuma"
// (second cross-cut). Used as "pruning"'s heroImage. See the provenance
// note near the "pruning" station below.
import pruningCollageImg from "../assets/pruning/pruning-collage.jpg";
import prunedBushRowsImg from "../assets/pruning/pruned-bush-rows.jpg";
import workerCuttingToolImg from "../assets/pruning/worker-cutting-tool.jpg";
// Real, user-supplied photo of the estate's own "Artisanal Tea Grades"
// sign (background removed with AI, then cropped in to the poster
// itself, same as the pruning signs) — used as "artisanal-tea-grades"'s
// own heroImage, and also baked into "sorting"'s collage heroImage
// below. See each station's provenance note below.
import artisanalTeaGradesSignImg from "../assets/sorting/artisanal-tea-grades-sign.jpg";
import goldenSilverTipImg from "../assets/artisanal-tea-grades/golden-silver-tip.jpg";
import whitePurpleTeaImg from "../assets/artisanal-tea-grades/white-purple-tea.jpg";
import pinkVitaglowTeaImg from "../assets/artisanal-tea-grades/pink-vitaglow-tea.jpg";
import blendsRarityImg from "../assets/artisanal-tea-grades/blends-rarity.jpg";
// A generated collage combining all five of "sorting"'s images (both
// grade signs, the AI-generated yield diagram, and the two sorting-floor
// visitor photos) into one wide strip, each center-cropped to the same
// size — used as the station's heroImage banner. See the provenance note
// near the "sorting" station below.
import sortingCollageImg from "../assets/sorting/sorting-collage.jpg";
import gradingMachineryWorkerImg from "../assets/sorting/grading-machinery-worker.jpg";
import gradedTeaExportSacksImg from "../assets/sorting/graded-tea-export-sacks.jpg";
import sortingFloorVisitImg from "../assets/sorting/sorting-floor-visit-2.jpg";
// A generated collage combining two real, user-supplied photos of
// visitors at the packing area (bagging graded tea, and examining
// finished grades in bins), center-cropped to the same size and laid out
// side by side — same treatment as "sorting"'s collage. Used as
// "packing"'s heroImage. Visitor faces are visible; use confirmed with
// the user. See the provenance note near the "packing" station below.
import packingCollageImg from "../assets/packing/packing-collage.jpg";
// Free-license photo (Pexels) of a real Sri Lankan tea factory packing
// room — grade-labelled sacks of different sizes and a weighing scale.
// Not an estate photo (no real photo of the estate's own bag weighing has
// been supplied yet). See the provenance note near "packing" below.
import gradedTeaSacksImg from "../assets/packing/stacked-tea-sacks-packing-room.jpg";
// Real, user-supplied photo of the estate's own polytunnel interior —
// the same photo used as the cover of the supplied crop-schedule PDF,
// showing several of the labelled crops (Scotch Bonnet, leeks, carrots,
// radish) and the misting system in use. Used directly as "polytunnel"'s
// heroImage. See the provenance note near the "polytunnel" station below.
import polytunnelInteriorImg from "../assets/polytunnel/polytunnel-interior.jpg";
// Real, user-supplied photo of the estate's own polytunnel rows — grow
// bags on roof-tile risers with a drip line to each, matching the
// "Watering & Irrigation" section's description. See the provenance note
// near the "polytunnel" station below.
import dripIrrigationImg from "../assets/polytunnel/drip-irrigation.jpg";
import tomatoSeedlingImg from "../assets/polytunnel/tomato-seedling.jpg";
// Real, user-supplied photos of individual seedlings growing in the
// estate's own polytunnel grow bags, each explicitly named by the user
// (Sinhala names given, romanised here) and cross-checked against a
// supplied "Plant Identification" record for its scientific name. Replace
// an earlier, incorrect leaf-shape-guessed set (gherkin/radish/chilli
// photos that turned out to be beans, red cabbage, and unspecified
// peppers). See the provenance note near the "polytunnel" station below.
import fertigationControlHeadImg from "../assets/polytunnel/fertigation-control-head.jpg";
import maluMirisImg from "../assets/polytunnel/malu-miris-capsicum.jpg";
import amuMirisImg from "../assets/polytunnel/amu-miris-chilli.jpg";
import naiMirisImg from "../assets/polytunnel/nai-miris.jpg";
import gediGowaImg from "../assets/polytunnel/gedi-gowa-cabbage.jpg";
import athuGowaImg from "../assets/polytunnel/athu-gowa-red-cabbage.jpg";
import bonchiImg from "../assets/polytunnel/bonchi-green-beans.jpg";
import raabuImg from "../assets/polytunnel/raabu-radish.jpg";
import carrotSeedlingImg from "../assets/polytunnel/carrot-seedling.jpg";
import leeksSeedlingImg from "../assets/polytunnel/leeks-seedling.jpg";
import cucumberSeedlingImg from "../assets/polytunnel/cucumber-seedling.jpg";
// Free-license stock photos (Pexels), not estate photos — no real photo of
// the estate's own mushroom hut has been supplied yet. Used to illustrate
// "mushroom-hut"'s generic, standard-knowledge sections. See the
// provenance note near the "mushroom-hut" station below.
import mushroomPinkOysterImg from "../assets/mushroom-hut/pink-oyster.jpg";
import mushroomGreyOysterSubstrateImg from "../assets/mushroom-hut/grey-oyster-substrate.jpg";
import mushroomHarvestingImg from "../assets/mushroom-hut/harvesting-oyster-mushrooms.jpg";
// A generated collage combining two real photos of visitors hand-plucking
// tea in the estate's own garden. Used as "plucking"'s heroImage. See the
// provenance note near the "plucking" station below.
import pluckingCollageImg from "../assets/plucking/plucking-collage.jpg";
// A generated collage combining two real exterior photos of the estate's
// own main factory building. Used as "tea-factory"'s heroImage. See the
// provenance note near the "tea-factory" station below.
import teaFactoryCollageImg from "../assets/tea-factory/tea-factory-collage.jpg";
// A generated collage combining four real photos of visitors at the
// estate's own tea-tasting counter. Visitor faces are visible; use
// confirmed with the user. Used as "tea-center"'s heroImage. See the
// provenance note near the "tea-center" station below.
import teaCenterCollageImg from "../assets/tea-center/tea-center-collage.jpg";
// Real, user-supplied photo of the estate's own Tea Centre entrance —
// stone facade, signage, and the Ceylon Tea Symbol. See the provenance
// note near the "tea-center" station below.
import teaCentreEntranceImg from "../assets/tea-center/tea-centre-entrance.jpg";
// Real, user-supplied photo of the estate's own Tea Centre retail
// shelves, showing grade-labelled Pure Ceylon Tea boxes (OPA, OP, OP1,
// Pekoe). See the provenance note near the "tea-center" station below.
import teaCentreShopShelvesImg from "../assets/tea-center/tea-centre-shop-shelves.jpg";
// Real, user-supplied photo of the estate's own tasting counter, with
// graded tea samples laid out in a row of dishes. See the provenance note
// near the "tea-center" station below.
import teaCentreTastingCounterImg from "../assets/tea-center/tea-centre-tasting-counter.jpg";
// A generated collage combining the same four signposted TRI cultivar
// photos already used in the nursery station's "Tea Cultivars" sections.
// Used as "clonal-tea"'s heroImage. See the provenance note near the
// "clonal-tea" station below.
import clonalTeaCollageImg from "../assets/clonal-tea/clonal-tea-collage.jpg";
import silverTipBudsImg from "../assets/clonal-tea/silver-tip-buds.jpg";
// Sourced from the factory's own coconut microsite (coconut-atf.netlify.app),
// but NOT the estate's own photography — generic Cocos nucifera photography,
// not photos of this estate's own trees. See the provenance note near the
// "coconut-field" station below for why these were used anyway and which of
// the site's ten images were skipped.
import coconutInflorescenceImg from "../assets/coconut/coconut-inflorescence.jpg";
import coconutClusterImg from "../assets/coconut/coconut-cluster.png";
import coconutKingClusterImg from "../assets/coconut/coconut-king-cluster.jpg";
// Real, user-supplied photos of visitors being treated to fresh king
// coconuts during the coconut-field stop. Visitor faces are visible; use
// confirmed with the user. See the provenance note near the
// "coconut-field" station below.
import coconutTreatGroupImg from "../assets/coconut/coconut-treat-group.jpg";
import coconutTreatGatheringImg from "../assets/coconut/coconut-treat-gathering.jpg";
// Real photos from the factory's own ginger plantation and product line.
import gingerRhizomeImg from "../assets/ginger/ginger-rhizome.jpg";
import gingerField1Img from "../assets/ginger/ginger-field-1.jpg";
import gingerField2Img from "../assets/ginger/ginger-field-2.webp";
import gingerTeaBoxImg from "../assets/ginger/ginger-tea-box.jpg";
import flavouredGingerTeaImg from "../assets/ginger/flavoured-ginger-tea.jpg";
// Real photos from the factory's own bee/pollinator microsite. Each file is
// pre-cropped to this station's banner/pair aspect ratio so the whole bee
// stays in frame instead of being cut off by the object-cover crop.
import beeFlightImg from "../assets/bee/bee-flight.jpg";
import beeOnYellowFlowerImg from "../assets/bee/bee-on-yellow-flower.jpg";
import beePollenBasketImg from "../assets/bee/bee-pollen-basket.jpg";
// Openly-licensed stock photos (Wikimedia Commons) illustrating the generic
// peeling tools — not photos of this factory's own tools. See the provenance
// note near the "cinnamon" station below for sourcing and licenses.
import scraperToolImg from "../assets/cinnamon/tools/scraper.jpg";
import peelingKnifeToolImg from "../assets/cinnamon/tools/peeling-knife.jpg";
import brassRodToolImg from "../assets/cinnamon/tools/brass-rod.jpg";
import kaththaToolImg from "../assets/cinnamon/tools/kaththa.jpg";
import kathuraToolImg from "../assets/cinnamon/tools/kathura.jpg";
import angiliKopuwaToolImg from "../assets/cinnamon/tools/angili-kopuwa.jpg";
import measuringRodToolImg from "../assets/cinnamon/tools/measuring-rod.jpg";

/**
 * The "nursery" station's images and videos are real — sourced from the
 * factory's own live site (tea-tourism-guide.netlify.app). Its section text
 * conveys the same real facts as that site (pH ranges, measurements,
 * product names, steps) but is written in fresh, original wording rather
 * than copied verbatim, per the user's 2026-08-19 instruction: only take
 * images/video directly from the source, write unique content around them.
 * On 2026-08-28 it was enriched with a second real source: a recording of
 * the estate's own guide narrating this exact stop. Rather than replacing
 * anything, the new facts were merged in only where they filled a real gap
 * — a new opening section on why propagation happens here at all (VP clone
 * terminology, the 95% field-establishment rate, seed- vs. cutting-grown
 * history), a new "Growth Timeline" section giving the 0–3 / 3–6 / 12–18
 * month stage overview the existing steps never stated outright, and a
 * lead-in sentence on the Tea Cultivars section naming the TRI 2000 series
 * and T65 as clones the estate favours. The existing steps (site selection,
 * bed prep, cutting selection, per-cultivar signposted entries, and the
 * Transplanting section's own six-to-twelve-month planting-age figure) were
 * left untouched rather than overwritten with the guide's rounder numbers,
 * since both are plausible descriptions of the same process at different
 * levels of detail and neither is clearly wrong.
 * The "introduction" station's facts (1824 Peradeniya planting, the 1869
 * coffee rust collapse, the seven tea-growing regions) are likewise real,
 * sourced from a physical "Story of Ceylon Tea" signboard photographed
 * on-site at the estate on 2026-08-26, rewritten rather than copied verbatim.
 * The "cinnamon" station's facts and the two product photos are sourced
 * from the factory's own cinnamon microsite (cinnamon-atf.netlify.app) on
 * 2026-08-26 — rewritten rather than copied verbatim. Only the two branded
 * product-packaging photos were reused here; the rest of that site's plant
 * photography was skipped because at least one image there (a leaf close-up)
 * carried a visible third-party watermark ("tradewindsfruit.com"). The user
 * confirmed on 2026-08-26 that the remaining plant/plantation photos are the
 * factory's own, so those were added too (tree, fruit, leaves, plantation
 * row); the watermarked photo itself was still excluded. Its "Peeling
 * Cinnamon: Tools & Process" section, added on 2026-08-31, started out with
 * four guessed/generic tool names (including a fabricated "Whetstone" that
 * isn't actually part of the traditional toolkit); the user then supplied a
 * labelled reference photo of the real tool set — Kaththa, Gaana Kokaththa,
 * Thalana Kokaththa, Piththala Danda, Kathura, Angili Kopuwa, and a
 * measuring rod — and the item list was corrected to match on 2026-08-31.
 * Descriptions of what each tool does are still standard, well-documented
 * Ceylon cinnamon-peeling knowledge rather than confirmed against this
 * factory's own process — swap in the factory's own explanations once
 * available. All seven items now have a photo. Gaana Kokaththa and Thalana
 * Kokaththa kept their earlier generic web-search finds, chosen only from
 * openly-licensed Wikimedia Commons results (matched by function, not by
 * name): "Skrobaki.jpg" (public domain) and "JA Henckels Twin Cuisine line
 * peeling knife.JPG" (public domain), respectively — neither depicts this
 * factory's actual tools. The other five (Piththala Danda, Kaththa, Kathura,
 * Angili Kopuwa, Measuring Rod) crop the matching labelled item out of the
 * same tools-display-board photo on Sri Lanka's official Department of
 * Cinnamon Development site (cinnamon.gov.lk) that the user's own reference
 * photo also came from — that site's only copyright line is a generic
 * web-agency footer with no open license attached, so treat these five as
 * lower-confidence provenance than the Commons two, and swap them out if a
 * better-licensed source turns up. All seven photos were padded (never
 * cropped into the subject) with a colour sampled from each photo's own
 * edges to a shared 3:2 aspect ratio, purely so the item cards stay a
 * consistent size next to each other — the same uncropped `h-auto`
 * item-image treatment used everywhere else in the app. (The Measuring Rod
 * crop was additionally rotated 90°, since a thin vertical rod padded out
 * to a 3:2 landscape frame shrank to an illegible sliver; rotated to run
 * horizontally, it reads clearly at the same aspect ratio.) The earlier
 * dropped "Whetstone" image ("Whetstone Knife Sharpening, 2015-(01).jpg"
 * by Didriks, CC BY 2.0) and its asset file were removed along with the
 * fabricated item it illustrated. The "Cinnamon Tea Products" section body
 * was extended on 2026-08-31 to frame the factory's teas as a value-added
 * use of cinnamon, plus a closing sentence naming other value-added goods
 * (bark/leaf oil, powder, oleoresin) the wider cinnamon industry typically
 * makes — general industry knowledge, not a claim about this factory's own
 * product line, which is still just the two confirmed cinnamon teas.
 * The "ginger-turmeric" station (now "Ginger Plantation") was similarly
 * sourced from the factory's ginger microsite (ginger-atf.netlify.app) on
 * 2026-08-26 — rewritten rather than copied verbatim. One image there (a
 * top-down leaf shot) carried a visible "dreamstime" stock-photo watermark
 * and was excluded; the rest are the factory's own. That site only covers
 * ginger, not turmeric, so turmeric was split out into its own separate
 * "turmeric" station (kept unverified, as before) rather than guessing at
 * verified turmeric facts that don't exist yet.
 * The "bee" station's facts are likewise sourced from the factory's own
 * pollinator microsite (bee-atf.netlify.app) on 2026-08-26, rewritten rather
 * than copied verbatim. That site's photos are professional-quality macro
 * shots (studio lighting, extreme focus-stacking) unlike the casual phone
 * photography on the cinnamon/ginger sites, so they were initially withheld
 * pending confirmation; the user confirmed on 2026-08-26 that these were
 * taken on their own farm, so four were added (intro, characteristics, and
 * a pair for habitat/behaviour). Every one of the four is pre-cropped
 * (before being imported here) to the exact aspect ratio its slot renders
 * at — 2.86:1 for the two single-image banners, 1.41:1 for the side-by-side
 * habitat pair — centred on the bee's own bounding box rather than the
 * photo's centre, so the component's object-cover crop has nothing left to
 * trim and the whole insect stays in frame. An earlier extreme close-up
 * (just the compound eyes/antennae) was dropped entirely since no crop of
 * it read as a recognisable bee once squeezed into the banner ratio.
 * The "artisanal-tea-grades" station's facts come from a recording the user
 * made of the estate's own tour guide narrating a field visit on 2026-08-28,
 * transcribed and lightly reworded rather than copied verbatim. That same
 * recording's origin-story and seven-region material duplicated what the
 * "introduction" station already covers (verified against the on-site
 * signboard on 2026-08-26) almost word-for-word, so only the new part — the
 * artisanal grades (Silver/Golden Tips, white tea, purple/pink teas) — was
 * added as its own station; no photos were supplied for it.
 * The "shade-management" station was upgraded the same way from a generic
 * placeholder to `verified: true` using a second recording from the same
 * 2026-08-28 field visit, specifically about the estate's low-shade vs.
 * high-shade (Albizia) tree layers — again transcribed and lightly
 * reworded, not copied verbatim. The low shade tree is a single species
 * known by three local names (Makulatha, Ladappa, Vatamara), not three
 * separate species, per the user's 2026-08-28 correction.
 * The "clonal-tea" station was similarly upgraded from a generic placeholder
 * to `verified: true` on 2026-08-31, using a transcript the user supplied of
 * a Sinhala dialogue (with English translation) from another on-site video
 * clip, in which the estate's own staff explain why TRI-bred clonal
 * varieties differ — bred for drought or rain tolerance and yield, or for
 * the distinctive red-/green-tipped young buds used in hand-made specialty
 * teas — that the widely-planted high-yield cultivars in the dialogue are
 * TRI 2023, TRI 2025, and TRI 2026, that those specialty buds fetch roughly
 * Rs. 100 more per kilogram than standard leaf, and that TRI numbers are
 * just assigned identifiers rather than release years. This is a distinct
 * set of cultivars from the ones signposted in the "nursery" station's "Tea
 * Cultivars" trial plots (TRI 4049, 3069, 3055, 4053, 2022, 2043, 3025),
 * which were left untouched.
 * The "plucking" station was upgraded from a generic placeholder to
 * `verified: true` on 2026-08-31 using a transcript the user supplied of a
 * third on-site video dialogue, in which estate staff explain the actual
 * plucking standard here — locally called "deka hamara" (two and a half
 * leaves), often three and a half, rather than the stricter "two leaves and
 * a bud" rule generic sources quote — and that black tea and green tea are
 * plucked to a different leaf count (the dialogue doesn't say how; that
 * detail is still missing). `keyPoints` and `duration` weren't contradicted
 * by the dialogue, so they're unchanged.
 * The "sorting" station was upgraded the same way on 2026-08-31, from a
 * transcript of a fourth on-site dialogue in which the guide explains: Green
 * and Black Tea come from the same bush and leaf, differing only by the
 * fermentation step Black Tea goes through (this factory's own output is
 * mostly Black Tea); grading separates dried leaf by which part of the
 * original shoot it came from in a single machine pass, from FBOPF Extra
 * Special (the tender tip, ~2% of each shoot, the priciest grade) down
 * through BOP and Pekoe to Dust (the most mature leaf, mostly destined for
 * flavoured tea bags) and Refuse (unusable stalks and scraps, discarded).
 * This replaced the earlier generic claim that grading is "not really about
 * quality," which the dialogue directly contradicts — grade tracks position
 * on the shoot, and higher/more-tender leaf is explicitly worth more. The
 * grade names used in the dialogue (FBOPF Extra Special, BOP, Pekoe, Dust,
 * Refuse) replaced the placeholder's generic "Orange Pekoe, Broken Orange
 * Pekoe" examples, which weren't actually said on camera.
 * The "artisanal-tea-grades" station's `lastVerified` was bumped to
 * 2026-08-31 after a fifth on-site dialogue transcript filled in specifics
 * the 2026-08-28 recording hadn't covered: the distinctive purple-hued
 * shoot these grades mostly come from gets its colour from anthocyanin;
 * Golden Tip is picked from that shoot's fully matured bud and Silver Tip
 * from the same shoot's paler, immature bud; White Tea takes two and a half
 * leaves, steamed and dried rather than fermented and rolled; and most of
 * these grades are actually finished by hand at the separate
 * "handmade-factory" station rather than the main black tea line, which is
 * why they're called "artisanal" in the first place. Purple and pink tea's
 * own process is mentioned as being covered "at the handmade tea factory"
 * but wasn't actually explained in this dialogue, so it's still not
 * documented — don't guess at it. Blooming Tea and flower-infused blends
 * (lotus was the example given) were added as additional real products from
 * the same shoots. The "handmade-factory" station was upgraded from a
 * generic placeholder to `verified: true` the same day using the same
 * transcript, adding the specific list of grades finished there.
 * The remaining 5 manufacturing-process stations (withering, rolling,
 * fermentation, drying, packing) are standard Ceylon tea-production
 * knowledge — supplementary content the old site doesn't cover at all,
 * added deliberately to fill out the tour. Each is marked `verified: false`
 * and the UI shows a caution banner, since none of it is yet confirmed
 * against Athukorala's own actual
 * process. Swap in real, factory-specific content for those as soon as it's
 * available.
 * The "pruning" station was added new on 2026-09-01 (there was no existing
 * station covering tea bush pruning), sourced from a short on-site video
 * dialogue in which estate staff explain that the bush is deliberately left
 * to grow out before pruning starts, letting nourishment build up in the
 * bush first — that's the one fact in the dialogue, so the content stays
 * brief rather than padding it out with unconfirmed detail (e.g. how long
 * the rest period lasts, or how often the estate prunes, aren't mentioned
 * and weren't guessed at). Added `verified: true` since it's sourced the
 * same way as plucking/sorting/artisanal-tea-grades this week. Appended at
 * the end of the array with `order: 26` rather than renumbering nearby
 * stations, since existing `order` values are already non-sequential
 * relative to array position (e.g. "turmeric" is order 23 but sits right
 * after "ginger-turmeric," order 11) — order numbers appear to be assigned
 * once and kept stable rather than re-sorted when new stations are added.
 * The user separately confirmed on 2026-09-01 that pruned bushes are cut
 * back to roughly knee height, added as a closing clause on `description`.
 * The "polytunnel" station was likewise added new on 2026-09-01 (no
 * existing station covered it), sourced two ways: an on-site video dialogue
 * confirms the estate has a greenhouse already and is building a
 * polytunnel, planned for bell peppers, tomatoes, and similar vegetables;
 * the guest-experience angle — that villa/cabana guests will be able to
 * freshly pick vegetables grown here — was stated directly by the user,
 * not the dialogue. Written in forward-looking "once complete" language
 * rather than present tense, since the polytunnel isn't operational yet,
 * but deliberately avoids an apologetic "nothing to see yet, check back
 * later" framing — this is a public-facing tour site, not an internal
 * status page, so the copy stays positive and promotional while still not
 * claiming it's already in use (revised 2026-09-02 after the user flagged
 * the original wording as unsuitable for a live site). `order: 27`,
 * appended at the end for the same reason as "pruning" above.
 * "polytunnel" was updated on 2026-09-07 from a user-supplied PDF ("Vegetable
 * Cultivation Guide in a Polytunnel") listing the specific 12 crops planned
 * — Scotch Bonnet, green chili, capsicum, gherkin, tomato, bell pepper,
 * cabbage, radish, green beans, leeks, spring onion, carrot — replacing the
 * earlier vague "such as bell peppers and tomatoes." The PDF's per-crop
 * table also covers exact harvesting frequency/duration and a detailed
 * drip-vs-mist watering schedule per growth stage for each crop; only the
 * general pattern (drip for root-level/fruiting-stage watering, misting for
 * germination/cooling) and the overall harvest-time range across all crops
 * (25-35 days for radish up to 90-120 days for leeks) were folded in — the
 * full per-crop irrigation table is internal agronomy detail, not
 * visitor-facing tour content, so it was deliberately left out.
 * "polytunnel" gained a real photo the same day — the estate's own
 * polytunnel interior, the very image used as the supplied PDF's cover,
 * showing several of its labelled crops and the misting system running.
 * Converted from plain description/keyPoints to the heroTagline/sections
 * shape to carry it, same as every other station's first photo, but
 * deliberately kept to the plain single-image defaults (top position,
 * cover fit, one section) rather than the bottom/contain/multi-image
 * treatments used elsewhere, per the user's request not to change this
 * station's existing layout. Existing description/keyPoints merged
 * unchanged into one section body; no facts changed.
 * "polytunnel"'s heroImage photo was swapped on 2026-09-15 for another
 * real user-supplied photo (a WhatsApp image) — this one an exterior shot
 * of the same polytunnel structure with seedling trays visible inside
 * through the shade netting, replacing the interior PDF-cover photo. Same
 * file path (`polytunnel-interior.jpg`), just new file content, so no
 * `stations.ts` import change needed. The heroTagline's wording was
 * trimmed from "Inside the estate's own polytunnel..." to "The estate's
 * own polytunnel..." since the new photo is an exterior view, not an
 * interior one — the only wording change made.
 * "plucking" gained two real photos on 2026-09-07 — visitors hand-picking
 * tea shoots in the estate's own garden, one wearing the traditional
 * back-carried plucking basket, confirmed by the user as fine to publish
 * with faces visible. Converted from plain description/keyPoints to the
 * heroTagline/sections shape, kept to the plain multi-image default
 * (2-column grid, cover fit, no imagePosition override). Existing
 * description/keyPoints merged unchanged into one section body.
 * "tea-factory" gained two real exterior photos of the estate's own main
 * factory building (with its "Athukorala Tea Factory" signage), supplied
 * as ~24MP/40MB PNGs from a bulk photo folder and resized down to normal
 * web dimensions (1600px wide JPEGs) before adding — the originals were
 * far too large to ship as-is. Converted from plain description/keyPoints
 * to the heroTagline/sections shape, kept to the plain multi-image
 * default. Existing description/keyPoints merged unchanged into one
 * section body.
 * "plucking" gained a real `processVideo` the same day — a screen
 * recording the user supplied, re-encoded to strip its audio track
 * entirely (not just muted client-side) and downscaled from ~3642x1668/
 * 40MB to 1280px-wide/~4MB, since the original was far too large and the
 * user wanted it silent. Rendered the same way as cinnamon's
 * processVideo: native `controls`, `preload="none"`, no autoplay — the
 * visitor has to tap play themselves.
 * On 2026-09-07 the user re-sequenced the entire tour to match the actual
 * walking route a visitor follows: introduction, pahatharata-manufacturing,
 * nursery, clonal-tea, pruning, cinnamon, ginger-turmeric, turmeric,
 * sorting, artisanal-tea-grades, bee, organic-cultivation,
 * shade-management, unique-fruits, coconut-field, plucking, jaggery-palm,
 * tea-factory, withering, rolling, fermentation, drying, packing,
 * handmade-factory, tea-center, polytunnel, mushroom-hut (polytunnel and
 * mushroom-hut deliberately last, per the user). Applied as a pure
 * reorder of the array plus a matching renumber of each `order` field to
 * 1-27 — every other field's content is byte-identical to before,
 * verified by diffing the sorted set of changed lines against each other.
 * No station's own order values had been kept sequential with array
 * position before this (see the "turmeric is order 23" note below, now
 * stale) — this pass finally makes both agree.
 * "mushroom-hut" was added on 2026-09-04 at the supervisor's request, with
 * no source material supplied yet — same situation the original 7 draft
 * manufacturing-process stations were in. `verified: false` (no
 * `lastVerified`, no caution-banner date) and the description sticks to
 * generic, standard mushroom-cultivation knowledge (a shaded hut, oyster
 * mushrooms grown on straw/sawdust rather than soil) instead of inventing
 * estate-specific facts — swap in the estate's own details (species grown,
 * hut size, what the mushrooms are used for) as soon as they're available.
 * `order: 27`, appended at the end.
 * "withering" gained a real `processVideo` on 2026-09-07 — another screen
 * recording the user supplied, re-encoded the same way as plucking's: audio
 * stripped entirely and downscaled from 3622x2032/110MB to 1280px-wide/
 * ~5.4MB. Stays in its plain description/keyPoints/duration shape (no
 * accompanying image, so no conversion to sections needed) with
 * `processVideo` added alongside; renders with native `controls`,
 * `preload="none"`, no autoplay, same as the other process videos.
 * "rolling" gained a real `processVideo` the same day — a WhatsApp video
 * the user supplied of the rolling stage. Unlike the other process videos
 * this source already had no audio track and was already a modest
 * 1072x576/3.7MB, so it was re-encoded only for web-friendly faststart
 * (no downscale needed), landing at ~2.4MB. Same plain-shape treatment and
 * rendering as withering's video. Later the same day the user swapped in a
 * second WhatsApp video of the same stage (also silent, 848x432/3.7MB,
 * re-encoded the same way to ~1.5MB), then a third (also silent,
 * 832x416/3.7MB, re-encoded to ~1.4MB) — each swap replaces the file
 * content at the same `/videos/rolling-process.mp4` path, no `stations.ts`
 * path change needed.
 * "fermentation" gained a real `processVideo` the same day — a WhatsApp
 * video of the oxidising stage, again already silent (816x416, 15s,
 * ~2MB), re-encoded only for faststart to ~1.2MB. Same plain-shape
 * treatment and rendering as the others.
 * "mushroom-hut" gained a real `processVideo` the same day — a WhatsApp
 * video (portrait, 480x816, 9.8s, ~1.2MB, already silent), re-encoded for
 * faststart to ~698KB. Same plain-shape treatment and rendering as the
 * others; `verified` and description/keyPoints left untouched. Since this
 * was the first portrait process video, the shared video styling in
 * StationDetail.tsx was changed from a hard `w-full` (which stretched it
 * to the full content width and made it render far too tall) to
 * `max-w-full max-h-[70vh] mx-auto` — landscape videos still fill the
 * content column exactly as before, portrait ones are now capped by
 * height and centered instead.
 * "drying" gained a real `processVideo` the same day — a WhatsApp video
 * of the firing stage, already silent (1072x576, 38s, ~4.8MB), re-encoded
 * only for faststart (size essentially unchanged, already efficient).
 * Same plain-shape treatment and rendering as the others.
 * "mushroom-hut" was upgraded from a no-source draft to `verified: true`
 * on 2026-09-07 after the user supplied two photos of the estate's own
 * signage: three species placards (American Oyster / Pleurotus
 * pulmonarius, Pink Oyster / Pleurotus djamor, Abalone Mushroom /
 * Pleurotus cystidiosus, each with near-identical nutrition claims —
 * protein/vitamin/antioxidant-rich, immune/heart/digestive benefits,
 * anti-inflammatory, cholesterol-lowering) and a blank "cultivation
 * description" planning table naming two further varieties grown
 * (Bhutan Oyster, Black Oyster) with no additional data filled in.
 * Folded into the existing description/keyPoints text, same as the
 * pruning and tea-grade signs earlier — no restructuring to sections.
 * "clonal-tea" was converted the same way on 2026-09-09 to carry the same
 * four signposted TRI cultivar photos (TRI 2022, TRI 2043, TRI 4006, TRI
 * 3025) already used in the nursery station's "Tea Cultivars" trial-plot
 * sections and on the home page's Highlights cultivar strip — reusing the
 * existing imported image files rather than adding new ones, same
 * pattern as the artisanal-tea-grades/sorting shared sign image. Existing
 * description/keyPoints merged unchanged into one section body; multi-
 * image row uses the established `imageFit: "contain"` equal-size
 * treatment.
 * "tea-center" was converted the same way, same day, to carry four real
 * photos of visitors at the estate's own tasting counter — visitor faces
 * are visible in all four; use confirmed with the user beforehand, same
 * as the earlier plucking-photo consent check. Existing description/
 * keyPoints merged unchanged into one section body; multi-image row uses
 * the same `imageFit: "contain"` equal-size treatment as clonal-tea and
 * tea-factory.
 * "coconut-field" gained a new fourth section, "A Coconut Treat", on
 * 2026-09-09 — two real photos the user supplied of visitors being handed
 * fresh king coconuts to drink during this stop (one landscape, one
 * portrait, hence the `imageFit: "contain"` equal-size treatment).
 * Visitor faces are visible; use confirmed with the user beforehand.
 * Existing three sections (tree, characteristics, uses/benefits) left
 * untouched; new section adds one short new sentence describing the
 * on-site coconut treat rather than restating anything already covered.
 * "artisanal-tea-grades" moved its sign photo out of the section body and
 * into a new top-level `heroImage` field on 2026-09-09, so it renders as
 * a full-bleed banner with the station name and existing heroTagline
 * overlaid — the same treatment `heroVideo` already gave the nursery
 * station, just with a static image instead of a video. Added `heroImage`
 * to the `Station` interface and a matching render branch in
 * StationDetail.tsx (mirroring the heroVideo block, not modifying it).
 * Scoped to this one station only — every other station's layout and the
 * shared image-in-section rendering path are unchanged. The sign image
 * is still shared with "sorting", which keeps its own unrelated
 * multi-image row untouched. Section text itself (and the sorting
 * station) is byte-identical to before.
 * "sorting" gained two real photos on 2026-09-09 — visitors touring the
 * sorting/grading floor, including the estate's electronic colour
 * separator — appended to the existing three-image row (the two grade
 * signs plus the AI-generated yield diagram), now five images in the
 * same `imageFit: "contain"` equal-size treatment. Visitor faces are
 * partly visible (hairnets/masks); use confirmed with the user. No text
 * or other station changed.
 * Later the same day, "sorting" was given the same full-bleed `heroImage`
 * treatment as "artisanal-tea-grades": the Low Grown Tea Grades sign
 * moved out of the section's image row and into `heroImage` (chosen over
 * the other four since it wasn't already used as a hero elsewhere, unlike
 * the Artisanal sign). The remaining four images — the Artisanal sign,
 * the AI-generated yield diagram, and the two sorting-floor visitor
 * photos — stayed in the section as a plain four-image row.
 * Superseded a few minutes later, still 2026-09-09: the user asked for
 * all five images combined into one clean collage instead. Generated
 * with a small Pillow script (not committed) that center-crops each of
 * the five source images to the same 400x560 box and lays them out
 * side by side into one 2000x560 strip, `sorting-collage.jpg`, used as
 * the sole `heroImage`. The section's image row was removed entirely —
 * all five images now live only inside the collage file. The four
 * individual imports that were only feeding that row (low-grown sign,
 * yield diagram, both sorting-floor photos) were removed as unused;
 * `artisanalTeaGradesSignImg` stays imported since "artisanal-tea-grades"
 * still uses it directly as its own heroImage.
 * Extended to most of the rest of the site the same day: "introduction",
 * "clonal-tea", "pruning", "organic-cultivation", "shade-management",
 * "plucking", "tea-factory", "handmade-factory", "tea-center", and
 * "polytunnel" all moved their inline section image(s) into a top-level
 * `heroImage` — a generated same-size-crop collage for the multi-image
 * ones (clonal-tea, pruning, shade-management, plucking, tea-factory,
 * handmade-factory, tea-center), or the single existing photo directly
 * for the ones that only had one (introduction, organic-cultivation,
 * polytunnel). Every one of these already had a heroTagline from earlier
 * work, reused as-is for the banner overlay. Explicitly excluded, per the
 * user: "nursery" (its own many-image cultivar-trial layout), "cinnamon",
 * "ginger-turmeric", "turmeric", "bee", "unique-fruits" (and its nested
 * fruit sub-pages), "coconut-field", and "jaggery-palm" — all left
 * exactly as they were. "sorting", "artisanal-tea-grades", and "packing"
 * already had this treatment from earlier the same day and were left
 * alone. Section body text is untouched everywhere; only the image
 * field(s) moved. Polytunnel had earlier been told to keep its layout
 * unchanged when its interior photo was first added — the user
 * explicitly overrode that this time, so it got the heroImage treatment
 * too.
 * "introduction"'s single-photo heroImage was upgraded to a three-photo
 * collage shortly after: the existing Ceylon Tea Symbol signboard photo,
 * plus two new user-supplied photos — an AR-TEA Academy tea-culture card
 * held up in the tea field, and a visitor holding two tea shoots (green
 * and purple-hued) for comparison. Visitor face is visible in the third;
 * use confirmed with the user. The old single-image import was replaced
 * by the new collage import rather than kept alongside it, since nothing
 * else referenced it.
 * Two more images were added into "introduction"'s collage on 2026-09-09
 * — a "Ceylon Tea Ruhuna" promotional graphic and a "Ceylon Tea: The
 * Journey from Leaf to Cup" 16-step process poster. Both are AI-generated
 * (Gemini) recreations of real signage/posters at the estate, not direct
 * photos — confirmed with the user before adding. Inserted between the
 * existing Ceylon Tea Symbol photo and the AR-TEA Academy card (now 5
 * panels total: symbol, Ruhuna graphic, leaf-to-cup poster, AR-TEA card,
 * visitor with shoots), grouping the three signage/graphic panels before
 * the more personal photos.
 * "pahatharata-manufacturing" gained the same collage-heroImage treatment
 * shortly after — first with two photos of visitors reading the factory's
 * own process flow chart and touring the machinery deck (visitor faces
 * partly visible, use confirmed), then replaced minutes later, still
 * 2026-09-09, with two different real photos the user supplied instead —
 * the estate's own low-country tea field (with a labelled shade tree) and
 * its withering troughs — confirmed as real photos of this estate, not
 * stock. The first pair of source photos was never committed, so the
 * swap is a plain content replacement, not a tracked history change.
 * Stayed in its plain description/keyPoints/duration shape
 * (heroImage/heroTagline render independently of `sections`) — no
 * restructuring, no text changed.
 * A different, purely additive pattern was applied the same day to the
 * seven stations the user had explicitly excluded from the earlier
 * heroImage/collage pass — "cinnamon", "ginger-turmeric", "turmeric",
 * "bee", "unique-fruits", "coconut-field", and "jaggery-palm" — after the
 * user asked for their "first page image" (the top banner) to follow the
 * same full-bleed treatment "nursery"'s heroVideo already gets, without
 * changing anything else. Each already had a heroTagline, so only a new
 * `heroImage` field was added; none of their existing inline section
 * images, items, or body text were touched or removed. Each heroImage is
 * a generated same-size-crop collage built from images the station
 * already uses elsewhere: cinnamon (tree + fruit), ginger-turmeric (plant
 * + rhizome), turmeric (plant + flower), bee (on a wildflower + in
 * flight), coconut-field (plantation + inflorescence), and jaggery-palm
 * (all four of its images: tree, leaves, both inflorescence shots).
 * "unique-fruits" — per the user's explicit request for that one — uses
 * one cover photo from each of its six fruits (dragon fruit, pineapple,
 * Ceylon olive, papaya, guava, starfruit) rather than just two images.
 * Minutes later the user asked to remove the now-redundant "first page
 * image" from each of these stations (except "unique-fruits", whose
 * first section never had one) — the inline image on each station's very
 * first section, which the new heroImage banner made duplicate: cinnamon
 * (cinnamonTreeImg off "About the Cinnamon Tree"), ginger-turmeric
 * (gingerPlantImg off "About the Ginger Plant"), turmeric
 * (turmericPlantImg off "About the Turmeric Plant"), bee (beeWildflowerImg
 * off "About the Honeybee"), coconut-field (coconutPlantationImg off
 * "About the Coconut Tree"), and jaggery-palm (kithulTreeImg off "About
 * the Kithul Palm"). Only that one field was removed from each — every
 * other section, image, and word of body text is untouched, and the
 * heroImage collages themselves are unaffected since each is a
 * pre-generated static file, not built from these imports at runtime.
 * The six now-fully-unused imports were removed to satisfy
 * noUnusedLocals; each image's neighbouring sibling import (still used
 * by a later section) was left in place.
 * The user then flagged clonal-tea's heroImage collage as visually messy
 * on a wide screen — its 4 source photos are all portrait, and the
 * collage had been built at a portrait-ish panel shape (400x560 each);
 * on a very wide viewport the banner's own object-cover crop (which
 * always keeps the vertical *center* band, regardless of screen width)
 * cropped straight through each panel's sign at an inconsistent height,
 * since each sign sat at a different position within its own portrait
 * source. Fixed by rebuilding every heroImage collage sourced from
 * portrait photos — clonal-tea, introduction, shade-management,
 * handmade-factory, tea-center, jaggery-palm, and plucking — at a much
 * wider, shorter panel shape (roughly 500x320, vs. the original 400x560)
 * so there's far less left to crop at any viewport width, with each
 * panel's crop additionally vertically anchored toward wherever that
 * photo's actual subject (sign, face, equipment) sits, rather than a
 * blind center crop. Collages built from already-landscape photos
 * (sorting, packing, tea-factory, pahatharata-manufacturing, cinnamon,
 * ginger-turmeric, turmeric, bee, coconut-field, unique-fruits) were left
 * as-is since they weren't affected. No station data, text, or file path
 * changed — only the pixel content of the affected collage image files.
 * The user then asked for a more direct fix: crop every heroImage banner
 * from the top rather than the center, so `object-top` was added to the
 * heroImage `<img>` in StationDetail.tsx (heroVideo is untouched). Since
 * "keep the top, crop the bottom" is now the rule at every viewport
 * width, clonal-tea's collage was rebuilt again — panels shortened
 * (500x260 vs. 500x320) and all four signs fully bottom-anchored in their
 * source crop, which places each sign right at the top of its panel
 * instead of past the panel's middle, so it survives the new top-crop
 * with room to spare. The other collages built from portrait photos were
 * left as rebuilt in the previous pass; their subjects already sit at or
 * above panel-center, which comfortably survives a top-anchored crop too.
 * That previous pass had overcorrected, though: making each panel much
 * wider/shorter (to survive the vertical top-crop on ultra-wide monitors)
 * pushed several collages' overall aspect out to 5:1-7.7:1, which is
 * wider than a typical desktop banner's own aspect (~3.5:1) — so on an
 * ordinary browser window, object-cover now had to crop the *sides* of
 * the (relatively-too-wide) image instead, cutting off entire outer
 * panels. The user caught this on introduction's 5-panel banner (only
 * the middle 3 panels were visible). Rebalanced every affected collage
 * to a consistent ~4:1 overall aspect regardless of panel count
 * (clonal-tea and the 4-panel ones at 400x400 per panel, introduction's
 * 5 panels at 400x500, the 2-panel ones at 800x400) — wide enough to
 * limit the vertical top-crop's damage, narrow enough that a normal
 * desktop window shows every panel without side-cropping. Same per-photo
 * vertical anchors as before, just reapplied to the new panel height.
 * The user then flagged three of clonal-tea's four panels (TRI 2022,
 * TRI 4006, TRI 3025) as looking rotated compared to the fourth (TRI
 * 2043). Root cause: those three source photos carry an EXIF orientation
 * tag (value 6, "rotate 90° CW to display correctly") that the collage
 * script's plain `Image.open()` was ignoring — it works on the raw,
 * still-rotated pixel data unless told otherwise, which is why the photos
 * displayed correctly everywhere else (browsers/viewers apply EXIF
 * orientation automatically) but came out sideways once baked into a
 * collage. TRI 2043 has no EXIF orientation tag, which is why it alone
 * looked right. Fixed by adding `ImageOps.exif_transpose()` right after
 * opening each image, before cropping — this bakes in the correct
 * rotation permanently. Rebuilt at 400x400 panels (matching the other
 * 4-panel collages), keeping the same anchor logic; TRI 3025's sign is
 * now fully visible too, which the rotation had partly obscured before.
 * On 2026-09-09 the user pointed out that tea-cultivar information lived
 * in two places — "nursery"'s "Tea Cultivars" section plus 8 individual
 * TRI-cultivar sections (TRI 4049, 3069, 3055, 4053, 2022, 2043, 4006,
 * 3025), and "clonal-tea"'s own general explanation — and asked for it to
 * live in one place: "clonal-tea". All 8 of those sections were moved
 * (not copied) out of "nursery" and appended after "clonal-tea"'s
 * existing "Clonal Tea" section, in their original order, with every
 * heading/image/body byte-identical to before — nursery keeps its first
 * 11 sections (propagation through transplanting) unchanged. No new
 * imports were needed: tri4049Img/tri3069Img/tri3055Img/tri4053Img
 * (previously nursery-only) and tri2022Img/tri2043Img/tri4006Img/
 * tri3025Img (already also used in clonal-tea's heroImage collage) are
 * both just referenced from their new home in the same module. The
 * Highlights page's "Tea Cultivars" story card and 4-photo cultivar strip
 * (src/pages/Highlights.tsx) were repointed from `nursery` to
 * `clonal-tea` accordingly, so clicking through from the home page now
 * lands on the Clonal Tea station instead of Tea Nursery.
 * "packing" gained the same collage-heroImage treatment on 2026-09-09 —
 * two real photos the user supplied (visitors bagging graded tea, and
 * examining finished grades in bins), combined with the same Pillow
 * script into `packing-collage.jpg`. Stayed in its plain
 * description/keyPoints/duration shape (heroImage/heroTagline render
 * independently of `sections`, same as processVideo does) — no
 * restructuring, no section text changed. Visitor faces are visible; use
 * confirmed with the user.
 * "shade-management" was converted from description/keyPoints to the
 * heroTagline/sections shape on 2026-09-07, to carry two of the user's own
 * photos: a general "why shade trees" signboard, and a labelled Albizia
 * moluccana high-shade specimen — the same Albizia already named in the
 * existing text, now backed by a real on-site tag. Existing description
 * and keyPoints merged unchanged into one section body; no facts changed.
 * "pruning" was likewise converted on 2026-09-07 to carry two of the
 * user's own photos of the estate's pruning-stage signs — cropped in to
 * the poster itself per the user's request, cutting out most of the
 * surrounding tree canopy and bushes that dominated the original shots.
 * The signs' own labelled height ranges (first cross-cut 9-12in/22-30cm,
 * second cross-cut 16-18in/40-45cm) are new confirmed facts, folded into
 * the body alongside the existing "roughly knee height" description
 * rather than replacing it, since knee height is consistent with the
 * signs' own 16-18in target.
 * "sorting" was likewise converted on 2026-09-07 to carry the user's own
 * "Low Grown Tea Grades" sign (FBOPF/BOP/Pekoe/Dust and the rest of the
 * grades already named in this station's own text) and "Artisanal Tea
 * Grades" sign (Golden Tip/Silver Tip/White/Purple/Pink Tea, matching
 * the "artisanal-tea-grades" station — see its own note below). Both had
 * their background removed with AI before being supplied, then cropped
 * in tighter to the poster itself; confirmed by the user to be real
 * on-site signage rather than a synthetic illustration. Existing
 * description/keyPoints merged unchanged into one section body. A third
 * image was added the same day — a grade/yield diagram the user
 * confirmed is a fully AI-generated illustration, NOT a photo of a real
 * sign or document; its per-grade percentages are unsourced and were
 * deliberately kept out of the body text, used only as a generic
 * supporting graphic. The "Artisanal Tea Grades" sign was briefly
 * removed from here when it was added to "artisanal-tea-grades", but the
 * user asked for it to stay on both stations rather than move — it's the
 * same image file, just referenced from two sections.
 * "artisanal-tea-grades" was converted from plain description/keyPoints
 * to the heroTagline/sections shape on 2026-09-07 to carry that same
 * "Artisanal Tea Grades" sign photo (also shown on "sorting", per
 * above). Existing description/keyPoints merged unchanged into one
 * section body.
 * "handmade-factory" picked up a fourth photo on 2026-09-07 — the small
 * withering trough described in its own text, filled with leaf — added
 * to the front of its existing image array (before the tray rack,
 * roller, and dryer already there). No text changed.
 * On 2026-09-01 the user supplied a transcript of a full guided walkthrough
 * of the main factory floor, which upgraded six stations at once —
 * "tea-factory" (the overview), "withering", "rolling", "fermentation",
 * "drying", and "packing" — all to `verified: true` ("sorting" was already
 * verified from the 2026-08-31 tea-grades dialogue and just got one more
 * sentence added). Specifics added: withering uses large fans and is what
 * staff call the "modern" process; rolling breaks the leaf into small
 * particles as well as twisting it; fermentation here specifically takes
 * about 1.5 hours (replacing the generic 1.5–3 hour placeholder range);
 * drying is noticeably hot on the factory floor; the grading machinery
 * includes a camera-based colour separator that distinguishes leaf from
 * flower and other debris; and the packing area shows real grades side by
 * side — Dust for tea bags, OP1, Pekoe, BOP, and OP — with OP1/OP popular in
 * Arabic-speaking markets and Pekoe in Russia/Iran, packed in foil-lined
 * bags printed with the company's logo, registration number, the Ceylon Tea
 * Symbol, and its food certificate. The transcript also corrected a wrong
 * assumption in the old "packing" placeholder text, which implied the
 * factory ships tea "around the world" directly — the guide states plainly
 * that they don't export directly, selling instead through the Colombo Tea
 * Auction to buyers who handle export themselves. One transcription
 * artifact was silently corrected rather than reproduced: the ASR heard the
 * company name as "Oakray Tea Factory," which is obviously a mishearing of
 * "Athukorala Tea Factory" — the name used consistently everywhere else in
 * this app and confirmed by the guide's own mention of "ATF," the Ceylon
 * Tea Symbol, and the food certificate in the same breath.
 * A second, longer factory-floor transcript (also 2026-09-01, a different
 * guided walkthrough) added more detail on top of the above:
 * - "fermentation": adds that a humidifier keeps the room's air moist enough
 *   for oxidation to proceed, and that the colour comes from natural
 *   oxidation only — no dyes or added colour, a point the guide states
 *   explicitly later in the same tour. Its `duration` changed from a flat
 *   "about 1.5 hours" to a "1.5 to 2.5 hours" range: this second dialogue
 *   states 2.5 hours for the same step. Rather than picking one transcript
 *   over the other, both real, guide-stated figures are kept as a range,
 *   consistent with `keyPoints` already saying timing "has to be judged
 *   precisely" — i.e. it varies by batch. `keyPoints` also gained a
 *   step-by-step comparison of the tea types made here: black tea
 *   (withering → rolling → fermentation → firing) vs. green tea (withering
 *   → rolling → drying, no fermentation, described as milder and mostly
 *   drunk for its medicinal character) vs. white tea (skips both withering
 *   and fermentation, straight from fresh leaf to steaming and drying).
 *   Oolong tea is mentioned only as something this factory does NOT make —
 *   the guide describes it, unprompted by a visitor question, as a
 *   black-tea-like fermented style made by repeated steaming and
 *   hand-brushing rather than machine rolling; kept as a brief aside since
 *   it's explicitly not part of this factory's own process.
 * - "artisanal-tea-grades": the White Tea clause was tightened to say it
 *   "skips withering entirely," matching this transcript's more explicit
 *   description of the White Tea process; `lastVerified` bumped to
 *   2026-09-01.
 * - "drying": adds a specific temperature, "around 240°C," for the firing
 *   dryer. Provenance note: this figure was stated by the visitor, not the
 *   guide — the guide's reply ("What they say about that is...") was cut
 *   off in the transcript before confirming or correcting it. Treated as
 *   real but slightly lower-confidence than guide-stated facts, phrased as
 *   "reportedly" rather than asserted outright.
 * - "sorting": adds two more real pieces of grading machinery beyond the
 *   camera-based colour separator already documented: sieves of different
 *   mesh sizes separating particles by size across multiple passes, and an
 *   electrostatic separator that charges leftover brown stalk fragments on
 *   rollers so they can be pulled aside. Also adds the guide's explicit
 *   confirmation, in response to a visitor's direct question, that no dyes
 *   or artificial colour are used anywhere in the process.
 * The transcript's Stage 1 (leaf-crushing/rolling overview) and parts of
 * Stage 3 weren't specific enough to add — vague phrases like "two rollers
 * needed for the back process" and an unfinished exchange about whether
 * firing "creates" the golden colour weren't clear enough to state as fact,
 * so nothing was added from those parts rather than guessing at their
 * meaning.
 * A third transcript (2026-09-01, in the packing/export area) added more to
 * "packing": a new grade name, SFOPE1 ("Flowery Tippy" — the tip pieces
 * from the very top of the shoot, prized more for delicate character than
 * strength); that bag weight varies by grade because a fixed-size bag
 * holds more of a dense grade like Dust (~58kg) than a bulkier one like OPE
 * (~30kg); and a fuller, more accurate export picture than the earlier
 * placeholder's "sells through the Colombo Tea Auction" line — mostly the
 * factory hands finished tea to Colombo brokers (real, clearly-stated names
 * Forbes & Walker, Akbar Brothers, and Finlays came up) who bring it to
 * auction for buyers, who often re-export it under their own brand after
 * adding further value, but direct export under the Athukorala name itself
 * does happen too, for occasional special buyer orders (a China buyer was
 * given as an example). `keyPoints` gained the market-matching point: which
 * part of the shoot a grade comes from is matched to each export market's
 * palate (e.g. Arabic-speaking markets requesting specific grades), and the
 * finest export grades aren't part of everyday local drinking habits.
 * One transcription detail was deliberately left out rather than guessed
 * at: a second broker name, heard as "Barclays," doesn't match any known
 * Colombo tea broker clearly enough to confidently correct (unlike the
 * earlier "Oakray" → "Athukorala" fix, there's no strong same-sentence
 * corroboration here), so only the clearly-stated names were kept.
 * A fourth transcript (2026-09-01, filmed inside the Handmade Tea Factory
 * itself) filled in process detail for "handmade-factory": withering there
 * uses a small trough with natural airflow (not the main factory's forced
 * fans), monitored with a hygrometer, down to roughly 50% moisture; leaf is
 * then hand-rolled on a tray by feel, though small mechanical "mini
 * rollers" substitute for hand-rolling on bulk orders since hand-rolling
 * alone can't keep pace. It also named a new specialty product, "Vita
 * Glow," made from the green-hued shoot's bud (distinct from Golden/Silver
 * Tip's purple-hued shoot), and — importantly — finally answered a question
 * left open on 2026-08-31: the guide initially says Purple Tea is
 * fermented, then immediately self-corrects to "not fermented, straight to
 * drying," matching White Tea's process. The corrected statement is what's
 * recorded here; `artisanal-tea-grades`'s Purple Tea clause was updated to
 * match, and its Pink Tea process remains undocumented since this
 * transcript didn't cover it either. Also added: a specific hand-rolled
 * black-tea "ring" item (about two shoots per ring, ~25g per person per
 * day, hence its expense) that's mostly bought as a souvenir by wealthy
 * overseas tea enthusiasts rather than used for everyday local drinking —
 * consistent with the export-market-mismatch theme already documented on
 * "packing".
 * A fifth transcript (2026-09-01, walking the same handmade building) added
 * a bit more to "handmade-factory": a dedicated green tea machine that
 * steams and presses that grade separately (noted as out of service for a
 * minor repair at the time of filming — a snapshot, not a permanent state,
 * included anyway since it's what the guide actually said); the building's
 * small oven doing double duty as a bakery for tea-based snacks like
 * biscuits; and its small dryers also handling other small-batch products
 * — cardamom, cloves, ginger, and Innala (a local sweet potato) were all
 * named as currently drying there alongside the tea. The dialogue also
 * confirmed explicitly that handmade output, including Purple Tea, is
 * mostly made to order in small batches rather than continuous bulk
 * production, which is now in `keyPoints`.
 * The "pahatharata-manufacturing" station was upgraded from a generic
 * placeholder to `verified: true` on 2026-09-01, not from a new transcript
 * but by recognising it had become redundant with facts already confirmed
 * elsewhere: the "rolling" station's real, dialogue-sourced detail that
 * leaf here is broken down into "small particles" (rather than twisted
 * into whole orthodox leaf) is the defining trait of CTC processing, which
 * this station's placeholder text already named generically. Rather than
 * duplicating the plucking/rolling/sorting detail a third time, the
 * description was rewritten to point back at the stage-by-stage stations
 * earlier in the tour as the evidence for the low-country/CTC framing,
 * rather than re-explaining it from scratch.
 * A sixth transcript (2026-09-01, at the handmade building's dryers)
 * sharpened the drying detail on "handmade-factory": the "small dryers"
 * mentioned generically before are specifically two units — one
 * traditional firewood-fired, one electric — each with 34 trays, used for
 * tea right after rolling and confirmed again (ginger, cardamom) as the
 * same dryers used for other small-batch products.
 * A seventh transcript (2026-09-01, at the tea center) built out that
 * station from a one-line generic placeholder to `verified: true`, and along
 * the way resolved two questions earlier entries in this comment had left
 * open. First, the Purple Tea fermentation question: the fourth transcript's
 * guide had self-corrected mid-sentence to "not fermented, straight to
 * drying," which was recorded as-is at the time. This seventh, separate
 * dialogue states — clearly and deliberately, contrasted directly against
 * White Tea's "skips withering and fermentation" process and Pink Tea's own
 * — that Purple Tea goes through the full black-tea process: withering,
 * rolling, and fermenting. Given a choice between an ambiguous verbal
 * stumble and a later, explicit, contrastive explanation, the latter is
 * trusted; "artisanal-tea-grades" and "handmade-factory" were both updated
 * to move Purple Tea into the fermented category, reversing the earlier
 * placement. Second, Pink Tea's process — undocumented since the
 * 2026-08-31 dialogue only said it was covered "at the handmade tea
 * factory" without actually explaining it — is now answered: Pink Tea
 * starts out colourless like White Tea, and only turns pink once a couple
 * of drops of lime are added, the citrus triggering a colour change in the
 * same anthocyanin pigment that gives the purple-hued shoot its colour; a
 * couple of drops of honey are also typical, and it's recommended served as
 * iced tea. The purple-hued shoot itself finally got a specific ID, TRI
 * 2043, a Tea Research Institute clone — the same clone number already
 * listed among the "nursery" station's unrelated trial-plot cultivars, now
 * confirmed as the one behind Golden Tip, Silver Tip, Pink Tea, Purple Tea,
 * and White Tea. On "handmade-factory", the generic "hand-rolled black-tea
 * ring" item from the fourth transcript was given its real name, Flower
 * Chakra, alongside a second small-batch specialty, Tea Coin — both limited
 * to about 25g per person per day by hand, hence their expense. For the tea
 * center itself: a tasting/QC panel checks batches for defects
 * (over-fermentation, under-fermentation, scorching) not just here but
 * whenever tea moves to the local market or comes in for packing, tasting
 * by a wine-tasting-style method (smell, then a slurp to draw air across the
 * tongue, spitting rather than swallowing, up to 50 teas a day) though
 * visitors are welcome to actually drink what they sample; Flower Chakra and
 * Tea Coin are displayed here and, unlike standard once-boiled black tea,
 * can be re-infused up to three times at about 80°C rather than boiling
 * (roughly 2, 5, and 8 minutes per steep); proper brewing takes 2.5–3
 * minutes covered, not a quick dip; BOPF and BOPF Special are the
 * everyday-local grades, while Dust and Dust 1 never go to export and are
 * what typically ends up, with added colouring, in cheap supermarket tea
 * bags (blended with bought-in tea, unlike this estate's own unblended
 * output); the finest grades (FF Extra Special, FF Special, FBOP) are only
 * about 1% of the harvest and sell around $25/100g against $5–6/200g for
 * bulkier OPA/OP; white tip particles add sweetness and skew toward European
 * buyers, while Arabic markets prefer a stronger cup; and beyond tea, the
 * estate blends its own tea (~90%) with local herbs (~10%) — gotukola,
 * heenbovitiya, moringa — and makes Masala (a seven-spice recipe naming
 * cardamom, cinnamon, ginger, and black pepper, the rest kept secret by the
 * guide), Cinnamon, and Ginger spice teas, with masala or BOP recommended
 * for milk tea. One aside from the transcript — a Jaffna-style pouring
 * custom the guide mentioned — was left out as a cultural tangent rather
 * than a tea-production fact relevant to this stop.
 * The "jaggery-palm" station was upgraded from a generic placeholder to
 * `verified: true` on 2026-09-01, sourced from the factory's own kithul
 * microsite (kithul-aft.netlify.app) — rewritten rather than copied
 * verbatim, using the same `sections`/`items` rich-station format as
 * "cinnamon" and "ginger-turmeric" (About / Characteristics / Uses and
 * Benefits), at the user's explicit request to match "cinnamon"'s layout.
 * The site's facts are general Caryota urens botany and product knowledge
 * (height, leaf/flower/fruit description, habitat, sap tapped into treacle
 * or jaggery, toddy, and arrack, pith into sago-like starch, traditional
 * medicinal use, and root-based erosion control) rather than anything
 * specific to how this estate itself taps or processes kithul — no
 * estate-specific process detail (frequency, tools, volumes) or product
 * photos were available, so unlike "cinnamon"/"ginger-turmeric" there's no
 * tools-and-process section or a closing tea-products section here.
 * Photo provenance is deliberately flagged here, unlike the cinnamon/
 * ginger/bee microsites: this source's images are NOT the estate's own —
 * all ten are generic Caryota urens photography (parks, roadsides,
 * gardens), none show any actual tapping or boiling process, and two of
 * the ten carry visible baked-in third-party stock-photo credits ("Nature's
 * Beauty Creations Ltd, Sri Lanka" and photographer "Aruna Yasapalitha").
 * The user was shown this and explicitly chose to use the site's photos
 * anyway rather than wait for real estate photography or ship the station
 * text-only. The four actually used (kithul-tree, kithul-leaves,
 * kithul-inflorescence-1/2) were picked from the site's ten specifically
 * because they carry no visible credit text, consistent with this
 * project's standing practice of dropping any image with a legible
 * third-party name baked into the pixels (see the cinnamon "Whetstone" and
 * ginger dreamstime-watermark exclusions above) — swap in real estate
 * photography here first if it ever becomes available. The page's alt text
 * also mislabels several images as "Weralu" (a different tree entirely,
 * Elaeocarpus serratus); this is treated as a leftover template artifact,
 * not evidence about the images' actual subject, which the page's own
 * heading and body text unambiguously identify as Caryota urens.
 * The "coconut-field" station was upgraded the same way on 2026-09-01,
 * sourced from the factory's own coconut microsite (coconut-atf.netlify.app)
 * — rewritten rather than copied verbatim, using the same rich-station
 * format again at the user's request. Its facts are general Cocos nucifera
 * botany and product knowledge (height, leaf/flower/fruit description,
 * habitat, culinary/medicinal/ecological uses) rather than anything
 * specific to this estate's own coconut palms. Photo provenance: the same
 * caution applies as "jaggery-palm" — these are not the estate's own
 * photography. Two of the site's ten images carry visible baked-in
 * credits (a "Let's Grow Florida" watermark, and a faint stock-agency mark
 * resembling a photo-agency imprint) and were excluded; the four actually
 * used (coconut-plantation, coconut-inflorescence, coconut-cluster,
 * coconut-king-cluster) carry no visible credit. A fifth otherwise-strong
 * candidate — a specific, plausibly-genuine shot of coconut seedlings in
 * nursery beds — was left out not for provenance reasons but simply for
 * file size (14MB unprocessed). Swap in real estate photography here first
 * if it ever becomes available.
 * A real video of the estate's own cinnamon peeling process ("ATF
 * CINNAMON.mp4", supplied by the user on 2026-09-02) was added to the
 * "cinnamon" station as `processVideo`, playing after the last section —
 * the same slot the "nursery" station's process video already uses. Only
 * the video itself was added; no new facts were transcribed from its audio
 * (no speech-to-text tooling is available in this environment), so none of
 * the station's text changed. If a written transcript of its dialogue is
 * supplied later, fold any new facts in the same way as the other on-site
 * video transcripts documented above.
 * An eighth transcript (2026-09-02, a broader introductory walkthrough
 * covering the estate's welcome, the tea garden, factory entry, and a
 * quick pass through several process stages) added a handful of new,
 * non-duplicating facts and was checked carefully against everything
 * already documented above to avoid restating the same ground twice.
 * "introduction" gained two real details this transcript was the first to
 * state explicitly: that the estate sits specifically within the Ruhuna
 * growing region (previously only described more broadly as "low-country"),
 * and the traditional Sinhala greeting "Ayubowan" ("may you live long")
 * used to welcome visitors, sometimes in person by the estate's own
 * chairman. One transcription artifact was corrected here, consistent with
 * the earlier "Oakray" → "Athukorala" fix: the chairman introduces himself
 * as "Anura, Chairman of Anura Athukorala Group Limited," which reads as
 * ASR duplicating his given name — recorded here as "Anura Athukorala,"
 * matching the company name used consistently everywhere else in this app.
 * "tea-factory" gained one new visitor-facing detail: guests touring the
 * factory floor are asked to wear a hairnet, mask, and protective
 * footwear. "withering" gained a real, specific moisture-loss figure
 * (around 45%) that wasn't previously stated, and its duration was
 * corrected from a generic 12–17 hour placeholder (never actually sourced
 * from a transcript, despite the station otherwise being verified) to this
 * transcript's real, guide-stated 10–12 hours. Everything else in the
 * transcript — the seven growing regions, the young-leaf/mother-leaf
 * plucking distinction, rolling's cell-wall/enzyme description, the
 * fermentation timing and black/green/white comparison, the drying room's
 * heat, and the "everything weighed" packing detail — restates facts
 * already documented in detail above from earlier transcripts, so nothing
 * further was added for those to avoid duplicating existing content; the
 * brief, undemonstrated tasting-lesson clip at the end wasn't specific
 * enough to add anything to "tea-center" either.
 * A ninth source (2026-09-02, a general narrated overview of Sri Lankan
 * tea) supplied two real historical facts precise enough to enrich
 * "introduction" without contradicting what was already there: the
 * Assam/Calcutta experimental crops mentioned generically before now have
 * a year, 1839; and the station's existing "19-acre plot in Kandy...
 * diversification experiment" line now names who planted it and when —
 * the Scottish former coffee planter James Taylor, in 1867, at the
 * Loolecondera Estate. That 1867 date sits comfortably alongside the
 * station's existing 1869-coffee-rust narrative rather than conflicting
 * with it: Taylor's planting was the pioneering trial, while the 1869
 * blight is what pushed the industry into mass conversion two years
 * later. The source's three-tier geographic classification (up-country/
 * "Udarata", mid-country/"Medarata", low-country/"Pahatharata") was also
 * added alongside the existing low-country mention, since it complements
 * rather than duplicates the elevation-based high-grown/low-grown
 * framing already there. Two other claims from the same source were
 * deliberately left out for conflicting with better, already-verified
 * information: its "six principal regions" list (omitting Sabaragamuwa)
 * is less complete than this station's existing, real seven-region list,
 * and its generic "two leaves and a bud" plucking claim is exactly the
 * textbook rule the "plucking" station's on-site dialogue already
 * explicitly says this estate does not strictly follow (deka hamara,
 * two and a half to three and a half leaves). Its remaining content —
 * general commentary on tea's cultural significance, the black/green/
 * white tea overview, artisanal and flavoured tea trends, and black tea's
 * BOP1/OP1 grade naming — restates ground already covered in detail
 * elsewhere in this file, so nothing further was added from it.
 * A tenth source (2026-09-02, an audio narration walking through the
 * manufacturing stages in sequence) added several precise, non-duplicating
 * details, again checked against everything already documented first.
 * "tea-factory" and "withering" both gained a step not previously
 * mentioned: incoming leaf is weighed on arrival to log the day's harvest
 * before withering begins, and the withered leaf is weighed again before
 * moving on to rolling — the overview's process list now opens with
 * "weighing" accordingly. "withering" also gained the trough's physical
 * depth (roughly a foot) and a clearer moisture figure: leaf arrives at
 * about 75% moisture and leaves withering at roughly 45%, replacing the
 * vaguer "lost around 45% of its original moisture" phrasing from the
 * eighth transcript with the same underlying fact stated more precisely.
 * This source's own withering-duration figure ("8 to 18 hours, depending
 * on weather") was NOT used to replace the existing 10-12 hour duration,
 * since that figure came from an on-site guide speaking about this
 * specific estate, while this narration reads as general industry
 * knowledge rather than an Athukorala-specific claim — kept as the more
 * specific, authoritative source. "rolling" gained the name and purpose of
 * the first of its several passes, a gentle "pre-conditioning" roll meant
 * to coat the twisted particles in the leaf's own juices before firmer
 * rolling follows. "fermentation" gained a temperature figure, held around
 * 25-30°C, not previously stated. "drying" gained the moisture level
 * entering the dryer (around 45-50%, consistent with withering's own
 * ~45% exit figure) alongside the already-documented ~2-3% it leaves at.
 * A biochemistry aside about tannins and oxidizing enzymes producing
 * "brown products" was deliberately left out as too imprecise a
 * simplification to state as fact, and the source's description of the
 * grading machinery (vibrating mesh screens attracting stalk and fibre)
 * was left out too, since it restates — in less specific terms — the
 * sieves and electrostatic separator already documented on "sorting".
 * An eleventh source (2026-09-02, a narration covering green, artisanal,
 * purple, and white tea) added a few safe, non-conflicting details after
 * careful checking, and deliberately excluded more than it added.
 * "artisanal-tea-grades" gained three things: TRI 2043 is a low-yielding
 * cultivar, which is why not every Sri Lankan estate grows it; a flavour
 * profile for Purple Tea (closer to oolong — lighter than black tea but
 * less vegetal than green tea — comparatively low in caffeine, naturally
 * rich in antioxidants); and tasting notes for White Tea (pale liquor,
 * velvety texture, floral aroma) alongside its already-documented natural
 * sweetness. "handmade-factory" gained the rest of its green tea process,
 * completing the previously-cut-off "steams and presses" description:
 * after steaming, the leaf rests outside to shed surface moisture, then is
 * hand-rolled to draw out colour, strength, aroma, and taste, before a
 * final dry (timing varies by producer). Two things from this source were
 * deliberately left out. First, its detailed Purple Tea manufacturing
 * steps — withering, steaming, hand-rolling, a second dry, then a final
 * dry — contradict the full withering/rolling/fermenting process already
 * established for Purple Tea from the seventh (tea-center) transcript,
 * which was itself a deliberate, on-site, contrastive correction of an
 * earlier ambiguous source; this eleventh source reads as general
 * knowledge about Sri Lankan purple tea rather than a claim about this
 * estate specifically, so the more specific, already-reconciled account
 * was kept and this source's conflicting process was not used. Second,
 * its specific disease-related health claims for Purple Tea (protection
 * against cancer and neurodegenerative disease, reversing UV damage) were
 * left out as too strong to state as fact on a public site without
 * clinical backing; only the safe, general antioxidant/caffeine framing
 * was kept.
 * A twelfth source (2026-09-02, a narration on white, pink, and Silver
 * Tips tea, closing with the tasting/QC role) was checked the same way,
 * and again mostly excluded rather than added. "artisanal-tea-grades"
 * gained three safe, non-conflicting details: why Silver Tip is called
 * that — the fine silvery hairs on its immature bud give it a faint
 * shimmer; a simple, non-conflicting process for it (the bud is weighed,
 * withered for a few hours, and dried, with no rolling or fermentation
 * mentioned, so nothing here contradicts an already-established fact);
 * and a general "naturally rich in antioxidants" note added to White Tea
 * and Pink Tea, matching the antioxidant framing already given to Purple
 * Tea. "tea-center" gained one nuance: the tasting panel doesn't just
 * discard failed batches, it notes issues to inform future production.
 * Several things from this source were deliberately left out. Its White
 * Tea process claims — that the leaf is a bud plus a single leaf (not
 * two and a half leaves) and that it goes through withering — both
 * contradict this station's existing, more specific facts already sourced
 * from an on-site dialogue, so neither was used. Its Pink Tea
 * manufacturing steps (withering, steaming, hand-rolling, a second dry)
 * were left out for the same reason as Purple Tea's conflicting process
 * last round, and its vague claim that "the process by which the pink
 * colour is attained varies by manufacturer" was excluded because it
 * would undercut the specific, already-confirmed lime/anthocyanin
 * mechanism documented here from the tea-center dialogue. Pink Tea's
 * disease-risk-reduction health claim was left out for the same reason as
 * Purple Tea's disease claims previously. Finally, the narration's closing
 * poetic outro ("the soul of a nation captured in every drop") was not
 * used anywhere — it's marketing language, not a verifiable fact, and
 * doesn't fit this site's factual tone.
 * The "turmeric" station was upgraded from a generic placeholder to
 * `verified: true` on 2026-09-02, sourced from the factory's own turmeric
 * microsite (tumeric-atf.netlify.app — note the site's own spelling of
 * "tumeric," not this app's) — rewritten rather than copied verbatim,
 * using the same rich `sections`/`items` format as "cinnamon",
 * "jaggery-palm", and "coconut-field". Unlike those last two, none of
 * this source's ten photos carried any visible third-party credit or
 * watermark, so the four used here (turmeric-plant, turmeric-flower,
 * turmeric-rhizome, turmeric-field) were picked purely for how well they
 * illustrate the station's sections, with no provenance exclusions
 * needed. As with "jaggery-palm" and "coconut-field", the site's facts are
 * general Curcuma longa botany and product knowledge rather than anything
 * specific to how this estate itself grows or processes turmeric — no
 * estate-specific detail was available, so the content stays at the level
 * of confirmed general fact.
 * "organic-cultivation" was corrected and upgraded to `verified: true` on
 * 2026-09-02 following a direct clarification from the estate: there is no
 * separate organic tea plot. "Organic cultivation" here refers specifically
 * to the estate's organic growing of TRI 2043 — the same low-yielding,
 * anthocyanin-rich purple-shoot cultivar (referred to by the estate as
 * "china tea") also grown for the specialty grades documented in
 * "artisanal-tea-grades". The station describes the plant directly rather
 * than just pointing to that other stop, since a visitor may reach this
 * station first; the facts stated are the same low-yield/purple-shoot/
 * anthocyanin/Golden-Tip-Silver-Tip details established there, just
 * self-contained here instead of assumed already-seen. This wording was
 * revised again the same day after catching a real conflict: the
 * "nursery" station's "Tea Cultivars" section already describes its own
 * TRI 2043 as an unproven trial specimen not yet cleared for planting out
 * at scale, which flatly contradicted this station's original claim that
 * TRI 2043 "is grown here." Resolved by distinguishing the two: mature,
 * organically-grown TRI 2043 bushes already exist and already supply the
 * specialty grades, separate from the younger trial cuttings still being
 * evaluated in the nursery for future expansion.
 * "unique-fruits" was upgraded from a generic placeholder to `verified: true`
 * on 2026-09-03, sourced from the factory's own dragon fruit microsite
 * (dragon-fruit-atf.netlify.app) — the same template as the cinnamon/
 * jaggery-palm/coconut-field/turmeric microsites, including the same
 * "Weralu" alt-text artifact on its unlabelled gallery images (confirmed
 * as a template bug, not evidence about the real subject, same as those
 * other stations). Of the site's ten gallery images, one (a young-fruit
 * close-up) carried a faint tiled stock-photo watermark and was excluded;
 * the four used here did not. Went through three shapes the same day at
 * the user's direction: first the simple description/keyPoints format,
 * then a single rich station with sequential About/Characteristics/Uses
 * sections (Part 1-4 of 4), and finally the current shape — a
 * `StationSection.fruits` gallery (new to the Station type, see its
 * definition above): a "Fruits of Sri Lanka" intro page, then a "Meet the
 * Fruits" page showing selectable fruit cards, where picking one reveals
 * that fruit's full detail (all its own sections stacked on one page, not
 * paginated) with a link back to the gallery. A second fruit card, pineapple,
 * was added the same way on 2026-09-03 from the factory's own pineapple
 * microsite (celebrated-youtiao-b19e52.netlify.app) — same template, same
 * "Weralu" alt-text artifact on its unlabelled images; of its eleven gallery
 * images, two were excluded (one tiled stock-photo watermark across a full
 * field shot, one faint centred copyright mark), five were used. Unlike
 * dragon fruit, the site also showed a genuine, real photo of the factory's
 * own branded "Flavoured Ceylon Tea" product made with pineapple, so
 * pineapple's fruit entry has a fourth section, "Pineapple Tea Products",
 * matching the existing tea-product-section pattern used by "cinnamon" and
 * "ginger-turmeric" — dragon fruit has no equivalent product, so it stays
 * at three sections.
 * The "organic-fertilizer" station (a generic, never-sourced `verified:
 * false` placeholder — no real content was ever found for it) was removed
 * outright on 2026-09-03 at the user's request, along with its translations
 * in all 10 languages. Every station after it (order 16 through 27) was
 * renumbered down by one to keep "Station X of Y" contiguous, since that
 * count is displayed directly from each station's `order` field. The tour
 * now runs 26 stations instead of 27.
 * A third fruit-gallery card, Ceylon Olive (Weralu), was added on
 * 2026-09-03 from the factory's own Weralu microsite
 * (ceylon-olive-atf.netlify.app) — this is the original source of the
 * "Weralu" alt-text seen (as a leftover template artifact, not a labelling
 * error about the real subject) on several other crop microsites scraped
 * earlier this session. Of its ten gallery images, one (a white flower
 * cluster) carried a faint tiled stock-photo watermark and was excluded;
 * the four used here did not. No factory tea product was mentioned for
 * this crop, so — like dragon fruit — it stays at three sections rather
 * than pineapple's four.
 * A fourth fruit-gallery card, Papaya, was added on 2026-09-03 from the
 * factory's own papaya microsite (papaya-atf.netlify.app) — the same
 * template again, including the same leftover "Weralu" alt-text artifact.
 * Unlike the other three sources, none of its ten gallery images carried
 * any visible watermark, so the four used here were picked purely for how
 * well they illustrate the station's sections. No factory tea product was
 * mentioned for this crop either, so it stays at three sections.
 * A fifth fruit-gallery card, Guava, was added on 2026-09-04 from the
 * factory's own guava microsite (guava-atf.netlify.app) — same template,
 * same leftover "Weralu" alt-text artifact. This microsite briefly failed
 * to load (an IPv6 routing issue in the local environment, not the site
 * itself); resolved by forcing IPv4 resolution for the scrape. None of its
 * ten gallery images carried any visible watermark, so the four used here
 * were picked purely for illustration. No factory tea product was
 * mentioned for this crop either, so it stays at three sections.
 * A sixth fruit-gallery card, Star Fruit, was added on 2026-09-04 from the
 * factory's own star fruit microsite (starfruit-aft.netlify.app, again the
 * site's own "aft" spelling) — same template, same leftover "Weralu"
 * alt-text artifact, and the same IPv6 routing issue worked around with
 * forced IPv4 resolution. None of its ten gallery images carried any
 * visible watermark. The site's own third "Uses and Benefits" item is
 * labelled "Health Benefits" rather than "Medicinal Properties" like the
 * other fruits — kept as-is since that's the source's own wording. No
 * factory tea product was mentioned, so it stays at three sections.
 * A seventh fruit-gallery card, Rambutan, was added on 2026-12-02 from the
 * factory's own rambutan microsite (rabutan-atf.netlify.app, the site's own
 * spelling) — same template, same leftover "Weralu" alt-text artifact, and
 * the same IPv6 issue worked around with forced IPv4 resolution. Of its ten
 * gallery images, two were excluded for third-party marks (a tiled
 * stock-photo watermark on the only flower close-up, a "Lokalpedia" logo on
 * a full-tree shot). With no clean flower photo, the Characteristics
 * section uses a fruit cluster hanging among the leaves instead. No factory
 * tea product was mentioned, so it stays at three sections.
 * "organic-cultivation" was converted from the simple description/
 * keyPoints shape to a rich, single-section shape on 2026-09-04, so it
 * could carry a real photo the user took of the estate's own TRI 2043
 * bushes — the purple-red young shoot clearly visible in the field. The
 * original description and keyPoints text was merged into one flowing
 * section body rather than split further, since this is a single, focused
 * topic rather than a multi-part one; nothing about the facts changed,
 * only the shape needed to add the image.
 * "introduction" was converted the same way on 2026-09-04, to carry the
 * user's own photo of the roadside Ceylon Tea Symbol sign. As with
 * organic-cultivation, its existing description and keyPoints text was
 * merged unchanged into one section body; no facts were added, removed,
 * or reworded.
 * "rolling" and "drying" were briefly converted the same way to carry the
 * user's own roller and dryer photos, but those two photos are actually
 * of equipment in the estate's Handmade Tea Factory, not the main
 * mechanized line — so on 2026-09-04 they were reverted back to their
 * original plain description/keyPoints shape, and the roller/dryer photos
 * were moved onto "handmade-factory" instead, alongside its existing tray
 * rack photo (all three as one multi-image section, since all three show
 * that one stop's own equipment).
 *
 * On 2026-09-14, three of "introduction"'s five sections ("Ceylon Tea —
 * Symbol of Quality", "From Coffee to Tea", "The Birth of an Industry")
 * each got one illustrative photo, matching nursery's per-section image
 * pattern (not every section — "Low-Country Ceylon Tea" and "A Traditional
 * Welcome" were deliberately left without one). All are generic, free-
 * license stock photos (Unsplash, free for commercial use, no attribution
 * required) — NOT the estate's own photography, unlike most other images
 * in this file.
 * "The Birth of an Industry" was then swapped (same day) for a
 * public-domain 1894 portrait of James Taylor himself (Wikimedia Commons,
 * PD-1923, no attribution required), since the section names him
 * specifically — a real photo of the actual person is a stronger, more
 * specific match than a generic estate landscape. The source scan is a
 * tall book portrait (with a cream page border and a caption baked in);
 * displayed as-is, the section's wide/short image box center-cropped it
 * down to just his beard and collar. Rather than fight that with CSS, the
 * asset itself was pre-cropped to a tight, landscape-oriented headshot
 * (hair to mustache, border and caption removed) at roughly the image
 * box's own aspect ratio, so a plain center-crop shows his face properly.
 * "From Coffee to Tea" went through a few iterations the same day: a real
 * photo of coffee leaf rust (Hemileia vastatrix, the actual disease
 * described in that section's text) was tried first, but it required a
 * CC BY-SA visible credit line (added via a new optional `imageCredit`
 * field). The user then pointed to a two-cups coffee-vs-tea comparison
 * photo they liked on another tea estate's site, which turned out to be a
 * paid Shutterstock image not licensed for reuse here — a from-scratch
 * "coffee beans next to tea leaves" collage was tried as a substitute, but
 * missed the point: the reference showed actual brewed cups of coffee and
 * tea, not raw ingredients. The final image is a free-license photo that
 * does show both real cups side by side (one coffee, one tea), matching
 * what the user actually asked for. The `imageCredit` field stayed on
 * `StationSection` since it's harmless infrastructure, but nothing
 * currently sets it.
 * No content, wording, or logic changed through any of this.
 * "mushroom-hut" was converted from its plain description/keyPoints shape
 * to `sections` on 2026-09-14, at the user's request to split its dense
 * paragraphs into meaningful parts and add more detail. The two original
 * sentences of `description` became the "A Different Kind of Garden" and
 * "The Oyster Mushroom Varieties" sections; the two `keyPoints` sentences
 * became "Harvest Cycle" and "Nutrition & Health Benefits" — none of that
 * existing wording was altered. A new "Growing Medium & Spawn" section was
 * added, plus one new sentence each at the end of "The Oyster Mushroom
 * Varieties" and "Harvest Cycle", all sticking to the same generic,
 * standard oyster-mushroom-cultivation knowledge the station's original
 * description drew on (spawn run, substrate pasteurisation, fruiting
 * flushes) rather than inventing estate-specific facts, consistent with
 * this being a `verified: true` station whose content is still generic
 * pending the estate's own cultivation details. Three free-license Pexels
 * photos (pink oyster mushrooms, grey oyster mushrooms on straw substrate,
 * a hand harvesting oyster mushrooms) were added as section images, since
 * no real photo of the estate's own hut has been supplied yet — same
 * approach as the "introduction" station's generic illustrative photos.
 * `verified`, `lastVerified`, `processVideo`, and `duration` left
 * untouched; no other station changed.
 * "polytunnel" was split from its single-paragraph section into three on
 * 2026-09-15, at the user's request to divide it meaningfully without
 * losing detail, adding more where reasonable: "About the Polytunnel &
 * Greenhouse" (crop list, guest-picking use, plus a new sentence on what a
 * polytunnel actually does — trapping warmth and light while keeping out
 * monsoon rain and pests), "Watering & Irrigation" (the existing drip/
 * misting-by-growth-stage sentence, plus a new sentence explaining why
 * each method suits its stage), and "Harvest Timing" (the existing
 * 25-35/90-120-day range, plus a new sentence on why growing fast- and
 * slow-maturing crops together staggers the harvest). All added sentences
 * stick to generic, standard polytunnel-gardening knowledge rather than
 * new estate-specific facts — deliberately not reintroducing the detailed
 * per-crop irrigation table that was left out as too granular when this
 * station was first written up (see the 2026-09-07 note above). heroImage,
 * heroTagline, `verified`, and `lastVerified` untouched; no other station
 * changed.
 * "polytunnel" gained seven more real photos the same day (2026-09-15) —
 * user-supplied WhatsApp images of individual seedlings growing in the
 * polytunnel's own grow bags. None were labelled, so each was identified by
 * leaf shape against the crop list already in "About the Polytunnel &
 * Greenhouse": two heart-leaved seedlings as gherkin (the only cucurbit in
 * the list), one pink-stemmed seedling as radish, one green-stemmed
 * round-leaved seedling as cabbage, two glossy paired-leaf seedlings as
 * chilli/bell pepper (grouped together and left unattributed to a specific
 * pepper variety, since Scotch Bonnet, green chilli, capsicum, and bell
 * pepper seedlings aren't visually distinguishable from each other at this
 * stage), and one lobed-leaf seedling as tomato — unambiguous. Added as
 * five new sections after "Harvest Timing" ("Gherkin Seedlings", "Radish
 * Seedling", "Cabbage Seedling", "Chilli Pepper Seedlings", "Tomato
 * Seedling"), the same one-photo(-or-pair)-per-section pattern used by the
 * nursery station's labelled TRI cultivar plants. No other content in this
 * or any other station changed.
 * That leaf-shape guessing turned out wrong for four of the five: the
 * user pointed it out and, shortly after, supplied a fresh, explicitly
 * labelled set of 10 seedling photos (Sinhala names given for each) plus
 * a "Plant Identification" PDF recording each crop's scientific name. Only
 * the scientific names were taken from that PDF, per the user's
 * instruction; English names come from the PDF's own "Crop name" field
 * where it gave one (Capsicum, Chilli, Cabbage spp, Cabbage (red), Green
 * beans, Radish, Carrot, Leeks, Salad Cucumber), or — for "Nai miris",
 * which the PDF and the user both leave in Sinhala with no separate
 * English term — a plain, literal translation ("cobra chilli") noted in
 * the section body rather than asserted as an official name. The four
 * wrong sections ("Gherkin Seedlings", "Radish Seedling", "Cabbage
 * Seedling", "Chilli Pepper Seedlings") were replaced with ten sections,
 * one per photo, headed "[Romanised Sinhala name] ([English name])" —
 * matching the "Kaththa (Large Knife)" style already used by the cinnamon
 * station's tool sections — in the order the user supplied them: "Malu
 * Miris (Capsicum)", "Amu Miris (Chilli)", "Nai Miris", "Gedi Gowa
 * (Cabbage)", "Athu Gowa (Red Cabbage)", "Bonchi (Green Beans)", "Raabu
 * (Radish)", "Carrot", "Leeks", "Cucumber". The old, wrongly-identified
 * gherkin/radish/cabbage/pepper image files were deleted outright, same
 * "remove rather than keep as a fallback" pattern used elsewhere in this
 * project. A new "Fertigation Control Head" section was added right after
 * "Harvest Timing" (before the crop sections) for a photo the user
 * separately supplied of the polytunnel's own fertiliser-injection and
 * filtration setup. Sections 1-3 ("About the Polytunnel & Greenhouse",
 * "Watering & Irrigation", "Harvest Timing") and "Tomato Seedling" — which
 * was correctly identified the first time — were left completely
 * untouched, per the user's explicit instruction. No wording in those
 * four sections changed.
 * "polytunnel"'s "Watering & Irrigation" section briefly used a free-
 * license Pexels stock photo of coir grow bags with drip lines, until the
 * user supplied a real photo of the estate's own polytunnel rows the same
 * day — long lines of grow bags on roof-tile risers, each with its own
 * drip line, seen from inside the polytunnel. Same file path
 * (`drip-irrigation.jpg`), just new file content, so no `stations.ts`
 * import change was needed beyond updating the provenance comment. No
 * wording changed.
 * "tea-factory" gained a real `processVideo` on 2026-09-15 — a WhatsApp
 * video of the factory floor, already silent and a modest 832x464/6.8MB,
 * so it was re-encoded only for faststart (`-c:v copy -an`, no
 * downscale/recompression needed), landing at ~6.5MB. Same plain rendering
 * as the other process videos: native `controls`, `preload="none"`, no
 * autoplay. Since "tea-factory" already uses the `sections` shape (one
 * section, converted earlier for its heroImage), the video renders on that
 * section's page via the existing `(!station.sections || isLastSection)`
 * check in StationDetail.tsx — no rendering-logic change needed.
 * A second WhatsApp clip of the same factory floor (also silent, matching
 * 832x464/60fps, 16.2s) was appended the same day as a second clip in the
 * same file, combined via ffmpeg's `filter_complex concat` (decode +
 * re-encode, libx264 crf 24 — the concat demuxer's stream-copy path was
 * tried first but produced corrupt timestamps that squashed the second
 * clip to near-zero duration) into one ~86.6s video at the same
 * `/videos/tea-factory-process.mp4` path. A third WhatsApp clip (also
 * silent, matching 832x464/60fps, 5.8s) was appended the same way the same
 * day, bringing the combined video to ~92.4s. A fourth WhatsApp clip (also
 * silent, matching 832x464/60fps, 11.6s) was appended the same way the
 * same day, bringing the combined video to ~104s. A fifth WhatsApp clip
 * (also silent, matching 832x464/60fps, 68.0s) was appended the same way
 * the same day, bringing the combined video to ~172s. A sixth and final
 * WhatsApp clip (also silent, 832x464 but a variable ~29.97fps rather than
 * 60fps — normalised with an `fps=60` filter on just that input before
 * concatenating, to avoid a speed/timing mismatch) was appended the same
 * way the same day, bringing the combined video to its final ~193.5s,
 * ~28.7MB, six-clip form. Same `filter_complex concat` + re-encode
 * approach each time; same pattern as "handmade-factory"'s multi-clip
 * video; no `stations.ts` change needed for any of the six appends. No
 * wording changed; no other station affected.
 * "withering", "rolling", and "drying" each gained one section image on
 * 2026-09-15, sourced from the internet at the user's request, following
 * the same one-photo-per-topic pattern as the nursery station's cultivar
 * sections. Several generic "tea factory" stock photos (Pexels) were
 * checked first and rejected — they turned out to show Chinese pan-firing
 * drums and hand-bundled leaf presses, a completely different tea
 * tradition from the CTC/orthodox troughs, rollers, and multi-section
 * dryer these stations actually describe, and using them would have
 * misrepresented the real equipment. Wikimedia Commons turned up closer
 * matches instead: "Loading the Troughs" got a real photo of trough
 * withering at Rukuriri Tea Factory, Kenya (same CTC trough method, leaf
 * being turned by hand).
 * The first choice for "rolling" and "drying" was still wrong, though —
 * pointed out by the user the same day: a small hand-crank rolling table
 * and a vintage multi-door firing machine (Azores), neither representative
 * of the large industrial machines an actual working factory uses. Both
 * were replaced with better matches, still from Wikimedia Commons, this
 * time full-size, nameplated machines photographed at the KDHP Tea
 * Museum/factory in Munnar, India (the same orthodox-manufacture tradition
 * Sri Lanka uses): "Twisting and Breaking the Leaf" now uses a photo of a
 * full-size, labelled "Orthodox Roller" (CC BY 2.0, Jean-Pierre Dalbéra);
 * "Into the Dryer" now uses a photo of a full-size, nameplated "Kamalin
 * Multi Therm Fluidised Bed Drier" in working condition (CC BY-SA 4.0,
 * Harvinder Chandigarh) — the earlier "Felix Gertz" firing-machine photo
 * and its `tea-firing-machine.jpg` asset were removed outright rather than
 * kept as a fallback. Each photo carries an `imageCredit` line for
 * attribution, the first sections to actually use that previously-unused
 * field. One accurate photo per station (on its first/most relevant
 * section) rather than one per every subsection, since no further
 * free-license photos specific enough to the 85-foot troughs, 280 kg CTC
 * rollers, or 6-section dryer described here could be found without
 * repeating the same mismatch problem. Not estate photos — no real photos
 * of the estate's own rolling/drying machinery had been supplied yet at
 * that point. No wording changed; no other station affected.
 * "drying"'s "Into the Dryer" image was swapped again shortly after — the
 * user supplied a real photo of the estate's own dryer (the same "Dryer
 * No.01" machine already used as heroImage, a closer view of the intake
 * hopper), replacing the Wikimedia "Kamalin Fluidised Bed Drier" stock
 * photo now that an actual estate photo exists. That Wikimedia photo and
 * its `fluidised-bed-drier.jpg` asset, plus the now-unused `imageCredit`
 * line, were removed outright rather than kept as a fallback — same
 * "prefer the real photo once supplied" pattern used throughout this
 * project.
 * "rolling"'s Wikimedia "Orthodox Roller" photo got the same treatment
 * shortly after — the user supplied a real photo of the estate's own
 * rolling room floor (the same rolling tables as heroImage's
 * rollingMachineryImg, a different angle), replacing the Wikimedia stock
 * photo in "Twisting and Breaking the Leaf". That photo, its
 * `orthodox-rolling-table.jpg` asset, and the now-unused `imageCredit`
 * line were removed outright, same as drying's swap. No wording changed;
 * no other station affected.
 * "fermentation" gained a real photo the same day — a WhatsApp image of
 * the estate's own rolled leaf spread out on the fermentation floor,
 * already turning the coppery-brown colour the text describes. Added to
 * the "From Green to Copper" section, the one that specifically describes
 * this colour change. No wording changed; no other station affected.
 * "cinnamon"'s `processVideo` was extended on 2026-09-15 with a second
 * clip — a real WhatsApp video of a peeler demonstrating the peeling
 * technique live to seated visitors, relevant specifically to the
 * "Peeling Cinnamon: Tools & Process" section, though `processVideo` is a
 * station-level field that plays once after the last section rather than
 * being attachable to one section, so it was appended to the existing
 * clip instead of introducing a new per-section video field. The two
 * clips differ in aspect ratio (848x480 vs 704x480) and frame rate (30fps
 * vs 59.94fps); rather than stretching the narrower clip to fill the wider
 * frame (which would have distorted it), it was padded with black bars to
 * preserve its own proportions, and both were normalised to 30fps before
 * concatenation via `filter_complex concat` (re-encoded, libx264 crf 28).
 * The new clip runs 8m52s against the original 1m33s, so the combined
 * video was re-encoded at a lower bitrate (~500kbps, ~39MB total) to keep
 * the file web-sized. Per the user's request the new clip carries no
 * audio; since the two clips are now one continuous file, the original
 * clip's audio track was dropped too rather than producing a video with
 * sound for part of its length and silence for the rest — consistent with
 * every other process video on the site already being silent. Same file
 * path (`cinnamon-peeling-process.mp4`), so no `stations.ts` code change
 * was needed. No wording changed; no other station affected.
 * "packing" gained one section image on 2026-09-15, sourced from the
 * internet at the user's request, selectively rather than one per section
 * — only where a real photo of the physical process could be found, not
 * on the business/market sections ("From Factory to Auction", "Why
 * Airtight Packing Matters", "Matching Grades to Markets") which describe
 * context rather than a visible step. No official Athukorala packing
 * photos were reachable online first: the factory's own website
 * (athukorala-group.vercel.app) uses Unsplash stock photography rather
 * than its own photos, its virtual-tour site (ceylonteatourism.com) is a
 * JS-loaded viewer with no fetchable images, and its Facebook page sits
 * behind a login wall. A 1908 colonial-era postcard of "Ceylon tea
 * packers" turned up on Wikimedia Commons but was rejected as too
 * historical to illustrate a modern process description. Pexels had a
 * genuine, current photo of a Sri Lankan tea factory's packing room
 * instead — grade-labelled paper sacks of visibly different sizes next to
 * a weighing scale — added to "Bag Weights by Grade", the section it
 * matches most specifically (a sack in the photo has its net weight
 * stamped directly on it). Not an estate photo — no real photo of the
 * estate's own bag weighing has been supplied yet. No wording changed; no
 * other station affected.
 * "tea-center" gained a real photo the same day — a WhatsApp image of the
 * estate's own Tea Centre entrance (stone facade, signage, Ceylon Tea
 * Symbol) — added to the station's first section, "Tea Centre". A second
 * photo, of the Tea Centre's own retail shelves stocked with grade-
 * labelled Pure Ceylon Tea boxes (OPA, OP, OP1, Pekoe visible), was added
 * to "Everyday Grades & Supermarket Tea". A third photo, of the estate's
 * own tasting counter with graded tea samples laid out in a row of
 * dishes, was added to "Herbal & Spice Blends" at the user's direction.
 * No wording changed; no other station affected.
 * "cinnamon"'s `processVideo` was moved on 2026-09-15, at the user's
 * request, from the station level (where it played once after the last
 * section, "Cinnamon Tea Products") to a new `video` field on the
 * "Peeling Cinnamon: Tools & Process" section specifically, since that's
 * what the video actually shows. This required a small schema addition —
 * `StationSection.video`, rendered inline by `SectionContent` in
 * StationDetail.tsx — since until now only whole-station process videos
 * (`Station.processVideo`) existed; no other station's video was
 * touched. The video file itself is unchanged (still silent, no audio
 * track) and no station text changed.
 * On 2026-09-22, "cinnamon"'s combined video was split back into its two
 * original parts, at the user's request, undoing the 2026-09-15
 * concatenation. The user supplied a fresh copy of the live
 * peeling-demonstration clip ("WhatsApp Video 2026-09-10 at
 * 12.32.45.mp4", 8m51.63s, native 704x480 — matching the 8m52s appended
 * clip almost exactly), which was re-encoded (audio stripped, 30fps,
 * libx264 crf 28, faststart) and now IS `cinnamon-peeling-process.mp4`,
 * still attached to the "Peeling Cinnamon: Tools & Process" section's
 * `video` field — no `stations.ts` change needed for that part, same
 * path as before. The original short clip ("ATF CINNAMON.mp4", the
 * first ~92.7s of the old combined file, confirmed by frame inspection:
 * full-frame branded/product footage before that point, pillarboxed
 * live-demo footage after) was re-extracted from the previous combined
 * file into a new `cinnamon-intro.mp4` and restored as the station-level
 * `processVideo`, playing after the last section — matching exactly how
 * it worked before the 2026-09-15 concatenation. Both files are silent
 * (no audio track), per the user's explicit request. No other station,
 * text, or logic touched.
 * On 2026-09-24, "tea-center" gained a real `processVideo` — a WhatsApp
 * video the user supplied of a staff member walking through a tea
 * tasting/cupping demonstration at the tasting counter (brewed liquor
 * samples, graded leaf laid out, small-batch specialties), matching
 * this station's own "Brewing and Tasting" content. Re-encoded to 30fps
 * for consistency with the site's other process videos, but — unlike
 * every other process video on the site — kept its original audio
 * track, per the user's explicit request this one play with sound. No
 * other station, text, or logic touched.
 * On 2026-09-24, "tea-center" also gained a section-level `video` on
 * "The Finest Grades & Export Markets" — a WhatsApp video the user
 * supplied showing a brewed cup being tasted and labelled OPA/OP/OP1
 * grade samples laid out, matching that section's own content. The
 * source file had no audio track to begin with, so nothing was
 * stripped; re-encoded to 30fps for consistency with the site's other
 * videos. At the user's request this section's video plays without the
 * "Watch the Process" heading other process videos show — added a new
 * `StationSection.videoHeading` flag (defaults to shown, `false` hides
 * it) for this one section only, rather than removing the heading
 * everywhere. No other station, text, or logic touched.
 */
export const STATIONS: Station[] = [
  {
    id: "introduction",
    order: 1,
    name: "Introduction to Ceylon Tea",
    shortName: "Introduction",
    icon: "Mountain",
    verified: true,
    lastVerified: "2026-09-09",
    virtualTourUrl: "https://ceylonteatourism.com/",
    heroImage: introductionCollageImg,
    heroTagline: "The Ceylon Tea Symbol of Quality, seen on a signboard at the estate.",
    sections: [
      {
        heading: "Ceylon Tea — Symbol of Quality",
        image: ceylonTeaFieldImg,
        body: "Since the early 1800s, the name \"Ceylon\" has been synonymous with tea. The history of Ceylon tea runs back to the British rule in Sri Lanka over two hundred years ago.",
      },
      {
        heading: "From Coffee to Tea",
        image: coffeeTeaCupsImg,
        body: "The first recorded tea plant in Sri Lanka arrived in 1824, when the British brought a tea plant from China and planted it in Peradeniya's Royal Botanical Garden for non-commercial use. In 1839, further tea crops were brought down from Assam and Calcutta for experimental purposes. However, the actual birth of tea plantations in Sri Lanka came as the result of the death of the island's one successful coffee industry: in 1869, Sri Lanka's flourishing coffee plantations were struck by a new plant disease named coffee rust, and the coffee enterprise in Sri Lanka was wiped out in less than a decade. Thus began the mass cultivation of tea in Sri Lanka.",
      },
      {
        heading: "The Birth of an Industry",
        image: teaEstateHillsideImg,
        body: "The story of Ceylon tea started in 1867 on a 19-acre plot of land at the Loolecondera Estate in Kandy, planted by the Scottish former coffee planter James Taylor, as part of a diversification experiment. Through the years, it grew into seven tea-growing regions, which include Kandy, Uva, Ruhuna (South), Udapussellawa, Nuwara Eliya, Dimbula, and Sabaragamuwa.",
      },
      {
        heading: "Low-Country Ceylon Tea",
        body: "High-grown tea (above roughly 1,200m, as in Nuwara Eliya and Uva) tends to be delicate and aromatic; low-grown tea (below about 600m, as produced here) is typically stronger and darker — this estate is a low-country, or 'Pahatharata,' producer, sitting within the Ruhuna growing region specifically, one of Ceylon tea's three geographic classifications alongside up-country ('Udarata') and mid-country ('Medarata').",
      },
      {
        heading: "A Traditional Welcome",
        body: "Visitors are traditionally welcomed with 'Ayubowan' — a Sinhala greeting meaning 'may you live long' — sometimes in person by the estate's own chairman, Anura Athukorala.",
      },
    ],
    duration: "5-10 minutes",
  },
  {
    id: "pahatharata-manufacturing",
    order: 2,
    name: "Tea Manufacturing (Down South)",
    shortName: "Pahatharata",
    icon: "Layers",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: pahatharataManufacturingCollageImg,
    heroTagline: "Visitors touring the estate's own factory floor.",
    sections: [
      {
        heading: "Low-Country vs. High-Grown Processing",
        image: factoryFloorWorkerImg,
        body: "Low-country ('Pahatharata') estates like this one process tea differently from high-grown estates further inland — and the estate's own manufacturing process, covered stage by stage earlier on this tour, bears that out: rolling here breaks the leaf down into small, dense particles rather than twisting it into whole orthodox leaf, the hallmark of CTC (Crush-Tear-Curl) processing. This stop is a quick recap of what that low-country approach means for plucking, processing, and grading.",
      },
      {
        heading: "CTC: Crush-Tear-Curl",
        image: ctcTeaGranulesImg,
        body: "CTC (Crush-Tear-Curl) mechanically processes the leaf into small, dense granules, producing the strong, brisk character low-country Ceylon tea is known for — the same leaf particles seen earlier at the rolling and sorting stops on this tour.",
      },
    ],
    duration: "10-15 minutes",
  },
  {
    id: "nursery",
    order: 3,
    name: "Tea Nursery",
    shortName: "Nursery",
    icon: "Sprout",
    verified: true,
    lastVerified: "2026-08-28",
    heroVideo: "/videos/up-BFVRBJ77.mp4",
    heroTagline: "Follow along step by step as we grow a tea plant from cutting to field-ready sapling.",
    processVideo: "/videos/w-2xBsbRpT.mp4",
    sections: [
      {
        heading: "Why We Propagate Here",
        body: "Rather than growing tea plants directly in the open fields, the estate propagates uniform, high-quality VP (Vegetatively Propagated) clone saplings here under controlled conditions — a single-leaf cutting taken from a proven mother bush, rooted and raised until it's strong enough for the field. Sri Lanka's tea was traditionally grown from seed, but modern plantations use cuttings almost exclusively today, since cloning preserves the exact traits of a proven parent bush. The extra care this nursery gives young plants pays off: roughly 95% of the saplings that leave it go on to establish successfully once transplanted.",
      },
      {
        heading: "Site Selection",
        body: "Choosing where to build a nursery starts with the wind and the sun. The spot needs shelter from prevailing winds, yet enough daylight for young plants to draw warmth from it — in cooler zones that usually means maximizing sun exposure, while warmer zones call for a bit of shade instead. Low ground that floods in the rains or catches frost in the dry season is off the table, and a reliable water source nearby is non-negotiable. The soil itself should drain freely and crumble easily underhand — in humid tropical climates, well-drained ground typically shows a reddish tint. Before committing to a site, both the topsoil and the layer beneath it get tested for pH: anything from 4.5 to 5.8 will work, though 4.5 to 5.5 is where growers aim.",
      },
      {
        heading: "Nursery Preparation",
        image: prepaImg,
        body: "Once a site is chosen, the nursery itself is built as close to it as possible, cutting down on how far soil has to be hauled. The ground for the beds should be flat or only gently sloped — and if it does slope, the beds run along the contour lines rather than straight down the hill. Each bed comes in at 1.07 metres (3.5 feet) wide, however long is convenient, with a foot-wide walking path on either side. Workers dig down 38 centimetres (15 inches), pack the bottom with 5 to 7 centimetres of rubble and stone for drainage, then backfill with soil until the bed sits 15 to 23 centimetres above the surrounding ground — sandy plots can skip the drainage layer entirely. The finished bed slopes gently toward the drains so water has somewhere to go.",
      },
      {
        heading: "Nursery soil",
        image: soil1Img,
        body: "The growing medium itself needs to sit between pH 4.5 and 5.5, stay free of pests and disease, hold water well without staying waterlogged, and drain cleanly. Counterintuitively, it shouldn't be too rich either — overly fertile soil throws off a seedling's growth and can hurt quality down the line. Both soil layers get pH-tested before anything goes into a sleeve, and nothing above pH 5.5 makes the cut. Guatemala or Mana soil, jungle soil, subsoil, and soil taken from existing tea land all work well here, prized for their drainage, organic content, and general compatibility with young tea plants.",
      },
      {
        heading: "Filling sleeves",
        image: fillingImg,
        body: "Seedlings grow in gauge-150 clear polythene sleeves, open at both ends, sized at 23 centimetres tall by 10 centimetres wide. Each one gets 20 to 30 small holes punched along the sides for drainage before anything goes in. Filling is a balance — the soil needs to be packed firm without turning hard, and kept evenly damp throughout, because dry soil simply falls out of an open-ended sleeve, and soil that's dried out inside one is brutally hard to re-wet later. Roots, hard clumps, and stones all get sorted out of the soil before it goes anywhere near a sleeve.",
      },
      {
        heading: "Preparation Of Cuttings",
        image: preImg,
        body: "Cuttings come from vigorous, upright shoots on mother bushes at least four years old — three to four months of growth in the low country, six to eight months at higher elevations. Anything showing flower buds, pests, or disease gets passed over. Growers use the semi-hardwood section of the shoot, trimming away both the woody end and the too-soft tip, to prepare single-node cuttings: one leaf, one axillary bud, roughly 1 to 1.5 inches long. The cutting is taken in the shade and dropped into water right away, with a clean, angled cut made just above the node and another 1 to 1.5 inches below it, close to the bud.",
      },
      {
        heading: "Planting the Cuttings",
        body: "Before a cutting goes in, the soil gets a light misting and a gentle press-down. The cutting itself is held between thumb and forefinger and pushed straight down into the soil until the leaf axil sits at the surface — planting it at an angle isn't recommended.",
      },
      {
        heading: "Care after planting cuttings",
        image: netImg,
        body: "Shade is everything in the weeks right after planting — without it, cuttings wilt and scorch in the sun, and humidity drops too fast. A low canopy of Gleichenia linearis fern handles light shading; for heavier coverage, growers stretch coir matting or synthetic netting over a 1.8-metre iron frame, which costs more but pays off in easier nursery management. How often to water depends on climate, soil, the age of the plant, and how much shade it's under — more frequently in dry spells, less during the rains, since overwatering invites moss and disease. Fertilizer only starts once roots have taken hold — six to eight weeks in for the low country, ten to twelve weeks at altitude — using T65 MAP or T65 DAP. In the run-up to transplanting, plants are gradually toughened up by cutting back both water and shade starting around the four-to-six-month mark, readying them for life in the open field.",
      },
      {
        heading: "Growth Timeline",
        body: "From cutting to field-ready sapling generally follows three broad stages. In the rooting phase, roughly the first 0 to 3 months, cuttings are kept under high-humidity polythene tents or covers to stop moisture loss while roots develop. Once rooted, plants enter a hardening and maturation phase, around 3 to 6 months, where they're gradually exposed to ambient air and sunlight to prepare them for open-field conditions. By around 12 to 18 months, nursery plants have typically built a strong root system and multiple leaves, making them ready for transplanting into the main fields.",
      },
      {
        heading: "Land Preparation for Transplanting",
        image: transImg,
        body: "Land destined for new tea has to roll gently, drain well, run deeper than 50 centimetres of topsoil, and carry less than 20 percent rock — steep ground, dead-flat ground, eroded patches, and rocky land near paddy fields or streams are all ruled out. Clearing starts with winch machines pulling out old growth, with particular attention to anything infected with Poria root disease; infected roots are then dug out deep and burned, dolomite goes down at 1,250 kilograms per hectare, and the whole operation works from the highest point of the slope downward. Soil-conservation rules apply throughout — no work during heavy rain, land cleared in small blocks, and planting done immediately after to keep erosion in check. Where the soil needs rehabilitating, Guatemala or Mana grass goes in for 18 to 24 months first, rebuilding fertility, starving out pests and disease, clearing toxins left by earlier crops, improving soil structure, and mulching the ground to hold moisture.",
      },
      {
        heading: "Transplanting",
        body: "Transplanting begins early in the monsoon. The rehabilitation grass is cut down at ground level and laid along the contour rows, and tea goes in between those original grass rows at a spacing of 1.2 by 0.6 metres. The theoretical planting density could run higher, but drains, terraces, paths, and access roads inevitably eat into the count, so the working minimum is 11,000 plants per hectare — about 4,500 per acre. Planting holes or trenches are marked out along the contour using an 'A'-frame or a road tracer, dug to size, and packed with compost or other organic matter two to three weeks ahead of planting. Only healthy, vigorous plants aged six to twelve months go in, and in areas with a nematode problem, a nematicide like Furadan or Nemacur goes into each hole at 7 grams. Once planted, cut grass serves as mulch between the rows, stakes brace young plants against the wind, and low, creeping cover crops such as Desmodium ovalifolium or Stylosanthus gracilis help hold the soil in place.",
      },
    ],
  },
  {
    id: "clonal-tea",
    order: 4,
    name: "Clonal Tea",
    shortName: "Clonal Tea",
    icon: "Gem",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: clonalTeaCollageImg,
    heroTagline: "Some of the estate's own signposted clonal cultivar trial plants.",
    sections: [
      {
        heading: "Clonal Tea",
        body: "Some of the most sought-after teas come from clonal plants — cuttings propagated from a single exceptional parent bush rather than grown from seed. This stop covers how clonal tea is propagated and why it can command a premium price. The Tea Research Institute (TRI) breeds clonal varieties for different needs — some for drought or rain tolerance and higher yield, others for the distinctive red- or green-tipped young buds prized for hand-made specialty teas. Widely planted, high-yielding cultivars such as TRI 2023, TRI 2025, and TRI 2026 are common on both estates and in home gardens, while the rarer specialty cultivars are mostly grown on larger estates for handcrafted tea rather than everyday cultivation. Despite looking like years, these TRI numbers are simply assigned identifiers, not the year each cultivar was released.",
      },
      {
        heading: "Why Clonal Tea Costs More",
        image: silverTipBudsImg,
        body: "Clonal propagation preserves a prized plant's exact characteristics; the finest clonal teas are often produced in very limited quantities. Buds from the specialty red- or green-tipped cultivars are hand-picked for rare grades like Golden Tips and Silver Tips, and estates typically pay around Rs. 100 more per kilogram for them than for standard plucked leaf.",
      },
      {
        heading: "Tea Cultivars",
        image: tri4049Img,
        body: "The estate favours high-yielding, pest-resistant clones bred by the Tea Research Institute (TRI) — including varieties from the TRI 2000 series and T65 — for how reliably they perform in the local soil and weather. Among the cultivars grown here, TRI 4049 stands out — a high-yielding variety bred by the Tea Research Institute of Sri Lanka and best suited to mid- and low-elevation estates. It's a vegetatively propagated cultivar of Camellia sinensis, known in the field for vigorous growth, deep green foliage, and solid resistance to the diseases that trouble other varieties. The liquor it produces is bright and aromatic, working equally well for CTC and orthodox manufacture, which is why it's become a go-to choice when replanting or expanding commercial acreage.",
      },
      {
        heading: "TRI 3069",
        image: tri3069Img,
        body: "A few rows over, this signposted plant is TRI 3069 — another Tea Research Institute-registered cultivar, grown side by side with TRI 4049 so the nursery can compare how each performs on this particular soil before either one gets planted out at scale.",
      },
      {
        heading: "TRI 3055",
        image: tri3055Img,
        body: "TRI 3055 sits in the same trial rows. Every cultivar plot here is tagged and tracked individually, which is how the factory builds up its own evidence for which varieties are actually worth expanding, rather than going on reputation alone.",
      },
      {
        heading: "TRI 4053",
        image: tri4053Img,
        body: "TRI 4053 rounds out the cultivar trial plots pictured here. Keeping several registered varieties growing side by side, each clearly labelled, is standard practice on the estate before committing a cultivar to a full field.",
      },
      {
        heading: "TRI 2022",
        image: tri2022Img,
        body: "TRI 2022 is planted in the same cultivar trial section, its signpost tagged and tracked just like its neighbours. Growing several registered varieties side by side on identical ground is how the nursery builds real evidence of which ones perform best here.",
      },
      {
        heading: "TRI 2043",
        image: tri2043Img,
        body: "TRI 2043 stands a little further down the row. Like the other numbered plants in this trial plot, it's being grown out and monitored before any decision is made about planting it out at scale.",
      },
      {
        heading: "TRI 4006",
        image: tri4006Img,
        body: "TRI 4006 is one more entry in the same cultivar trial. The nursery keeps each variety in its own clearly marked spot, which makes it easy to track and compare growth over time.",
      },
      {
        heading: "TRI 3025",
        image: tri3025Img,
        body: "TRI 3025 marks the edge of the trial plot, next to a bilingual 'Tea Cultivars' signboard and a dated planting plaque. Together, the labelled plants here form the nursery's working record of which cultivars are worth expanding.",
      },
    ],
    duration: "5-10 minutes",
  },
  {
    id: "pruning",
    order: 5,
    name: "Pruning",
    shortName: "Pruning",
    icon: "Scissors",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: pruningCollageImg,
    heroTagline: "The estate's own on-site signs marking its two pruning stages.",
    sections: [
      {
        heading: "Pruning",
        image: [prunedBushRowsImg, workerCuttingToolImg],
        body: "Before pruning, the estate deliberately leaves the tea bush to grow out for a period rather than cutting it back right away — letting new growth come in fully so the bush builds up nourishment. Only once that build-up is complete does pruning begin, cutting the bush back down to roughly knee height. On-site signs mark this out as two named stages: the first cross-cut (Palamu Haras Kapuma) brings the bush down to roughly 9-12 inches (22-30 cm), and the second cross-cut (Dewana Haras Kapuma) brings it back up to roughly 16-18 inches (40-45 cm). Letting the bush grow out first, rather than pruning on a fixed schedule regardless of condition, gives the plant time to channel nourishment upward before it's cut back.",
      },
    ],
    duration: "5 minutes",
  },
  {
    id: "cinnamon",
    order: 6,
    name: "Cinnamon Plantation",
    shortName: "Cinnamon",
    icon: "TreePine",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: cinnamonHeroCollageImg,
    heroTagline: "From a fragrant evergreen tree to the factory's own cinnamon teas.",
    sections: [
      {
        heading: "About the Cinnamon Tree",
        body: "Cinnamomum verum — sold as 'true cinnamon' or Ceylon cinnamon — is a small evergreen tree in the laurel family, native to Sri Lanka and southern India. It's the tree's inner bark that matters commercially: peeled, dried, and rolled into the familiar cinnamon quills. Given well-drained soil and steady tropical rainfall, the tree also yields leaves and an essential oil valued in cooking and traditional medicine worldwide.",
      },
      {
        heading: "Characteristics",
        image: cinnamonFruitImg,
        body: "A quick look at the tree itself:",
        items: [
          { heading: "Height", body: "Up to 10 to 15 metres tall." },
          { heading: "Leaves", body: "Glossy, oval leaves 7 to 18 centimetres long, each marked by three prominent veins and releasing a spicy scent when crushed." },
          { heading: "Flowers", body: "Small, greenish-white to yellow flowers, arranged in loose, mildly fragrant panicles." },
          { heading: "Fruit", body: "A small, dark purple-to-black drupe about a centimetre long, containing a single seed." },
          { heading: "Habitat", body: "Tropical evergreen forest, with warm conditions and well-drained loamy soil." },
        ],
      },
      {
        heading: "Peeling Cinnamon: Tools & Process",
        body: "Harvested shoots are left to rest for about a day so the bark loosens before peeling begins — a skill passed down through generations of peelers. The tools involved are simple but essential:",
        video: "/videos/cinnamon-peeling-process.mp4",
        items: [
          { heading: "Kaththa (Large Knife)", image: kaththaToolImg, body: "A large, hook-shaped knife used to cut the harvested shoots to length and split the bark lengthwise before the fine peeling work begins." },
          { heading: "Gaana Kokaththa (Scraper)", image: scraperToolImg, body: "A short-handled hooked tool drawn along the shoot to scrape off the thin, rough outer bark before the real peeling starts — 'gaanawa' means 'to scrape' in Sinhala." },
          { heading: "Thalana Kokaththa (Peeling Knife)", image: peelingKnifeToolImg, body: "A small, curved blade used to score the loosened inner bark along its length and lift it away from the woody stem in a single strip — 'thalanawa' means 'to peel' in Sinhala." },
          { heading: "Piththala Danda (Brass Rod)", image: brassRodToolImg, body: "A smooth, rounded metal rod worked in beneath the scored bark to gently separate it from the wood along the full length of the shoot without tearing it." },
          { heading: "Kathura (Scissors)", image: kathuraToolImg, body: "Used to trim the peeled bark strips to a consistent length before they're rolled and dried into quills." },
          { heading: "Angili Kopuwa (Finger Guard)", image: angiliKopuwaToolImg, body: "A protective cover worn on the fingers to guard against cuts while handling the sharp peeling tools for hours at a stretch." },
          { heading: "Measuring Rod", image: measuringRodToolImg, body: "A calibrated rod used to measure and mark consistent lengths as the bark strips are cut and prepared for rolling." },
        ],
      },
      {
        heading: "Benefits",
        image: [cinnamonLeavesImg, cinnamonPlantationImg],
        body: "Cinnamon's value goes well beyond the kitchen:",
        items: [
          { heading: "Culinary Uses", body: "Used in both sweet and savoury dishes, drinks, and baking — Ceylon cinnamon has a milder, more delicate sweetness than the stronger, thicker-barked cassia varieties sold in many markets." },
          { heading: "Medicinal Properties", body: "Carries antioxidant, anti-inflammatory, and antimicrobial properties, traditionally used to help regulate blood sugar, support digestion, and promote heart health; its essential oil has a long history in traditional medicine and aromatherapy." },
          { heading: "Ecological Importance", body: "The trees add to the biodiversity of tropical forests, provide nectar for pollinators, and support agroforestry systems that let local farmers grow cinnamon alongside other crops sustainably." },
        ],
      },
      {
        heading: "Cinnamon Tea Products",
        body: "Rather than selling all of its cinnamon as a raw spice, the factory also uses it as a value-added ingredient in its own tea range — blending it into two premium cinnamon teas crafted from natural Sri Lankan cinnamon for a pure, aromatic experience. More broadly, the cinnamon industry typically turns the bark and leaves into other value-added goods too — bark and leaf oil for cooking, cosmetics, and aromatherapy, ground cinnamon powder, and food-grade oleoresin.",
        items: [
          {
            heading: "Cinnamon Tea",
            image: cinnamonTeaBoxImg,
            body: "Pure Ceylon cinnamon combined with fine tea leaves offers a warm, soothing beverage with subtle spice notes — ideal for relaxing after meals or starting your morning with a refreshing kick.",
            tags: "100% Natural | No Artificial Flavors | Rich Aroma",
          },
          {
            heading: "Flavoured Cinnamon Tea",
            image: flavouredCinnamonTeaImg,
            body: "A unique blend infused with natural cinnamon flavour and aromatic herbs, bringing out a harmony of sweetness, spice, and fragrance — one of the factory's signature blends.",
            tags: "Naturally Flavored | Smooth & Refreshing | Premium Quality",
          },
        ],
      },
    ],
    processVideo: "/videos/cinnamon-intro.mp4",
  },
  {
    id: "ginger-turmeric",
    order: 7,
    name: "Ginger Plantation",
    shortName: "Ginger",
    icon: "Leaf",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: gingerHeroCollageImg,
    heroTagline: "From a fragrant tropical rhizome to the factory's own ginger teas.",
    sections: [
      {
        heading: "About the Ginger Plant",
        body: "Zingiber officinale — the ginger plant — is a perennial herb in the Zingiberaceae family, widely grown in tropical and subtropical regions including Sri Lanka and India. It's the underground rhizome that matters most: used as a spice and medicine for centuries. Ginger thrives in warm, humid climates with rich, well-drained soil, and plays a central role in traditional cuisine and herbal medicine across many cultures.",
      },
      {
        heading: "Characteristics",
        image: gingerRhizomeImg,
        body: "A quick look at the plant itself:",
        items: [
          { heading: "Height", body: "Up to 1 to 1.5 metres tall." },
          { heading: "Leaves", body: "Long, narrow, lance-shaped leaves 15 to 30 centimetres long, arranged alternately along the stem." },
          { heading: "Flowers", body: "Small, yellowish-green flowers with purple lips, borne on separate shoots emerging from the rhizome." },
          { heading: "Fruit", body: "Rarely produced in cultivation; a small capsule containing several seeds." },
          { heading: "Habitat", body: "Warm, humid climates with partial shade and fertile, well-drained soil." },
        ],
      },
      {
        heading: "Benefits",
        image: [gingerField1Img, gingerField2Img],
        body: "Ginger's value goes well beyond the kitchen:",
        items: [
          { heading: "Culinary Uses", body: "Fresh and dried ginger are essential in cuisines worldwide, used in curries, soups, sweets, beverages, and sauces for their pungent, spicy flavour and aroma." },
          { heading: "Medicinal Properties", body: "Contains bioactive compounds like gingerol with anti-inflammatory, antioxidant, and digestive benefits; commonly used to relieve nausea, improve digestion, and reduce cold symptoms." },
          { heading: "Ecological Importance", body: "Ginger cultivation supports sustainable farming systems, enriches soil biodiversity, and provides income for smallholder farmers in tropical regions." },
        ],
      },
      {
        heading: "Ginger Tea Products",
        body: "The factory produces two ginger tea blends, made from high-quality Sri Lankan ginger for a naturally spicy and refreshing experience.",
        items: [
          {
            heading: "Ginger Tea",
            image: gingerTeaBoxImg,
            body: "Pure Ceylon tea infused with natural ginger extract offers a revitalising and aromatic drink — perfect for soothing the throat and aiding digestion.",
            tags: "100% Natural | No Artificial Flavors | Rich Aroma",
          },
          {
            heading: "Flavoured Ginger Tea",
            image: flavouredGingerTeaImg,
            body: "A delightful fusion of ginger and herbal flavours, providing warmth, freshness, and balance in every sip — a true harmony of nature and flavour.",
            tags: "Naturally Flavored | Smooth & Refreshing | Premium Quality",
          },
        ],
      },
    ],
  },
  {
    id: "turmeric",
    order: 8,
    name: "Turmeric Plantation",
    shortName: "Turmeric",
    icon: "Leaf",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: turmericHeroCollageImg,
    heroTagline: "From a golden rhizome in the ground to a spice, dye, and medicine cabinet staple.",
    sections: [
      {
        heading: "About the Turmeric Plant",
        body: "Curcuma longa — the turmeric plant — is a perennial herb in the ginger family, Zingiberaceae, native to South Asia. It's grown chiefly for its rhizomes, which are boiled, dried, and ground into the bright yellow powder known as turmeric. The plant thrives in warm, humid climates with well-drained, fertile soil, and has been valued for centuries as a spice, a natural dye, and a traditional medicine.",
      },
      {
        heading: "Characteristics",
        image: turmericFlowerImg,
        body: "A quick look at the plant itself:",
        items: [
          { heading: "Height", body: "Up to 1 metre tall." },
          { heading: "Leaves", body: "Large, bright green, oblong leaves with long stalks emerging from the rhizome base." },
          { heading: "Flowers", body: "Pale yellow to white flowers arranged in dense, conical spikes surrounded by green bracts." },
          { heading: "Fruit", body: "A small, dry capsule containing numerous seeds; rarely seen on cultivated plants." },
          { heading: "Habitat", body: "Tropical and subtropical regions with moderate rainfall and partial shade." },
        ],
      },
      {
        heading: "Uses and Benefits",
        image: [turmericRhizomeImg, turmericFieldImg],
        body: "The turmeric plant's value goes well beyond its rhizome's colour:",
        items: [
          { heading: "Culinary Uses", body: "Widely used as a spice in curries, soups, rice dishes, and sauces, turmeric adds a warm, earthy flavour and golden colour to food, and is also used in beverages such as turmeric milk and turmeric tea." },
          { heading: "Medicinal Properties", body: "Turmeric contains curcumin, a natural compound with strong antioxidant and anti-inflammatory properties, traditionally used to support joint health, aid digestion, boost immunity, and promote skin wellness." },
          { heading: "Ecological Importance", body: "Turmeric cultivation supports sustainable agriculture — its dense foliage helps reduce soil erosion, and the plant is often intercropped with others to improve soil health and biodiversity." },
        ],
      },
    ],
    duration: "5-10 minutes",
  },
  {
    id: "sorting",
    order: 9,
    name: "Sorting & Grading",
    shortName: "Sort",
    icon: "Filter",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: sortingCollageImg,
    heroTagline: "The estate's own tea-grade signs, laying out how each grade is classified.",
    sections: [
      {
        heading: "Sorting & Grading",
        image: sortingFloorVisitImg,
        body: "Green Tea and Black Tea both start from the very same bush and leaf — what actually separates them is fermentation (oxidation), a step Black Tea goes through that Green Tea skips. This factory's production is mostly Black Tea.",
      },
      {
        heading: "Grading by Position on the Shoot",
        body: "As dried leaf passes through the grading machinery, it's separated in a single pass by which part of the original shoot it came from: the tender, easily-snapped tip and topmost leaves — only about 2% of each shoot — become FBOPF Extra Special, the finest and most expensive grade, while leaf further down becomes solid grades like BOP and Pekoe. The most mature, lowest leaf becomes Dust, and any unusable stalks and scraps are discarded as Refuse.",
      },
      {
        heading: "The Grading Machinery",
        image: gradingMachineryWorkerImg,
        body: "That grading machinery includes a colour separator with a camera system that can tell apart particles like leaf and flower, filtering out anything that doesn't belong — since Sri Lankan production is centred on Black Tea, this step is what eliminates any remaining brown, under-fermented particles and stalk fragments. Sieves of different mesh sizes — measured by the number of square holes per inch, ranging from as coarse as 3 holes per inch up to as fine as 60 — sift the leaf into around 21 distinct grades by particle size over several passes. An electrostatic separator gives any remaining brown stalk fragments a static charge on rollers so they can be pulled aside, and dedicated machines remove refuse tea from the batch entirely — none of this colour or character comes from dyes or additives, only natural processing.",
      },
      {
        heading: "Grade, Value, and Export",
        image: gradedTeaExportSacksImg,
        body: "Value follows position on the shoot, not just leaf size — the higher and more tender the leaf, the higher its grade and price. Dust grade, not the premium leaf, is what typically ends up in flavoured tea bags; the finest grades like FBOPF Extra Special are rarely sold locally because of how much they're worth on export markets.",
      },
      {
        heading: "Market Marks and Grade Names",
        body: "Beyond position on the shoot and mesh size, sorted tea is also classified into three market categories — First Mark, Second Mark, and Third Mark. The main grades produced here include OPA, OP, OP1, BOP1, FBOP, FF1, FF, Pekoe, Pekoe1, BOP Special, BOPA, FF Extra Special, Extra Special 1, and FF Special, while lower-value off-grade tea falls into categories such as 1A, BM, BP, FNGS, and BT.",
      },
      {
        heading: "Yield and Outturn",
        body: "On average, 100 kg of green leaf yields about 21.5 kg of finished, packed black tea — an outturn of roughly 21.5%, with the rest lost to moisture evaporation and to refuse removed during sorting. Standard Tea Board testing guidelines put this at around 4.65 kg of green leaf needed per 1 kg of made tea. The factory targets at least 65% of output in the main grades, keeps off-grade tea to no more than 20%, with the remainder falling into Second Mark and similar categories.",
      },
    ],
    duration: "Sorting runs continuously on machinery and takes roughly 30 to 45 minutes per batch.",
  },
  {
    id: "artisanal-tea-grades",
    order: 10,
    name: "Artisanal Tea Grades",
    shortName: "Artisanal Teas",
    icon: "Sparkles",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: artisanalTeaGradesSignImg,
    heroTagline: "The estate's own Artisanal Tea Grades sign.",
    sections: [
      {
        heading: "Artisanal Tea Grades",
        body: "In addition to standard black tea, the estate also produces rare, handcrafted artisanal teas — mostly finished by hand at the separate Handmade Tea Factory rather than the main black tea line, which is why these grades are also called 'Artisanal Tea Grades': it's closer to a craft than mass production. Many of them come from a distinctive purple-hued shoot — TRI 2043, a Tea Research Institute clone — whose colour comes from anthocyanin; it's a low-yielding cultivar, which is why not every Sri Lankan estate grows it.",
      },
      {
        heading: "Golden Tip & Silver Tip",
        image: goldenSilverTipImg,
        body: "Golden Tip uses that shoot's fully matured bud, while Silver Tip uses the same shoot's paler, still-immature bud, whose fine silvery hairs give the grade its name and a faint shimmer; the bud alone is weighed, withered for a few hours, and dried — a simpler process than the fully fermented grades — for a subtly sweet, floral cup with a velvety texture.",
      },
      {
        heading: "White Tea & Purple Tea",
        image: whitePurpleTeaImg,
        body: "White tea takes two and a half leaves from the shoot and skips withering entirely — steamed and dried rather than fermented and rolled like black tea — for a very lightly processed, naturally sweet taste, with a pale liquor, a velvety texture, a floral aroma, and a natural richness in antioxidants. Purple tea uses the same pluck but, unlike white tea, goes through the full black-tea process — withering, rolling, and fermenting — for a flavour closer to oolong: lighter than black tea but less vegetal than green tea, comparatively low in caffeine, and naturally rich in antioxidants.",
      },
      {
        heading: "Pink Tea & Vita Glow",
        image: pinkVitaglowTeaImg,
        body: "Pink tea starts out essentially colourless like white tea, and only turns pink once a couple of drops of lime are added — the citrus triggers a colour change in the same anthocyanin pigment that gives the shoot its hue; it also takes well to a couple of drops of honey, is recommended served as iced tea, and is naturally rich in antioxidants too. Vita Glow is made instead from the ordinary green-hued shoot's bud rather than the purple one.",
      },
      {
        heading: "Blends and Rarity",
        image: blendsRarityImg,
        body: "The estate also crafts value-added blends — such as tea infused with lotus flowers — and hand-tied Blooming Tea from the same shoots. These artisanal grades are picked and processed in far smaller quantities than standard black tea, which is what makes them rarer and more prized — ask at the tasting counter to sample them. Either the purple-hued or the regular green shoot can be used for most of these grades, though the estate mostly uses the purple-hued one.",
      },
      {
        heading: "Flower Chakra & Tea Coin",
        image: chakraFlowerTeaCoinImg,
        body: "The most labour-intensive items made here are two small-batch specialties — Flower Chakra, a hand-rolled black-tea ring using about two shoots each, and Tea Coin — a single person can hand-roll only around 25 grams of either a day, which is why they're so expensive and mostly bought as a souvenir by wealthy tea enthusiasts rather than used for everyday drinking. Most handmade output, including Purple Tea, is made to order in small batches rather than produced continuously in bulk.",
      },
    ],
    duration: "5 minutes",
  },
  {
    id: "bee",
    order: 11,
    name: "Honeybees",
    shortName: "Bees",
    icon: "Bug",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: beeHeroCollageImg,
    heroTagline: "Nature's tireless pollinator, hard at work across the estate.",
    sections: [
      {
        heading: "About the Honeybee",
        body: "Apis mellifera — the honeybee — is one of the world's most important pollinators, admired for its remarkable teamwork, honey production, and essential role in ecosystems everywhere. A small, striped insect with two pairs of wings, a stinger, and an excellent sense of smell, it has adapted to life in highly organised colonies found on nearly every continent.",
      },
      {
        heading: "Characteristics",
        image: beeFlightImg,
        body: "A quick look at what makes a honeybee tick:",
        items: [
          { heading: "Common Name", body: "Known simply as the honeybee." },
          { heading: "Speed", body: "Can fly at speeds of up to 15 mph (24 km/h)." },
          { heading: "Heart Rate", body: "A very high metabolism drives a heart rate of around 150 to 200 beats per minute." },
          { heading: "Wings", body: "Two pairs of transparent wings beat up to 230 times per second." },
          { heading: "Memory", body: "An excellent memory helps bees recognise flowers, hive locations, and scents." },
          { heading: "Main Features", body: "A small body with yellow and black stripes, two pairs of wings, a stinger, compound eyes, and a strong sense of smell." },
        ],
      },
      {
        heading: "Habitat & Behaviour",
        image: [beeOnYellowFlowerImg, beePollenBasketImg],
        body: "Where bees live, and why they matter:",
        items: [
          { heading: "Natural Habitat", body: "Found worldwide in meadows, gardens, woodlands, orchards, and farms, building hives in tree hollows, man-made structures, or underground cavities depending on the species." },
          { heading: "Diet & Behaviour", body: "Bees feed mainly on nectar for energy and pollen for protein. They're highly social insects, living in colonies with a queen, workers, and drones, and play a crucial role in pollination." },
          { heading: "Conservation Status", body: "Many bee populations are declining due to pesticide use, habitat loss, disease, and climate change, so conservation efforts now focus on sustainable farming, reducing pesticide use, and protecting natural habitats." },
        ],
      },
    ],
  },
  {
    id: "organic-cultivation",
    order: 12,
    name: "Organic Tea Cultivation",
    shortName: "Organic Tea",
    icon: "Recycle",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: tri2043ShootImg,
    heroTagline: "A closer look at the estate's own organically grown TRI 2043 tea bushes.",
    sections: [
      {
        heading: "TRI 2043 — Grown Organically at the Estate",
        image: purpleShootCloseupImg,
        body: "The tea cultivar grown organically at this estate is TRI 2043, a China-type cultivar bred by the Tea Research Institute and known for a purple-hued shoot coloured by the pigment anthocyanin instead of the usual green. Mature TRI 2043 bushes here, grown without synthetic pesticides or fertilisers, already supply specialty grades like Golden Tip, Silver Tip, White Tea, Purple Tea, and Pink Tea. That's different from the younger TRI 2043 cuttings back at the nursery — those are still being trialled and haven't been cleared for planting at scale yet. TRI 2043 is naturally low-yielding, which is why the specialty grades made from it stay so limited in supply. Organic certification itself generally requires several years of chemical-free cultivation before a plot can be certified, with yields running lower than on conventionally managed land throughout.",
      },
    ],
    duration: "5-10 minutes",
  },
  {
    id: "shade-management",
    order: 13,
    name: "Shade Tree Management",
    shortName: "Shade Trees",
    icon: "Trees",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: shadeManagementCollageImg,
    heroTagline: "Two of the estate's own labelled shade trees, growing right among the tea bushes.",
    sections: [
      {
        heading: "Shade Tree Management",
        body: "Tea plants need balanced sunlight — too harsh and the leaves burn, too dark and they won't grow — so the estate manages this with two layers of shade trees planted among the bushes. The low shade tree — known locally as Makulatha (Ladappa, Vatamara) — is planted closer to the tea bushes to moderate ground temperature, retain soil moisture, and act as a natural windbreak. High shade trees such as Albizia are tall, wide-canopy trees that filter intense direct sunlight across large sections of the estate while enriching the soil with falling organic matter. Estate managers regularly prune both layers to fine-tune shade conditions for the season and altitude, tracking the botanical names and characteristics of each shade species alongside the tea cultivars to protect biodiversity and crop health.",
      },
    ],
    duration: "5 minutes",
  },
  {
    id: "unique-fruits",
    order: 14,
    name: "Unique Fruits of Sri Lanka",
    shortName: "Unique Fruits",
    icon: "Citrus",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: uniqueFruitsHeroCollageImg,
    heroTagline: "From the island's own orchards to a closer look at some of its most striking crops.",
    sections: [
      {
        heading: "Fruits of Sri Lanka",
        body: "Sri Lanka's climate supports a wide range of fruits not commonly grown elsewhere, many of them cultivated right alongside tea and other estate crops. Pick a fruit below to take a closer look at one grown here.",
      },
      {
        heading: "Meet the Fruits",
        body: "Select a fruit to see its full details:",
        fruits: [
          {
            id: "dragon-fruit",
            name: "Dragon Fruit",
            image: dragonFruitVineImg,
            sections: [
              {
                heading: "About the Dragon Fruit Plant",
                image: dragonFruitPlantImg,
                body: "Hylocereus undatus — the dragon fruit plant, also known as pitaya or strawberry pear — is a climbing cactus native to Central and South America, now grown in warm climates worldwide, including here on the estate. Trained up a support post, its three-sided, spiny, fleshy green stems can reach 5 to 10 metres. Its large white flowers bloom only at night and close again by morning, earning it the nickname 'Queen of the Night'.",
              },
              {
                heading: "Characteristics",
                image: dragonFruitFlowerImg,
                body: "A quick look at the plant itself:",
                items: [
                  { heading: "Growth Habit", body: "A climbing or vining cactus reaching up to 5 to 10 metres with support." },
                  { heading: "Stems", body: "Three-sided, green, fleshy stems with small spines along the edges." },
                  { heading: "Flowers", body: "Large, white, fragrant, night-blooming flowers up to 30 centimetres long." },
                  { heading: "Fruit", body: "Oval or pear-shaped fruit with bright pink or red skin and white or red pulp filled with tiny black seeds." },
                  { heading: "Habitat", body: "Tropical and subtropical climates; prefers well-drained sandy or loamy soil and full sunlight." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [dragonFruitHarvestImg, dragonFruitVineImg],
                body: "Dragon fruit's value goes well beyond its striking appearance:",
                items: [
                  { heading: "Culinary Uses", body: "Eaten fresh, added to fruit salads, smoothies, and desserts, or processed into juices and jams — its mildly sweet flavour and crisp texture make it a refreshing tropical treat." },
                  { heading: "Medicinal Properties", body: "Rich in antioxidants, vitamin C, and fibre, dragon fruit supports immune health, digestion, and skin vitality; its seeds contain healthy fatty acids that benefit the heart." },
                  { heading: "Ecological Importance", body: "Its flowers provide nectar for nocturnal pollinators such as bats and moths, and its drought tolerance supports sustainable agriculture in arid regions." },
                ],
              },
            ],
          },
          {
            id: "pineapple",
            name: "Pineapple",
            image: pineappleFruitImg,
            sections: [
              {
                heading: "About the Pineapple Plant",
                image: pineapplePlantImg,
                body: "Ananas comosus — the pineapple — is a tropical fruit-bearing plant in the Bromeliaceae family, native to South America and now widely grown in tropical and subtropical regions worldwide, including here on the estate. The plant forms a rosette of spiny, sword-shaped leaves around a central stalk, which produces the iconic fruit. It thrives in warm, humid climates with well-drained soil and is prized for its sweet, tangy flavour.",
              },
              {
                heading: "Characteristics",
                image: pineappleFlowerImg,
                body: "A quick look at the plant itself:",
                items: [
                  { heading: "Height", body: "Up to 1 to 1.5 metres tall." },
                  { heading: "Leaves", body: "Long, sword-shaped, tough leaves with spiny edges, forming a dense rosette." },
                  { heading: "Flowers", body: "Small purple or reddish flowers arranged in a compact spiral cluster that later fuses to form the fruit." },
                  { heading: "Fruit", body: "A compound fruit made of fused berries, golden-yellow when ripe, crowned with a tuft of spiny leaves." },
                  { heading: "Habitat", body: "Tropical and subtropical climates with full sunlight and well-drained sandy or loamy soil." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [pineappleFruitImg, pineappleHarvestImg],
                body: "Pineapple's value goes well beyond its sweet flesh:",
                items: [
                  { heading: "Culinary Uses", body: "Eaten fresh, juiced, or used in dishes, desserts, and beverages; also common in jams, candies, and as a pizza or salad topping." },
                  { heading: "Medicinal Properties", body: "Rich in vitamin C, manganese, and the enzyme bromelain, pineapple supports digestion, boosts immunity, and helps reduce inflammation." },
                  { heading: "Ecological Importance", body: "Its cultivation supports soil conservation and agroforestry systems; the plant's dense foliage helps prevent erosion, and its by-products can be used for animal feed and composting." },
                ],
              },
              {
                heading: "Pineapple Tea Products",
                body: "The factory also uses pineapple as a value-added ingredient in its own tea range, blending it into a premium flavoured tea crafted from natural pineapple essence and fine Ceylon tea leaves.",
                items: [
                  {
                    heading: "Pineapple Flavoured Tea",
                    image: pineappleTeaBoxImg,
                    body: "A tropical infusion combining the sweetness of ripe pineapple with the smooth richness of Ceylon black tea, offering a balance of fruity flavour and tea warmth — enjoyable hot or iced.",
                    tags: "Naturally Flavored | Smooth & Refreshing | Premium Quality",
                  },
                ],
              },
            ],
          },
          {
            id: "ceylon-olive",
            name: "Ceylon Olive (Weralu)",
            image: ceylonOliveFruitImg,
            sections: [
              {
                heading: "About the Ceylon Olive Tree",
                image: ceylonOliveTreeImg,
                body: "Elaeocarpus serratus — the Ceylon Olive, known locally as Weralu — is a medium to large evergreen tree in the Elaeocarpaceae family, native to the Indian subcontinent and Southeast Asia, including here on the estate. It's known for its smooth, olive-green fruit and small white bell-shaped flowers, and thrives in tropical climates as a common sight in Sri Lankan home gardens and lowland rainforests.",
              },
              {
                heading: "Characteristics",
                image: ceylonOliveFlowerImg,
                body: "A quick look at the tree itself:",
                items: [
                  { heading: "Height", body: "Typically 15 to 20 metres tall." },
                  { heading: "Leaves", body: "Serrated, dark green leaves, with some turning bright red before falling." },
                  { heading: "Flowers", body: "Small, white, bell-shaped flowers hanging in delicate clusters." },
                  { heading: "Fruit", body: "Smooth, oval, olive-green fruit with a tart or astringent taste and a hard seed." },
                  { heading: "Habitat", body: "Lowland rainforests, evergreen forests, and home gardens; prefers well-draining soil." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [ceylonOliveFruitImg, ceylonOliveHarvestImg],
                body: "The Ceylon Olive's value goes well beyond its tart fruit:",
                items: [
                  { heading: "Culinary Uses", body: "Popular eaten raw, cooked in curries, or pickled to make the well-known Sri Lankan 'Weralu Achcharu'; rich in vitamin C and antioxidants." },
                  { heading: "Medicinal & Hair Care", body: "Weralu leaves are a traditional natural hair treatment for smooth, glossy hair; various parts of the tree are also used for digestive health and anti-inflammatory properties." },
                  { heading: "Ecological Importance", body: "The tree supports local biodiversity, providing food for fruit-eating birds and insects, and is a vital part of tropical forest ecosystems." },
                ],
              },
            ],
          },
          {
            id: "papaya",
            name: "Papaya",
            image: papayaFruitImg,
            sections: [
              {
                heading: "About the Papaya Tree",
                image: papayaTreeImg,
                body: "Carica papaya — the papaya tree — is a small, sparsely branched tree in the Caricaceae family, native to the Americas but now cultivated throughout the tropical world, including here on the estate. It's famous for its sweet, melon-like fruit and the enzyme papain, which aids digestion; papayas grow rapidly and bear fruit year-round in suitable climates.",
              },
              {
                heading: "Characteristics",
                image: papayaFlowerImg,
                body: "A quick look at the tree itself:",
                items: [
                  { heading: "Height", body: "5 to 10 metres tall." },
                  { heading: "Leaves", body: "Large, deeply lobed leaves, arranged spirally at the top of the trunk." },
                  { heading: "Flowers", body: "Fleshy, waxy, slightly fragrant flowers; can be male, female, or hermaphrodite." },
                  { heading: "Fruit", body: "A large berry with soft orange or yellow flesh and a central cavity filled with black seeds." },
                  { heading: "Habitat", body: "Tropical and subtropical regions; requires well-drained soil and full sun." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [papayaFruitImg, papayaHarvestImg],
                body: "Papaya's value goes well beyond its sweet flesh:",
                items: [
                  { heading: "Culinary Uses", body: "Ripe papaya is eaten fresh or in salads, and green papaya is cooked as a vegetable; the seeds are edible with a peppery taste, and the enzyme papain is used as a meat tenderiser." },
                  { heading: "Medicinal Properties", body: "High in vitamin C and A, papaya's papain aids digestion; leaf extracts are used in some cultures for treating dengue fever and skin conditions." },
                  { heading: "Ecological Importance", body: "The tree provides a quick-growing canopy and food source for various birds, fruit bats, and insects in tropical ecosystems." },
                ],
              },
            ],
          },
          {
            id: "guava",
            name: "Guava",
            image: guavaFruitImg,
            sections: [
              {
                heading: "About the Guava Tree",
                image: guavaTreeImg,
                body: "Psidium guajava — the guava tree — is a small tropical evergreen shrub or tree in the Myrtaceae family, native to the Americas but now cultivated in tropical and subtropical regions worldwide, including here on the estate. Renowned for its hard wood and peeling bark, it produces a fruit that's a powerhouse of nutrients, particularly vitamin C, and leaves that have been used in traditional medicine for centuries.",
              },
              {
                heading: "Characteristics",
                image: guavaFlowerImg,
                body: "A quick look at the tree itself:",
                items: [
                  { heading: "Height", body: "Usually 3 to 10 metres tall." },
                  { heading: "Leaves", body: "Opposite, simple, elliptic to ovate leaves, 5 to 15 centimetres long with prominent veins." },
                  { heading: "Flowers", body: "White, solitary or in clusters, with four or five petals and numerous stamens." },
                  { heading: "Fruit", body: "A round or pear-shaped berry with edible skin, white or pink flesh, and many small seeds." },
                  { heading: "Habitat", body: "Tropical to subtropical climates; thrives in well-drained soils but adaptable to various conditions." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [guavaFruitImg, guavaHarvestImg],
                body: "Guava's value goes well beyond its aromatic fruit:",
                items: [
                  { heading: "Culinary Uses", body: "Eaten fresh or processed into jams, jellies, juices, and pastes; the fruit is exceptionally rich in vitamin C and pectin." },
                  { heading: "Medicinal Properties", body: "Guava leaves are brewed into tea to treat diarrhoea and digestive issues; the bark and fruit also carry antimicrobial and antioxidant properties." },
                  { heading: "Ecological Importance", body: "Guava trees provide food for a variety of birds and mammals, which aid in seed dispersal, and are robust enough to serve as pioneer species on degraded land." },
                ],
              },
            ],
          },
          {
            id: "starfruit",
            name: "Star Fruit",
            image: starfruitFruitImg,
            sections: [
              {
                heading: "About the Star Fruit Tree",
                image: starfruitTreeImg,
                body: "Averrhoa carambola — the star fruit, also known as carambola — is a tree native to tropical Southeast Asia, now grown here on the estate too. It's named for its distinctive ridges, which create a perfect star shape when the fruit is sliced crosswise. The entire fruit is edible, including the skin, offering a crisp texture with a flavour ranging from tart to sweet.",
              },
              {
                heading: "Characteristics",
                image: starfruitFlowerImg,
                body: "A quick look at the tree itself:",
                items: [
                  { heading: "Height", body: "5 to 12 metres tall." },
                  { heading: "Leaves", body: "Compound leaves, 15 to 30 centimetres long, with sensitive leaflets." },
                  { heading: "Flowers", body: "Small, bell-shaped, pink to lilac flowers borne in clusters." },
                  { heading: "Fruit", body: "A fleshy, star-shaped drupe, 5 to 15 centimetres long, turning yellow when ripe." },
                  { heading: "Habitat", body: "Tropical and subtropical regions; thrives in well-drained soil and full sun." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [starfruitFruitImg, starfruitHarvestImg],
                body: "Star fruit's value goes well beyond its distinctive shape:",
                items: [
                  { heading: "Culinary Uses", body: "Commonly eaten fresh, used in fruit salads, or as a garnish; also juiced, made into jams, or cooked in savoury Asian dishes." },
                  { heading: "Health Benefits", body: "High in vitamin C, potassium, and antioxidants; supports the immune system and carries anti-inflammatory properties." },
                  { heading: "Ecological Importance", body: "The tree provides food and habitat for various tropical birds and beneficial insects, contributing to local biodiversity." },
                ],
              },
            ],
          },
          {
            id: "rambutan",
            name: "Rambutan",
            image: rambutanFruitImg,
            sections: [
              {
                heading: "About the Rambutan Tree",
                image: rambutanTreeImg,
                body: "Nephelium lappaceum — the rambutan — is a medium-sized tropical tree in the Sapindaceae family, native to Southeast Asia and now grown here on the estate too. It's closely related to several other edible tropical fruits, including the lychee, longan, pulasan, and mamoncillo. Its name comes from the Malay-Indonesian word 'rambut', meaning 'hair', after the many hair-like spines covering the fruit. The tree grows well in warm, humid climates with well-distributed rainfall.",
              },
              {
                heading: "Characteristics",
                image: rambutanBranchImg,
                body: "A quick look at the tree itself:",
                items: [
                  { heading: "Height", body: "12 to 20 metres tall." },
                  { heading: "Leaves", body: "Evergreen, alternate leaves, 10 to 30 centimetres long, with 3 to 11 leaflets." },
                  { heading: "Flowers", body: "Small, petal-less, disc-shaped flowers, 2.5 to 5 millimetres across, borne in upright clusters at the branch tips." },
                  { heading: "Fruit", body: "A round to oval, single-seeded drupe, 3 to 6 centimetres long, with reddish (rarely orange or yellow) skin covered in soft, fleshy spines." },
                  { heading: "Habitat", body: "Tropical lowlands with high humidity and heavy rainfall; thrives in rich, deep, well-drained soil." },
                ],
              },
              {
                heading: "Uses and Benefits",
                image: [rambutanFruitImg, rambutanHarvestImg],
                body: "Rambutan's value goes well beyond its striking hairy skin:",
                items: [
                  { heading: "Culinary Uses", body: "The sweet, juicy flesh is most often eaten fresh, and is also made into jams and jellies or canned in syrup; the seeds are bitter but are sometimes roasted and eaten in certain cultures." },
                  { heading: "Medicinal Properties", body: "The leaves, bark, and fruit skin have been used in traditional medicine to treat fevers and diarrhoea and to keep skin healthy." },
                  { heading: "Ecological Importance", body: "Rambutan trees support local biodiversity, providing food for various birds and insects, and are an important part of agroforestry systems across Southeast Asia." },
                ],
              },
            ],
          },
        ],
      },
    ],
    duration: "10-15 minutes",
  },
  {
    id: "coconut-field",
    order: 15,
    name: "Coconut Field",
    shortName: "Coconut Field",
    icon: "Palmtree",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: coconutHeroCollageImg,
    heroTagline: "The 'Tree of Life' — a coastal giant where almost nothing goes to waste.",
    sections: [
      {
        heading: "About the Coconut Tree",
        body: "Cocos nucifera — the coconut tree — is a tall palm in the Arecaceae family, widely cultivated across tropical coastal regions worldwide. Known as the 'Tree of Life', every part of it is useful — from its nutritious fruit and refreshing water to its wood, leaves, and fibre. The tree thrives in sandy, well-drained soils and can withstand high salinity, making it common along coastlines.",
      },
      {
        heading: "Characteristics",
        image: coconutInflorescenceImg,
        body: "A quick look at the palm itself:",
        items: [
          { heading: "Height", body: "Up to 30 metres tall." },
          { heading: "Leaves", body: "Large, feather-like fronds, 4 to 6 metres long." },
          { heading: "Flowers", body: "Small, yellowish flowers arranged in branched inflorescences." },
          { heading: "Fruit", body: "A large, one-seeded drupe (the coconut) with a fibrous husk and hard shell enclosing white flesh and coconut water." },
          { heading: "Habitat", body: "Tropical coastal areas; thrives in sandy, saline soils with full sunlight." },
        ],
      },
      {
        heading: "Uses and Benefits",
        image: [coconutClusterImg, coconutKingClusterImg],
        body: "The coconut palm's value goes well beyond the fruit itself:",
        items: [
          { heading: "Culinary Uses", body: "Coconut water is a refreshing drink, and the white flesh (copra) is used in cooking, baking, and oil extraction; coconut milk and cream are essential in tropical cuisines." },
          { heading: "Medicinal Properties", body: "Coconut oil has antimicrobial and moisturising properties; coconut water is hydrating and rich in electrolytes, supporting kidney and heart health." },
          { heading: "Ecological Importance", body: "Coconut trees help stabilise coastal soils and prevent erosion; they provide shade and habitat for numerous coastal organisms and support local ecosystems." },
        ],
      },
      {
        heading: "A Coconut Treat",
        image: [coconutTreatGroupImg, coconutTreatGatheringImg],
        imageFit: "contain",
        body: "This stop comes with a hands-on taste of what was just described — visitors are treated to a fresh king coconut, cut open on the spot and sipped straight through a straw, still cool from the tree.",
      },
    ],
  },
  {
    id: "plucking",
    order: 16,
    name: "Plucking",
    shortName: "Pluck",
    icon: "Hand",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: pluckingCollageImg,
    heroTagline: "Visitors hand-plucking tea in the estate's own garden.",
    sections: [
      {
        heading: "Plucking",
        body: "Every leaf begins in the tea garden, where pluckers hand-pick each shoot down to what staff call 'deka hamara' — two and a half leaves — often three and a half, rather than a strict two-leaves-and-a-bud count. This fine plucking standard is what gives Ceylon tea its delicate character — coarser leaves are left on the bush. The exact leaf count plucked differs between black tea and green tea. Only the youngest growth is used. Hand plucking protects the bush and selects the leaves with the highest concentration of flavour compounds, something machines can't replicate at this quality level.",
      },
    ],
    processVideo: "/videos/plucking-process.mp4",
    duration: "Leaves are plucked daily, year-round, and rushed to the factory within hours to stay fresh.",
  },
  {
    id: "jaggery-palm",
    order: 17,
    name: "Jaggery Palm (Kithul)",
    shortName: "Jaggery Palm",
    icon: "Droplet",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: jaggeryPalmHeroCollageImg,
    heroTagline: "From a towering fishtail palm to Sri Lanka's traditional treacle and jaggery.",
    sections: [
      {
        heading: "About the Kithul Palm",
        body: "Caryota urens — the kithul palm, or fishtail palm — is a tall, graceful palm found across Sri Lanka, India, and other tropical Asian countries, valued for its multipurpose use. Its most notable product is the sweet sap tapped from its flower stalks, which is boiled down to produce traditional kithul treacle and jaggery. The tree is also known for its strong, fibrous trunk and beautiful fishtail-shaped leaves.",
      },
      {
        heading: "Characteristics",
        image: kithulLeavesImg,
        body: "A quick look at the palm itself:",
        items: [
          { heading: "Height", body: "12 to 20 metres tall." },
          { heading: "Leaves", body: "Large, bipinnate leaves with fishtail-shaped leaflets, 3 to 5 metres long." },
          { heading: "Flowers", body: "Creamy-white flowers borne in long, hanging clusters from the top of the trunk downward." },
          { heading: "Fruit", body: "Small, round fruit with irritating crystals on its surface; not edible." },
          { heading: "Habitat", body: "Tropical rainforest, moist valleys, and shaded hill slopes of Sri Lanka and South India." },
        ],
      },
      {
        heading: "Uses and Benefits",
        image: [kithulInflorescence1Img, kithulInflorescence2Img],
        body: "The kithul palm's value goes well beyond its treacle and jaggery:",
        items: [
          { heading: "Culinary Uses", body: "The sweet sap is boiled to produce kithul treacle and jaggery, traditional Sri Lankan sweeteners; the same sap can also be fermented into toddy or distilled into arrack, and the inner pith can yield a sago-like starch." },
          { heading: "Medicinal Properties", body: "Kithul treacle is considered a natural energy booster in Sri Lankan tradition and is believed to have antioxidant and anti-inflammatory properties; the sap is used in traditional medicine to support digestion and reduce fatigue." },
          { heading: "Ecological Importance", body: "The kithul palm supports biodiversity by providing habitat and shade in tropical forests; its deep roots help prevent soil erosion in hilly, wet regions and contribute to watershed stability." },
        ],
      },
    ],
  },
  {
    id: "tea-factory",
    order: 18,
    name: "The Tea Factory",
    shortName: "Tea Factory",
    icon: "Factory",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: teaFactoryCollageImg,
    heroTagline: "The estate's own main factory building.",
    sections: [
      {
        heading: "The Tea Factory",
        body: "The main factory building is where plucked leaf is turned into finished tea, from weighing through to packing. This stop is an overview of the working factory floor and the equipment used at each stage — weighing, withering, rolling, fermentation (oxidation), drying, tea separating (grading), and final packing, in that order. A working tea factory runs the full weighing-to-packing sequence under one roof, timed closely with each day's leaf intake — incoming leaf is weighed on arrival to log the day's harvest before processing begins. Visitors touring the factory floor are asked to wear a hairnet, a mask, and protective footwear, in line with the facility's hygiene standards.",
      },
    ],
    processVideo: "/videos/tea-factory-process.mp4",
    duration: "10-15 minutes",
  },
  {
    id: "withering",
    order: 19,
    name: "Withering",
    shortName: "Wither",
    icon: "Wind",
    verified: true,
    lastVerified: "2026-09-14",
    heroImage: witheringTroughImg,
    sections: [
      {
        heading: "Loading the Troughs",
        image: witheringTroughsFactoryImg,
        imageCredit: "Rik Schuiling / TropCrop-TCS, CC BY-SA 4.0, via Wikimedia Commons",
        body: "Leaf arriving from the field is first weighed to log the day's harvest, then spread thinly across long troughs — 85 feet long and 6 feet wide, each fitted with a 46-inch fan running at 960 RPM to force air through it and steadily remove moisture — what the estate calls the 'modern' withering process. At a loading rate of about 2.5 kg per square foot, one trough holds around 1,250 kg of green leaf.",
      },
      {
        heading: "The 12-Hour Cycle",
        body: "The leaf stays in the trough for 12 hours, turned upside down by hand every 4 hours, with heat applied from underneath for 3 to 4 hours during that cycle; it's loosened one final time before being unloaded in the early morning. The withered leaf is weighed again before it moves on to rolling.",
      },
      {
        heading: "Moisture Loss",
        body: "Out of every 100 kg of green leaf, about 43 kg of water is removed — checked by testing 2.5 kg of leaf in a 1-square-foot box — leaving the leaf at around 57% to 58% moisture by the time it turns limp and pliable, ready for rolling without shattering.",
      },
      {
        heading: "Why Withering Matters",
        body: "Withering evens out moisture across the leaf and lets natural enzymes begin the chemical changes that will later create the tea's aroma and colour.",
      },
    ],
    processVideo: "/videos/withering-process.mp4",
    duration: "This stage runs for a full 12 hours, with the leaf turned every 4 hours.",
  },
  {
    id: "rolling",
    order: 20,
    name: "Rolling",
    shortName: "Roll",
    icon: "RotateCw",
    verified: true,
    lastVerified: "2026-09-14",
    heroImage: rollingMachineryImg,
    sections: [
      {
        heading: "Twisting and Breaking the Leaf",
        image: rollingRoomFloorImg,
        body: "Withered leaves pass through rolling machines that twist and break the leaf's cell walls, releasing the juices and oils locked inside and breaking the leaf down into small particles. This is where the leaf's shape and the tea's strength are formed.",
      },
      {
        heading: "The First Roll",
        body: "Two charging rollers each take in 280 kg of withered leaf. The first roll runs for 20 minutes at 30 to 32 RPM; the resulting doolies (rolled leaf particles) pass along a conveyor to a roll breaker fitted with wire mesh, which drops the smallest particles through as the 'first dool' and sends it on to fermentation.",
      },
      {
        heading: "The Second Roll",
        body: "Leaf that doesn't pass through moves up the conveyor to two secondary rollers — with intake reduced by 12% to 14% from the original 280 kg — for a second roll of another 20 minutes at 32 RPM, after which that 'second dool' goes straight to fermentation without sifting.",
      },
      {
        heading: "Why Rolling Matters",
        body: "Breaking the cell walls exposes enzymes to oxygen, kicking off oxidation. How hard and how long the leaf is rolled shapes the final tea's strength and appearance. The first of several passes, a gentle 'pre-conditioning' roll, is meant to coat the twisted particles in the leaf's own juices before firmer rolling follows.",
      },
    ],
    processVideo: "/videos/rolling-process.mp4",
    duration: "Two 20-minute rolls (40 minutes total) — the first at 30 to 32 RPM, the second at 32 RPM.",
  },
  {
    id: "fermentation",
    order: 21,
    name: "Fermentation (Oxidation)",
    shortName: "Ferment",
    icon: "FlaskConical",
    verified: true,
    lastVerified: "2026-09-14",
    heroImage: fermentationFloorImg,
    sections: [
      {
        heading: "Oxidising the Leaf",
        body: "Rolled leaf — both the first and second dool — is spread out in a cool, humid room held at around 25 to 30°C and left to oxidise for 2.5 hours, with a humidifier keeping the air moist enough for the reaction to happen.",
      },
      {
        heading: "Keeping the Room Clean",
        body: "The room has to stay completely clean — free of bacteria, stagnant water, or old leaf — since bacteria halts enzyme activity and would spoil the colour, strength, and liquor quality.",
      },
      {
        heading: "From Green to Copper",
        image: fermentingLeafCopperImg,
        body: "Over those 2.5 hours the green leaf gradually turns a coppery brown as it fully develops the colour, body, and aroma associated with black tea — entirely from natural oxidation, with no dyes or added colour.",
      },
      {
        heading: "Getting the Timing Right",
        body: "This is the single most important step for flavour. Timing has to be judged precisely — too little and the tea is thin, too much and it turns flat and dull.",
      },
      {
        heading: "Black, Green, White, and Oolong Tea",
        body: "It's also what separates the tea types made here: black tea goes withering, rolling, fermentation, then firing, while green tea skips fermentation entirely (withering, rolling, drying only) and is milder — mostly drunk for its gentler, more medicinal character; white tea skips both withering and fermentation, going straight from fresh leaf to steaming and drying. The factory doesn't produce Oolong tea, which the guide describes as a black-tea-like fermented style made by repeated steaming and hand-brushing rather than machine rolling.",
      },
    ],
    processVideo: "/videos/fermentation-process.mp4",
    duration: "Fermentation takes 2.5 hours for both the first and second dool, before the leaf moves on to drying.",
  },
  {
    id: "drying",
    order: 22,
    name: "Drying (Firing)",
    shortName: "Dry",
    icon: "Flame",
    verified: true,
    lastVerified: "2026-09-14",
    heroImage: dryerMachineImg,
    sections: [
      {
        heading: "Into the Dryer",
        image: dryerIntakeHopperImg,
        body: "Before going into the dryer, the fermented leaf is loosened. It then passes through hot-air dryers — firewood-generated heat drawn in by a main fan, held to an inlet temperature of 120°C to 130°C — that halt oxidation instantly and lock in the tea's character.",
      },
      {
        heading: "Six Sections, 21 Minutes",
        body: "Inside, the dryer is divided into 6 sections; leaf falls from the top tray down through these sections to the lower trays, tumbling forward and backward as it travels, and exits after exactly 21 minutes, by which point the exhaust temperature should read around 80°C (roughly 140°F to 150°F).",
      },
      {
        heading: "Getting the Balance Right",
        body: "It's that combination — 120-130°C inlet, 80°C exhaust, 21 minutes — that the dryer is built to hold, and what turns the leaf properly black. Drop the inlet below 120°C and the leaf comes out under-dried and brownish, even if the exhaust reads 100°C from thinning the leaf layer; push the inlet to 150°C while the exhaust falls to 75°C and the leaf ends up soggy and stewed instead.",
      },
      {
        heading: "The Result",
        body: "What comes out at the right settings is the familiar black, crisp tea leaf. Visitors notice the heat immediately — it's one of the warmest stops on the factory floor.",
      },
      {
        heading: "Locking In Freshness",
        body: "Firing stops the chemical changes at exactly the right moment and reduces moisture from around 45-50% down to about 2-3%, which is essential for the tea to stay fresh during storage and shipping.",
      },
      {
        heading: "A Chain of Conditions",
        body: "The dryer alone doesn't decide the tea's final weight and quality, though — that comes from a whole chain of conditions: good-quality green leaf, proper withering, correct manufacturing, successful fermentation (the most crucial step of all), and finally, correct processing in the dryer.",
      },
    ],
    processVideo: "/videos/drying-process.mp4",
    duration: "Leaf travels through the dryer for exactly 21 minutes, on a tightly held inlet-to-exhaust temperature rotation.",
  },
  {
    id: "packing",
    order: 23,
    name: "Packing",
    shortName: "Pack",
    icon: "Package",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: packingCollageImg,
    heroTagline: "Visitors at the estate's own packing area.",
    sections: [
      {
        heading: "Weighing, Tasting, and Sealing",
        body: "Graded tea is weighed, tasted for quality, and sealed into moisture-proof packaging lined with aluminium foil, printed with the factory's name and logo, its registration number, the Ceylon Tea Symbol, and its food safety certificate.",
      },
      {
        heading: "Grades on the Packing Floor",
        body: "The packing area is where several finished grades sit side by side — Dust (destined mainly for tea bags), OP1, Pekoe, BOP (Broken Orange Pekoe), and OP (Orange Pekoe) — with OP1 and OP especially popular across Arabic-speaking markets and Pekoe well known in Russia and Iran. The rarest and most valuable grade made here is SFOPE1, a 'Flowery Tippy' grade named for the pale, silvery tip pieces it contains from the very top of the shoot — prized more for its delicate character than raw strength.",
      },
      {
        heading: "Bag Weights by Grade",
        image: gradedTeaSacksImg,
        body: "Bag weights vary by grade too: a fixed-size bag holds far more of a fine, dense grade like Dust (around 58kg) than a bulkier, leafier grade like OPE (around 30kg).",
      },
      {
        heading: "From Factory to Auction",
        body: "Mostly, the factory hands its finished tea to Colombo tea brokers — names like Forbes & Walker, Akbar Brothers, and Finlays came up — who bring it to the Colombo Tea Auction, where buyers purchase it and often export it under their own brand after adding further value; direct export under the Athukorala name itself does happen too, but mainly for occasional special orders from overseas buyers.",
      },
      {
        heading: "Why Airtight Packing Matters",
        body: "Airtight packing protects the tea from moisture and odours, preserving the flavour that was carefully built through every earlier stage of the process.",
      },
      {
        heading: "Matching Grades to Markets",
        body: "Different countries want different things from their tea — some prefer a strong, astringent cup, others don't — so which part of the shoot a grade comes from is effectively matched to each export market's palate; Arabic-speaking markets, for instance, specifically request grades that aren't part of everyday drinking habits back home. Selling mostly through brokers rather than exporting directly means outside buyers usually handle onward international shipment and branding.",
      },
    ],
    duration: "The final batch is packed and ready for dispatch the same day it's graded.",
  },
  {
    id: "handmade-factory",
    order: 24,
    name: "Handmade Tea Factory",
    shortName: "Handmade Factory",
    icon: "HandHeart",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: handmadeFactoryCollageImg,
    heroTagline: "The estate's own Handmade Tea Factory — withering trough, tray racks, hand-roller, and dryer.",
    sections: [
      {
        heading: "Handmade Tea Factory",
        body: "Alongside mechanized production, some tea is processed entirely by hand rather than machine at every stage. Most of the estate's artisanal specialty grades — Golden Tip, Silver Tip, White Tea, Purple Tea, Pink Tea, Vita Glow (made from the green-hued shoot's bud, unlike Golden and Silver Tip's purple-hued one), hand-tied Blooming Tea, and flower-infused blends such as lotus tea — are finished here rather than in the main black tea factory.",
      },
      {
        heading: "Withering and Rolling",
        image: witheringRollingHandsImg,
        body: "Withering happens naturally here, in a small trough monitored with a hygrometer rather than the main factory's forced-air fans, bringing moisture down to around 50% before rolling. Leaf is then hand-rolled on a tray, judged by feel rather than the clock; for larger bulk orders, small mechanical rollers step in for the same purpose, since hand-rolling alone can't keep pace with volume.",
      },
      {
        heading: "Green Tea, Drying & the Building",
        image: greenTeaDryingTraysImg,
        body: "A dedicated green tea machine — steaming and pressing the leaf — handles that grade separately, though it's currently out of service for a minor repair; once steamed, the leaf rests outside to shed the surface moisture left by steaming, then is hand-rolled to curl it and draw out its colour, strength, aroma, and taste, before a final pass through the dryer, with drying time varying from one small producer to the next. The building's small oven doubles as a bakery for tea-based snacks like biscuits. Drying, done right after rolling, runs on two separate dryers here — one traditional firewood-fired, one electric — each holding 34 trays, and both are also put to use on other small-batch products, from cardamom, cloves, and ginger to Innala (a local sweet potato).",
      },
      {
        heading: "What Makes Handmade Tea Different",
        image: handRolledLeafVariationImg,
        body: "This stop covers what distinguishes hand-made tea from factory-line production. Hand-rolling and hand-processing produce smaller batches with more variation between leaves, often prized for their distinct character. Handmade teas fall into two broad categories — fermented, black-tea-style ones (identifiable by their black colour), which include Purple Tea despite its unusual source shoot, and non-fermented ones like White Tea, which skip fermentation entirely and go straight to drying.",
      },
    ],
    processVideo: "/videos/handmade-factory-process.mp4",
    duration: "10 minutes",
  },
  {
    id: "tea-center",
    order: 25,
    name: "Tea Centre",
    shortName: "Tea Centre",
    icon: "Coffee",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: teaCenterCollageImg,
    heroTagline: "Visitors sampling tea at the estate's own tasting counter.",
    sections: [
      {
        heading: "Tea Centre",
        image: teaCentreEntranceImg,
        body: "The tour ends at the tea centre, where a tasting panel checks every batch — not just here, but earlier too, whenever tea leaves the main factory for the local market or comes in for packing — for defects like over-fermentation, under-fermentation, or scorching, discarding anything that fails before it's sold and noting even minor issues so they can inform future production. On display here are two more small-batch specialties from the handmade factory, Flower Chakra and Tea Coin.",
      },
      {
        heading: "Brewing and Tasting",
        body: "Artisanal teas like these can be re-infused up to three times using water heated to about 80°C rather than boiling — roughly 2, 5, and 8 minutes per steep with fresh hot water each time — unlike standard black tea, which is brewed once at full boiling point. Tasting follows a method similar to wine tasting — smelling first, then slurping to pull the tea across the taste buds on the sides of the tongue with a draw of air; the panel spits rather than swallows while tasting up to 50 teas a day, though visitors are welcome to actually drink what they try. Properly brewed black tea needs about 2.5 to 3 minutes of covered steeping, not just a quick dip.",
      },
      {
        heading: "Everyday Grades & Supermarket Tea",
        image: teaCentreShopShelvesImg,
        body: "BOPF and BOPF Special are the grades most Sri Lankans actually drink day to day; Dust and Dust 1, the lowest grades, are never sent to export markets and are what typically ends up — with added colouring — in cheap supermarket tea bags, which is why the colour appears the instant they're dipped rather than after a proper steep. Much of what's sold in supermarkets is also blended with cheaper tea bought in from elsewhere, unlike the estate's own unblended, single-origin teas.",
      },
      {
        heading: "The Finest Grades & Export Markets",
        body: "The very finest grades — FF Extra Special, FF Special, FBOP — come from only about 1% of the harvest, the most immature part of the bud, and sell for around $25 per 100g; bulkier grades like OPA and OP run closer to $5-6 per 200g. The white tip particles visible in the finest grades add extra sweetness and mostly go to European buyers, while Arabic markets tend to prefer a stronger cup.",
        video: "/videos/tea-center-grades.mp4",
        videoHeading: false,
      },
      {
        heading: "Herbal & Spice Blends",
        image: teaCentreTastingCounterImg,
        body: "Beyond tea, the estate blends its own green and black tea (about 90%) with local herbs (about 10%) — gotukola, heenbovitiya, and moringa — and makes Masala, Cinnamon, and Ginger spice teas from its own spices; the masala recipe uses seven Sri Lankan spices, including cardamom, cinnamon, ginger, and black pepper (the rest a kept secret), and masala or BOP tea is what's recommended for milk tea.",
      },
    ],
    processVideo: "/videos/tea-center-process.mp4",
    duration: "10-15 minutes",
  },
  {
    id: "polytunnel",
    order: 26,
    name: "Polytunnel & Greenhouse",
    shortName: "Polytunnel",
    icon: "Carrot",
    verified: true,
    lastVerified: "2026-09-09",
    heroImage: polytunnelInteriorImg,
    heroTagline: "The estate's own polytunnel, already growing its first crops.",
    sections: [
      {
        heading: "About the Polytunnel & Greenhouse",
        body: "Alongside an existing greenhouse, the estate is building a polytunnel for growing an assortment of vegetables entirely its own — Scotch Bonnet and green chili peppers, capsicum, gherkins, tomatoes, bell peppers, cabbage, radish, green beans, leeks, spring onions, and carrots among them. Once complete, guests staying at the villa or cabana will be able to freshly pick vegetables grown right here themselves. A polytunnel's semi-transparent covering works much like a greenhouse's glass, trapping warmth and letting light through while keeping out heavy monsoon rain and many common pests — conditions that let the estate grow vegetables it otherwise couldn't manage reliably in the open field, and extend the growing season beyond what open-air beds allow.",
      },
      {
        heading: "Watering & Irrigation",
        image: dripIrrigationImg,
        body: "Each crop follows its own watering routine, alternating root-level drip irrigation with overhead misting depending on the growth stage — misting mainly helps early germination and cooling for crops like carrot and radish, for instance, while drip takes over as the main method once fruiting begins for crops like tomato. The two methods serve different purposes: misting keeps the air and soil surface humid enough for young seeds and seedlings to establish, while drip delivers water straight to the root zone once plants are bigger, using less water overall and keeping leaves dry to reduce the risk of fungal disease.",
      },
      {
        heading: "Harvest Timing",
        body: "Time to first harvest varies widely by crop, from as little as 25-35 days for radish up to 90-120 days for leeks, so the polytunnel should have something ready to pick at almost any point in the season. Growing such a wide mix of fast- and slow-maturing vegetables side by side is itself a deliberate choice, since it staggers harvests naturally rather than having everything ready — or finished — all at once.",
      },
      {
        heading: "Fertigation Control Head",
        image: fertigationControlHeadImg,
        body: "This control head feeds the drip lines running to every grow bag — a filter to keep sediment out, a pressure gauge, shut-off valves for isolating sections of pipe, and two fertiliser tanks fitted with a venturi injector that meters liquid fertiliser straight into the irrigation water as it passes through, so each plant is watered and fed in the same pass.",
      },
      {
        heading: "Malu Miris (Capsicum)",
        image: maluMirisImg,
        body: "With its glossy, pointed oval leaves growing in opposite pairs, this seedling is Malu Miris, a capsicum (Capsicum annuum) — grown here in a coir-filled grow bag with a drip line already run to its base.",
      },
      {
        heading: "Amu Miris (Chilli)",
        image: amuMirisImg,
        body: "This seedling is Amu Miris, a chilli (Capsicum annuum) — at this early stage its leaves are almost indistinguishable from the capsicum's, since both are the same species grown for different uses.",
      },
      {
        heading: "Nai Miris",
        image: naiMirisImg,
        body: "Nai Miris — Sinhala for 'cobra chilli' — is Capsicum chinense, a different and generally hotter species from the estate's other peppers, related to varieties like habanero and Scotch Bonnet.",
      },
      {
        heading: "Gedi Gowa (Cabbage)",
        image: gediGowaImg,
        body: "This seedling's rounder, slightly waxy-looking leaves belong to Gedi Gowa — literally 'ball cabbage' — the common head-forming cabbage (Brassica oleracea var. capitata), planted out here well before its head begins to form.",
      },
      {
        heading: "Athu Gowa (Red Cabbage)",
        image: athuGowaImg,
        body: "The reddish-purple leaves on this seedling belong to Athu Gowa — literally 'branch cabbage' — a looser, non-heading cabbage (Brassica oleracea var. acephala) rather than the ball-forming type.",
      },
      {
        heading: "Bonchi (Green Beans)",
        image: bonchiImg,
        body: "These broad, heart-shaped leaves belong to Bonchi, green beans (Phaseolus vulgaris) — a climbing crop once it gets going, quite different in habit from the low-growing vegetables around it.",
      },
      {
        heading: "Raabu (Radish)",
        image: raabuImg,
        body: "This tiny seedling, still just at the cotyledon stage, is Raabu, radish (Raphanus sativus) — one of the fastest crops in the polytunnel to reach harvest, ready to pick in as little as 25-35 days.",
      },
      {
        heading: "Carrot",
        image: carrotSeedlingImg,
        body: "Carrot (Daucus carota subsp. sativus) is recognisable even this early by its thin, grass-like first leaves, quite different from the broad seed leaves of the other vegetables grown here.",
      },
      {
        heading: "Leeks",
        image: leeksSeedlingImg,
        body: "Leeks (Allium ampeloprasum) emerge as a single thin blade, among the slowest crops in the polytunnel to reach harvest — as long as 90-120 days from planting.",
      },
      {
        heading: "Cucumber",
        image: cucumberSeedlingImg,
        body: "This seedling's two broad, rounded seed leaves are the cotyledons of a salad cucumber (Cucumis sativus), before its true, more heart-shaped leaves appear.",
      },
      {
        heading: "Tomato Seedling",
        image: tomatoSeedlingImg,
        body: "This tomato seedling already shows the plant's distinctive lobed, serrated, slightly fuzzy leaves. Tomato is the crop named earlier as the example of one that switches from misting to drip irrigation once fruiting begins.",
      },
    ],
    duration: "5 minutes",
  },
  {
    id: "mushroom-hut",
    order: 27,
    name: "Mushroom Hut",
    shortName: "Mushroom Hut",
    icon: "Warehouse",
    verified: true,
    lastVerified: "2026-09-07",
    sections: [
      {
        heading: "A Different Kind of Garden",
        body: "Alongside its tea, spice, and fruit crops, the estate keeps a dedicated mushroom hut — a small, shaded structure built to hold the dark, cool, humid conditions mushrooms need to fruit, rather than the sun and airflow the rest of the gardens are grown for.",
      },
      {
        heading: "The Oyster Mushroom Varieties",
        image: mushroomPinkOysterImg,
        body: "The hut is set up to grow several oyster mushroom varieties — American Oyster (Pleurotus pulmonarius), Bhutan Oyster, Black Oyster, and Pink Oyster (Pleurotus djamor) — alongside Abalone Mushroom (Pleurotus cystidiosus), all cultivated on a straw or sawdust substrate rather than soil. All of these belong to the genus Pleurotus, recognisable by their fan- or oyster-shaped caps growing in dense, overlapping shelves straight out of the substrate rather than on individual stems, with colour the main thing separating one variety from another — anywhere from white and grey to pink, gold, or near-black — while the mild, faintly savoury flavour stays much the same across all of them.",
      },
      {
        heading: "Growing Medium & Spawn",
        image: mushroomGreyOysterSubstrateImg,
        body: "Cultivation starts with the substrate itself — straw or sawdust, the same material behind the estate's low-cost, waste-based approach — which is soaked and pasteurised with heat to kill off competing moulds and bacteria before it's mixed with spawn, grain fully colonised by mushroom mycelium, and packed into perforated bags or blocks. Those blocks are then left in the dark for a two-to-three-week 'spawn run', during which the white mycelium spreads through the entire substrate, before the hut's dark, cool, humid conditions take over to trigger fruiting.",
      },
      {
        heading: "Harvest Cycle",
        image: mushroomHarvestingImg,
        body: "Growing mushrooms like this is a low-cost, sustainable way for a farm to diversify beyond its main crop, often making use of agricultural waste such as straw as the growing medium, with a single batch of substrate yielding several harvests over several weeks. Each block typically produces two to four such flushes spaced roughly one to two weeks apart, with the largest flush first and yields tapering off after that; mushrooms are twisted off in whole clusters rather than cut, since leftover stubs can rot and invite contamination that would spoil the next flush.",
      },
      {
        heading: "Nutrition & Health Benefits",
        body: "The estate's own signage highlights each variety's nutritional side: American Oyster, Pink Oyster, and Abalone mushrooms are each described as rich in protein, vitamins, and antioxidants, with benefits framed around immune support, heart and digestive health, reducing inflammation, and helping lower cholesterol.",
      },
    ],
    processVideo: "/videos/mushroom-hut-process.mp4",
    duration: "5 minutes",
  },
];

export function getStation(id: string): Station | undefined {
  return STATIONS.find((s) => s.id === id);
}

// Dev-only schema check — code-split out of the production bundle so it
// never runs (or ships) for real visitors. Fails loudly in `npm run dev`
// if a station is missing required fields, has a duplicate id/order, or
// is marked verified without a lastVerified date.
if (import.meta.env.DEV) {
  import("./stations.schema").then(({ stationsSchema }) => {
    const result = stationsSchema.safeParse(STATIONS);
    if (!result.success) {
      const issues = result.error.issues.map((issue) => `  - [${issue.path.join(".")}] ${issue.message}`).join("\n");
      throw new Error(`STATIONS data failed schema validation:\n${issues}`);
    }
  });
}
