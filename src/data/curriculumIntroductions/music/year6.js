// Year 6 Music purpose screens. Vocabulary and notation ideas; singing and playing happen away from the screen.
import { defineIntroductions } from "../../../../shared/curriculumJourneyAuthoring.js";
const table = (caption, headings, rows, alt) => ({ renderer: "table", data: { caption, headings, rows }, alt });
const pics = (title, items, alt) => ({ renderer: "pictures", data: { title, items }, alt });
const steps = (title, list, alt) => ({ renderer: "lesson", data: { type: "steps", title, steps: list }, alt });
const I = (title, learn, use, ex, model) => ({ title, learn, use, ex, model });

export default defineIntroductions({ year: 6, subject: "music",
  subjectIntro: I("Welcome to Year 6 Music", ["Read parts, phrases and rhythms that cross the beat.", "Learn about keys, chords, song forms and music from many times and places."],
    "Music has a written language and a long history. Knowing the words helps you plan a piece, play in a group and talk about the music you hear. Singing, playing and listening happen away from the screen.",
    "A band can play four parts from one score and still stay together.",
    pics("Music", [{ icon: "🥁", label: "Rhythm" }, { icon: "🎹", label: "Harmony" }, { icon: "🎤", label: "Singing" }, { icon: "🎻", label: "History" }], "Four pictures with labels: a drum for rhythm, a keyboard for harmony, a microphone for singing and a violin for history.")),
  quests: {
    "rhythm-and-reading": {
      intro: I("Rhythm and reading", ["Read scores with up to four parts.", "Find the off-beats and read a four-bar phrase."],
        "A score shows every part at once, so a group can play together. Reading rests, off-beats and notes lets you learn a new piece quickly.",
        "Every part in a bar of 4/4 adds up to four beats.",
        table("Rests", ["Rest", "Beats"], [["Semibreve rest", "4 or a whole bar"], ["Minim rest", "2"], ["Crotchet rest", "1"], ["Quaver rest", "half"]], "A table of rests and their beats: a semibreve rest is a whole bar, a minim rest is 2, a crotchet rest is 1 and a quaver rest is half a beat.")),
      topics: {
        "rhythms-in-four-parts": I("Rhythms in four parts", ["See how up to four parts fit one above another.", "Count notes and rests so each part fills its bar."],
          "Players in a band each read their own line. Counting rests keeps them together.", "A minim and a minim rest fill a bar of 4/4.",
          steps("Read a score", ["Find your own line.", "Check the time signature.", "Count notes and rests.", "Play with the group."], "Four steps to read a score: find your line, check the time signature, count notes and rests, then play with the group.")),
        "syncopation": I("Syncopation", ["Find strong beats, weak beats and off-beats.", "Spot rhythms that stress the off-beat."],
          "Syncopation makes music bounce. It is used in ragtime, funk and many pop songs.", "Quaver, crotchet, quaver puts the middle note on the off-beat.",
          table("Counting a bar", ["Count", "Where it falls"], [["1 2 3 4", "On the beat"], ["and", "Between the beats"]], "A table showing that counts 1 2 3 4 fall on the beat and the word and falls between the beats.")),
        "reading-a-four-bar-phrase": I("Reading a four-bar phrase", ["Read note names and note lengths in a short phrase.", "Tell steps from leaps."],
          "A phrase is a musical sentence. Reading one lets you play a tune you have never heard.", "A phrase of four bars in 4/4 lasts 16 beats.",
          steps("Read a phrase", ["Check the clef.", "Read the time signature.", "Name each note.", "Play it bar by bar."], "Four steps to read a phrase: check the clef, read the time signature, name each note and play it bar by bar.")),
      },
    },
    "pitch-and-harmony": {
      intro: I("Pitch and harmony", ["Use the pentatonic scale and compare major and minor keys.", "Learn how chords and bass lines support a tune."],
        "Pitch is how high or low a note is. Scales, keys and chords are the tools composers use to build tunes and the sounds that go underneath them.",
        "C, D, E, G and A make a five-note scale.",
        pics("Pitch and harmony", [{ icon: "🎹", label: "Scales" }, { icon: "🔑", label: "Keys" }, { icon: "🎸", label: "Chords" }], "Three pictures with labels: a keyboard for scales, a key for keys and a guitar for chords.")),
      topics: {
        "the-pentatonic-scale": I("The pentatonic scale", ["Learn the five notes of C pentatonic.", "Plan an 8- or 16-beat melody."],
          "Pentatonic notes sound good together, so they are great for composing and for improvising.", "On a C major xylophone, take away two bars to make it pentatonic.",
          pics("Five notes", [{ icon: "1️⃣", label: "C" }, { icon: "2️⃣", label: "D" }, { icon: "3️⃣", label: "E" }, { icon: "4️⃣", label: "G" }, { icon: "5️⃣", label: "A" }], "Five numbered pictures labelled C, D, E, G and A.")),
        "major-and-minor-keys": I("Major and minor keys", ["Learn what a key signature shows.", "Compare G major and E minor."],
          "The key tells you which notes are sharp or flat. Major keys often sound bright and minor keys often sound darker.", "G major has one sharp.",
          table("Keys", ["Key", "Sharps"], [["C major", "none"], ["G major", "one"]], "A table of keys and sharps: C major has none and G major has one.")),
        "chords-and-bass-lines": I("Chords and bass lines", ["Build triads from three notes.", "Know what a bass line does."],
          "Chords and bass lines can accompany a song. A guitar or keyboard player can play them while a singer sings the tune.", "C, E and G together make the C major chord.",
          pics("Chord parts", [{ icon: "🎸", label: "Chords" }, { icon: "🎼", label: "Bass line" }, { icon: "🎤", label: "Tune" }], "Three pictures with labels: a guitar for chords, a stave for a bass line and a microphone for the tune.")),
        "melody-and-accompaniment": I("Melody and accompaniment", ["Tell the main tune from its support.", "Learn how a group keeps a good balance."],
          "In a band, every player has a job. Hearing who has the tune helps you play your own part at the right volume.", "The accompaniment should be quieter than the melody.",
          pics("Band jobs", [{ icon: "🎤", label: "Melody" }, { icon: "🎸", label: "Chords" }, { icon: "🥁", label: "Beat" }], "Three pictures with labels: a microphone for melody, a guitar for chords and a drum for the beat.")),
      },
    },
    "composing-and-performing": {
      intro: I("Composing and performing", ["Plan pieces with repetition and contrast.", "Learn about grooves, rounds, choirs and recording."],
        "Composers plan music in sections and performers listen to each other. Rounds, grooves and apps all help you make music in a group.",
        "A ternary piece goes A, B, A.",
        pics("Making music", [{ icon: "🧩", label: "Form" }, { icon: "🔁", label: "Groove" }, { icon: "🎤", label: "Choir" }, { icon: "💻", label: "Technology" }], "Four pictures with labels: a puzzle piece for form, a loop for groove, a microphone for choir and a laptop for technology.")),
      topics: {
        "repetition-and-contrast": I("Repetition and contrast", ["Learn binary, ternary and rondo forms.", "Use repetition and contrast to plan a piece."],
          "Repeating something makes it familiar and changing it makes it interesting. Composers use both.", "A rondo is A B A C A.",
          table("Forms", ["Form", "Pattern"], [["Binary", "A B"], ["Ternary", "A B A"], ["Rondo", "A B A C A"]], "A table of forms and patterns: binary is A B, ternary is A B A and rondo is A B A C A.")),
        "grooves-and-improvising": I("Grooves and improvising", ["Learn what a groove and an ostinato are.", "Make up a longer melody over a groove."],
          "Improvising means making up music as you play. A steady groove gives you a safe pattern to play over.", "A bass riff can repeat all through a song.",
          pics("Groove", [{ icon: "🥁", label: "Drum pattern" }, { icon: "🎸", label: "Riff" }, { icon: "🎷", label: "Solo" }], "Three pictures with labels: a drum for a drum pattern, a guitar for a riff and a saxophone for a solo.")),
        "rounds-and-part-singing": I("Rounds and part singing", ["Learn how a round works.", "Know the four main choir parts."],
          "Singing in parts means listening to others as well as yourself. Rounds and partner songs are fun ways to practise.", "In a round, every group sings the same tune but starts later.",
          table("Choir parts", ["Part", "Pitch"], [["Soprano", "highest"], ["Alto", "high"], ["Tenor", "low"], ["Bass", "lowest"]], "A table of choir parts from the highest to the lowest: soprano, alto, tenor and bass.")),
        "music-technology": I("Music technology", ["Learn what a DAW or music app does.", "Know about tracks, loops and saving."],
          "Many composers use apps to record, layer and edit sounds. Knowing the words helps you plan a piece on a computer or tablet.", "A loop is a short pattern that repeats.",
          steps("Make a recording", ["Plan the piece.", "Record a track.", "Edit and mix.", "Save and share."], "Four steps to make a recording: plan the piece, record a track, edit and mix, then save and share.")),
      },
    },
    "listening-and-history": {
      intro: I("Listening and history", ["Meet composers from different periods.", "Explore popular music and folk traditions."],
        "Music tells the story of people and places. Knowing who wrote a piece, when and where helps you listen with more understanding.",
        "Handel wrote Hallelujah in the Baroque period.",
        pics("Listening", [{ icon: "🎻", label: "Classical" }, { icon: "📻", label: "Popular" }, { icon: "💃", label: "Folk" }], "Three pictures with labels: a violin for classical, a radio for popular and a dancer for folk.")),
      topics: {
        "classical-music-through-time": I("Classical music through time", ["Learn the periods from Early to the 21st Century.", "Match composers to famous pieces."],
          "Western classical music has a long history. Knowing its periods helps you place a piece in time.", "Holst wrote Mars in the 20th Century.",
          table("Periods", ["Order", "Period"], [["1", "Early"], ["2", "Baroque"], ["3", "Classical"], ["4", "Romantic"], ["5", "20th Century"], ["6", "21st Century"]], "A table of periods in order: Early, Baroque, Classical, Romantic, 20th Century and 21st Century.")),
        "popular-music-through-the-decades": I("Popular music through the decades", ["Meet styles from blues to 90s indie and RnB.", "Match songs to artists and decades."],
          "Popular music keeps changing. Each style has its own sounds and its own time.", "Hound Dog was a rock and roll hit in the 1950s.",
          table("Styles", ["Style", "Artist"], [["Rock and roll", "Elvis Presley"], ["Disco", "Chic"], ["Indie", "Oasis"]], "A table of styles and artists: rock and roll by Elvis Presley, disco by Chic and indie by Oasis.")),
        "folk-music-and-dance": I("Folk music and dance", ["Learn about folk songs and dances from different places.", "Link a tradition to its country."],
          "People share songs and dances to work, celebrate and tell stories. Folk music is passed on from person to person.", "Sea shanties helped sailors pull together.",
          pics("Folk traditions", [{ icon: "⚓", label: "Sea shanty" }, { icon: "💃", label: "Dance" }, { icon: "🥁", label: "Drums" }], "Three pictures with labels: an anchor for a sea shanty, a dancer for dance and a drum for drums.")),
      },
    },
  },
});
