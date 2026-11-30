// Year 6 Art and design knowledge checks. These do not assess drawing, painting or making.
import { defineAssessmentBank } from "../../curriculumJourneyAuthoring.js";

export default defineAssessmentBank({ year: 6, subject: "art", quests: {
  "developing-ideas": {
    "developing-an-idea-in-a-sketchbook": { objective: "Knows how an idea develops in a sketchbook (knowledge check, not a drawing assessment).", items: [
      { q: "Which step comes last when an idea develops?", a: "Making the final piece", d: ["Exploring the idea", "Experimenting with materials"], practice: 1, why: "You explore, experiment and refine first, then make the final piece." },
      { q: "Sort these into early and late stages of an idea.", sort: { bins: ["Early", "Late"], cards: [["Exploring", "Early"], ["Experimenting", "Early"], ["Refining", "Late"], ["Making the final piece", "Late"]] }, practice: 3, why: "Ideas are explored and tried out early, then refined and made into a final piece." },
      { q: "Mia draws 4 thumbnail sketches on each of 3 pages. How many thumbnails is that?", n: 12, practice: 4, why: "3 pages times 4 thumbnails is 12." },
    ] },
    "annotating-and-reviewing-work": { objective: "Knows how to annotate and review work (knowledge check).", items: [
      { q: "What does annotate mean?", a: "Write notes beside your work", d: ["Rub out your work", "Colour in the background"], practice: 1, why: "Annotating means adding notes that explain your thinking." },
      { q: "Sort these comments.", sort: { bins: ["What went well", "Even better if"], cards: [["The shading is smooth", "What went well"], ["The shapes are clear", "What went well"], ["Add a darker shadow", "Even better if"], ["Make the edges sharper", "Even better if"]] }, practice: 2, why: "Strengths are what went well. Ideas to improve are even better if." },
      { q: "Which comment is the most useful?", a: "The red draws the eye, so keep it bright", d: ["It is nice", "I do not know"], practice: 4, why: "A useful comment is specific and gives a reason." },
    ] },
    "composition-and-focal-point": { objective: "Knows the layers of a picture and how a focal point works (knowledge check).", items: [
      { q: "Which layer of a picture is nearest the viewer?", a: "Foreground", d: ["Background", "Middle ground"], practice: 1, why: "The foreground is the part closest to you." },
      { q: "Sort these by where they usually sit in a landscape.", sort: { bins: ["Foreground", "Background"], cards: [["Big flowers up close", "Foreground"], ["A fence nearby", "Foreground"], ["Faraway hills", "Background"], ["A tiny distant tree", "Background"]] }, practice: 2, why: "Near things look big and detailed. Far things look small and pale." },
      { q: "Zoe's picture is split with a 3 by 3 grid. How many squares are there?", n: 9, practice: 4, why: "3 rows of 3 squares make 9." },
    ] },
    "light-shadow-and-form": { objective: "Knows light, shadow and tone words (knowledge check).", items: [
      { q: "The light comes from the left. Where is the shadow on a ball?", a: "On the right side", d: ["On the left side", "Nowhere"], practice: 1, why: "The shadow is on the side away from the light." },
      { q: "Order these from the lightest to the darkest part of a ball.", order: ["Highlight", "Mid-tone", "Shadow"], practice: 3, why: "A lit ball goes from highlight to mid-tone to shadow." },
      { q: "Which makes the darkest tone?", a: "Cross-hatching with close lines", d: ["One pale line", "Leaving the paper blank"], practice: 4, why: "More layers and closer lines make darker tone." },
    ] },
  },
  "materials-and-techniques": {
    "charcoal-pastel-and-ink": { objective: "Knows how charcoal, pastel and ink behave (knowledge check).", items: [
      { q: "What do artists spray on charcoal to stop it smudging?", a: "Fixative", d: ["Water", "Glue"], practice: 1, why: "Fixative protects charcoal and pastel work." },
      { q: "Sort these materials.", sort: { bins: ["Dry", "Wet"], cards: [["Charcoal", "Dry"], ["Soft pastel", "Dry"], ["Ink", "Wet"], ["Ink wash", "Wet"]] }, practice: 2, why: "Charcoal and pastel are dry. Ink is a liquid." },
      { q: "A box has 8 pastels in each row and 3 rows. How many pastels are there?", n: 24, practice: 4, why: "3 rows of 8 is 24." },
    ] },
    "watercolour-and-acrylic": { objective: "Knows how watercolour and acrylic differ (knowledge check).", items: [
      { q: "Which paint is transparent?", a: "Watercolour", d: ["Thick acrylic", "Poster paint"], practice: 1, why: "Watercolour is thin, so the paper shows through." },
      { q: "Sort these into watercolour and acrylic.", sort: { bins: ["Watercolour", "Acrylic"], cards: [["Paper shows through", "Watercolour"], ["A thin wash", "Watercolour"], ["Thick and covering", "Acrylic"], ["Dries quickly", "Acrylic"]] }, practice: 3, why: "Watercolour is thin and see-through. Acrylic is thick and quick drying." },
      { q: "Leo paints 3 layers of acrylic on each of 4 canvases. How many layers is that?", n: 12, practice: 4, why: "4 canvases times 3 layers is 12." },
    ] },
    "collage-and-mixed-media": { objective: "Knows what collage and mixed media are (knowledge check).", items: [
      { q: "Who made famous paper cut-outs and said he was painting with scissors?", a: "Henri Matisse", d: ["Claude Monet", "Rembrandt"], practice: 1, why: "Matisse made colourful paper cut-outs." },
      { q: "Sort these collage jobs.", sort: { bins: ["Before gluing", "Gluing"], cards: [["Plan the layout", "Before gluing"], ["Cut or tear pieces", "Before gluing"], ["Spread the glue", "Gluing"], ["Press pieces down", "Gluing"]] }, practice: 3, why: "Plan and cut first, then glue pieces down." },
      { q: "Ben wants a soft, rough edge for a cloud. What should he do?", a: "Tear the paper", d: ["Cut it with scissors", "Use a ruler"], practice: 4, why: "A torn edge looks soft and rough." },
    ] },
    "sculpture-methods": { objective: "Knows four sculpture methods and how to join clay (knowledge check).", items: [
      { q: "Which method cuts material away?", a: "Carving", d: ["Modelling", "Casting"], practice: 1, why: "Carving is subtractive: it takes material away." },
      { q: "Sort these into taking away and adding.", sort: { bins: ["Takes away", "Adds"], cards: [["Carving stone", "Takes away"], ["Whittling wood", "Takes away"], ["Modelling clay", "Adds"], ["Building a coil pot", "Adds"]] }, practice: 2, why: "Carving removes material. Modelling builds it up." },
      { q: "What should you do before joining two clay pieces?", a: "Score the surfaces and add slip", d: ["Paint them", "Leave them dry"], practice: 4, why: "Scoring and slip help clay stick." },
    ] },
    "printing-in-layers": { objective: "Knows how relief and layered printing work (knowledge check).", items: [
      { q: "A letter F is carved on a block. How will the print look?", a: "Backwards, like a mirror image", d: ["The same as the block", "Upside down only"], practice: 1, why: "A print is a mirror image of the block." },
      { q: "What does registration mean in printing?", a: "Lining up layers so they print in the right place", d: ["Signing the print", "Drying the ink"], practice: 2, why: "Registration keeps each layer in the right place." },
      { q: "Mia prints 6 copies of 3 designs. How many prints is that?", n: 18, practice: 4, why: "3 designs times 6 copies is 18." },
    ] },
  },
  "art-through-history": {
    "art-movements": { objective: "Knows six art movements and well-known artists (knowledge check).", items: [
      { q: "Which movement is Salvador Dali linked with?", a: "Surrealism", d: ["Impressionism", "Pop Art"], practice: 1, why: "Dali painted dreamlike scenes such as melting clocks." },
      { q: "Order these movements, earliest first.", order: ["Renaissance", "Impressionism", "Cubism", "Pop Art"], practice: 3, why: "The Renaissance came first and Pop Art last." },
      { q: "Monet painted Impression, Sunrise in 1872. How many years before 1900 was that?", n: 28, practice: 4, why: "1900 minus 1872 is 28." },
    ] },
    "art-from-around-the-world": { objective: "Knows art from several cultures (knowledge check).", items: [
      { q: "Which country is kente cloth from?", a: "Ghana", d: ["Japan", "Mexico"], practice: 1, why: "Kente cloth is woven in strips in Ghana." },
      { q: "Sort these by country.", sort: { bins: ["Japan", "Mexico"], cards: [["The Great Wave", "Japan"], ["Hokusai", "Japan"], ["Frida Kahlo", "Mexico"], ["Diego Rivera's murals", "Mexico"]] }, practice: 2, why: "Hokusai was Japanese. Kahlo and Rivera were Mexican." },
      { q: "Mia paints 8 dots in each of 6 rows. How many dots is that?", n: 48, practice: 4, why: "6 rows of 8 is 48." },
    ] },
    "modern-and-contemporary-artists": { objective: "Knows modern artists and their work (knowledge check).", items: [
      { q: "Which artist is known for land art made from leaves and stones?", a: "Andy Goldsworthy", d: ["L. S. Lowry", "Bridget Riley"], practice: 1, why: "Goldsworthy makes art outdoors from natural materials." },
      { q: "Sort these by artist.", sort: { bins: ["Lowry", "Hockney"], cards: [["Matchstick figures", "Lowry"], ["Factories and chimneys", "Lowry"], ["A Bigger Splash", "Hockney"], ["Swimming pools", "Hockney"]] }, practice: 3, why: "Lowry painted northern towns. Hockney painted pools." },
      { q: "Kusama paints 9 dots in each of 5 rows. How many dots is that?", n: 45, practice: 4, why: "5 rows of 9 is 45." },
    ] },
    "great-designers": { objective: "Knows great designers and what they made (knowledge check).", items: [
      { q: "Who drew the London Underground diagram map in the early 1930s?", a: "Harry Beck", d: ["William Morris", "Margaret Calvert"], practice: 1, why: "Harry Beck drew the clear diagram map." },
      { q: "Sort these by designer.", sort: { bins: ["William Morris", "Margaret Calvert"], cards: [["Strawberry Thief", "William Morris"], ["Wallpaper with leaves", "William Morris"], ["Road signs", "Margaret Calvert"], ["The Transport typeface", "Margaret Calvert"]] }, practice: 2, why: "Morris designed patterns. Calvert helped design road signs." },
      { q: "Morris's wallpaper repeats every 50 cm. How many repeats fit on a 200 cm wall?", n: 4, practice: 4, why: "200 divided by 50 is 4." },
    ] },
    "architectural-styles": { objective: "Knows building styles and architects (knowledge check).", items: [
      { q: "Who designed St Paul's Cathedral in London?", a: "Christopher Wren", d: ["Antoni Gaudi", "Zaha Hadid"], practice: 1, why: "Wren designed St Paul's after the Great Fire." },
      { q: "Sort these by style.", sort: { bins: ["Gothic", "Georgian"], cards: [["Pointed arches", "Gothic"], ["Flying buttresses", "Gothic"], ["Neat symmetry", "Georgian"], ["Sash windows", "Georgian"]] }, practice: 3, why: "Gothic buildings have pointed arches. Georgian houses are symmetrical." },
      { q: "Which Greek column has scrolls at the top?", a: "Ionic", d: ["Doric", "Corinthian"], practice: 4, why: "Ionic columns have scroll shapes. Doric is plain and Corinthian has leaves." },
    ] },
  },
} });
