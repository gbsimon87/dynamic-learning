// Figures for the Year 6 Art bank, drawn by Year5ArtVisual. A figure draws what a question describes
// and never prints its answer. Topic figures set the scene without naming a fact answer.
const art = (kind, extra = {}) => ({ type: "artwork", kind, ...extra });
const blocks = (count, each, unit, item, plural) => ({ type: "blocks", count, each, unit, item, ...(plural ? { plural } : {}) });

export const YEAR6_ART_TOPIC_VISUALS = {
  "developing-an-idea-in-a-sketchbook": { type: "sketchbook", subject: "leaf", caption: "One idea, tried and improved page by page." },
  "annotating-and-reviewing-work": { type: "sketchbook", subject: "apple", notes: true },
  "composition-and-focal-point": art("focal"),
  "light-shadow-and-form": art("lightBall"),
  "charcoal-pastel-and-ink": art("blend"),
  "watercolour-and-acrylic": art("lilies"),
  "collage-and-mixed-media": art("mosaic"),
  "sculpture-methods": art("model"),
  "printing-in-layers": art("edition"),
  "art-movements": art("pears"),
  "art-from-around-the-world": art("patternSym"),
  "modern-and-contemporary-artists": art("flower"),
  "great-designers": art("teapot"),
  "architectural-styles": art("gherkin"),
};

export const YEAR6_ART_QUESTION_VISUALS = {
  "developing-an-idea-in-a-sketchbook": [
    ["Mia draws 4 thumbnails on each of 3 pages. How many thumbnails is that?", blocks(3, 4, "thumbnails", "page")],
    ["Asha tries 3 materials on each of 5 test squares. How many tests is that?", blocks(5, 3, "materials", "square")],
  ],
  "annotating-and-reviewing-work": [
    ["Mia writes 3 notes on each of 4 sketches. How many notes is that?", blocks(4, 3, "notes", "sketch", "sketches")],
  ],
  "composition-and-focal-point": [
    ["Zara wants her red kite to be the focal point. What helps most?", art("focal")],
    ["Mia splits her picture with a 3 by 3 grid. How many squares are there?", art("grid")],
  ],
  "light-shadow-and-form": [
    ["The lamp is on Ben's left. Where should he shade the pear?", art("lightPear")],
    ["Mia draws 6 lines in each of 5 hatching patches. How many lines is that?", blocks(5, 6, "lines", "patch", "patches")],
  ],
  "charcoal-pastel-and-ink": [
    ["Leo uses 4 sheets of paper for each of 5 charcoal studies. How many sheets?", blocks(5, 4, "sheets", "study", "studies")],
  ],
  "watercolour-and-acrylic": [
    ["Leo paints 3 layers of acrylic on each of 4 canvases. How many layers is that?", blocks(4, 3, "layers", "canvas", "canvases")],
  ],
  "collage-and-mixed-media": [
    ["Mia cuts 5 shapes from each of 4 sheets of paper. How many shapes is that?", blocks(4, 5, "shapes", "sheet")],
  ],
  "sculpture-methods": [
    ["Mia rolls 4 coils for each of 3 pots. How many coils is that?", blocks(3, 4, "coils", "pot")],
    ["Priya chips away at a stone block. Which method is she using?", art("carve")],
  ],
  "printing-in-layers": [
    ["Mia prints 6 copies of 3 designs. How many prints is that?", blocks(3, 6, "prints", "design")],
    ["Ben's printed word looks backwards. What explains this?", art("blockS")],
  ],
  "modern-and-contemporary-artists": [
    ["Kusama paints 9 dots in each of 5 rows. How many dots is that?", blocks(5, 9, "dots", "row")],
  ],
  "great-designers": [
    ["Mia designs 3 signs a day for 5 days. How many signs?", blocks(5, 3, "signs", "day")],
  ],
};
