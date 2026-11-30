// Year 6 Design and Technology knowledge checks. Knowledge and application questions only, not a making assessment.
import { defineAssessmentBank } from "../../curriculumJourneyAuthoring.js";

export default defineAssessmentBank({ year: 6, subject: "design", quests: {
  "designing-and-evaluating": {
    "writing-a-design-brief": { objective: "Knows what a brief, a user, criteria and a constraint are (knowledge check, not a design assessment).", items: [
      { q: "What are design criteria?", a: "A list of things the product must do or have", d: ["The tools you will use", "The price of the finished product"], practice: 1, why: "Criteria are what you check the product against." },
      { q: "Sort these into a clear criterion and a vague one.", sort: { bins: ["Clear", "Vague"], cards: [["Must hold 2 litres", "Clear"], ["Must cost under 8 pounds", "Clear"], ["Must be good", "Vague"], ["Must be nice", "Vague"]] }, practice: 2, why: "A clear criterion can be tested." },
      { q: "Jo's budget is 20 pounds and he spends 12 pounds. How many pounds are left?", n: 8, practice: 4, why: "20 - 12 = 8 pounds." },
      { q: "Sort these into jobs done before designing and jobs done after making.", sort: { bins: ["Before designing", "After making"], cards: [["Write the brief", "Before designing"], ["Research the users", "Before designing"], ["Test the prototype", "After making"], ["Evaluate the product", "After making"]] }, practice: 3, why: "Plan and research come first; testing and evaluating come last." },
    ] },
    "exploded-and-cross-section-diagrams": { objective: "Knows exploded diagrams, cross-sections, scale and CAD (knowledge check).", items: [
      { q: "Which diagram shows the layers inside a sandwich?", a: "A cross-section", d: ["An exploded diagram", "A bar chart"], practice: 1, why: "A cross-section shows the inside as if cut through." },
      { q: "A real table is 100 cm long. At scale 1:10, how many centimetres long is the drawing?", n: 10, practice: 4, why: "100 divided by 10 = 10 cm." },
      { q: "Sort these into exploded diagram and cross-section.", sort: { bins: ["Exploded diagram", "Cross-section"], cards: [["Flat-pack instructions", "Exploded diagram"], ["Parts pulled apart", "Exploded diagram"], ["Layers of a cake", "Cross-section"], ["Inside of a flask", "Cross-section"]] }, practice: 2, why: "Exploded shows parts apart; a cross-section shows the inside." },
    ] },
    "analysing-existing-products": { objective: "Knows how to analyse and evaluate a product fairly (knowledge check).", items: [
      { q: "What is a fair test?", a: "Testing each product in the same way", d: ["Testing each product differently", "Testing only one product"], practice: 1, why: "A fair test changes only one thing." },
      { q: "Sort these into strengths and weaknesses.", sort: { bins: ["Strength", "Weakness"], cards: [["Light to carry", "Strength"], ["Lasts for years", "Strength"], ["Leaks when full", "Weakness"], ["Handle snaps off", "Weakness"]] }, practice: 2, why: "A strength works well; a weakness could be better." },
      { q: "Mia tests 4 bags, each 3 times. How many tests is that?", n: 12, practice: 4, why: "4 x 3 = 12 tests." },
    ] },
    "design-milestones": { objective: "Knows key people and events that shaped design (knowledge check).", items: [
      { q: "Who patented the telephone in 1876?", a: "Alexander Graham Bell", d: ["Tim Berners-Lee", "James Dyson"], practice: 1, why: "Bell patented the telephone in 1876." },
      { q: "Order these events, earliest first.", order: ["Stephenson's Rocket", "Bell's telephone", "The Wright brothers' flight", "The World Wide Web"], practice: 3, why: "They are from 1829, 1876, 1903 and 1989." },
      { q: "Bell patented the telephone in 1876. How many years is that before 1900?", n: 24, practice: 4, why: "1900 - 1876 = 24 years." },
    ] },
  },
  "making": {
    "tools-for-accurate-making": { objective: "Knows tools, measuring units and safe habits (knowledge check, not a making assessment).", items: [
      { q: "What does a try square check?", a: "Right angles", d: ["Weight", "Temperature"], practice: 1, why: "A try square checks that a corner is 90 degrees." },
      { q: "There are 10 mm in 1 cm. How many millimetres are in 4 cm?", n: 40, practice: 4, why: "4 x 10 = 40 mm." },
      { q: "Order the sandpapers from the roughest to the smoothest.", order: ["40 grit", "80 grit", "120 grit", "240 grit"], practice: 3, why: "A higher grit number is a finer, smoother paper." },
      { q: "Sort these into safe and unsafe.", sort: { bins: ["Safe", "Unsafe"], cards: [["Clamp the wood", "Safe"], ["Wear goggles", "Safe"], ["Rush the cut", "Unsafe"], ["Cut towards your hand", "Unsafe"]] }, practice: 2, why: "Safe habits keep your hands and eyes protected." },
    ] },
    "textiles-and-pattern-pieces": { objective: "Knows pattern pieces, seam allowance, stitches and fibres (knowledge check).", items: [
      { q: "What is a seam allowance?", a: "Extra fabric round the edge for stitching", d: ["A stitch that goes backwards", "The price of the fabric"], practice: 1, why: "It leaves room to sew the pieces together." },
      { q: "Sort these into natural and synthetic fibres.", sort: { bins: ["Natural", "Synthetic"], cards: [["Cotton", "Natural"], ["Wool", "Natural"], ["Polyester", "Synthetic"], ["Nylon", "Synthetic"]] }, practice: 2, why: "Cotton and wool come from plants and animals; polyester and nylon are made by people." },
      { q: "A 10 cm square needs a 1 cm seam allowance on every side. How many centimetres wide must the fabric be?", n: 12, practice: 4, why: "10 + 1 + 1 = 12 cm." },
    ] },
  },
  "technical-knowledge": {
    "frame-and-shell-structures": { objective: "Knows frames, shells, triangulation and loads (knowledge check).", items: [
      { q: "What does triangulation do to a frame?", a: "Makes it rigid", d: ["Makes it fold flat", "Makes it see-through"], practice: 1, why: "Triangles keep their shape when pushed." },
      { q: "Sort these into frame and shell structures.", sort: { bins: ["Frame", "Shell"], cards: [["Pylon", "Frame"], ["Scaffolding", "Frame"], ["Eggshell", "Shell"], ["Crash helmet", "Shell"]] }, practice: 2, why: "A frame is a skeleton; a shell gets its strength from its skin." },
      { q: "A truss has 6 triangles. Jo builds 3 trusses. How many triangles is that?", n: 18, practice: 4, why: "3 x 6 = 18 triangles." },
    ] },
    "gears-and-speed": { objective: "Works out gear turns from teeth with whole numbers (knowledge check).", items: [
      { q: "A 40-tooth driver turns a 10-tooth gear. How many turns does the small gear make for each turn of the driver?", n: 4, practice: 4, why: "40 divided by 10 = 4 turns." },
      { q: "A driver turns a smaller driven gear. How does the driven gear turn?", a: "Faster", d: ["Slower", "At the same speed"], practice: 1, why: "Fewer teeth means more turns." },
      { q: "Sort these into faster and slower driven gears.", sort: { bins: ["Driven gear faster", "Driven gear slower"], cards: [["Driver 40 teeth, driven 20", "Driven gear faster"], ["Driver 30 teeth, driven 10", "Driven gear faster"], ["Driver 10 teeth, driven 40", "Driven gear slower"], ["Driver 12 teeth, driven 24", "Driven gear slower"]] }, practice: 3, why: "A driven gear with fewer teeth than its driver turns faster." },
    ] },
    "cranks-and-automata": { objective: "Knows cranks, cams, followers and types of motion (knowledge check).", items: [
      { q: "What does a cam and follower change?", a: "Turning into up-and-down motion", d: ["Up-and-down motion into sound", "Speed into colour"], practice: 1, why: "The turning cam pushes the follower up and down." },
      { q: "Order how the movement travels in an automaton.", order: ["Turn the crank", "The camshaft turns", "The cam pushes the follower", "The figure moves up"], practice: 3, why: "The movement passes from the handle to the figure." },
      { q: "A camshaft has 3 cams. Each lifts a figure once per turn. The handle turns 4 times. How many lifts is that?", n: 12, practice: 4, why: "3 x 4 = 12 lifts." },
    ] },
    "switches-and-circuit-control": { objective: "Knows switches and series circuits with low-voltage cells (knowledge check).", items: [
      { q: "A switch is open. What happens to the bulb?", a: "It goes off because of a gap", d: ["It gets brighter", "It stays on"], practice: 1, why: "An open switch breaks the loop." },
      { q: "Sort these into switches that stay on and switches that work only while pressed.", sort: { bins: ["Stays on", "Only while pressed"], cards: [["Toggle switch", "Stays on"], ["Wall light switch", "Stays on"], ["Push switch", "Only while pressed"], ["Doorbell button", "Only while pressed"]] }, practice: 2, why: "A toggle stays; a push switch springs back." },
      { q: "A circuit has 1 cell, 1 switch, 2 bulbs and 1 motor. How many parts is that?", n: 5, practice: 4, why: "1 + 1 + 2 + 1 = 5 parts." },
    ] },
    "programming-a-product": { objective: "Knows inputs, outputs and if/then decisions (knowledge check, not a coding assessment).", items: [
      { q: "A night light turns on when the sensor reads dark. What is the output?", a: "The lamp", d: ["The light level", "The darkness"], practice: 1, why: "The output is what the product does." },
      { q: "Sort these into inputs and outputs.", sort: { bins: ["Input", "Output"], cards: [["Light sensor", "Input"], ["Push button", "Input"], ["Buzzer", "Output"], ["Motor", "Output"]] }, practice: 2, why: "Inputs send readings in; outputs act." },
      { q: "A program beeps 5 times, then repeats that 3 times. How many beeps is that?", n: 15, practice: 4, why: "5 x 3 = 15 beeps." },
      { q: "Order how a night light works.", order: ["The sensor reads the light", "The program checks if it is dark", "If dark, the lamp switches on", "The program keeps checking"], practice: 3, why: "Read, decide, act, repeat." },
    ] },
  },
  "cooking-and-nutrition": {
    "planning-a-balanced-meal": { objective: "Knows the Eatwell Guide groups (knowledge check, not a cooking assessment).", items: [
      { q: "Which group does cheese belong to?", a: "Dairy and alternatives", d: ["Starchy foods", "Fruit and vegetables"], practice: 1, why: "Milk, cheese and yoghurt are dairy foods." },
      { q: "Sort these foods into groups.", sort: { bins: ["Fruit and vegetables", "Starchy foods"], cards: [["Carrots", "Fruit and vegetables"], ["Apple", "Fruit and vegetables"], ["Rice", "Starchy foods"], ["Bread", "Starchy foods"]] }, practice: 2, why: "Carrots and apples are fruit and vegetables; rice and bread are starchy." },
      { q: "Mia has had 3 portions of fruit and vegetables. The aim is 5. How many more does she need?", n: 2, practice: 4, why: "5 - 3 = 2 portions." },
    ] },
    "cooking-techniques": { objective: "Knows cooking methods and safe, hygienic habits (knowledge check).", items: [
      { q: "What is simmering?", a: "Cooking gently in liquid with small bubbles", d: ["Cooking with big rolling bubbles", "Cooking in a hot oven"], practice: 1, why: "Boiling has big bubbles; simmering is gentler." },
      { q: "Order the steps for cooking pasta.", order: ["Boil the water", "Add the pasta", "Cook until soft", "Drain it"], practice: 3, why: "Heat the water first, then cook, then drain." },
      { q: "Pasta for 4 people is 300 g. How many grams for 8 people?", n: 600, practice: 4, why: "8 people is double 4, so 300 x 2 = 600 g." },
    ] },
    "from-farm-to-fork": { objective: "Knows how food is grown, reared, caught and processed (knowledge check).", items: [
      { q: "What is wheat ground into?", a: "Flour", d: ["Milk", "Sugar"], practice: 1, why: "Flour is made by milling wheat." },
      { q: "Order how wheat becomes bread.", order: ["Wheat is grown", "Wheat is milled into flour", "Flour is baked into bread", "Bread is sold in shops"], practice: 3, why: "Grow, mill, bake, sell." },
      { q: "A farm sells 5 bags with 30 apples in each. How many apples is that?", n: 150, practice: 4, why: "5 x 30 = 150 apples." },
    ] },
  },
} });
