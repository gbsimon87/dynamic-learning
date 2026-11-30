// Year 6 Relationships and Health purpose screens. Gentle, general and safe.
import { defineIntroductions } from "../../../../shared/curriculumJourneyAuthoring.js";
const pictures = (title, items, alt) => ({ renderer: "pictures", data: { title, items: items.map(([icon, label]) => ({ icon, label })) }, alt });
const table = (caption, headings, rows, alt) => ({ renderer: "table", data: { caption, headings, rows }, alt });
const steps = (title, list, alt) => ({ renderer: "lesson", data: { type: "steps", title, steps: list }, alt });
const I = (title, learn, use, ex, model) => ({ title, learn, use, ex, model });

export default defineIntroductions({ year: 6, subject: "wellbeing",
  subjectIntro: I("Welcome to Year 6 Relationships and Health", ["Build skills for friendships, feelings and life online.", "Learn how to stay healthy and safe as you get ready for secondary school."],
    "These ideas help you speak up kindly, cope with change and make good choices online and at home. Everyone has worries sometimes. If something troubles you, talk to a trusted grown-up.",
    "Saying 'I feel left out' calmly helps a friend understand you.",
    pictures("Growing up well", [["🤝", "Respect"], ["🧠", "Feelings"], ["💬", "Online life"], ["🥗", "Health"]], "Four pictures show respect, feelings, online life and health.")),
  quests: {
    "relationships-and-respect": {
      intro: I("Relationships and respect", ["Listen well and balance different needs.", "Speak up calmly and help stop bullying."],
        "Strong relationships need listening, fairness and honesty. Knowing what to do when a friendship goes wrong keeps everyone safer and happier.",
        "Taking turns to choose a game is a fair compromise.",
        pictures("Getting on together", [["👂", "Listening"], ["🙋", "Speaking up"], ["🛡️", "Standing together"]], "Three pictures show listening, speaking up and standing together.")),
      topics: {
        "listening-and-balancing-needs": I("Listening and balancing needs", ["Learn the habits of a good listener.", "Learn how a compromise works."],
          "Friends and families often want different things. Listening and compromising helps everyone feel heard.", "Half an hour each on the TV is a compromise.",
          steps("Reach a compromise", ["Each person says what they want.", "Listen to each other.", "Suggest a fair idea.", "Agree and try it."], "Four steps to reach a compromise: say what you want, listen, suggest a fair idea, then agree and try it.")),
        "being-assertive": I("Being assertive", ["Learn the difference between passive, assertive and aggressive.", "Practise 'I' statements."],
          "Being assertive means saying what you need clearly, calmly and kindly, while respecting others.", "I feel upset when I'm left out. Can I join in?",
          table("Ways to respond", ["Passive", "Assertive", "Aggressive"], [["Says nothing", "Speaks calmly", "Shouts"]], "A table compares passive, assertive and aggressive responses.")),
        "friendship-worries": I("Friendship worries", ["Spot when a friendship makes you unhappy.", "Know where to get support."],
          "Most friendships have ups and downs. If a friendship often makes you feel unhappy, a trusted adult can help.", "Joining a club can help when you feel lonely.",
          pictures("Getting support", [["💭", "Notice"], ["🗣️", "Talk"], ["🤝", "Get support"]], "Three pictures show noticing a feeling, talking and getting support.")),
        "bystanders-and-bullying": I("Bystanders and bullying", ["Learn what makes behaviour bullying.", "Learn how a bystander can help."],
          "Bullying is hurtful, on purpose and repeated. Bystanders can help by not joining in, being kind and telling an adult.", "Reporting bullying is not telling tales.",
          steps("If you see bullying", ["Don't join in.", "Be kind to the person.", "Tell a trusted adult."], "Three steps if you see bullying: don't join in, be kind to the person and tell a trusted adult.")),
      },
    },
    "mind-and-feelings": {
      intro: I("Mind and feelings", ["Size up feelings and problems.", "Cope with change and look after your mind."],
        "Everyone has mental health. Knowing how to calm big feelings and cope with change helps you through Year 6 and beyond.",
        "A small problem needs a small reaction.",
        pictures("Looking after your mind", [["🌡️", "Feeling size"], ["🎒", "Change"], ["☀️", "Wellbeing"]], "Three pictures show feeling size, change and wellbeing.")),
      topics: {
        "feelings-in-proportion": I("Feelings in proportion", ["Rate a problem from 1 to 10.", "Choose a reaction that fits."],
          "Matching your reaction to the size of a problem helps you stay calm and solve it.", "A broken pencil is a small problem.",
          table("Problem size", ["Problem", "Size"], [["Lost rubber", "Small"], ["Someone badly hurt", "Big"]], "A table shows a lost rubber as a small problem and someone badly hurt as a big problem.")),
        "moving-up-and-coping-with-change": I("Moving up and coping with change", ["Learn that mixed feelings about change are normal.", "Plan for secondary school."],
          "Moving to Year 7 brings new teachers, rooms and journeys. Planning ahead and asking questions helps you feel ready.", "Practise the journey to your new school with an adult.",
          steps("Get ready for Year 7", ["Write your questions.", "Visit the school.", "Practise the journey.", "Pack your bag the night before."], "Four steps to get ready for Year 7: write questions, visit, practise the journey and pack your bag.")),
        "looking-after-your-mind": I("Looking after your mind", ["Learn five steps to wellbeing.", "Know that early support helps."],
          "Connecting, being active, learning, giving and taking notice all help your mind. Talking early makes problems easier to solve.", "A bike ride with family connects you and keeps you active.",
          pictures("Five steps", [["🤝", "Connect"], ["🚲", "Be active"], ["📚", "Keep learning"], ["🎁", "Give"], ["🍃", "Take notice"]], "Five pictures show connect, be active, keep learning, give and take notice.")),
      },
    },
    "online-life": {
      intro: I("Online life", ["Think critically about what you see.", "Keep friendships and information safe online."],
        "The internet helps us learn and stay in touch. Thinking carefully, being kind and protecting your information keeps it a good place to be.",
        "Ask before you post a photo of a friend.",
        pictures("Online life", [["🔍", "Check it"], ["💬", "Be kind"], ["🔒", "Keep it private"]], "Three pictures show checking information, being kind and keeping things private.")),
      topics: {
        "thinking-critically-online": I("Thinking critically online", ["Tell facts from opinions and adverts.", "Know that shared posts can spread."],
          "Not everything online is true. Checking who made something and why helps you decide what to trust.", "'This is the best game ever' is an opinion.",
          table("Fact or opinion", ["Fact", "Opinion"], [["London is in England", "Pizza is the best food"]], "A table shows a fact, London is in England, and an opinion, pizza is the best food.")),
        "online-and-offline-friendships": I("Online and offline friendships", ["Compare online and face-to-face friendships.", "Learn why messages can be misread."],
          "Online chats help people stay close, but time together in person matters too. The same kindness rules apply everywhere.", "A video call keeps you close to a cousin far away.",
          pictures("Friends everywhere", [["📱", "Online"], ["🧑‍🤝‍🧑", "In person"], ["💛", "Kindness"]], "Three pictures show online friends, friends in person and kindness.")),
        "why-apps-have-age-limits": I("Why apps have age limits", ["Learn why apps and games have minimum ages.", "Know your rights about your information."],
          "Age limits protect children from content and contact that are not suitable. Your information belongs to you.", "Most social media sites need you to be 13.",
          steps("If something worries you", ["Block.", "Report.", "Tell a trusted adult."], "Three steps if something worries you online: block, report and tell a trusted adult.")),
      },
    },
    "body-and-health": {
      intro: I("Body and health", ["Plan balanced meals.", "Spot hazards and learn simple first aid."],
        "Healthy food, safe homes and knowing what to do when someone is hurt help you look after yourself and others.",
        "In a fire: get out, stay out, call 999.",
        pictures("Healthy and safe", [["🥗", "Food"], ["🔥", "Fire safety"], ["🩹", "First aid"]], "Three pictures show food, fire safety and first aid.")),
      topics: {
        "planning-healthy-meals": I("Planning healthy meals", ["Use the Eatwell Guide to balance a meal.", "Read traffic-light food labels."],
          "Balanced meals give your body energy and nutrients. Labels help you compare foods.", "Fish, potatoes and peas use three food groups.",
          table("Traffic-light labels", ["Colour", "Means"], [["Green", "Low"], ["Amber", "Medium"], ["Red", "High"]], "A table shows that green means low, amber means medium and red means high.")),
        "hazards-and-fire-safety": I("Hazards and fire safety", ["Spot hazards at home.", "Know what to do in a fire."],
          "Spotting hazards stops accidents before they happen. A fire escape plan helps everyone get out safely.", "Turn pan handles inwards on the cooker.",
          steps("In a fire", ["Get out.", "Stay out.", "Call 999."], "Three steps in a fire: get out, stay out and call 999.")),
        "common-injuries-and-first-aid": I("Common injuries and first aid", ["Learn simple first aid for small injuries.", "Know when to call 999."],
          "First aid is the help you give before a doctor or nurse arrives. Always tell an adult first.", "For a nosebleed, lean forward and pinch the soft part of the nose.",
          table("First aid", ["Injury", "What helps"], [["Small graze", "Clean and cover"], ["Small burn", "Cool running water"]], "A table shows that a small graze needs cleaning and covering and a small burn needs cool running water.")),
      },
    },
  },
});
