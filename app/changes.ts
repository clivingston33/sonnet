/**
 * What each version brought, newest first, in a reader's words: the thing in a few bold words,
 * then a line about it. The newest is shown once after an update, and all of them under
 * Settings → About. A version with nothing to tell has no entry.
 */
export const CHANGES: { version: string; items: [title: string, text: string][] }[] = [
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
