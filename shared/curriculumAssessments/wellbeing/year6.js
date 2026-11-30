// Year 6 Relationships and Health knowledge checks. General, gentle questions only.
import { defineAssessmentBank } from "../../curriculumJourneyAuthoring.js";

export default defineAssessmentBank({ year: 6, subject: "wellbeing", quests: {
  "relationships-and-respect": {
    "listening-and-balancing-needs": { objective: "Knows how to listen well and reach a fair compromise (knowledge check).", items: [
      { q: "What is a compromise?", a: "Each person gives a little so both are happy", d: ["One person always gets their own way", "Nobody is allowed to choose anything"], practice: 1, why: "In a compromise, both people give a little and both get something." },
      { q: "Sort these into good listening and poor listening.", sort: { bins: ["Good listening", "Poor listening"], cards: [["Looking at the speaker", "Good listening"], ["Asking a question", "Good listening"], ["Interrupting", "Poor listening"], ["Checking a screen", "Poor listening"]] }, practice: 2, why: "Good listeners give their attention and show interest." },
      { q: "Two friends want different games. What is fair?", a: "Take turns choosing", d: ["The loudest friend chooses", "They both go home"], practice: 4, why: "Taking turns means both friends' wishes count." },
    ] },
    "being-assertive": { objective: "Tells assertive, passive and aggressive responses apart (knowledge check).", items: [
      { q: "Which reply is assertive?", a: "Please stop, I don't like that", d: ["Fine, whatever you want", "Stop it or you'll be sorry"], practice: 2, why: "Assertive replies are clear, calm and kind." },
      { q: "What does being passive mean?", a: "Keeping quiet about what you need", d: ["Shouting to get your way", "Speaking calmly and clearly"], practice: 1, why: "A passive person doesn't say what they need." },
      { q: "Put the parts of an 'I' statement in order.", order: ["I feel", "when", "I would like"], practice: 3, why: "An 'I' statement names the feeling, the reason and what you would like." },
    ] },
    "friendship-worries": { objective: "Knows signs of an unhappy friendship and where to get support (knowledge check).", items: [
      { q: "Which is a sign a friendship is making you unhappy?", a: "You are often left out or put down", d: ["You laugh together a lot", "You take turns choosing games"], practice: 1, why: "A good friendship usually makes you feel happy and safe." },
      { q: "Is it normal to feel lonely sometimes?", a: "Yes, most people do, and talking helps", d: ["No, it means something is very wrong", "Only adults ever feel lonely"], practice: 1, why: "Most people feel lonely sometimes. There is no shame in talking about it." },
      { q: "You told a trusted adult about a worry but nothing changed. What should you do?", a: "Tell them again or tell another trusted adult", d: ["Give up and tell nobody", "Sort it out by shouting"], practice: 4, why: "Keep asking until someone helps you." },
    ] },
    "bystanders-and-bullying": { objective: "Knows what bullying is and how a bystander can help (knowledge check).", items: [
      { q: "What makes behaviour bullying?", a: "It is hurtful, on purpose and repeated", d: ["It happens once by accident", "It is a game both people enjoy"], practice: 1, why: "Bullying is meant to hurt and keeps happening." },
      { q: "What should a bystander do?", a: "Not join in and tell a trusted adult", d: ["Laugh along", "Film it on a phone"], practice: 2, why: "Reporting helps keep everyone safe." },
      { q: "Put these in order for an unkind message.", order: ["Don't reply", "Take a screenshot", "Tell a trusted adult"], practice: 3, why: "Don't reply, save the evidence, then get help." },
    ] },
  },
  "mind-and-feelings": {
    "feelings-in-proportion": { objective: "Matches reactions to the size of a problem (knowledge check).", items: [
      { q: "Which reaction fits losing a board game?", a: "Feeling a bit disappointed", d: ["Throwing the board", "Refusing to speak all day"], practice: 2, why: "A small problem needs a small reaction." },
      { q: "Order these from mildest to strongest.", order: ["Calm", "Annoyed", "Angry", "Furious"], practice: 3, why: "These words describe anger getting stronger." },
      { q: "A worry has lasted for weeks. What should you do?", a: "Talk to a trusted adult", d: ["Keep it hidden", "Wait for it to vanish"], practice: 4, why: "Big or long-lasting feelings are easier to share with someone who can help." },
    ] },
    "moving-up-and-coping-with-change": { objective: "Knows ways to prepare for and cope with change (knowledge check).", items: [
      { q: "Is it normal to feel excited and nervous about secondary school?", a: "Yes, mixed feelings are normal", d: ["No, you can only feel one thing", "Only if something is wrong"], practice: 1, why: "Big changes often bring mixed feelings." },
      { q: "Which helps you get ready for a new school?", a: "Visiting it and asking questions", d: ["Refusing to think about it", "Guessing the route on day one"], practice: 2, why: "Finding out about the change helps you feel ready." },
      { q: "A bus leaves at 8:10 and takes 25 minutes. How many minutes after 8:00 does it arrive?", n: 35, practice: 4, why: "10 + 25 = 35 minutes after 8:00, so 8:35." },
    ] },
    "looking-after-your-mind": { objective: "Knows the five steps to wellbeing and that early support helps (knowledge check).", items: [
      { q: "Which is one of the five steps to wellbeing?", a: "Connect with other people", d: ["Stay indoors on your own", "Skip sleep"], practice: 1, why: "Connect, be active, keep learning, give and take notice help your mind." },
      { q: "Sort these into be active and keep learning.", sort: { bins: ["Be active", "Keep learning"], cards: [["Playing football", "Be active"], ["Swimming", "Be active"], ["Learning a new song", "Keep learning"], ["Reading about volcanoes", "Keep learning"]] }, practice: 2, why: "Moving your body is being active; trying new skills is learning." },
      { q: "Why is getting support early helpful?", a: "Problems are often easier to sort out", d: ["It makes problems bigger", "It wastes everyone's time"], practice: 1, why: "Early support can stop a problem growing." },
    ] },
  },
  "online-life": {
    "thinking-critically-online": { objective: "Tells facts, opinions and adverts apart and checks sources (knowledge check).", items: [
      { q: "Sort these into fact and opinion.", sort: { bins: ["Fact", "Opinion"], cards: [["A week has seven days", "Fact"], ["Paris is in France", "Fact"], ["Maths is the best lesson", "Opinion"], ["That song is awful", "Opinion"]] }, practice: 2, why: "A fact can be checked; an opinion is what someone thinks." },
      { q: "How can you check if something online is true?", a: "Compare it with other trusted sources", d: ["Count how many likes it has", "Believe the first thing you see"], practice: 1, why: "Trusted sources that agree make a claim more reliable." },
      { q: "Once a photo is shared, can you always delete every copy?", a: "No, copies may already have spread", d: ["Yes, one click deletes every copy", "Yes, it vanishes after a week"], practice: 4, why: "Others may have saved or shared it, so think before you post." },
    ] },
    "online-and-offline-friendships": { objective: "Compares online and face-to-face friendships (knowledge check).", items: [
      { q: "Why can messages be misunderstood?", a: "You can't see faces or hear voices", d: ["Messages are always clear", "Computers change the words"], practice: 1, why: "Without a face or voice, tone can be hard to read." },
      { q: "What should you do before sending a message when you're upset?", a: "Wait and calm down first", d: ["Send it at once", "Use lots of capital letters"], practice: 1, why: "Calming down first stops you sending something you regret." },
      { q: "Who is safe to chat with online?", a: "People you know in real life", d: ["Anyone who messages you", "Strangers who say they are your age"], practice: 4, why: "Only chat with people you know, and tell a trusted adult about anyone else." },
    ] },
    "why-apps-have-age-limits": { objective: "Knows why apps have age limits and how to protect information (knowledge check).", items: [
      { q: "What is the minimum age for most social media sites?", n: 13, practice: 1, why: "Most social media sites need users to be at least 13." },
      { q: "Before posting a photo of a friend, what should you do?", a: "Ask their permission", d: ["Post it quickly", "Add a funny caption"], practice: 2, why: "Asking first respects their right to choose." },
      { q: "Something online worries you. What should you do?", a: "Block, report and tell a trusted adult", d: ["Reply angrily", "Keep it secret"], practice: 4, why: "Block and report the problem, and get help from an adult." },
    ] },
  },
  "body-and-health": {
    "planning-healthy-meals": { objective: "Uses the Eatwell Guide and food labels to plan meals (knowledge check).", items: [
      { q: "How many portions of fruit and vegetables should we aim for each day?", n: 5, practice: 1, why: "We should aim for at least 5 portions a day." },
      { q: "Sort these foods into their groups.", sort: { bins: ["Fruit and vegetables", "Starchy foods"], cards: [["Carrots", "Fruit and vegetables"], ["Apples", "Fruit and vegetables"], ["Rice", "Starchy foods"], ["Pasta", "Starchy foods"]] }, practice: 2, why: "Carrots and apples are fruit and veg; rice and pasta are starchy foods." },
      { q: "On a traffic-light label, what does red mean?", a: "High in that thing", d: ["Low in that thing", "Out of date"], practice: 1, why: "Red means high, amber means medium and green means low." },
    ] },
    "hazards-and-fire-safety": { objective: "Spots hazards and knows what to do in a fire (knowledge check).", items: [
      { q: "What is the fire safety rule?", a: "Get out, stay out, call 999", d: ["Hide, wait and see", "Grab your toys first"], practice: 1, why: "Leave quickly, never go back in, and call 999 from outside." },
      { q: "Why should you stay low under smoke?", a: "Smoke rises, so cleaner air is lower down", d: ["Smoke falls to the floor", "Crawling is faster than walking"], practice: 1, why: "Hot smoke rises, so the air near the floor is cleaner." },
      { q: "Sort these into hazards and safe things.", sort: { bins: ["Hazard", "Safe"], cards: [["A trailing cable", "Hazard"], ["A candle near curtains", "Hazard"], ["A tidy shelf", "Safe"], ["A working smoke alarm", "Safe"]] }, practice: 2, why: "Hazards could cause harm; safe things reduce the risk." },
    ] },
    "common-injuries-and-first-aid": { objective: "Knows simple first aid for common injuries (knowledge check, not a practical assessment).", items: [
      { q: "What should someone with a nosebleed do?", a: "Lean forward and pinch the soft part of the nose", d: ["Tip their head back", "Lie flat on the floor"], practice: 1, why: "Leaning forward stops blood going down the throat." },
      { q: "How long should you cool a small burn under running water?", n: 20, unit: "minutes", practice: 1, why: "Cool running water for 20 minutes helps a burn." },
      { q: "Put these steps for a small cut in order.", order: ["Tell an adult", "Clean the cut", "Cover it with a plaster"], practice: 3, why: "Get an adult, then clean and cover the cut." },
    ] },
  },
} });
