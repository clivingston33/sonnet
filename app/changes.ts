/**
 * What each version brought, newest first, in a reader's words. The newest is shown once after
 * an update, and all of them under Settings → About. A version with nothing to tell has no entry.
 */
export const CHANGES: { version: string; items: string[] }[] = [
  {
    version: "0.1.7",
    items: [
      "On iPhones and iPads, books turn with a swipe or a tap on either side of the page, and selecting text brings up the highlight toolbar.",
      "Turning the phone while reading keeps your place and the text its size.",
      "Select a single word in a book (hold it down on a phone) and choose Define to see what it means.",
      "A page colour of your own: the last swatch in the reader’s text menu.",
      "PDFs and comics have an All Pages grid to see where you are and jump elsewhere.",
      "The app opens on the book or audiobook you left open, at your place.",
      "Settings are tidier, and Settings → About says which version this is and what changed.",
    ],
  },
];
