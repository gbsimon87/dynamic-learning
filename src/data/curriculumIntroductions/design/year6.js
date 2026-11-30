// Year 6 Design and Technology purpose screens. Designing, making and cooking happen away from the screen.
import { defineIntroductions } from "../../../../shared/curriculumJourneyAuthoring.js";
const table = (caption, headings, rows, alt) => ({ renderer: "table", data: { caption, headings, rows }, alt });
const pics = (title, items, alt) => ({ renderer: "pictures", data: { title, items }, alt });
const steps = (title, list, alt) => ({ renderer: "lesson", data: { type: "steps", title, steps: list }, alt });
const I = (title, learn, use, ex, model) => ({ title, learn, use, ex, model });

export default defineIntroductions({ year: 6, subject: "design",
  subjectIntro: I("Welcome to Year 6 Design and Technology", ["Plan and judge designs for real users.", "Learn how structures, gears, circuits, programs and food work."],
    "Designers solve problems for real people. Knowing how to write a brief, draw clearly, choose tools and understand mechanisms helps you make things that work. Designing, making and cooking happen away from the screen.",
    "A good brief names who the product is for.",
    pics("Design and technology", [{ icon: "📋", label: "Design" }, { icon: "🔧", label: "Make" }, { icon: "⚙️", label: "Mechanisms" }, { icon: "🍳", label: "Cook" }], "Four pictures with labels: a clipboard for design, a spanner for make, a gear for mechanisms and a pan for cook.")),
  quests: {
    "designing-and-evaluating": {
      intro: I("Designing and evaluating", ["Write a brief and design criteria.", "Draw exploded diagrams, analyse products and learn about design milestones."],
        "Designers start with a user and a problem. They draw clear diagrams, test existing products and learn from the people who changed our world.",
        "A cross-section shows the inside of a product.",
        steps("The design cycle", ["Write a brief.", "Research and set criteria.", "Design and make.", "Evaluate."], "Four steps of the design cycle: write a brief, research and set criteria, design and make, then evaluate.")),
      topics: {
        "writing-a-design-brief": I("Writing a design brief", ["Say who the product is for and what it must do.", "Write clear design criteria."],
          "A brief keeps a project on track. Clear criteria let you check whether a product works.", "A bag for a five-year-old must be light.",
          table("Brief and criteria", ["Part", "Example"], [["User", "A Year 1 child"], ["Criterion", "Must hold 2 litres"], ["Constraint", "Only 10 pounds to spend"]], "A table with a user, a criterion and a constraint as examples.")),
        "exploded-and-cross-section-diagrams": I("Exploded and cross-section diagrams", ["See how designers draw parts apart and products cut through.", "Use labels, scale and CAD."],
          "Clear drawings let other people understand and build your idea.", "An exploded diagram shows how flat-pack furniture goes together.",
          pics("Ways to draw", [{ icon: "🧩", label: "Parts apart" }, { icon: "🔪", label: "Cut through" }, { icon: "💻", label: "CAD" }], "Three pictures with labels: puzzle pieces for parts apart, a knife for cut through and a laptop for CAD.")),
        "analysing-existing-products": I("Analysing existing products", ["Look at what a product does and how it looks.", "Test fairly and say how to improve."],
          "Studying real products shows what works. Fair tests and user views make your judgements trustworthy.", "Test each lunch box in the same way.",
          steps("Analyse a product", ["Look closely.", "Test fairly.", "Ask users.", "Suggest improvements."], "Four steps to analyse a product: look closely, test fairly, ask users and suggest improvements.")),
        "design-milestones": I("Design milestones", ["Meet people and events that changed design.", "Place them in order of date."],
          "Great designs often start as a solution to a problem. Knowing about them helps you see how ideas build on each other.", "Bell patented the telephone in 1876.",
          table("Milestones", ["Year", "Event"], [["1876", "Telephone patented by Bell"], ["1903", "First powered flight by the Wright brothers"], ["1989", "World Wide Web proposed by Berners-Lee"]], "A table of years and events: the telephone in 1876, powered flight in 1903 and the World Wide Web in 1989.")),
      },
    },
    "making": {
      intro: I("Making", ["Choose and use tools accurately.", "Learn about fabric, pattern pieces and stitches."],
        "Careful making begins with careful measuring and the right tool. Safe habits protect you and your work.",
        "Measure twice and cut once.",
        pics("Making", [{ icon: "📏", label: "Measure" }, { icon: "🪚", label: "Cut" }, { icon: "🧵", label: "Sew" }], "Three pictures with labels: a ruler for measure, a saw for cut and thread for sew.")),
      topics: {
        "tools-for-accurate-making": I("Tools for accurate making", ["Pick the right tool for each job.", "Use safe habits."],
          "The right tool and a steady hold make work accurate and safe.", "A bench hook holds wood steady for sawing.",
          table("Tools", ["Tool", "Job"], [["Try square", "Checks right angles"], ["Hacksaw", "Cuts metal"], ["Coping saw", "Cuts curves"]], "A table of tools and jobs: a try square checks right angles, a hacksaw cuts metal and a coping saw cuts curves.")),
        "textiles-and-pattern-pieces": I("Textiles and pattern pieces", ["Learn what a pattern piece and seam allowance are.", "Compare stitches and fabrics."],
          "Cutting fabric from a pattern makes every piece fit. The right fabric and stitch make a product last.", "Back stitch is stronger than running stitch.",
          steps("Make with fabric", ["Draw the pattern piece.", "Pin and cut.", "Sew the seam.", "Check and finish."], "Four steps to make with fabric: draw the pattern piece, pin and cut, sew the seam, then check and finish.")),
      },
    },
    "technical-knowledge": {
      intro: I("Technical knowledge", ["Understand strong structures, gears and cams.", "Learn about circuits and programs."],
        "Structures, mechanisms and electronics are all around us. Knowing how they work helps you design products that move, light up and respond.",
        "A smaller driven gear turns faster.",
        pics("Technical ideas", [{ icon: "🌉", label: "Structures" }, { icon: "⚙️", label: "Gears" }, { icon: "🔌", label: "Circuits" }, { icon: "💡", label: "Programs" }], "Four pictures with labels: a bridge for structures, a gear for gears, a plug for circuits and a bulb for programs.")),
      topics: {
        "frame-and-shell-structures": I("Frame and shell structures", ["Tell frames from shells.", "Learn how to stiffen and reinforce."],
          "Bridges, bikes and eggs are all strong in different ways. Knowing how helps you build structures that do not fail.", "Triangles keep a frame from folding.",
          pics("Structures", [{ icon: "🌉", label: "Bridge" }, { icon: "🥚", label: "Egg" }, { icon: "🚲", label: "Bicycle" }], "Three pictures with labels: a bridge, an egg and a bicycle.")),
        "gears-and-speed": I("Gears and speed", ["Learn driver and driven gears.", "Work out how many turns a gear makes."],
          "Gears change speed and direction. They are in clocks, bikes and food mixers.", "A 40-tooth driver turns a 10-tooth gear 4 times.",
          table("Gears", ["Driven gear", "Speed"], [["Smaller than driver", "Faster"], ["Bigger than driver", "Slower"]], "A table: a driven gear smaller than the driver is faster and one bigger than the driver is slower.")),
        "cranks-and-automata": I("Cranks and automata", ["Learn about cranks, cams and followers.", "See how cams change the movement."],
          "Automata are toys that move when you turn a handle. Cams turn the handle's circles into up-and-down movement.", "A snail cam lifts slowly and drops suddenly.",
          steps("How an automaton moves", ["Turn the crank.", "The camshaft turns.", "The cam pushes the follower.", "The figure moves."], "Four steps: turn the crank, the camshaft turns, the cam pushes the follower and the figure moves.")),
        "switches-and-circuit-control": I("Switches and circuit control", ["Learn how switches open and close a circuit.", "Compare push, toggle, reed and pressure switches."],
          "Switches let us control lights, buzzers and motors. We only use low-voltage cells in projects, never mains electricity.", "A pressure switch can ring when someone steps on a mat.",
          table("Switches", ["Switch", "Works when"], [["Push", "Pressed"], ["Reed", "A magnet is near"], ["Pressure", "Stepped on"]], "A table of switches: a push switch works when pressed, a reed switch when a magnet is near and a pressure switch when stepped on.")),
        "programming-a-product": I("Programming a product", ["Learn inputs, outputs and if/then decisions.", "Know why we test and debug."],
          "Programs let products respond to the world, like a night light that comes on in the dark.", "If the sensor reads dark, then switch on the lamp.",
          table("Parts of a program", ["Part", "Example"], [["Input", "Light sensor"], ["Decision", "If it is dark"], ["Output", "Lamp"]], "A table of parts of a program: the input is a light sensor, the decision is if it is dark and the output is a lamp.")),
      },
    },
    "cooking-and-nutrition": {
      intro: I("Cooking and nutrition", ["Plan a balanced meal.", "Learn cooking methods and where food comes from."],
        "Good cooks plan meals, use safe skills and know where food comes from. Cooking is done at home or school with an adult.",
        "A balanced meal has foods from several groups.",
        pics("Food", [{ icon: "🥗", label: "Plan" }, { icon: "🍳", label: "Cook" }, { icon: "🚜", label: "Farm" }], "Three pictures with labels: a salad for plan, a pan for cook and a tractor for farm.")),
      topics: {
        "planning-a-balanced-meal": I("Planning a balanced meal", ["Learn the five Eatwell Guide groups.", "Choose foods from several groups."],
          "A varied diet gives your body what it needs. All foods can fit, and some are best in smaller amounts.", "Pasta, chicken and broccoli cover three groups.",
          table("Food groups", ["Group", "Example"], [["Fruit and vegetables", "Carrots"], ["Starchy foods", "Rice"], ["Dairy and alternatives", "Cheese"]], "A table of food groups with examples: carrots, rice and cheese.")),
        "cooking-techniques": I("Cooking techniques", ["Tell boiling, simmering, baking and more apart.", "Use safe and hygienic habits."],
          "Different methods suit different foods. Safe knife grips and clean hands keep everyone well.", "Use the claw grip to protect your fingertips.",
          table("Methods", ["Method", "How"], [["Boil", "Big bubbles"], ["Simmer", "Gentle bubbles"], ["Roast", "Hot oven"]], "A table of methods: boil uses big bubbles, simmer uses gentle bubbles and roast uses a hot oven.")),
        "from-farm-to-fork": I("From farm to fork", ["Learn what grown, reared, caught and processed mean.", "Know why seasons matter."],
          "Food travels from farm or sea to your plate. Seasonal food travels fewer miles and tastes at its best.", "Wheat is milled into flour and baked into bread.",
          steps("From farm to fork", ["Grown or reared.", "Harvested or caught.", "Processed.", "Sold and cooked."], "Four steps from farm to fork: grown or reared, harvested or caught, processed, then sold and cooked.")),
      },
    },
  },
});
