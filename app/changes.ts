/**
 * What each version brought, newest first, in a reader's words: the thing in a few bold words,
 * then a line about it. The newest is shown once after an update, and all of them under
 * Settings → About. A version with nothing to tell has no entry.
 */
export const CHANGES: { version: string; items: [title: string, text: string][] }[] = [
  {
    version: "0.1.9",
    items: [
      ["More in a definition", "Example sentences, similar words, and a button to hear the word said."],
      ["Page numbers that count pages", "The number goes up by one with every turn."],
      ["One swipe, one page", "Swiping while a chapter loads no longer skips ahead, and your place holds when the window changes size."],
      ["Panels that slide", "Contents, Search and the other panels glide in and out, and a tap outside closes them."],
      ["Highlighting on a phone", "The highlight toolbar keeps to the far edge of the screen, clear of the phone’s own menu."],
      ["A quieter offline notice", "A small pill, shown only when the server really is out of reach. Swipe it up to dismiss it."],
    ],
  },
  {
    version: "0.1.8",
    items: [
      ["Settings in pages", "On a phone, settings open as a list; each row opens its own page."],
      ["Family codes work once", "A code changes each time someone joins, and New Code replaces it whenever you like."],
      ["The page colour reaches the top of your phone", "In the home-screen app, the status bar takes the colour of the page you are reading."],
    ],
  },
  {
    version: "0.1.7",
    items: [
      ["Swipes and taps on iPhone and iPad", "Books turn with a swipe or a tap on either side of the page, and selecting text brings up the highlight toolbar."],
      ["Turn your phone while reading", "Your place and the text size stay as they were."],
      ["Define a word", "Select a single word (hold it down on a phone) and choose Define."],
      ["A page colour of your own", "The last swatch in the reader’s text menu."],
      ["All Pages", "A grid of every page of a PDF or comic, to see where you are and jump elsewhere."],
      ["Back where you left off", "The app opens on the book or audiobook you had open, at your place."],
      ["Simpler settings", "Shorter pages, and About says which version this is and what changed."],
    ],
  },
];
