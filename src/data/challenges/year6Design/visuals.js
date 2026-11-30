// Figures for the Year 6 Design and Technology bank, drawn by Year5DesignVisual. A figure draws what a
// question describes and never prints its answer; every number drawn comes from the question itself.
const pic = (kind, extra = {}) => ({ type: "picture", kind, ...extra });
const blocks = (count, each, unit, item, plural) => ({ type: "blocks", count, each, unit, item, ...(plural ? { plural } : {}) });
const picto = (unit, ...rows) => ({ type: "pictogram", unit, rows: rows.map(([label, count]) => ({ label, count })) });
const circuit = (extra) => ({ type: "circuit", ...extra });
const gears = (a, b) => ({ type: "gears", teeth: [a, b] });

export const YEAR6_DESIGN_TOPIC_VISUALS = {
  "writing-a-design-brief": pic("laptopBag", { caption: "Imagine a client asks you to design something like this." }),
  "exploded-and-cross-section-diagrams": pic("exploded", { caption: "Designers draw products in special ways." }),
  "analysing-existing-products": pic("lunchbox", { caption: "Look closely at a product that already exists." }),
  "design-milestones": { type: "flow", steps: [["A good", "idea"], ["Made into", "a product"], ["Used by", "many people"], ["Changes the", "world"]], caption: "Some designs change how we live." },
  "tools-for-accurate-making": pic("clamp", { caption: "Makers choose tools carefully." }),
  "textiles-and-pattern-pieces": pic("fabricPattern", { caption: "Fabric is cut from paper shapes." }),
  "frame-and-shell-structures": pic("braceFrame", { caption: "Structures can be built in different ways." }),
  "gears-and-speed": gears(14, 28),
  "cranks-and-automata": { type: "flow", steps: [["Something", "turns"], ["A part", "moves"], ["A toy", "comes alive"]], caption: "Mechanisms pass movement along." },
  "switches-and-circuit-control": circuit({ parts: ["bulb"], caption: "A circuit is one loop of wire." }),
  "programming-a-product": { type: "control", kind: "system", caption: "Programs make products respond." },
  "planning-a-balanced-meal": { type: "clipboard", title: "My meal plan", items: ["Breakfast", "Lunch", "Dinner", "Snacks"], caption: "Plan meals for the whole day." },
  "cooking-techniques": pic("hotPan", { caption: "Cooks use heat in different ways." }),
  "from-farm-to-fork": { type: "flow", steps: [["Farm"], ["Factory", "or mill"], ["Shop"], ["Your", "table"]], caption: "Food travels before it reaches us." },
};

export const YEAR6_DESIGN_QUESTION_VISUALS = {
  "writing-a-design-brief": [
    ["Mia surveys 4 groups of 6 children. How many children is that?", blocks(4, 6, "children", "group")],
    ["Leo's product costs 3 pounds to make. He makes 6. How many pounds is that?", blocks(6, 3, "pounds", "product")],
  ],
  "exploded-and-cross-section-diagrams": [
    ["A sandwich has 4 layers. Jo draws 3 sandwiches in cross-section. How many layers is that?", blocks(3, 4, "layers", "sandwich")],
  ],
  "analysing-existing-products": [
    ["Mia tests 4 bags, each 3 times. How many tests is that?", blocks(4, 3, "tests", "bag")],
    ["Jo scores a product 4, 5 and 3 out of 5. What is the total score?", picto("point", ["criterion 1", 4], ["criterion 2", 5], ["criterion 3", 3])],
  ],
  "tools-for-accurate-making": [
    ["Jo needs 4 pieces of wood, each 15 cm long. How many centimetres of wood does she need?", blocks(4, 15, "cm", "piece")],
    ["Zara measures 3 sides, each 12 cm. How many centimetres is that altogether?", blocks(3, 12, "cm", "side")],
  ],
  "textiles-and-pattern-pieces": [
    ["A bag pattern has 2 pieces. Mia makes 5 bags. How many fabric pieces is that?", blocks(5, 2, "pieces", "bag")],
  ],
  "frame-and-shell-structures": [
    ["A truss has 6 triangles. Jo builds 3 trusses. How many triangles is that?", blocks(3, 6, "triangles", "truss", "trusses")],
    ["A tower has 4 levels, each with 2 crossing braces. How many braces is that?", blocks(4, 2, "braces", "level")],
  ],
  "gears-and-speed": [
    ["A 40-tooth driver turns a 10-tooth gear. How many turns does the small gear make for each turn of the driver?", gears(40, 10)],
    ["A 30-tooth driver turns a 10-tooth gear. How many turns does the small gear make for each turn of the driver?", gears(30, 10)],
    ["A 10-tooth driver turns a 20-tooth gear. How many turns of the driver make the large gear turn once?", gears(10, 20)],
    ["Mia's driver has 16 teeth and her driven gear has 8. Which turns faster?", gears(16, 8)],
  ],
  "cranks-and-automata": [
    ["Each turn of the handle lifts a bird once. Mia turns it 12 times. How many lifts is that?", blocks(12, 1, "lifts", "turn")],
  ],
  "switches-and-circuit-control": [
    ["Ben's bulb does not light and the wire has a gap. What should he do?", circuit({ parts: ["bulb"], gap: true })],
    ["Zara's two bulbs in series are dim. How can she make them brighter?", circuit({ parts: ["bulb", "bulb"] })],
    ["Each of 4 circuits uses 2 bulbs. How many bulbs is that?", blocks(4, 2, "bulbs", "circuit")],
  ],
  "programming-a-product": [
    ["Mia's program says 'if the button is pressed, play a sound'. What is the input?", { type: "control", kind: "if", cond: ["button", "pressed?"], yes: ["play a", "sound"] }],
    ["A program beeps 5 times, then repeats that 3 times. How many beeps is that?", blocks(3, 5, "beeps", "repeat")],
  ],
  "planning-a-balanced-meal": [
    ["Leo eats 2 portions of fruit and 4 of vegetables in a day. How many portions is that?", picto("portion", ["fruit", 2], ["vegetables", 4])],
  ],
  "cooking-techniques": [
    ["Ravi washes his hands for 20 seconds, 3 times. How many seconds is that?", blocks(3, 20, "seconds", "wash", "washes")],
  ],
  "from-farm-to-fork": [
    ["A field has 8 rows with 10 carrots in each. How many carrots is that?", blocks(8, 10, "carrots", "row")],
    ["A farm sells 5 bags with 30 apples in each. How many apples is that?", blocks(5, 30, "apples", "bag")],
  ],
};
