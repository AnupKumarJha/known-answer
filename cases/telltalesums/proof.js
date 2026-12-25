// src/core/defined.ts
function defined(value) {
  if (value == null) throw new Error("Missing value in a required position.");
  return value;
}

// data/catalogue.json
var catalogue_default = {
  title: "Telltale Sums: ways of subtracting that give a wrong answer",
  version: 1,
  licence: "CC BY 4.0, Anup Kumar Jha and contributors",
  about: "Each method is a short list of rules that replace steps of the ordinary column procedure. Rules, answers, pages and counts come from the reports below; every description was written for this project. Counts are tests by American children, before 1985. The Hindi is machine-drafted and awaits a teacher.",
  reports: { "vanlehn-1985": { title: "Kurt VanLehn, Arithmetic Procedures are Induced From Examples, Xerox Palo Alto Research Center, ISL-12, August 1985", url: "https://archive.org/details/DTIC_ADA169361", tests: 1147 }, "vanlehn-1982": { title: "Kurt VanLehn, Empirical Studies of Procedural Flaws, Impasses, and Repairs in Procedural Skills, University of Pittsburgh LRDC, ONR-8, March 1982", url: "https://files.eric.ed.gov/fulltext/ED245880.pdf", tests: 1138 }, "bbn-1977": { title: "J. S. Brown, R. R. Burton, C. Hausmann, I. Goldstein, B. Huggins, M. Miller, Aspects of a Theory for Automated Student Modelling, BBN Report 3549, May 1977", url: "https://archive.org/details/DTIC_ADA043271" } },
  lessons: [
    {
      id: "top-too-small",
      en: { title: "When the top digit is too small", prompt: "Write 42 \u2212 27. Put out 4 bundles of ten sticks and 2 loose sticks. Ask: can you give me 7 loose sticks? What could you do with a bundle? Let them untie one. Now there are 3 bundles and 12 loose sticks, and it is still 42. Ask: if we had done 7 \u2212 2, what would we have been taking away from?" },
      hi: { title: "\u091C\u092C \u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u091B\u094B\u091F\u093E \u092A\u0921\u093C\u0947", prompt: "42 \u2212 27 \u0932\u093F\u0916\u093F\u090F\u0964 10-10 \u0924\u0940\u0932\u093F\u092F\u094B\u0902 \u0915\u0947 4 \u092C\u0902\u0921\u0932 \u0914\u0930 2 \u0916\u0941\u0932\u0940 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0930\u0916\u093F\u090F\u0964 \u092A\u0942\u091B\u093F\u090F: \u0915\u094D\u092F\u093E \u092E\u0941\u091D\u0947 7 \u0916\u0941\u0932\u0940 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0926\u0947 \u0938\u0915\u0924\u0947 \u0939\u094B? \u0915\u093F\u0938\u0940 \u092C\u0902\u0921\u0932 \u0915\u093E \u0915\u094D\u092F\u093E \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u094B? \u092C\u091A\u094D\u091A\u0947 \u090F\u0915 \u092C\u0902\u0921\u0932 \u0916\u094B\u0932\u0947\u0902\u0964 \u0905\u092C 3 \u092C\u0902\u0921\u0932 \u0914\u0930 12 \u0916\u0941\u0932\u0940 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0939\u0948\u0902, \u0914\u0930 \u0915\u0941\u0932 \u0905\u092C \u092D\u0940 42 \u0939\u0948\u0902\u0964 \u092A\u0942\u091B\u093F\u090F: \u0905\u0917\u0930 \u0939\u092E 7 \u2212 2 \u0915\u0930\u0924\u0947, \u0924\u094B \u0939\u092E \u0915\u093F\u0938\u092E\u0947\u0902 \u0938\u0947 \u0918\u091F\u093E \u0930\u0939\u0947 \u0939\u094B\u0924\u0947?" }
    },
    {
      id: "neighbour-one-less",
      en: { title: "The ten has to come from somewhere", prompt: "Put out 62 as 6 bundles and 2 loose sticks, to take away 8. Untie one bundle. Before taking any away, count all the sticks again: 5 bundles and 12 loose is still 62. Then write 6 bundles and 12 loose beside it and ask how many that would be, and where the extra ten could have come from." },
      hi: { title: "\u0909\u0927\u093E\u0930 \u0915\u093E \u0926\u0938 \u0915\u0939\u0940\u0902 \u0938\u0947 \u0906\u0924\u093E \u0939\u0948", prompt: "62 \u0915\u0947 \u0932\u093F\u090F 6 \u092C\u0902\u0921\u0932 \u0914\u0930 2 \u0916\u0941\u0932\u0940 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0930\u0916\u093F\u090F\u0964 \u0907\u0928\u092E\u0947\u0902 \u0938\u0947 8 \u0918\u091F\u093E\u0928\u0940 \u0939\u0948\u0902\u0964 \u090F\u0915 \u092C\u0902\u0921\u0932 \u0916\u094B\u0932\u093F\u090F\u0964 \u0918\u091F\u093E\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0938\u092C \u092B\u093F\u0930 \u0938\u0947 \u0917\u093F\u0928\u093F\u090F: 5 \u092C\u0902\u0921\u0932 \u0914\u0930 12 \u0916\u0941\u0932\u0940, \u092F\u093E\u0928\u0940 \u0905\u092C \u092D\u0940 62\u0964 \u0905\u092C \u092C\u0917\u093C\u0932 \u092E\u0947\u0902 6 \u092C\u0902\u0921\u0932 \u0914\u0930 12 \u0916\u0941\u0932\u0940 \u0932\u093F\u0916\u093F\u090F \u0914\u0930 \u092A\u0942\u091B\u093F\u090F: \u092F\u0939 \u0915\u093F\u0924\u0928\u093E \u0939\u0941\u0906? \u092F\u0947 \u0926\u0938 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0915\u0939\u093E\u0901 \u0938\u0947 \u0906 \u0917\u0908\u0902?" }
    },
    {
      id: "neighbour-is-zero",
      en: { title: "Borrowing when the next digit is 0", prompt: "You have 304 rupees: three hundred-rupee notes and four one-rupee coins. You must pay 6 rupees in coins. There are no ten-rupee notes to change. Change a hundred into ten tens, then one ten into ten coins. Ask what is in each pile now: 2 hundreds, 9 tens, 14 coins. Count it: still 304." },
      hi: { title: "\u091C\u092C \u092A\u0921\u093C\u094B\u0938 \u092E\u0947\u0902 0 \u0939\u094B", prompt: "\u0906\u092A\u0915\u0947 \u092A\u093E\u0938 304 \u0930\u0941\u092A\u092F\u0947 \u0939\u0948\u0902: \u0938\u094C \u0915\u0947 \u0924\u0940\u0928 \u0928\u094B\u091F \u0914\u0930 \u090F\u0915 \u0930\u0941\u092A\u092F\u0947 \u0915\u0947 \u091A\u093E\u0930 \u0938\u093F\u0915\u094D\u0915\u0947\u0964 6 \u0930\u0941\u092A\u092F\u0947 \u0938\u093F\u0915\u094D\u0915\u094B\u0902 \u092E\u0947\u0902 \u0926\u0947\u0928\u0947 \u0939\u0948\u0902\u0964 \u0926\u0938 \u0915\u093E \u0915\u094B\u0908 \u0928\u094B\u091F \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0938\u094C \u0915\u0947 \u090F\u0915 \u0928\u094B\u091F \u0915\u094B \u0926\u0938 \u0915\u0947 \u0926\u0938 \u0928\u094B\u091F\u094B\u0902 \u092E\u0947\u0902 \u092C\u0926\u0932\u093F\u090F, \u092B\u093F\u0930 \u0926\u0938 \u0915\u0947 \u090F\u0915 \u0928\u094B\u091F \u0915\u094B \u0926\u0938 \u0938\u093F\u0915\u094D\u0915\u094B\u0902 \u092E\u0947\u0902\u0964 \u092A\u0942\u091B\u093F\u090F: \u0905\u092C \u0939\u0930 \u0922\u0947\u0930\u0940 \u092E\u0947\u0902 \u0915\u094D\u092F\u093E \u0939\u0948? 2 \u0938\u0948\u0915\u0921\u093C\u0947, 9 \u0926\u0939\u093E\u0908, 14 \u0907\u0915\u093E\u0908\u0964 \u0917\u093F\u0928\u093F\u090F: \u0905\u092C \u092D\u0940 304\u0964" }
    },
    {
      id: "zero-facts",
      en: { title: "Taking from nothing, and taking nothing", prompt: "Hold out an empty hand and ask a child to take 4 sticks from it. Then hold out 4 sticks and ask them to take none. Write 0 \u2212 4 and 4 \u2212 0 and ask which is which. Now do 40 \u2212 14 with bundles. The 0 says there are no loose sticks yet. A bundle can still be opened." },
      hi: { title: "\u0936\u0942\u0928\u094D\u092F \u092E\u0947\u0902 \u0938\u0947 \u0918\u091F\u093E\u0928\u093E, \u0914\u0930 \u0936\u0942\u0928\u094D\u092F \u0918\u091F\u093E\u0928\u093E", prompt: "\u0916\u093C\u093E\u0932\u0940 \u0939\u093E\u0925 \u0906\u0917\u0947 \u0915\u0940\u091C\u093F\u090F \u0914\u0930 \u092C\u091A\u094D\u091A\u0947 \u0938\u0947 \u0909\u0938\u092E\u0947\u0902 \u0938\u0947 4 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0932\u0947\u0928\u0947 \u0915\u094B \u0915\u0939\u093F\u090F\u0964 \u092B\u093F\u0930 4 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0930\u0916\u093F\u090F \u0914\u0930 \u0915\u0939\u093F\u090F \u0915\u093F \u090F\u0915 \u092D\u0940 \u0928 \u0932\u094B\u0964 0 \u2212 4 \u0914\u0930 4 \u2212 0 \u0932\u093F\u0916\u093F\u090F \u0914\u0930 \u092A\u0942\u091B\u093F\u090F \u0915\u093F \u0915\u094C\u0928-\u0938\u093E \u0915\u093F\u0938\u0915\u093E \u0939\u0948\u0964 \u0905\u092C \u092C\u0902\u0921\u0932\u094B\u0902 \u0938\u0947 40 \u2212 14 \u0915\u0940\u091C\u093F\u090F\u0964 0 \u0915\u093E \u092E\u0924\u0932\u092C \u0939\u0948 \u0915\u093F \u0905\u092D\u0940 \u0915\u094B\u0908 \u0916\u0941\u0932\u0940 \u0924\u0940\u0932\u0940 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u092C\u0902\u0921\u0932 \u0924\u094B \u0916\u094B\u0932\u093E \u091C\u093E \u0938\u0915\u0924\u093E \u0939\u0948\u0964" }
    },
    {
      id: "digit-that-gave",
      en: { title: "The digit that has already lent one", prompt: "After borrowing, the top number has new digits. Ask the child to cross out the old digit and write the new one above it, then cover the old one with a finger and read the column aloud. A digit that has become 0, or one less, is an ordinary digit. Its column is done like any other, and it may need to borrow too." },
      hi: { title: "\u091C\u094B \u0905\u0902\u0915 \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u0948", prompt: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u090A\u092A\u0930 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u0915\u0947 \u0905\u0902\u0915 \u092C\u0926\u0932 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964 \u092C\u091A\u094D\u091A\u0947 \u0938\u0947 \u0915\u0939\u093F\u090F \u0915\u093F \u092A\u0941\u0930\u093E\u0928\u093E \u0905\u0902\u0915 \u0915\u093E\u091F\u0915\u0930 \u0909\u0938\u0915\u0947 \u090A\u092A\u0930 \u0928\u092F\u093E \u0905\u0902\u0915 \u0932\u093F\u0916\u0947, \u092B\u093F\u0930 \u092A\u0941\u0930\u093E\u0928\u0947 \u0905\u0902\u0915 \u0915\u094B \u0909\u0901\u0917\u0932\u0940 \u0938\u0947 \u0922\u0915\u0915\u0930 \u0915\u0949\u0932\u092E \u0915\u094B \u091C\u093C\u094B\u0930 \u0938\u0947 \u092A\u0922\u093C\u0947\u0964 \u091C\u094B \u0905\u0902\u0915 \u090F\u0915 \u0915\u092E \u0939\u094B \u0917\u092F\u093E \u092F\u093E 0 \u092C\u0928 \u0917\u092F\u093E, \u0935\u0939 \u092D\u0940 \u090F\u0915 \u0938\u093E\u0927\u093E\u0930\u0923 \u0905\u0902\u0915 \u0939\u0948\u0964 \u0909\u0938\u0915\u093E \u0915\u0949\u0932\u092E \u092D\u0940 \u092C\u093E\u0915\u093C\u0940 \u0915\u0940 \u0924\u0930\u0939 \u0939\u094B\u0917\u093E, \u0914\u0930 \u0909\u0938\u0947 \u092D\u0940 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u092A\u0921\u093C \u0938\u0915\u0924\u093E \u0939\u0948\u0964" }
    },
    {
      id: "empty-place",
      en: { title: "Where the bottom number is shorter", prompt: "Put out 178 as 1 hundred, 7 bundles and 8 loose sticks. Take away 5. Ask what happened to the bundles and the hundred. Nobody touched them, so they are still there and they belong in the answer. An empty place below means nothing is taken from that pile." },
      hi: { title: "\u091C\u0939\u093E\u0901 \u0928\u0940\u091A\u0947 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u091B\u094B\u091F\u0940 \u0939\u094B", prompt: "178 \u0915\u0947 \u0932\u093F\u090F 1 \u0938\u0948\u0915\u0921\u093C\u093E, 7 \u092C\u0902\u0921\u0932 \u0914\u0930 8 \u0916\u0941\u0932\u0940 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0930\u0916\u093F\u090F\u0964 \u0907\u0928\u092E\u0947\u0902 \u0938\u0947 5 \u0918\u091F\u093E\u0907\u090F\u0964 \u092A\u0942\u091B\u093F\u090F: \u092C\u0902\u0921\u0932\u094B\u0902 \u0914\u0930 \u0938\u0948\u0915\u0921\u093C\u0947 \u0915\u093E \u0915\u094D\u092F\u093E \u0939\u0941\u0906? \u0909\u0928\u094D\u0939\u0947\u0902 \u0915\u093F\u0938\u0940 \u0928\u0947 \u091B\u0941\u0906 \u0928\u0939\u0940\u0902, \u0907\u0938\u0932\u093F\u090F \u0935\u0947 \u0935\u0939\u0940\u0902 \u0939\u0948\u0902 \u0914\u0930 \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 \u092D\u0940 \u0906\u090F\u0901\u0917\u0947\u0964 \u0928\u0940\u091A\u0947 \u0916\u093C\u093E\u0932\u0940 \u091C\u0917\u0939 \u0915\u093E \u092E\u0924\u0932\u092C \u0939\u0948 \u0915\u093F \u0909\u0938 \u0922\u0947\u0930\u0940 \u092E\u0947\u0902 \u0938\u0947 \u0915\u0941\u091B \u0928\u0939\u0940\u0902 \u0918\u091F\u093E\u0928\u093E\u0964" }
    },
    {
      id: "equal-digits",
      en: { title: "When the two digits are the same", prompt: "Put out 4 sticks and take away 4. Ask how many are left and how we write that. Then write 40 and 4 and ask what the 0 is doing. It keeps the other digit in its place, so it has to be written. Taking 4 from 4 needs no borrowing: there were enough." },
      hi: { title: "\u091C\u092C \u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0902", prompt: "4 \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u0930\u0916\u093F\u090F \u0914\u0930 \u091A\u093E\u0930\u094B\u0902 \u0918\u091F\u093E \u0926\u0940\u091C\u093F\u090F\u0964 \u092A\u0942\u091B\u093F\u090F: \u0915\u093F\u0924\u0928\u0940 \u092C\u091A\u0940\u0902, \u0914\u0930 \u0907\u0938\u0947 \u0915\u0948\u0938\u0947 \u0932\u093F\u0916\u0924\u0947 \u0939\u0948\u0902? \u092B\u093F\u0930 40 \u0914\u0930 4 \u0932\u093F\u0916\u093F\u090F \u0914\u0930 \u092A\u0942\u091B\u093F\u090F \u0915\u093F 0 \u0915\u094D\u092F\u093E \u0915\u0930 \u0930\u0939\u093E \u0939\u0948\u0964 \u0935\u0939 \u0926\u0942\u0938\u0930\u0947 \u0905\u0902\u0915 \u0915\u094B \u0909\u0938\u0915\u0940 \u091C\u0917\u0939 \u092A\u0930 \u0930\u0916\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u0909\u0938\u0947 \u0932\u093F\u0916\u0928\u093E \u091C\u093C\u0930\u0942\u0930\u0940 \u0939\u0948\u0964 4 \u092E\u0947\u0902 \u0938\u0947 4 \u0918\u091F\u093E\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0909\u0927\u093E\u0930 \u0928\u0939\u0940\u0902 \u091A\u093E\u0939\u093F\u090F, \u0924\u0940\u0932\u093F\u092F\u093E\u0901 \u092A\u0942\u0930\u0940 \u0925\u0940\u0902\u0964" }
    },
    {
      id: "read-the-sign",
      en: { title: "Reading the sign first", prompt: "Before any writing, ask the child to read the sum aloud and say whether the answer will be more or less than the top number. Then let them do it. When the answer is written, ask the same question again and let them check it themselves." },
      hi: { title: "\u092A\u0939\u0932\u0947 \u091A\u093F\u0939\u094D\u0928 \u092A\u0922\u093C\u0928\u093E", prompt: "\u0932\u093F\u0916\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u092C\u091A\u094D\u091A\u0947 \u0938\u0947 \u0938\u0935\u093E\u0932 \u091C\u093C\u094B\u0930 \u0938\u0947 \u092A\u0922\u093C\u0935\u093E\u0907\u090F \u0914\u0930 \u092A\u0942\u091B\u093F\u090F \u0915\u093F \u0909\u0924\u094D\u0924\u0930 \u090A\u092A\u0930 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u0938\u0947 \u091C\u093C\u094D\u092F\u093E\u0926\u093E \u0939\u094B\u0917\u093E \u092F\u093E \u0915\u092E\u0964 \u092B\u093F\u0930 \u0938\u0935\u093E\u0932 \u0915\u0930\u0928\u0947 \u0926\u0940\u091C\u093F\u090F\u0964 \u0909\u0924\u094D\u0924\u0930 \u0932\u093F\u0916\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u092F\u0939\u0940 \u092C\u093E\u0924 \u092B\u093F\u0930 \u092A\u0942\u091B\u093F\u090F \u0914\u0930 \u0909\u0938\u0947 \u0916\u093C\u0941\u0926 \u091C\u093E\u0901\u091A\u0928\u0947 \u0926\u0940\u091C\u093F\u090F\u0964" }
    }
  ],
  methods: [
    {
      id: "smaller-from-larger",
      lesson: "top-too-small",
      words: { en: "taking the smaller digit from the larger in every column", hi: "\u0939\u0930 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E, \u091A\u093E\u0939\u0947 \u092C\u0921\u093C\u093E \u0905\u0902\u0915 \u0928\u0940\u091A\u0947 \u0939\u094B" },
      rules: { column: [{ if: "less", do: "writeDifference" }], rank: 5 },
      example: { top: 253, bottom: 118, right: "135", written: "145" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "SMALLER/FROM/LARGER", page: 39, examplePage: 40, examples: [{ top: 253, bottom: 118, answer: "145" }], seen: { alone: 103, withOthers: 12, of: 1147 } }, { report: "vanlehn-1982", name: "SMALLER/FROM/LARGER", page: 41, examples: [{ top: 81, bottom: 38, answer: "57" }], seen: { alone: 106, withOthers: 18, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "14222" }] }]
    },
    {
      id: "stops-at-zero",
      lesson: "neighbour-is-zero",
      words: { en: "adding the borrowed ten but lowering nothing when the next digit is 0", hi: "\u092A\u0921\u093C\u094B\u0938 \u092E\u0947\u0902 0 \u0939\u094B \u0924\u094B \u0926\u0938 \u091C\u094B\u0921\u093C \u0932\u0947\u0928\u093E, \u092A\u0930 \u0915\u093F\u0938\u0940 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero", do: "skip" }], rank: 3 },
      example: { top: 203, bottom: 178, right: "25", written: "35" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "STOPS/BORROW/AT/ZERO", page: 40, examples: [{ top: 203, bottom: 178, answer: "35" }], seen: { alone: 34, withOthers: 30, of: 1147 } }, { report: "vanlehn-1982", name: "STOPS/BORROW/AT/ZERO", page: 41, examples: [{ top: 404, bottom: 187, answer: "227" }], seen: { alone: 34, withOthers: 33, of: 1138 } }]
    },
    {
      id: "across-zero",
      lesson: "neighbour-is-zero",
      words: { en: "jumping over a 0 to borrow from the digit beyond it, and leaving the 0 as it was", hi: "0 \u0915\u094B \u091B\u094B\u0921\u093C\u0915\u0930 \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 \u0935\u093E\u0932\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u0914\u0930 0 \u0915\u094B \u0935\u0948\u0938\u093E \u0939\u0940 \u0930\u0939\u0928\u0947 \u0926\u0947\u0928\u093E" },
      rules: { take: [{ if: "topZero", do: "left" }], rank: 3 },
      example: { top: 303, bottom: 78, right: "225", written: "135" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ACROSS/ZERO", page: 32, examples: [{ top: 303, bottom: 78, answer: "135" }], seen: { alone: 13, withOthers: 29, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ACROSS/ZERO", page: 37, examples: [{ top: 904, bottom: 7, answer: "807" }, { top: 904, bottom: 237, answer: "577" }], seen: { alone: 18, withOthers: 33, of: 1138 } }, { report: "bbn-1977", page: 109, examples: [{ top: 15300, bottom: 9522, answer: "5688" }] }]
    },
    {
      id: "zero-take-n-is-n",
      lesson: "zero-facts",
      words: { en: "writing the bottom digit when the top digit is 0 (0 \u2212 4 written as 4)", hi: "\u090A\u092A\u0930 0 \u0939\u094B \u0924\u094B \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0939\u0940 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E (0 \u2212 4 \u0915\u093E \u0909\u0924\u094D\u0924\u0930 4)" },
      rules: { column: [{ if: "topZero", do: "writeBottom" }] },
      example: { top: 140, bottom: 21, right: "119", written: "121" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DIFF/0-N=N", page: 37, examples: [{ top: 140, bottom: 21, answer: "121" }], seen: { alone: 1, withOthers: 37, of: 1147 } }, { report: "vanlehn-1982", name: "DIFF/0-N=N", page: 40, examples: [{ top: 80, bottom: 27, answer: "67" }], seen: { alone: 2, withOthers: 38, of: 1138 } }, { report: "bbn-1977", page: 109, examples: [{ top: 15300, bottom: 9522, answer: "5822" }] }]
    },
    {
      id: "no-reduce",
      lesson: "neighbour-one-less",
      words: { en: "borrowing ten but never making the next digit one less", hi: "\u0926\u0938 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u092A\u0930 \u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { noTake: true, rank: 3 },
      example: { top: 143, bottom: 28, right: "115", written: "125" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "BORROW/NO/DECREMENT", page: 34, examplePage: 35, examples: [{ top: 143, bottom: 28, answer: "125" }], seen: { alone: 10, withOthers: 8, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/NO/DECREMENT", page: 38, examples: [{ top: 62, bottom: 44, answer: "28" }], seen: { alone: 12, withOthers: 10, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "16888" }] }]
    },
    {
      id: "across-zero-over-zero",
      lesson: "neighbour-is-zero",
      words: { en: "jumping over a 0 to borrow when there is a 0 below it too", hi: "\u090A\u092A\u0930 \u0914\u0930 \u0928\u0940\u091A\u0947 \u0926\u094B\u0928\u094B\u0902 \u091C\u0917\u0939 0 \u0939\u094B, \u0924\u094B \u0909\u0938\u0947 \u091B\u094B\u0921\u093C\u0915\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { take: [{ if: "topZero bottomZero", do: "left" }], rank: 2 },
      example: { top: 303, bottom: 208, right: "95", written: "5" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ACROSS/ZERO/OVER/ZERO", page: 32, examples: [{ top: 303, bottom: 208, answer: "5" }], seen: { alone: 1, withOthers: 14, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ACROSS/ZERO/OVER/ZERO", page: 37, examples: [{ top: 802, bottom: 304, answer: "308" }], seen: { alone: 1, withOthers: 18, of: 1138 } }],
      note: "For 802 \u2212 304 the 1982 report prints 308. Its own rule gives 408, so the printed answer looks like a misprint."
    },
    {
      id: "zero-take-n-is-n-unless-changed",
      lesson: "zero-facts",
      words: { en: "writing the bottom digit when the top digit is 0, except where the 0 came from lending", hi: "\u090A\u092A\u0930 \u092A\u0939\u0932\u0947 \u0938\u0947 0 \u0939\u094B \u0924\u094B \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E, \u092A\u0930 \u0909\u0927\u093E\u0930 \u0926\u0947\u0928\u0947 \u0938\u0947 \u092C\u0928\u0947 0 \u092A\u0930 \u0910\u0938\u093E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { column: [{ if: "topZero !changed", do: "writeBottom" }] },
      example: { top: 80, bottom: 25, right: "55", written: "65" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "0-N=N/EXCEPT/AFTER/BORROW", page: 31, examples: [{ top: 80, bottom: 25, answer: "65" }], seen: { alone: 4, withOthers: 7, of: 1147 } }, { report: "vanlehn-1982", name: "0-N=N/EXCEPT/AFTER/BORROW", page: 36, examples: [{ top: 906, bottom: 484, answer: "582" }], seen: { alone: 3, withOthers: 14, of: 1138 } }]
    },
    {
      id: "from-zero-is-nine",
      lesson: "neighbour-is-zero",
      words: { en: "turning a 0 into 9 when borrowing from it, without going on to the next digit", hi: "0 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 9 \u092C\u0928\u093E \u0926\u0947\u0928\u093E, \u092A\u0930 \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero", do: "set9" }], rank: 3 },
      example: { top: 103, bottom: 45, right: "58", written: "158" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/ZERO", page: 34, examples: [{ top: 103, bottom: 45, answer: "158" }], seen: { alone: 10, withOthers: 4, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/FROM/ZERO", page: 38, examples: [{ top: 306, bottom: 187, answer: "219" }, { top: 3006, bottom: 1807, answer: "1299" }, { top: 103, bottom: 45, answer: "158" }], seen: { alone: 11, withOthers: 4, of: 1138 } }, { report: "bbn-1977", page: 109, examples: [{ top: 15300, bottom: 9522, answer: "5878" }] }]
    },
    {
      id: "once-then-smaller-from-larger",
      lesson: "top-too-small",
      words: { en: "borrowing once, then taking the smaller digit from the larger in the later columns", hi: "\u090F\u0915 \u092C\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u092B\u093F\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E" },
      rules: { column: [{ if: "less borrowedBefore", do: "writeDifference" }], rank: 4 },
      example: { top: 133, bottom: 38, right: "95", written: "115" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ONCE/THEN/SMALLER/FROM/LARGER", page: 35, examples: [{ top: 133, bottom: 38, answer: "115" }], seen: { alone: 0, withOthers: 12, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ONCE/THEN/SMALLER/FROM/LARGER", page: 38, examples: [{ top: 7127, bottom: 2389, answer: "5278" }], seen: { alone: 1, withOthers: 13, of: 1138 } }]
    },
    {
      id: "across-zero-over-blank",
      lesson: "neighbour-is-zero",
      words: { en: "jumping over a 0 to borrow when there is nothing below it", hi: "\u091C\u093F\u0938 0 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0932\u093F\u0916\u093E \u0939\u094B, \u0909\u0938\u0947 \u091B\u094B\u0921\u093C\u0915\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { take: [{ if: "topZero bottomBlank", do: "left" }], rank: 2 },
      example: { top: 103, bottom: 8, right: "95", written: "5" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ACROSS/ZERO/OVER/BLANK", page: 32, examples: [{ top: 103, bottom: 8, answer: "5" }], seen: { alone: 0, withOthers: 10, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ACROSS/ZERO/OVER/BLANK", page: 37, examples: [{ top: 402, bottom: 6, answer: "306" }], seen: { alone: 1, withOthers: 12, of: 1138 } }]
    },
    {
      id: "zero-take-n-is-zero",
      lesson: "zero-facts",
      words: { en: "writing 0 when the top digit is 0 (0 \u2212 4 written as 0)", hi: "\u090A\u092A\u0930 0 \u0939\u094B \u0924\u094B \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 \u092D\u0940 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E (0 \u2212 4 \u0915\u093E \u0909\u0924\u094D\u0924\u0930 0)" },
      rules: { column: [{ if: "topZero", do: "writeZero" }] },
      example: { top: 140, bottom: 21, right: "119", written: "120" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DIFF/0-N=0", page: 37, examples: [{ top: 140, bottom: 21, answer: "120" }], seen: { alone: 0, withOthers: 10, of: 1147 } }, { report: "vanlehn-1982", name: "DIFF/0-N=0", page: 39, examples: [{ top: 40, bottom: 21, answer: "20" }], seen: { alone: 0, withOthers: 12, of: 1138 } }, { report: "bbn-1977", page: 109, examples: [{ top: 15300, bottom: 9522, answer: "5800" }] }]
    },
    {
      id: "reduce-only-if-bottom-smaller",
      lesson: "neighbour-one-less",
      words: { en: "making the next digit one less only when the digit below it is smaller", hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0924\u092D\u0940 \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E \u091C\u092C \u0909\u0938\u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0909\u0938\u0938\u0947 \u091B\u094B\u091F\u093E \u0939\u094B" },
      rules: { take: [{ if: "lessOrEqual", do: "skip" }], rank: 2 },
      example: { top: 563, bottom: 388, right: "175", written: "185" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/DON'T/DECREMENT/UNLESS/BOTTOM/SMALLER", page: 33, examples: [{ top: 563, bottom: 388, answer: "185" }], seen: { alone: 2, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/DON'T/DECREMENT/UNLESS/BOTTOM/SMALLER", page: 37, examples: [{ top: 732, bottom: 484, answer: "258" }, { top: 732, bottom: 434, answer: "308" }], seen: { alone: 7, withOthers: 2, of: 1138 } }]
    },
    {
      id: "no-reduce-top-smaller",
      lesson: "neighbour-one-less",
      words: { en: "leaving the next digit as it is when it is smaller than the digit below it", hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u093E \u0905\u0902\u0915 \u0905\u092A\u0928\u0947 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u091B\u094B\u091F\u093E \u0939\u094B, \u0924\u094B \u0909\u0938\u0947 \u090F\u0915 \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "less", do: "skip" }], rank: 2 },
      example: { top: 563, bottom: 388, right: "175", written: "185" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/DON'T/DECREMENT/TOP/SMALLER", page: 33, examples: [{ top: 563, bottom: 388, answer: "185" }], seen: { alone: 2, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/DON'T/DECREMENT/TOP/SMALLER", page: 37, examples: [{ top: 732, bottom: 484, answer: "258" }, { top: 732, bottom: 434, answer: "298" }], seen: { alone: 2, withOthers: 6, of: 1138 } }]
    },
    {
      id: "quit-at-blank",
      lesson: "empty-place",
      words: { en: "stopping where the bottom number ends", hi: "\u091C\u0939\u093E\u0901 \u0928\u0940\u091A\u0947 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u0916\u093C\u0924\u094D\u092E \u0939\u094B\u0924\u0940 \u0939\u0948, \u0935\u0939\u0940\u0902 \u0930\u0941\u0915 \u091C\u093E\u0928\u093E" },
      rules: { first: [{ if: "bottomBlank", do: "stop" }] },
      example: { top: 178, bottom: 59, right: "119", written: "19" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "QUIT/WHEN/BOTTOM/BLANK", page: 39, examples: [{ top: 178, bottom: 59, answer: "19" }], seen: { alone: 0, withOthers: 5, of: 1147 } }, { report: "vanlehn-1982", name: "QUIT/WHEN/BOTTOM/BLANK", page: 41, examples: [{ top: 439, bottom: 4, answer: "5" }], seen: { alone: 2, withOthers: 6, of: 1138 } }]
    },
    {
      id: "no-reduce-except-last",
      lesson: "neighbour-one-less",
      words: { en: "making the next digit one less only when it is the leftmost digit", hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0924\u092D\u0940 \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E \u091C\u092C \u0935\u0939 \u0938\u092C\u0938\u0947 \u092C\u093E\u092F\u093E\u0901 \u0905\u0902\u0915 \u0939\u094B" },
      rules: { take: [{ if: "!last", do: "skip" }], rank: 3 },
      example: { top: 313, bottom: 228, right: "85", written: "95" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/NO/DECREMENT/EXCEPT/LAST", page: 35, examples: [{ top: 313, bottom: 228, answer: "95" }], seen: { alone: 4, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/NO/DECREMENT/EXCEPT/LAST", page: 38, examples: [{ top: 6262, bottom: 4444, answer: "1828" }], seen: { alone: 6, withOthers: 1, of: 1138 } }]
    },
    {
      id: "zero-becomes-ten",
      lesson: "neighbour-is-zero",
      words: { en: "turning a 0 into 10 when borrowing, and not taking the one away from that 10", hi: "0 \u0915\u094B 10 \u092C\u0928\u093E \u0932\u0947\u0928\u093E, \u092A\u0930 \u0909\u0938 10 \u092E\u0947\u0902 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0926\u093F\u092F\u093E \u0939\u0941\u0906 \u090F\u0915 \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero", do: "left set10" }], rank: 3 },
      example: { top: 603, bottom: 138, right: "465", written: "475" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DON'T/DECREMENT/ZERO", page: 38, examples: [{ top: 603, bottom: 138, answer: "475" }], seen: { alone: 3, withOthers: 4, of: 1147 } }, { report: "vanlehn-1982", name: "DON'T/DECREMENT/ZERO", page: 40, examples: [{ top: 506, bottom: 318, answer: "198" }], seen: { alone: 4, withOthers: 3, of: 1138 } }, { report: "bbn-1977", page: 109, examples: [{ top: 15300, bottom: 9522, answer: "5788" }] }]
    },
    {
      id: "zero-n-n-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing the bottom digit when the top digit has become 0 after lending", hi: "\u0909\u0927\u093E\u0930 \u0926\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u090A\u092A\u0930 0 \u092C\u091A \u091C\u093E\u090F, \u0924\u094B \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "topZero changed", do: "writeBottom" }] },
      example: { top: 113, bottom: 28, right: "85", written: "125" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "0-N=N/AFTER/BORROW", page: 31, examples: [{ top: 113, bottom: 28, answer: "125" }], seen: { alone: 1, withOthers: 6, of: 1147 } }, { report: "vanlehn-1982", name: "0-N=N/AFTER/BORROW", page: 36, examples: [{ top: 512, bottom: 136, answer: "436" }], seen: { alone: 1, withOthers: 6, of: 1138 } }]
    },
    {
      id: "ignore-leftmost-one",
      lesson: "empty-place",
      words: { en: "leaving out a 1 at the far left that has nothing below it", hi: "\u0938\u092C\u0938\u0947 \u092C\u093E\u090F\u0901 \u0935\u093E\u0932\u0947 1 \u0915\u094B, \u091C\u093F\u0938\u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B, \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 \u0928 \u0932\u093F\u0916\u0928\u093E" },
      rules: { first: [{ if: "bottomBlank topOne last", do: "stop" }] },
      example: { top: 188, bottom: 33, right: "155", written: "55" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "IGNORE/LEFTMOST/ONE/OVER/BLANK", page: 39, examples: [{ top: 188, bottom: 33, answer: "55" }], seen: { alone: 0, withOthers: 6, of: 1147 } }, { report: "vanlehn-1982", name: "IGNORE/LEFTMOST/ONE/OVER/BLANK", page: 40, examples: [{ top: 143, bottom: 22, answer: "21" }], seen: { alone: 1, withOthers: 6, of: 1138 } }]
    },
    {
      id: "always-from-leftmost",
      lesson: "neighbour-one-less",
      words: { en: "always borrowing from the leftmost digit", hi: "\u0939\u0930 \u092C\u093E\u0930 \u0938\u092C\u0938\u0947 \u092C\u093E\u090F\u0901 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { takeFrom: "leftmost" },
      example: { top: 602, bottom: 137, right: "465", written: "375" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "ALWAYS/BORROW/LEFT", page: 32, examples: [{ top: 602, bottom: 137, answer: "375" }], seen: { alone: 6, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "ALWAYS/BORROW/LEFT", page: 36, examples: [{ top: 733, bottom: 216, answer: "427" }], seen: { alone: 6, withOthers: 0, of: 1138 } }]
    },
    {
      id: "one-one-zero-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing 0 for 1 over 1, although the top 1 has already lent one", hi: "\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 1 \u0939\u094B \u0924\u094B 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E, \u091C\u092C\u0915\u093F \u090A\u092A\u0930 \u0915\u093E 1 \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u0948" },
      rules: { column: [{ if: "topZero changed wasEqual", do: "writeZero" }], rank: 0 },
      example: { top: 113, bottom: 18, right: "95", written: "105" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "1-1=0/AFTER/BORROW", page: 31, examples: [{ top: 113, bottom: 18, answer: "105" }], seen: { alone: 1, withOthers: 7, of: 1147 } }, { report: "vanlehn-1982", name: "1-1=0/AFTER/BORROW", page: 36, examples: [{ top: 812, bottom: 518, answer: "304" }], seen: { alone: 1, withOthers: 5, of: 1138 } }]
    },
    {
      id: "into-one-is-ten",
      lesson: "digit-that-gave",
      words: { en: "counting a 1 as 10 instead of 11 after borrowing for it", hi: "1 \u0915\u0947 \u0932\u093F\u090F \u0909\u0927\u093E\u0930 \u0932\u0947\u0915\u0930 \u0909\u0938\u0947 11 \u0915\u0940 \u091C\u0917\u0939 10 \u092E\u093E\u0928\u0928\u093E" },
      rules: { add: [{ if: "topOne", do: "set10" }] },
      example: { top: 321, bottom: 89, right: "232", written: "221" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/INTO/ONE=TEN", page: 34, examples: [{ top: 321, bottom: 89, answer: "221" }], seen: { alone: 0, withOthers: 5, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/INTO/ONE=TEN", page: 38, examples: [{ top: 71, bottom: 38, answer: "32" }], seen: { alone: 0, withOthers: 6, of: 1138 } }]
    },
    {
      id: "forget-over-blank",
      lesson: "neighbour-one-less",
      words: { en: "leaving the next digit as it is when there is nothing below it", hi: "\u091C\u093F\u0938 \u0905\u0902\u0915 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B, \u0909\u0938\u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0915\u0930 \u092D\u0940 \u0909\u0938\u0947 \u090F\u0915 \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "bottomBlank", do: "skip" }], rank: 2 },
      example: { top: 143, bottom: 88, right: "55", written: "155" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "FORGET/BORROW/OVER/BLANKS", page: 38, examples: [{ top: 143, bottom: 88, answer: "155" }], seen: { alone: 1, withOthers: 3, of: 1147 } }, { report: "vanlehn-1982", name: "FORGET/BORROW/OVER/BLANKS", page: 40, examples: [{ top: 347, bottom: 9, answer: "348" }], seen: { alone: 1, withOthers: 5, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "15778" }] }]
    },
    {
      id: "equal-after-take-borrows",
      lesson: "equal-digits",
      words: { en: "borrowing once more when the two digits have become equal after lending", hi: "\u0909\u0927\u093E\u0930 \u0926\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B \u091C\u093E\u090F\u0901, \u0924\u094B \u092B\u093F\u0930 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { column: [{ if: "equal changed !last", do: "borrow" }], rank: 2 },
      example: { top: 1073, bottom: 168, right: "905", written: "8105" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "N-N/AFTER/BORROW/CAUSES/BORROW", page: 39, examples: [{ top: 1073, bottom: 168, answer: "8105" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "N-N/AFTER/BORROW/CAUSES/BORROW", page: 41, examples: [{ top: 953, bottom: 147, answer: "7106" }], seen: { alone: 0, withOthers: 6, of: 1138 } }]
    },
    {
      id: "only-from-top-smaller",
      lesson: "neighbour-one-less",
      words: { en: "borrowing only from a column where the top digit is the smaller one", hi: "\u0909\u0927\u093E\u0930 \u0938\u093F\u0930\u094D\u092B\u093C \u0909\u0938 \u0915\u0949\u0932\u092E \u0938\u0947 \u0932\u0947\u0928\u093E \u091C\u0939\u093E\u0901 \u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u091B\u094B\u091F\u093E \u0939\u094B" },
      rules: { takeFrom: "topSmaller" },
      example: { top: 9283, bottom: 3566, right: "5717", written: "5627" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ONLY/FROM/TOP/SMALLER", page: 42, examples: [{ top: 9283, bottom: 3566, answer: "5627" }], seen: { alone: 1, withOthers: 3, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ONLY/FROM/TOP/SMALLER", page: 38, examples: [{ top: 9283, bottom: 3566, answer: "5627" }], seen: { alone: 1, withOthers: 5, of: 1138 } }]
    },
    {
      id: "zero-n-zero-unless-changed",
      lesson: "zero-facts",
      words: { en: "writing 0 when the top digit is 0, except where the 0 came from lending", hi: "\u090A\u092A\u0930 \u092A\u0939\u0932\u0947 \u0938\u0947 0 \u0939\u094B \u0924\u094B \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 0 \u0932\u093F\u0916\u0928\u093E, \u092A\u0930 \u0909\u0927\u093E\u0930 \u0926\u0947\u0928\u0947 \u0938\u0947 \u092C\u0928\u0947 0 \u092A\u0930 \u0910\u0938\u093E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { column: [{ if: "topZero !changed", do: "writeZero" }] },
      example: { top: 80, bottom: 25, right: "55", written: "60" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "0-N=0/EXCEPT/AFTER/BORROW", page: 31, examples: [{ top: 80, bottom: 25, answer: "60" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "0-N=0/EXCEPT/AFTER/BORROW", page: 36, examples: [{ top: 906, bottom: 484, answer: "502" }], seen: { alone: 0, withOthers: 5, of: 1138 } }]
    },
    {
      id: "zero-n-and-small-large-zero",
      lesson: "top-too-small",
      words: { en: "writing 0 where the top digit is too small, and the bottom digit where the top digit is 0", hi: "\u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u091B\u094B\u091F\u093E \u092A\u0921\u093C\u0947 \u0924\u094B 0 \u0932\u093F\u0916\u0928\u093E, \u0914\u0930 \u090A\u092A\u0930 0 \u0939\u094B \u0924\u094B \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0932\u093F\u0916\u0928\u093E" },
      rules: { column: [{ if: "topZero", do: "writeBottom" }, { if: "less", do: "writeZero" }], rank: 5 },
      example: { top: 204, bottom: 119, right: "85", written: "110" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "BORROW/DIFF/0-N=N&SMALL-LARGE=0", page: 33, examples: [{ top: 204, bottom: 119, answer: "110" }], seen: { alone: 4, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/DIFF/0-N=N&SMALL-LARGE=0", page: 37, examples: [{ top: 304, bottom: 179, answer: "270" }], seen: { alone: 5, withOthers: 0, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "10022" }] }]
    },
    {
      id: "stops-at-several-zeros",
      lesson: "neighbour-is-zero",
      words: { en: "adding the borrowed ten but lowering nothing when two or more zeros come in a row", hi: "\u090F\u0915 \u0938\u093E\u0925 \u0926\u094B \u092F\u093E \u091C\u093C\u094D\u092F\u093E\u0926\u093E 0 \u0939\u094B\u0902 \u0924\u094B \u0926\u0938 \u091C\u094B\u0921\u093C \u0932\u0947\u0928\u093E, \u092A\u0930 \u0915\u093F\u0938\u0940 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero nextTopZero", do: "skip" }], rank: 2 },
      example: { top: 1003, bottom: 358, right: "645", written: "655" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "STOPS/BORROW/AT/MULTIPLE/ZERO", page: 40, examples: [{ top: 1003, bottom: 358, answer: "655" }], seen: { alone: 2, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "STOPS/BORROW/AT/MULTIPLE/ZERO", page: 41, examples: [{ top: 4004, bottom: 9, answer: "4005" }], seen: { alone: 4, withOthers: 1, of: 1138 } }]
    },
    {
      id: "smaller-from-larger-instead-of-zero",
      lesson: "neighbour-is-zero",
      words: { en: "taking the smaller digit from the larger when the next digit is 0", hi: "\u092A\u0921\u093C\u094B\u0938 \u092E\u0947\u0902 0 \u0939\u094B \u0924\u094B \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E" },
      rules: { column: [{ if: "less nextTopZero", do: "writeDifference" }], rank: 4 },
      example: { top: 101, bottom: 56, right: "45", written: "55" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "SMALLER/FROM/LARGER/INSTEAD/OF/BORROW/FROM/ZERO", page: 40, examples: [{ top: 101, bottom: 56, answer: "55" }], seen: { alone: 0, withOthers: 5, of: 1147 } }, { report: "vanlehn-1982", name: "SMALLER/FROM/LARGER/INSTEAD/OF/BORROW/FROM/ZERO", page: 41, examples: [{ top: 306, bottom: 8, answer: "302" }, { top: 306, bottom: 148, answer: "162" }], seen: { alone: 0, withOthers: 5, of: 1138 } }]
    },
    {
      id: "one-one-one-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing 1 for 1 over 1 after the top 1 has lent one", hi: "\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 1 \u0939\u094B \u0914\u0930 \u090A\u092A\u0930 \u0915\u093E 1 \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u094B, \u0924\u094B 1 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "topZero changed wasEqual", do: "writeBottom" }], rank: 0 },
      example: { top: 113, bottom: 18, right: "95", written: "115" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "1-1=1/AFTER/BORROW", page: 31, examples: [{ top: 113, bottom: 18, answer: "115" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "1-1=1/AFTER/BORROW", page: 36, examples: [{ top: 812, bottom: 518, answer: "314" }], seen: { alone: 1, withOthers: 4, of: 1138 } }]
    },
    {
      id: "smaller-from-larger-when-changed",
      lesson: "top-too-small",
      words: { en: "taking the smaller digit from the larger in a column that has already lent one", hi: "\u091C\u094B \u0915\u0949\u0932\u092E \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u0948, \u0909\u0938\u092E\u0947\u0902 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E" },
      rules: { column: [{ if: "less changed", do: "writeDifference" }], rank: 4 },
      example: { top: 133, bottom: 38, right: "95", written: "115" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "SMALLER/FROM/LARGER/WHEN/BORROWED/FROM", page: 40, examples: [{ top: 133, bottom: 38, answer: "115" }], seen: { alone: 0, withOthers: 7, of: 1147 } }, { report: "vanlehn-1982", name: "SMALLER/FROM/LARGER/WHEN/BORROWED/FROM", page: 41, examples: [{ top: 824, bottom: 157, answer: "747" }], seen: { alone: 0, withOthers: 5, of: 1138 } }]
    },
    {
      id: "simple-stutter",
      lesson: "empty-place",
      words: { en: "taking a one-digit number away from every column", hi: "\u0928\u0940\u091A\u0947 \u090F\u0915 \u0939\u0940 \u0905\u0902\u0915 \u0939\u094B \u0924\u094B \u0909\u0938\u0947 \u0939\u0930 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u0938\u0947 \u0918\u091F\u093E\u0928\u093E" },
      rules: { whole: "simpleStutter" },
      example: { top: 348, bottom: 2, right: "346", written: "126" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "SIMPLE/PROBLEM/STUTTER/SUBTRACT", page: 42, examples: [{ top: 348, bottom: 2, answer: "126" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "SIMPLE/PROBLEM/STUTTER/SUBTRACT", page: 41, examples: [{ top: 348, bottom: 2, answer: "126" }], seen: { alone: 2, withOthers: 3, of: 1138 } }],
      note: "The 1985 report limits this to top numbers of three digits or more, the 1982 report to two or more. This follows 1985."
    },
    {
      id: "zero-n-zero-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing 0 when the top digit has become 0 after lending", hi: "\u0909\u0927\u093E\u0930 \u0926\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u090A\u092A\u0930 0 \u092C\u091A \u091C\u093E\u090F, \u0924\u094B \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "topZero changed", do: "writeZero" }] },
      example: { top: 113, bottom: 28, right: "85", written: "105" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "0-N=0/AFTER/BORROW", page: 31, examples: [{ top: 113, bottom: 28, answer: "105" }], seen: { alone: 2, withOthers: 3, of: 1147 } }, { report: "vanlehn-1982", name: "0-N=0/AFTER/BORROW", page: 36, examples: [{ top: 914, bottom: 486, answer: "508" }], seen: { alone: 2, withOthers: 2, of: 1138 } }]
    },
    {
      id: "stutter",
      lesson: "empty-place",
      words: { en: "repeating the leftmost bottom digit under the empty places", hi: "\u0928\u0940\u091A\u0947 \u0915\u0940 \u0916\u093C\u093E\u0932\u0940 \u091C\u0917\u0939\u094B\u0902 \u092A\u0930 \u092D\u0940 \u0928\u0940\u091A\u0947 \u0915\u093E \u0938\u092C\u0938\u0947 \u092C\u093E\u092F\u093E\u0901 \u0905\u0902\u0915 \u0926\u094B\u0939\u0930\u093E\u0915\u0930 \u0918\u091F\u093E\u0928\u093E" },
      rules: { whole: "stutter" },
      example: { top: 4369, bottom: 22, right: "4347", written: "2147" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "STUTTER/SUBTRACT", page: 42, examples: [{ top: 4369, bottom: 22, answer: "2147" }], seen: { alone: 2, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "STUTTER/SUBTRACT", page: 41, examples: [{ top: 4369, bottom: 22, answer: "2147" }], seen: { alone: 2, withOthers: 2, of: 1138 } }]
    },
    {
      id: "skip-equal",
      lesson: "neighbour-one-less",
      words: { en: "passing over a digit that equals the one below it, and borrowing from the digit beyond", hi: "\u091C\u093F\u0938 \u0905\u0902\u0915 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0935\u0939\u0940 \u0905\u0902\u0915 \u0939\u094B, \u0909\u0938\u0947 \u091B\u094B\u0921\u093C\u0915\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { take: [{ if: "equal", do: "left" }], rank: 2 },
      example: { top: 293, bottom: 198, right: "95", written: "5" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/SKIP/EQUAL", page: 35, examples: [{ top: 293, bottom: 198, answer: "5" }], seen: { alone: 0, withOthers: 4, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/SKIP/EQUAL", page: 39, examples: [{ top: 923, bottom: 427, answer: "406" }], seen: { alone: 0, withOthers: 4, of: 1138 } }]
    },
    {
      id: "all-zeros-nine",
      lesson: "neighbour-is-zero",
      words: { en: "turning every 0 in a row into 9, even the one that needed the ten", hi: "\u090F\u0915 \u0938\u093E\u0925 \u0906\u090F \u0938\u092D\u0940 0 \u0915\u094B 9 \u092C\u0928\u093E \u0926\u0947\u0928\u093E, \u0909\u0938 0 \u0915\u094B \u092D\u0940 \u091C\u093F\u0938\u0947 \u0926\u0938 \u091A\u093E\u0939\u093F\u090F \u0925\u093E" },
      rules: { add: [{ if: "topZero nextWasZero", do: "set9" }] },
      example: { top: 400, bottom: 199, right: "201", written: "200" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DECREMENT/ALL/ON/MULTIPLE/ZERO", page: 36, examples: [{ top: 400, bottom: 199, answer: "200" }], seen: { alone: 3, withOthers: 3, of: 1147 } }, { report: "vanlehn-1982", name: "DECREMENT/ALL/ON/MULTIPLE/ZERO", page: 39, examples: [{ top: 600, bottom: 142, answer: "457" }], seen: { alone: 2, withOthers: 2, of: 1138 } }]
    },
    {
      id: "only-leftmost-zero-nine",
      lesson: "neighbour-is-zero",
      words: { en: "in a row of zeros, making the leftmost 9 and the others 10, and taking nothing from the digit beyond", hi: "\u090F\u0915 \u0938\u093E\u0925 \u0906\u090F 0 \u092E\u0947\u0902 \u0938\u092C\u0938\u0947 \u092C\u093E\u090F\u0901 \u0915\u094B 9 \u0914\u0930 \u092C\u093E\u0915\u093C\u0940 \u0915\u094B 10 \u092C\u0928\u093E\u0928\u093E, \u0914\u0930 \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero !nextTopZero", do: "set9" }, { if: "topZero", do: "set10 left" }], rank: 3 },
      example: { top: 1003, bottom: 958, right: "45", written: "1055" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DECREMENT/LEFTMOST/ZERO/ONLY", page: 36, examples: [{ top: 1003, bottom: 958, answer: "1055" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "DECREMENT/LEFTMOST/ZERO/ONLY", page: 39, examples: [{ top: 1003, bottom: 958, answer: "1055" }], seen: { alone: 2, withOthers: 2, of: 1138 } }]
    },
    {
      id: "zeros-by-place-right",
      lesson: "neighbour-is-zero",
      words: { en: "lowering the zeros in a row by 1, then 2, then 3, counting from the right", hi: "\u090F\u0915 \u0938\u093E\u0925 \u0906\u090F 0 \u0915\u094B \u0926\u093E\u090F\u0901 \u0938\u0947 \u0917\u093F\u0928\u0915\u0930 1, 2, 3 \u0915\u092E \u0915\u0930\u0924\u0947 \u091C\u093E\u0928\u093E" },
      rules: { whole: "zerosByRight" },
      example: { top: 8002, bottom: 1714, right: "6288", written: "6188" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DECREMENT/MULTIPLE/ZEROS/BY/NUMBER/TO/RIGHT", page: 42, examples: [{ top: 8002, bottom: 1714, answer: "6188" }], seen: { alone: 3, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "DECREMENT/MULTIPLE/ZEROS/BY/NUMBER/TO/RIGHT", page: 39, examples: [{ top: 8002, bottom: 1714, answer: "6188" }, { top: 30005, bottom: 7, answer: "27898" }], seen: { alone: 3, withOthers: 1, of: 1138 } }]
    },
    {
      id: "zero-n-n-from-zero",
      lesson: "neighbour-is-zero",
      words: { en: "writing the bottom digit when the top digit is 0 and the next digit is 0 too", hi: "\u090A\u092A\u0930 0 \u0939\u094B \u0914\u0930 \u092A\u0921\u093C\u094B\u0938 \u092E\u0947\u0902 \u092D\u0940 0 \u0939\u094B, \u0924\u094B \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "topZero nextTopZero", do: "writeBottom" }] },
      example: { top: 1003, bottom: 892, right: "111", written: "291" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DIFF/0-N=N/WHEN/BORROW/FROM/ZERO", page: 37, examples: [{ top: 1003, bottom: 892, answer: "291" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "DIFF/0-N=N/WHEN/BORROW/FROM/ZERO", page: 40, examples: [{ top: 100, bottom: 32, answer: "72" }, { top: 400, bottom: 248, answer: "168" }], seen: { alone: 0, withOthers: 4, of: 1138 } }]
    },
    {
      id: "n-take-zero-is-zero",
      lesson: "zero-facts",
      words: { en: "writing 0 when the bottom digit is 0 (5 \u2212 0 written as 0)", hi: "\u0928\u0940\u091A\u0947 0 \u0939\u094B \u0924\u094B \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E (5 \u2212 0 \u0915\u093E \u0909\u0924\u094D\u0924\u0930 0)" },
      rules: { column: [{ if: "bottomZero", do: "writeZero" }] },
      example: { top: 403, bottom: 208, right: "195", written: "105" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DIFF/N-0=0", page: 37, examples: [{ top: 403, bottom: 208, answer: "105" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "DIFF/N-0=0", page: 40, examples: [{ top: 57, bottom: 20, answer: "30" }], seen: { alone: 0, withOthers: 4, of: 1138 } }]
    },
    {
      id: "no-zeros-written",
      lesson: "equal-digits",
      words: { en: "leaving the place empty when a column comes to 0", hi: "\u0915\u093F\u0938\u0940 \u0915\u0949\u0932\u092E \u0915\u093E \u0909\u0924\u094D\u0924\u0930 0 \u0906\u090F \u0924\u094B \u0935\u0939\u093E\u0901 \u0915\u0941\u091B \u0928 \u0932\u093F\u0916\u0928\u093E" },
      rules: { finish: "dropZeros" },
      example: { top: 24, bottom: 14, right: "10", written: "1" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DON'T/WRITE/ZERO", page: 42, examples: [{ top: 24, bottom: 14, answer: "1" }], seen: { alone: 1, withOthers: 3, of: 1147 } }, { report: "vanlehn-1982", name: "DON'T/WRITE/ZERO", page: 40, examples: [{ top: 24, bottom: 14, answer: "1" }], seen: { alone: 1, withOthers: 3, of: 1138 } }]
    },
    {
      id: "across-top-smaller",
      lesson: "neighbour-one-less",
      words: { en: "when the next digit is smaller than the one below it, borrowing from further on and lowering the wrong column", hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u093E \u0905\u0902\u0915 \u0905\u092A\u0928\u0947 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u091B\u094B\u091F\u093E \u0939\u094B \u0924\u094B \u0914\u0930 \u0906\u0917\u0947 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u0914\u0930 \u090F\u0915 \u0917\u093C\u0932\u0924 \u0915\u0949\u0932\u092E \u0938\u0947 \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "less", do: "plusTen causeLosesOne left" }, { if: "topZero bottomZero", do: "left" }, { if: "topZero bottomBlank", do: "left" }] },
      example: { top: 183, bottom: 95, right: "88", written: "97" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ACROSS/TOP/SMALLER/DECREMENTING/TO", page: 42, examples: [{ top: 183, bottom: 95, answer: "97" }], seen: { alone: 2, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ACROSS/TOP/SMALLER/DECREMENTING/TO", page: 37, examples: [{ top: 183, bottom: 95, answer: "97" }, { top: 513, bottom: 268, answer: "254" }], seen: { alone: 2, withOthers: 1, of: 1138 } }]
    },
    {
      id: "zeros-by-place-left",
      lesson: "neighbour-is-zero",
      words: { en: "lowering the zeros in a row by 1, then 2, then 3, counting from the left", hi: "\u090F\u0915 \u0938\u093E\u0925 \u0906\u090F 0 \u0915\u094B \u092C\u093E\u090F\u0901 \u0938\u0947 \u0917\u093F\u0928\u0915\u0930 1, 2, 3 \u0915\u092E \u0915\u0930\u0924\u0947 \u091C\u093E\u0928\u093E" },
      rules: { whole: "zerosByLeft" },
      example: { top: 8002, bottom: 1714, right: "6288", written: "6278" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DECREMENT/MULTIPLE/ZEROS/BY/NUMBER/TO/LEFT", page: 42, examples: [{ top: 8002, bottom: 1714, answer: "6278" }], seen: { alone: 1, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "DECREMENT/MULTIPLE/ZEROS/BY/NUMBER/TO/LEFT", page: 39, examples: [{ top: 8002, bottom: 1714, answer: "6278" }], seen: { alone: 2, withOthers: 1, of: 1138 } }]
    },
    {
      id: "skip-zero-over-blank",
      lesson: "neighbour-is-zero",
      words: { en: "adding the borrowed ten but lowering nothing when the next digit is a 0 with nothing below it", hi: "\u092A\u0921\u093C\u094B\u0938 \u092E\u0947\u0902 \u0910\u0938\u093E 0 \u0939\u094B \u091C\u093F\u0938\u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B, \u0924\u094B \u0926\u0938 \u091C\u094B\u0921\u093C \u0932\u0947\u0928\u093E, \u092A\u0930 \u0915\u093F\u0938\u0940 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero bottomBlank", do: "skip" }], rank: 2 },
      example: { top: 103, bottom: 8, right: "95", written: "105" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DON'T/DECREMENT/ZERO/OVER/BLANK", page: 38, examples: [{ top: 103, bottom: 8, answer: "105" }], seen: { alone: 4, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "DON'T/DECREMENT/ZERO/OVER/BLANK", page: 40, examples: [{ top: 305, bottom: 9, answer: "306" }], seen: { alone: 1, withOthers: 2, of: 1138 } }]
    },
    {
      id: "one-becomes-nine-and-on",
      lesson: "digit-that-gave",
      words: { en: "turning a 1 into 9 when borrowing from it, and then lowering the digit beyond as well", hi: "1 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 9 \u092C\u0928\u093E\u0928\u093E, \u0914\u0930 \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u092D\u0940 \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topOne !nextBottomBlank", do: "set9 leftIfAny" }], rank: 2 },
      example: { top: 313, bottom: 128, right: "185", written: "175" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DOUBLE/DECREMENT/ONE", page: 38, examples: [{ top: 313, bottom: 128, answer: "175" }], seen: { alone: 1, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "DOUBLE/DECREMENT/ONE", page: 40, examples: [{ top: 813, bottom: 515, answer: "288" }], seen: { alone: 1, withOthers: 2, of: 1138 } }]
    },
    {
      id: "from-zero-is-ten",
      lesson: "neighbour-is-zero",
      words: { en: "turning a 0 into 10 when borrowing from it, and taking nothing from the digit beyond", hi: "0 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 10 \u092C\u0928\u093E \u0926\u0947\u0928\u093E, \u0914\u0930 \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero", do: "set10" }], rank: 3 },
      example: { top: 800, bottom: 168, right: "632", written: "742" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/ZERO/IS/TEN", page: 34, examples: [{ top: 800, bottom: 168, answer: "742" }], seen: { alone: 1, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/FROM/ZERO/IS/TEN", page: 38, examples: [{ top: 604, bottom: 235, answer: "479" }], seen: { alone: 1, withOthers: 1, of: 1138 } }]
    },
    {
      id: "top-low-becomes-eight",
      lesson: "digit-that-gave",
      words: { en: "turning the next digit into 8 when it is not larger than the digit below it", hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u093E \u0905\u0902\u0915 \u0905\u092A\u0928\u0947 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u092C\u0921\u093C\u093E \u0928 \u0939\u094B, \u0924\u094B \u0909\u0938\u0947 8 \u092C\u0928\u093E \u0926\u0947\u0928\u093E" },
      rules: { take: [{ if: "lessOrEqual", do: "set8" }], rank: 2 },
      example: { top: 283, bottom: 198, right: "85", written: "95" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DECREMENT/TOP/LEQ/IS/EIGHT", page: 36, examples: [{ top: 283, bottom: 198, answer: "95" }], seen: { alone: 1, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "DECREMENT/TOP/LEQ/IS/EIGHT", page: 39, examples: [{ top: 4013, bottom: 995, answer: "3778" }], seen: { alone: 1, withOthers: 1, of: 1138 } }],
      note: "For 4013 \u2212 995 the 1982 report prints 3778. Its own rule gives 3998, so the printed answer looks like a misprint."
    },
    {
      id: "equal-borrows",
      lesson: "equal-digits",
      words: { en: "borrowing when the two digits are equal", hi: "\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0902 \u0924\u092C \u092D\u0940 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { column: [{ if: "equal !last", do: "borrow" }], rank: 2 },
      example: { top: 288, bottom: 83, right: "205", written: "1105" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "N-N/CAUSES/BORROW", page: 39, examples: [{ top: 288, bottom: 83, answer: "1105" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "N-N/CAUSES/BORROW", page: 41, examples: [{ top: 953, bottom: 152, answer: "7101" }], seen: { alone: 1, withOthers: 1, of: 1138 } }]
    },
    {
      id: "n-take-n-is-n",
      lesson: "equal-digits",
      words: { en: "writing the digit itself when the two digits are equal (4 \u2212 4 written as 4)", hi: "\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0902 \u0924\u094B \u0935\u0939\u0940 \u0905\u0902\u0915 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E (4 \u2212 4 \u0915\u093E \u0909\u0924\u094D\u0924\u0930 4)" },
      rules: { column: [{ if: "equal", do: "writeTop" }] },
      example: { top: 235, bottom: 134, right: "101", written: "131" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DIFF/N-N=N", page: 37, examples: [{ top: 235, bottom: 134, answer: "131" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "DIFF/N-N=N", page: 40, examples: [{ top: 83, bottom: 13, answer: "73" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "n-n-one-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing 1 for two equal digits after the top one has lent one", hi: "\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0902 \u0914\u0930 \u090A\u092A\u0930 \u0935\u093E\u0932\u093E \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u094B, \u0924\u094B 1 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "wasEqual changed", do: "writeOne" }], rank: 0 },
      example: { top: 354, bottom: 159, right: "195", written: "215" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "N-N=1/AFTER/BORROW", page: 39, examples: [{ top: 354, bottom: 159, answer: "215" }], seen: { alone: 1, withOthers: 3, of: 1147 } }, { report: "vanlehn-1982", name: "N-N=1/AFTER/BORROW", page: 41, examples: [{ top: 944, bottom: 348, answer: "616" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "from-one-is-nine",
      lesson: "digit-that-gave",
      words: { en: "turning a 1 into 9 when borrowing from it", hi: "1 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 0 \u0915\u0940 \u091C\u0917\u0939 9 \u092C\u0928\u093E \u0926\u0947\u0928\u093E" },
      rules: { take: [{ if: "topOne", do: "set9" }], rank: 2 },
      example: { top: 113, bottom: 58, right: "55", written: "145" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/ONE/IS/NINE", page: 34, examples: [{ top: 113, bottom: 58, answer: "145" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/FROM/ONE/IS/NINE", page: 38, examples: [{ top: 316, bottom: 139, answer: "267" }], seen: { alone: 0, withOthers: 2, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "95778" }] }]
    },
    {
      id: "from-one-is-ten",
      lesson: "digit-that-gave",
      words: { en: "turning a 1 into 10 when borrowing from it", hi: "1 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 0 \u0915\u0940 \u091C\u0917\u0939 10 \u092C\u0928\u093E \u0926\u0947\u0928\u093E" },
      rules: { take: [{ if: "topOne", do: "set10" }], rank: 2 },
      example: { top: 913, bottom: 78, right: "835", written: "935" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/ONE/IS/TEN", page: 34, examples: [{ top: 913, bottom: 78, answer: "935" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/FROM/ONE/IS/TEN", page: 38, examples: [{ top: 414, bottom: 277, answer: "237" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "zero-ten-until-blank",
      lesson: "neighbour-is-zero",
      words: { en: "turning a 0 into 10 and not taking the one away from it, except where there is nothing below it", hi: "0 \u0915\u094B 10 \u092C\u0928\u093E\u0915\u0930 \u0909\u0938\u092E\u0947\u0902 \u0938\u0947 \u090F\u0915 \u0915\u092E \u0928 \u0915\u0930\u0928\u093E, \u0938\u093F\u0935\u093E\u092F \u0935\u0939\u093E\u0901 \u091C\u0939\u093E\u0901 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B" },
      rules: { take: [{ if: "topZero !bottomBlank", do: "left set10" }], rank: 3 },
      example: { top: 304, bottom: 259, right: "45", written: "55" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DON'T/DECREMENT/ZERO/UNTIL/BOTTOM/BLANK", page: 38, examples: [{ top: 304, bottom: 259, answer: "55" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "DON'T/DECREMENT/ZERO/UNTIL/BOTTOM/BLANK", page: 40, examples: [{ top: 506, bottom: 318, answer: "198" }, { top: 304, bottom: 9, answer: "295" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "one-less-over-blank",
      lesson: "empty-place",
      words: { en: "taking 1 from each top digit that has nothing below it", hi: "\u090A\u092A\u0930 \u0915\u0947 \u091C\u093F\u0938 \u0905\u0902\u0915 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B, \u0909\u0938\u092E\u0947\u0902 \u0938\u0947 1 \u0918\u091F\u093E \u0926\u0947\u0928\u093E" },
      rules: { first: [{ if: "bottomBlank", do: "writeTopLessOne" }] },
      example: { top: 343, bottom: 28, right: "315", written: "215" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "SUB/ONE/OVER/BLANK", page: 41, examples: [{ top: 343, bottom: 28, answer: "215" }], seen: { alone: 0, withOthers: 2, of: 1147 } }, { report: "vanlehn-1982", name: "SUB/ONE/OVER/BLANK", page: 42, examples: [{ top: 548, bottom: 2, answer: "436" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "x-n-zero-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing 0 in a column that has already lent one", hi: "\u091C\u094B \u0915\u0949\u0932\u092E \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u0948, \u0909\u0938\u092E\u0947\u0902 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "changed !last", do: "writeZero" }], rank: 0 },
      example: { top: 313, bottom: 98, right: "215", written: "305" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "X-N=0/AFTER/BORROW", page: 41, examples: [{ top: 313, bottom: 98, answer: "305" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "X-N=0/AFTER/BORROW", page: 42, examples: [{ top: 234, bottom: 115, answer: "109" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "adds",
      lesson: "read-the-sign",
      words: { en: "adding the two numbers", hi: "\u0918\u091F\u093E\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0926\u094B\u0928\u094B\u0902 \u0938\u0902\u0916\u094D\u092F\u093E\u0913\u0902 \u0915\u094B \u091C\u094B\u0921\u093C \u0926\u0947\u0928\u093E" },
      rules: { whole: "add" },
      example: { top: 118, bottom: 5, right: "113", written: "123" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "ADD/INSTEADOF/SUB", page: 42, examples: [{ top: 118, bottom: 5, answer: "123" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "ADD/INSTEADOF/SUB", page: 36, examples: [{ top: 32, bottom: 15, answer: "47" }], seen: { alone: 1, withOthers: 0, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "24822" }] }]
    },
    {
      id: "adds-left-to-right",
      lesson: "read-the-sign",
      words: { en: "adding from the left and passing a 1 to the right in every column", hi: "\u092C\u093E\u090F\u0901 \u0938\u0947 \u091C\u094B\u0921\u093C\u0928\u093E \u0914\u0930 \u0939\u0930 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 1 \u0926\u093E\u0908\u0902 \u0913\u0930 \u0932\u0947 \u091C\u093E\u0928\u093E" },
      rules: { whole: "addLeftToRight" },
      example: { top: 411, bottom: 215, right: "196", written: "527" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "ADD/LR/DECREMENT/ANSWER/CARRY/TO/RIGHT", page: 42, examples: [{ top: 411, bottom: 215, answer: "527" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "ADD/LR/DECREMENT/ANSWER/CARRY/TO/RIGHT", page: 36, examples: [{ top: 411, bottom: 215, answer: "527" }], seen: { alone: 1, withOthers: 0, of: 1138 } }]
    },
    {
      id: "blank-instead",
      lesson: "top-too-small",
      words: { en: "leaving the place empty where borrowing is needed", hi: "\u091C\u0939\u093E\u0901 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u0939\u094B, \u0935\u0939 \u091C\u0917\u0939 \u0916\u093C\u093E\u0932\u0940 \u091B\u094B\u0921\u093C \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "less", do: "writeNothing" }], rank: 5 },
      example: { top: 208, bottom: 113, right: "95", written: "15" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "BLANK/INSTEADOF/BORROW", page: 32, examples: [{ top: 208, bottom: 113, answer: "15" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BLANK/INSTEADOF/BORROW", page: 36, examples: [{ top: 425, bottom: 283, answer: "22" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "from-all-zeros-nine",
      lesson: "neighbour-is-zero",
      words: { en: "turning a whole row of zeros into 9s, and taking nothing from the digit beyond", hi: "\u090F\u0915 \u0938\u093E\u0925 \u0906\u090F \u0938\u092D\u0940 0 \u0915\u094B 9 \u092C\u0928\u093E \u0926\u0947\u0928\u093E, \u092A\u0930 \u0909\u0928\u0915\u0947 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero !nextTopZero", do: "set9" }], rank: 2 },
      example: { top: 203, bottom: 98, right: "105", written: "205" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/ALL/ZERO", page: 33, examples: [{ top: 203, bottom: 98, answer: "205" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/FROM/ALL/ZERO", page: 37, examples: [{ top: 3006, bottom: 1807, answer: "2199" }], seen: { alone: 1, withOthers: 0, of: 1138 } }]
    },
    {
      id: "from-bottom-instead-of-zero",
      lesson: "neighbour-is-zero",
      words: { en: "taking the one from the bottom digit when the top digit is 0", hi: "\u090A\u092A\u0930 0 \u0939\u094B \u0924\u094B \u0909\u0927\u093E\u0930 \u0915\u093E \u090F\u0915 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topZero !bottomBlank !bottomZero", do: "reduceBottom" }, { if: "topZero bottomZero", do: "bottomNine left" }], rank: 2 },
      example: { top: 203, bottom: 158, right: "45", written: "65" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/BOTTOM/INSTEADOF/ZERO", page: 33, examples: [{ top: 203, bottom: 158, answer: "65" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/FROM/BOTTOM/INSTEADOF/ZERO", page: 37, examples: [{ top: 608, bottom: 249, answer: "379" }, { top: 108, bottom: 49, answer: "79" }], seen: { alone: 0, withOthers: 1, of: 1138 } }, { report: "bbn-1977", page: 109, examples: [{ top: 15300, bottom: 9522, answer: "5798" }] }]
    },
    {
      id: "from-zero-nine-left-ten-ok",
      lesson: "neighbour-is-zero",
      words: { en: "turning a 0 into 9 without going on, except when the digit beyond is 1", hi: "0 \u0915\u094B 9 \u092C\u0928\u093E\u0915\u0930 \u0935\u0939\u0940\u0902 \u0930\u0941\u0915 \u091C\u093E\u0928\u093E, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 1 \u0939\u094B" },
      rules: { take: [{ if: "topZero !nextTopOne", do: "set9" }], rank: 2 },
      example: { top: 803, bottom: 508, right: "295", written: "395" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/FROM/ZERO&LEFT/TEN/OK", page: 34, examples: [{ top: 803, bottom: 508, answer: "395" }], seen: { alone: 1, withOthers: 1, of: 1147 } }]
    },
    {
      id: "one-as-zero",
      lesson: "digit-that-gave",
      words: { en: "treating a 1 like a 0 when borrowing from it: turning it into 9 and going on to the digit beyond", hi: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F 1 \u0915\u094B 0 \u091C\u0948\u0938\u093E \u092E\u093E\u0928\u0928\u093E: \u0909\u0938\u0947 9 \u092C\u0928\u093E\u0928\u093E \u0914\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u092D\u0940 \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topOne", do: "set9 left" }], rank: 2 },
      example: { top: 313, bottom: 158, right: "155", written: "145" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/TREAT/ONE/AS/ZERO", page: 35, examples: [{ top: 313, bottom: 158, answer: "145" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/TREAT/ONE/AS/ZERO", page: 39, examples: [{ top: 313, bottom: 159, answer: "144" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "one-to-eleven",
      lesson: "digit-that-gave",
      words: { en: "turning a 1 into 11 when borrowing from it, and lowering the digit beyond", hi: "1 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 11 \u092C\u0928\u093E\u0928\u093E \u0914\u0930 \u0909\u0938\u0915\u0947 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "topOne", do: "plusTen leftIfAny" }], rank: 2 },
      example: { top: 613, bottom: 238, right: "375", written: "385" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DECREMENT/ONE/TO/ELEVEN", page: 36, examples: [{ top: 613, bottom: 238, answer: "385" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "DECREMENT/ONE/TO/ELEVEN", page: 39, examples: [{ top: 314, bottom: 6, answer: "2118" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "top-zero-as-ten",
      lesson: "zero-facts",
      words: { en: "counting a top 0 as 10 without borrowing for it", hi: "\u090A\u092A\u0930 \u0915\u0947 0 \u0915\u094B \u092C\u093F\u0928\u093E \u0909\u0927\u093E\u0930 \u0932\u093F\u090F 10 \u092E\u093E\u0928 \u0932\u0947\u0928\u093E" },
      rules: { column: [{ if: "less topZero", do: "writeTenLessBottom" }] },
      example: { top: 109, bottom: 81, right: "28", written: "128" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "TREAT/TOP/ZERO/AS/TEN", page: 41, examples: [{ top: 109, bottom: 81, answer: "128" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "TREAT/TOP/ZERO/AS/TEN", page: 42, examples: [{ top: 40, bottom: 27, answer: "23" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "x-n-n-after-take",
      lesson: "digit-that-gave",
      words: { en: "writing the bottom digit in a column that has already lent one", hi: "\u091C\u094B \u0915\u0949\u0932\u092E \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u0948, \u0909\u0938\u092E\u0947\u0902 \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "changed", do: "writeBottom" }], rank: 0 },
      example: { top: 313, bottom: 98, right: "215", written: "395" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "X-N=N/AFTER/BORROW", page: 41, examples: [{ top: 313, bottom: 98, answer: "395" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "X-N=N/AFTER/BORROW", page: 42, examples: [{ top: 234, bottom: 165, answer: "169" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "zero-instead",
      lesson: "top-too-small",
      words: { en: "writing 0 where borrowing is needed", hi: "\u091C\u0939\u093E\u0901 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u0939\u094B, \u0935\u0939\u093E\u0901 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "less", do: "writeZero" }], rank: 5 },
      example: { top: 140, bottom: 28, right: "112", written: "120" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "ZERO/INSTEADOF/BORROW", page: 41, examples: [{ top: 140, bottom: 28, answer: "120" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "ZERO/INSTEADOF/BORROW", page: 42, examples: [{ top: 42, bottom: 16, answer: "30" }], seen: { alone: 0, withOthers: 1, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "10000" }] }]
    },
    {
      id: "takes-just-enough",
      lesson: "top-too-small",
      words: { en: "borrowing only as many as are missing, so that the place comes to 0", hi: "\u091C\u093F\u0924\u0928\u0947 \u0915\u092E \u092A\u0921\u093C\u0947\u0902 \u0938\u093F\u0930\u094D\u092B\u093C \u0909\u0924\u0928\u0947 \u0939\u0940 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u091C\u093F\u0938\u0938\u0947 \u0909\u0938 \u091C\u0917\u0939 0 \u0906\u090F" },
      rules: { whole: "unitDiff" },
      example: { top: 86, bottom: 29, right: "57", written: "30" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/UNIT/DIFF", page: 42, examples: [{ top: 86, bottom: 29, answer: "30" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/UNIT/DIFF", page: 39, examples: [{ top: 86, bottom: 29, answer: "30" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "top-from-bottom",
      lesson: "top-too-small",
      words: { en: "taking the top number away from the bottom number", hi: "\u0928\u0940\u091A\u0947 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u092E\u0947\u0902 \u0938\u0947 \u090A\u092A\u0930 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u0918\u091F\u093E\u0928\u093E" },
      rules: { whole: "reverse" },
      example: { top: 4723, bottom: 3065, right: "1658", written: "9742" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "SUB/BOTTOM/FROM/TOP", page: 42, examplePage: 43, examples: [{ top: 4723, bottom: 3065, answer: "9742" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "SUB/BOTTOM/FROM/TOP", page: 41, examples: [{ top: 4723, bottom: 3065, answer: "9742" }], seen: { alone: 1, withOthers: 0, of: 1138 } }]
    },
    {
      id: "copies-digits",
      lesson: "read-the-sign",
      words: { en: "copying the top digit at the far left and the bottom digits everywhere else", hi: "\u0938\u092C\u0938\u0947 \u092C\u093E\u090F\u0901 \u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u0914\u0930 \u092C\u093E\u0915\u093C\u0940 \u091C\u0917\u0939 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0909\u0924\u093E\u0930 \u0926\u0947\u0928\u093E" },
      rules: { whole: "copy" },
      example: { top: 648, bottom: 231, right: "417", written: "631" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "SUB/COPY/LEAST/BOTTOM/MOST/TOP", page: 43, examples: [{ top: 648, bottom: 231, answer: "631" }], seen: { alone: 1, withOthers: 0, of: 1147 } }, { report: "vanlehn-1982", name: "SUB/COPY/LEAST/BOTTOM/MOST/TOP", page: 42, examples: [{ top: 648, bottom: 231, answer: "631" }], seen: { alone: 1, withOthers: 0, of: 1138 } }]
    },
    {
      id: "across-second-zero",
      lesson: "neighbour-is-zero",
      words: { en: "with two zeros in a row, turning the first into 9 and jumping over the second", hi: "\u0926\u094B 0 \u0938\u093E\u0925 \u0939\u094B\u0902 \u0924\u094B \u092A\u0939\u0932\u0947 \u0915\u094B 9 \u092C\u0928\u093E\u0928\u093E \u0914\u0930 \u0926\u0942\u0938\u0930\u0947 \u0915\u094B \u091B\u094B\u0921\u093C\u0915\u0930 \u0906\u0917\u0947 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E" },
      rules: { take: [{ if: "topZero", do: "set9 leftSkippingZeros" }], rank: 3 },
      example: { top: 1003, bottom: 358, right: "645", written: "45" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ACROSS/SECOND/ZERO", page: 32, examples: [{ top: 1003, bottom: 358, answer: "45" }], seen: { alone: 2, withOthers: 5, of: 1147 } }]
    },
    {
      id: "zero-facts-swapped",
      lesson: "zero-facts",
      words: { en: "writing 0 whenever either digit is 0", hi: "\u090A\u092A\u0930 \u092F\u093E \u0928\u0940\u091A\u0947 \u0915\u0939\u0940\u0902 \u092D\u0940 0 \u0939\u094B \u0924\u094B 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "topZero", do: "writeZero" }, { if: "bottomZero", do: "writeZero" }] },
      example: { top: 308, bottom: 293, right: "15", written: "105" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DIFF/0-N=0&N-0=0", page: 37, examples: [{ top: 308, bottom: 293, answer: "105" }], seen: { alone: 0, withOthers: 3, of: 1147 } }]
    },
    {
      id: "zero-n-n-and-n-zero-zero",
      lesson: "zero-facts",
      words: { en: "writing the bottom digit whenever either digit is 0", hi: "\u090A\u092A\u0930 \u092F\u093E \u0928\u0940\u091A\u0947 \u0915\u0939\u0940\u0902 \u092D\u0940 0 \u0939\u094B \u0924\u094B \u0928\u0940\u091A\u0947 \u0915\u093E \u0905\u0902\u0915 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "topZero", do: "writeBottom" }, { if: "bottomZero", do: "writeBottom" }] },
      example: { top: 302, bottom: 192, right: "110", written: "290" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "DIFF/0-N=N&N-0=0", page: 37, examples: [{ top: 302, bottom: 192, answer: "290" }], seen: { alone: 1, withOthers: 0, of: 1147 } }]
    },
    {
      id: "stops-unless-last",
      lesson: "top-too-small",
      words: { en: "stopping the sum when borrowing is needed, unless the leftmost digit can lend", hi: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u092A\u0921\u093C\u0947 \u0924\u094B \u0935\u0939\u0940\u0902 \u0930\u0941\u0915 \u091C\u093E\u0928\u093E, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u0938\u092C\u0938\u0947 \u092C\u093E\u090F\u0901 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u092E\u093F\u0932 \u0938\u0915\u0947" },
      rules: { take: [{ if: "!last", do: "stop" }], rank: 2 },
      example: { top: 345, bottom: 120, right: "225", written: "225" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "DOESN'T/BORROW/EXCEPT/LAST", page: 38, examples: [{ top: 345, bottom: 120, answer: "225" }], seen: { alone: 0, withOthers: 1, of: 1147 } }],
      note: "The example printed in 1985 is a correct answer, so it says nothing about the method."
    },
    {
      id: "only-units",
      lesson: "empty-place",
      words: { en: "doing only the ones column", hi: "\u0938\u093F\u0930\u094D\u092B\u093C \u0907\u0915\u093E\u0908 \u0915\u093E \u0915\u0949\u0932\u092E \u0915\u0930\u0928\u093E" },
      rules: { first: [{ if: "!units", do: "stop" }] },
      example: { top: 78, bottom: 52, right: "26", written: "6" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "ONLY/DO/UNITS", page: 39, examples: [{ top: 78, bottom: 52, answer: "6" }], seen: { alone: 0, withOthers: 1, of: 1147 } }]
    },
    {
      id: "smaller-from-larger-except-last",
      lesson: "top-too-small",
      words: { en: "taking the smaller digit from the larger, unless the leftmost digit can lend", hi: "\u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u0938\u092C\u0938\u0947 \u092C\u093E\u090F\u0901 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0927\u093E\u0930 \u092E\u093F\u0932 \u0938\u0915\u0947" },
      rules: { column: [{ if: "less !nextToLast", do: "writeDifference" }], rank: 4 },
      example: { top: 313, bottom: 228, right: "85", written: "95" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1985", name: "SMALLER/FROM/LARGER/EXCEPT/LAST", page: 40, examples: [{ top: 313, bottom: 228, answer: "95" }], seen: { alone: 0, withOthers: 3, of: 1147 } }]
    },
    {
      id: "smaller-from-larger-unless-bottom-smaller",
      lesson: "top-too-small",
      words: { en: "taking the smaller digit from the larger, unless the next top digit is at least as large as the one below it", hi: "\u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u092A\u0921\u093C\u094B\u0938 \u0915\u093E \u090A\u092A\u0930 \u0935\u093E\u0932\u093E \u0905\u0902\u0915 \u0905\u092A\u0928\u0947 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u091B\u094B\u091F\u093E \u0928 \u0939\u094B" },
      rules: { column: [{ if: "less nextBottomBlank", do: "writeDifference" }, { if: "less nextLess", do: "writeDifference" }], rank: 4 },
      example: { top: 300, bottom: 39, right: "261", written: "339" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "SMALLER/FROM/LARGER/INSTEADOF/BORROW/UNLESS/BOTTOM/SMALLER", page: 40, examples: [{ top: 300, bottom: 39, answer: "339" }], seen: { alone: 2, withOthers: 5, of: 1147 } }],
      note: "The 1985 report says two things about a neighbour equal to the digit below it: its sentence would not borrow, its rule would. This follows the rule."
    },
    {
      id: "top-instead-of-zero",
      lesson: "neighbour-is-zero",
      words: { en: "copying the top digit when borrowing is needed and the next digit is 0", hi: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u0939\u094B \u0914\u0930 \u092A\u0921\u093C\u094B\u0938 \u092E\u0947\u0902 0 \u0939\u094B, \u0924\u094B \u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u0909\u0924\u093E\u0930 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "less nextTopZero", do: "writeTop" }], rank: 4 },
      example: { top: 300, bottom: 39, right: "261", written: "270" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "TOP/INSTEAD/OF/BORROW/FROM/ZERO", page: 41, examples: [{ top: 300, bottom: 39, answer: "270" }], seen: { alone: 0, withOthers: 1, of: 1147 } }]
    },
    {
      id: "only-once",
      lesson: "neighbour-one-less",
      words: { en: "making the next digit one less for the first borrow only", hi: "\u0938\u093F\u0930\u094D\u092B\u093C \u092A\u0939\u0932\u0940 \u092C\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "borrowedBefore", do: "skip" }], rank: 1 },
      example: { top: 1250, bottom: 1088, right: "162", written: "262" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1985", name: "BORROW/ONLY/ONCE", page: 35, examples: [{ top: 1250, bottom: 1088, answer: "262" }], seen: { alone: 0, withOthers: 1, of: 1147 } }, { report: "vanlehn-1982", name: "BORROW/ONLY/ONCE", page: 38, examples: [{ top: 535, bottom: 278, answer: "357" }] }]
    },
    {
      id: "adds-no-carry",
      lesson: "read-the-sign",
      words: { en: "adding the two numbers without carrying", hi: "\u0926\u094B\u0928\u094B\u0902 \u0938\u0902\u0916\u094D\u092F\u093E\u0913\u0902 \u0915\u094B \u092C\u093F\u0928\u093E \u0939\u093E\u0938\u093F\u0932 \u0915\u0947 \u091C\u094B\u0921\u093C \u0926\u0947\u0928\u093E" },
      rules: { whole: "addNoCarry" },
      example: { top: 47, bottom: 25, right: "22", written: "62" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1982", name: "ADD/NOCARRY/INSTEADOF/SUB", page: 36, examples: [{ top: 47, bottom: 25, answer: "62" }], seen: { alone: 1, withOthers: 0, of: 1138 } }, { report: "bbn-1977", page: 108, examples: [{ top: 15300, bottom: 9522, answer: "14822" }] }]
    },
    {
      id: "ten-less-zeros-crossed",
      lesson: "neighbour-is-zero",
      words: { en: "bringing back one less than ten for each 0 passed when borrowing", hi: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0930\u093E\u0938\u094D\u0924\u0947 \u092E\u0947\u0902 \u0906\u090F \u0939\u0930 0 \u0915\u0947 \u0932\u093F\u090F \u0926\u0938 \u0938\u0947 \u090F\u0915 \u0915\u092E \u0932\u093E\u0928\u093E" },
      rules: { add: [{ if: "", do: "tenLessZeros" }] },
      example: { top: 308, bottom: 139, right: "169", written: "168" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1982", name: "BORROW/DECREMENTING/TO/BY/EXTRAS", page: 37, examples: [{ top: 308, bottom: 139, answer: "168" }, { top: 3008, bottom: 1359, answer: "1647" }], seen: { alone: 1, withOthers: 0, of: 1138 } }]
    },
    {
      id: "zero-not-there",
      lesson: "neighbour-is-zero",
      words: { en: "treating a 0 with nothing below it as if it were not there", hi: "\u091C\u093F\u0938 0 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B, \u0909\u0938\u0947 \u0910\u0938\u0947 \u092E\u093E\u0928\u0928\u093E \u091C\u0948\u0938\u0947 \u0935\u0939 \u0939\u0948 \u0939\u0940 \u0928\u0939\u0940\u0902" },
      rules: { take: [{ if: "topZero bottomBlank", do: "drop left" }], rank: 2 },
      example: { top: 505, bottom: 7, right: "498", written: "48" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1982", name: "BORROW/IGNORE/ZERO/OVER/BLANK", page: 38, examples: [{ top: 505, bottom: 7, answer: "48" }, { top: 508, bottom: 7, answer: "501" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "once-and-zero-nine",
      lesson: "neighbour-is-zero",
      words: { en: "making the next digit one less for the first borrow only, and turning a 0 into 9 without going on", hi: "\u0938\u093F\u0930\u094D\u092B\u093C \u092A\u0939\u0932\u0940 \u092C\u093E\u0930 \u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E, \u0914\u0930 0 \u0915\u094B 9 \u092C\u0928\u093E\u0915\u0930 \u0906\u0917\u0947 \u0928 \u092C\u0922\u093C\u0928\u093E" },
      rules: { take: [{ if: "borrowedBefore", do: "skip" }, { if: "topZero", do: "set9" }], rank: 1 },
      example: { top: 535, bottom: 278, right: "257", written: "357" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1982", name: "BORROW/ONCE/WITHOUT/RECURSE", page: 38, examples: [{ top: 535, bottom: 278, answer: "357" }, { top: 408, bottom: 239, answer: "269" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    },
    {
      id: "second-in-row-no-reduce",
      lesson: "neighbour-one-less",
      words: { en: "leaving the next digit as it is when two borrows come one after the other", hi: "\u0932\u0917\u093E\u0924\u093E\u0930 \u0926\u094B \u092C\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u092A\u0921\u093C\u0947 \u0924\u094B \u0926\u0942\u0938\u0930\u0940 \u092C\u093E\u0930 \u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E" },
      rules: { take: [{ if: "causeChanged", do: "skip" }], rank: 1 },
      example: { top: 143, bottom: 88, right: "55", written: "155" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1982", name: "BORROWED/FROM/DON'T/BORROW", page: 39, examples: [{ top: 143, bottom: 88, answer: "155" }], seen: { alone: 0, withOthers: 2, of: 1138 } }]
    },
    {
      id: "skips-zero-over-blank",
      lesson: "empty-place",
      words: { en: "leaving out a 0 that has nothing below it", hi: "\u091C\u093F\u0938 0 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0939\u094B, \u0909\u0938\u0947 \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 \u0928 \u0932\u093F\u0916\u0928\u093E" },
      rules: { first: [{ if: "topZero bottomBlank", do: "writeNothing" }] },
      example: { top: 907, bottom: 5, right: "902", written: "92" },
      equalAdditions: true,
      sources: [{ report: "vanlehn-1982", name: "IGNORE/ZERO/OVER/BLANK", page: 40, examples: [{ top: 907, bottom: 5, answer: "92" }], seen: { alone: 1, withOthers: 0, of: 1138 } }]
    },
    {
      id: "nine-read-as-one",
      lesson: "digit-that-gave",
      words: { en: "copying the top digit when 9 is to be taken from a digit that has lent one", hi: "\u091C\u094B \u0905\u0902\u0915 \u0909\u0927\u093E\u0930 \u0926\u0947 \u091A\u0941\u0915\u093E \u0939\u0948 \u0909\u0938\u092E\u0947\u0902 \u0938\u0947 9 \u0918\u091F\u093E\u0928\u093E \u0939\u094B, \u0924\u094B \u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u0909\u0924\u093E\u0930 \u0926\u0947\u0928\u093E" },
      rules: { column: [{ if: "changed bottomNine", do: "writeTop" }], rank: 0 },
      example: { top: 834, bottom: 796, right: "38", written: "128" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1982", name: "N-9=N-1/AFTER/BORROW", page: 41, examples: [{ top: 834, bottom: 796, answer: "127" }], seen: { alone: 1, withOthers: 0, of: 1138 } }],
      note: "For 834 \u2212 796 the 1982 report prints 127. Its own rule gives 128, so the printed answer looks like a misprint."
    },
    {
      id: "equal-is-nine",
      lesson: "equal-digits",
      words: { en: "writing 9 where the two digits are equal, and lowering the next digit", hi: "\u090A\u092A\u0930-\u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u092C\u0930\u093E\u092C\u0930 \u0939\u094B\u0902 \u0924\u094B 9 \u0932\u093F\u0916\u0928\u093E \u0914\u0930 \u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E" },
      rules: { column: [{ if: "equal !last", do: "writeNine takeNext" }] },
      example: { top: 94, bottom: 34, right: "60", written: "59" },
      equalAdditions: false,
      sources: [{ report: "vanlehn-1982", name: "N-N=9/PLUS/DECREMENT", page: 41, examples: [{ top: 94, bottom: 34, answer: "59" }], seen: { alone: 0, withOthers: 1, of: 1138 } }]
    }
  ]
};

// data/observed-1982.json
var observed_1982_default = { about: 'Kurt VanLehn 1982 (ERIC ED245880), Appendix 2, pages 43 to 46: every diagnosis printed there and how many tests had it, transcribed by eye from the page images. Names are ours; a name starting with "!" is a modifier the report uses and we do not. The page heading says 417 tests; the list as printed adds up to 416.', diagnoses: [
  [106, ["smaller-from-larger"]],
  [34, ["stops-at-zero"]],
  [18, ["across-zero"]],
  [12, ["no-reduce"]],
  [11, ["from-zero-is-nine"]],
  [9, ["stops-at-zero", "zero-take-n-is-n"]],
  [9, ["across-zero", "zero-take-n-is-n"]],
  [7, ["across-zero-over-zero", "across-zero-over-blank"]],
  [7, ["reduce-only-if-bottom-smaller"]],
  [6, ["no-reduce", "zero-take-n-is-n"]],
  [6, ["no-reduce-except-last"]],
  [6, ["always-from-leftmost"]],
  [5, ["smaller-from-larger", "ignore-leftmost-one"]],
  [5, ["zero-n-and-small-large-zero"]],
  [5, ["quit-at-blank", "smaller-from-larger"]],
  [4, ["across-zero", "zero-take-n-is-zero"]],
  [4, ["zero-becomes-ten"]],
  [4, ["stops-at-zero", "once-then-smaller-from-larger", "zero-take-n-is-n"]],
  [4, ["stops-at-several-zeros"]],
  [4, ["into-one-is-ten", "stops-at-zero"]],
  [3, ["zeros-by-place-right"]],
  [3, ["zero-take-n-is-n-unless-changed"]],
  [3, ["stops-at-zero", "once-then-smaller-from-larger"]],
  [2, ["n-take-zero-is-zero", "smaller-from-larger", "zero-take-n-is-zero"]],
  [2, ["simple-stutter"]],
  [2, ["all-zeros-nine"]],
  [2, ["stops-at-zero", "zero-take-n-is-zero"]],
  [2, ["only-leftmost-zero-nine"]],
  [2, ["across-zero", "zero-take-n-is-n-unless-changed"]],
  [2, ["zero-take-n-is-n"]],
  [2, ["quit-at-blank"]],
  [2, ["stutter"]],
  [2, ["only-from-top-smaller", "across-zero-over-zero", "across-zero-over-blank"]],
  [2, ["zeros-by-place-left"]],
  [2, ["smaller-from-larger-instead-of-zero", "once-then-smaller-from-larger", "zero-take-n-is-n"]],
  [2, ["zero-n-zero-after-take"]],
  [2, ["stutter", "across-zero-over-zero"]],
  [2, ["across-zero", "no-reduce-top-smaller"]],
  [2, ["across-top-smaller"]],
  [2, ["no-reduce-top-smaller"]],
  [1, ["stops-at-zero", "one-one-one-after-take"]],
  [1, ["across-zero-over-zero", "zero-take-n-is-n-unless-changed", "one-one-zero-after-take"]],
  [1, ["zero-take-n-is-n-unless-changed", "skip-equal"]],
  [1, ["ignore-leftmost-one"]],
  [1, ["stops-at-zero", "smaller-from-larger-when-changed"]],
  [1, ["no-reduce", "zero-take-n-is-zero"]],
  [1, ["across-zero", "zero-n-n-from-zero", "across-zero-over-zero"]],
  [1, ["smaller-from-larger-instead-of-zero", "zero-take-n-is-n", "smaller-from-larger-when-changed"]],
  [1, ["zero-take-n-is-n-unless-changed", "one-one-one-after-take"]],
  [1, ["once-and-zero-nine", "zero-ten-until-blank"]],
  [1, ["no-reduce", "zero-take-n-is-n-unless-changed"]],
  [1, ["across-zero", "quit-at-blank", "zero-take-n-is-zero"]],
  [1, ["across-zero", "forget-over-blank", "zero-take-n-is-n"]],
  [1, ["no-zeros-written", "zero-not-there"]],
  [1, ["across-zero", "zero-n-zero-unless-changed", "one-one-one-after-take"]],
  [1, ["across-zero", "zero-n-zero-unless-changed", "one-one-zero-after-take"]],
  [1, ["stops-at-zero", "zero-take-n-is-n", "no-zeros-written"]],
  [1, ["across-zero", "simple-stutter"]],
  [1, ["adds"]],
  [1, ["zero-n-n-after-take", "n-n-one-after-take", "smaller-from-larger-instead-of-zero"]],
  [1, ["into-one-is-ten", "zeros-by-place-left"]],
  [1, ["across-zero", "skip-equal"]],
  [1, ["forget-over-blank"]],
  [1, ["zero-take-n-is-n-unless-changed", "one-one-zero-after-take"]],
  [1, ["one-one-zero-after-take"]],
  [1, ["across-zero", "once-then-smaller-from-larger"]],
  [1, ["smaller-from-larger", "n-take-n-is-n", "zero-take-n-is-zero"]],
  [1, ["from-one-is-ten", "only-leftmost-zero-nine", "second-in-row-no-reduce"]],
  [1, ["stops-at-zero", "zero-n-zero-unless-changed", "one-one-zero-after-take"]],
  [1, ["adds-left-to-right"]],
  [1, ["stops-at-zero", "zero-n-zero-after-take"]],
  [1, ["top-zero-as-ten", "zero-take-n-is-n-unless-changed", "across-zero-over-blank"]],
  [1, ["skips-zero-over-blank"]],
  [1, ["top-low-becomes-eight"]],
  [1, ["reduce-only-if-bottom-smaller", "no-zeros-written"]],
  [1, ["across-top-smaller", "once-then-smaller-from-larger"]],
  [1, ["skip-zero-over-blank"]],
  [1, ["zero-take-n-is-n", "n-take-zero-is-zero"]],
  [1, ["!units", "across-zero", "no-reduce-top-smaller", "equal-after-take-borrows"]],
  [1, ["stops-at-zero", "no-reduce-top-smaller", "zero-take-n-is-n"]],
  [1, ["all-zeros-nine", "one-becomes-nine-and-on"]],
  [1, ["takes-just-enough", "smaller-from-larger-instead-of-zero", "zero-take-n-is-n-unless-changed"]],
  [1, ["once-then-smaller-from-larger"]],
  [1, ["from-zero-is-nine", "zero-n-zero-after-take"]],
  [1, ["copies-digits"]],
  [1, ["equal-after-take-borrows", "zero-n-zero-unless-changed"]],
  [1, ["nine-read-as-one"]],
  [1, ["!special", "across-zero", "smaller-from-larger"]],
  [1, ["only-leftmost-zero-nine", "second-in-row-no-reduce"]],
  [1, ["from-zero-is-nine", "zero-n-n-after-take"]],
  [1, ["n-take-zero-is-zero", "stops-at-zero"]],
  [1, ["zero-n-n-from-zero", "stops-at-zero", "no-reduce-top-smaller"]],
  [1, ["from-bottom-instead-of-zero", "zero-take-n-is-n"]],
  [1, ["from-one-is-ten", "from-zero-is-ten"]],
  [1, ["smaller-from-larger", "zero-n-zero-unless-changed"]],
  [1, ["one-as-zero", "n-n-one-after-take", "skip-zero-over-blank"]],
  [1, ["top-from-bottom"]],
  [1, ["no-reduce", "top-low-becomes-eight", "x-n-n-after-take", "once-then-smaller-from-larger"]],
  [1, ["one-becomes-nine-and-on"]],
  [1, ["across-zero", "zero-n-n-from-zero", "smaller-from-larger-when-changed"]],
  [1, ["across-zero", "x-n-zero-after-take"]],
  [1, ["!units", "stops-at-several-zeros", "equal-after-take-borrows"]],
  [1, ["from-one-is-nine", "from-zero-is-nine", "skip-zero-over-blank"]],
  [1, ["from-zero-nine-left-ten-ok", "zero-n-n-after-take"]],
  [1, ["across-zero-over-blank"]],
  [1, ["across-zero-over-zero"]],
  [1, ["from-all-zeros-nine"]],
  [1, ["!units", "equal-after-take-borrows"]],
  [1, ["equal-borrows"]],
  [1, ["reduce-only-if-bottom-smaller", "x-n-zero-after-take"]],
  [1, ["!units", "simple-stutter", "equal-after-take-borrows"]],
  [1, ["no-reduce", "one-less-over-blank"]],
  [1, ["zero-ten-until-blank", "across-zero-over-zero"]],
  [1, ["zero-becomes-ten", "one-to-eleven"]],
  [1, ["forget-over-blank", "no-reduce-top-smaller", "skip-equal"]],
  [1, ["zero-n-n-from-zero", "zero-becomes-ten"]],
  [1, ["smaller-from-larger", "zero-take-n-is-n-unless-changed", "equal-borrows"]],
  [1, ["only-from-top-smaller"]],
  [1, ["only-from-top-smaller", "zero-n-n-after-take"]],
  [1, ["across-zero", "only-from-top-smaller"]],
  [1, ["zero-n-n-after-take", "across-zero-over-zero", "across-zero-over-blank"]],
  [1, ["forget-over-blank", "stops-at-zero", "once-then-smaller-from-larger"]],
  [1, ["into-one-is-ten", "zeros-by-place-right", "across-zero-over-zero"]],
  [1, ["zero-instead"]],
  [1, ["from-zero-is-ten"]],
  [1, ["ten-less-zeros-crossed"]],
  [1, ["adds-no-carry"]],
  [1, ["zero-n-n-after-take"]],
  [1, ["across-zero-over-zero", "smaller-from-larger-when-changed", "across-zero-over-blank"]],
  [1, ["smaller-from-larger", "zero-take-n-is-zero"]],
  [1, ["across-zero", "n-take-n-is-n"]],
  [1, ["forget-over-blank", "stops-at-zero", "zero-take-n-is-n-unless-changed", "one-one-one-after-take"]],
  [1, ["from-one-is-nine", "from-zero-is-nine", "zero-take-n-is-n"]],
  [1, ["cant-subtract"]],
  [1, ["simple-stutter", "across-zero-over-zero"]],
  [1, ["no-zeros-written"]],
  [1, ["!units", "only-from-top-smaller", "all-zeros-nine", "equal-after-take-borrows"]],
  [1, ["zero-take-n-is-n-unless-changed", "equal-is-nine"]],
  [1, ["across-zero", "ignore-leftmost-one", "skip-equal"]],
  [1, ["forget-over-blank", "stops-at-zero"]],
  [1, ["blank-instead", "zero-take-n-is-n"]],
  [1, ["!leftten", "smaller-from-larger"]],
  [1, ["one-becomes-nine-and-on", "smaller-from-larger-when-changed"]],
  [1, ["one-one-one-after-take"]],
  [1, ["no-reduce-except-last", "zero-take-n-is-n-unless-changed"]],
  [1, ["across-zero", "one-less-over-blank", "zero-n-n-after-take", "zero-take-n-is-n-unless-changed"]],
  [1, ["zero-becomes-ten", "one-one-zero-after-take"]]
] };

// src/core/problem.ts
var ProblemError = class extends Error {
  problem;
  constructor(problem2) {
    super(problem2.words.en);
    this.name = "ProblemError";
    this.problem = problem2;
  }
};
var problem = (code, en, hi) => ({ code, words: { en, hi } });
var isProblem = (value) => typeof value === "object" && value !== null && "code" in value && "words" in value;

// src/core/page.ts
var Stopped = class extends Error {
};
var digitsOf = (n) => Array.from(String(n), Number).reverse();
function openPage(top, bottom) {
  const printed = digitsOf(top);
  const below = digitsOf(bottom);
  while (below.length < printed.length) below.push(null);
  return {
    printed,
    top: printed.slice(),
    printedBottom: below,
    bottom: below.slice(),
    changed: printed.map(() => false),
    dropped: printed.map(() => false),
    cells: printed.map(() => ""),
    last: printed.length - 1,
    borrowed: false,
    cause: 0
  };
}
var topAt = (p, c2) => p.top[c2] ?? 0;
var bottomAt = (p, c2) => p.bottom[c2] ?? 0;
var isEmpty = (p, c2) => (p.bottom[c2] ?? null) === null;
var isLess = (p, c2) => c2 <= p.last && !isEmpty(p, c2) && topAt(p, c2) < bottomAt(p, c2);
function setTop(p, c2, digit) {
  p.top[c2] = digit;
  p.changed[c2] = true;
}
var lower = (p, c2, by = 1) => setTop(p, c2, Math.max(0, topAt(p, c2) - by));

// src/core/rules.ts
var wholeKinds = [
  // the answer is written without the column procedure
  "add",
  "addNoCarry",
  "addTakeCarry",
  "addLeftToRight",
  "reverse",
  "copy",
  // the bottom number is changed first
  "stutter",
  "simpleStutter",
  // lending works differently throughout
  "unitDiff",
  "zerosByLeft",
  "zerosByRight",
  "extraPerZero"
];
var next = (c2) => c2 + 1;
var conditions = {
  bottomBlank: (p, c2) => isEmpty(p, c2),
  bottomZero: (p, c2) => p.bottom[c2] === 0,
  bottomTwo: (p, c2) => p.bottom[c2] === 2,
  bottomNine: (p, c2) => p.bottom[c2] === 9,
  bottomLarger: (p, c2) => bottomAt(p, c2) > topAt(p, c2),
  topZero: (p, c2) => p.top[c2] === 0,
  topOne: (p, c2) => p.top[c2] === 1,
  less: isLess,
  lessOrEqual: (p, c2) => !isEmpty(p, c2) && topAt(p, c2) <= bottomAt(p, c2),
  equal: (p, c2) => !isEmpty(p, c2) && p.top[c2] === p.bottom[c2],
  /** The two digits were equal as printed. */
  wasEqual: (p, c2) => p.printedBottom[c2] !== null && p.printed[c2] === p.printedBottom[c2],
  changed: (p, c2) => p.changed[c2] === true,
  borrowedBefore: (p) => p.borrowed,
  units: (_, c2) => c2 === 0,
  last: (p, c2) => c2 === p.last,
  nextToLast: (p, c2) => c2 === p.last - 1,
  nextTopZero: (p, c2) => c2 < p.last && p.top[next(c2)] === 0,
  nextTopOne: (p, c2) => c2 < p.last && p.top[next(c2)] === 1,
  nextWasZero: (p, c2) => p.printed[next(c2)] === 0,
  nextBottomBlank: (p, c2) => c2 < p.last && isEmpty(p, next(c2)),
  nextLess: (p, c2) => isLess(p, next(c2)),
  /** About the column that started this borrow, not the one being asked to lend. */
  causeZero: (p) => p.printed[p.cause] === 0,
  causeChanged: (p) => p.changed[p.cause] === true
};
var writeWords = [
  "writeTop",
  "writeBottom",
  "writeZero",
  "writeOne",
  "writeNine",
  "writeNothing",
  "writeDifference",
  "writeTopLessOne",
  "writeTenLessBottom",
  "writeNineLessBottom",
  "borrow",
  "takeNext",
  "stop"
];
var takeWords = [
  "skip",
  "stop",
  "reduce",
  "reduceByTwo",
  "left",
  "leftIfAny",
  "leftIfNotZero",
  "leftSkippingZeros",
  "set1",
  "set8",
  "set9",
  "set10",
  "plusOne",
  "plusTen",
  "plusOneCarry",
  "reduceBottom",
  "bottomNine",
  "bottomBorrow",
  "causeLosesOne",
  "drop"
];
var addWords = ["set9", "set10", "nothing", "nine", "tenLessZeros", "tenPlusNext"];
var words = (text) => text.split(" ").filter((w) => w !== "");
function compileList(rules, known) {
  if (!rules?.length) return () => void 0;
  const ready = rules.map((rule2) => {
    const tests = words(rule2.if).map((word) => {
      const name = word.replace(/^!/, "");
      if (!Object.hasOwn(conditions, name))
        throw new Error(`Unknown condition "${name}" in a method's rules`);
      return { ask: conditions[name], want: name === word };
    });
    const actions = words(rule2.do).map((word) => {
      const action = known.find((k) => k === word);
      if (!action) throw new Error(`Unknown action "${word}" in a method's rules`);
      return action;
    });
    return { tests, actions };
  });
  return (p, c2) => ready.find((r) => r.tests.every((t) => t.ask(p, c2) === t.want))?.actions;
}
var compiled = /* @__PURE__ */ new WeakMap();
function compile(rules) {
  let ready = compiled.get(rules);
  if (!ready) {
    if (rules.whole && !wholeKinds.includes(rules.whole))
      throw new Error(`Unknown method kind "${rules.whole}"`);
    ready = {
      first: compileList(rules.first, writeWords),
      column: compileList(rules.column, writeWords),
      take: compileList(rules.take, takeWords),
      add: compileList(rules.add, addWords)
    };
    compiled.set(rules, ready);
  }
  return ready;
}
function combine(...parts) {
  const inOrder = parts.slice().sort((a2, b2) => (a2.rank ?? 1) - (b2.rank ?? 1));
  const join = (list) => inOrder.flatMap((r) => r[list] ?? []);
  return {
    first: join("first"),
    column: join("column"),
    take: join("take"),
    add: join("add"),
    noTake: inOrder.some((r) => r.noTake),
    takeFrom: inOrder.find((r) => r.takeFrom)?.takeFrom,
    whole: inOrder.find((r) => r.whole)?.whole,
    finish: inOrder.find((r) => r.finish)?.finish
  };
}

// src/core/catalogue.ts
var lessons = catalogue_default.lessons;
var methods = catalogue_default.methods;
var byId = new Map(methods.map((m) => [m.id, m]));
for (const m of methods) compile(m.rules);
var equal = methods.filter((m) => m.equalAdditions);
var methodsFor = (way) => way === "regrouping" ? methods : equal;
var observations = observed_1982_default.diagnoses;
var pairs = observations.filter(([n, ids]) => n >= 2 && ids.length === 2 && ids.every((id) => byId.has(id))).map(([, ids]) => ids);
function distance(a2, b2) {
  let row2 = Array.from({ length: b2.length + 1 }, (_, i) => i);
  for (const x of a2) {
    const next2 = [defined(row2[0]) + 1];
    for (let i = 0; i < b2.length; i++)
      next2.push(
        Math.min(defined(row2[i + 1]) + 1, defined(next2[i]) + 1, defined(row2[i]) + Number(x !== b2[i]))
      );
    row2 = next2;
  }
  return defined(row2[b2.length]);
}
function method(id) {
  const found = byId.get(id);
  if (found) return found;
  const near = defined(
    methods.map((m) => ({ id: m.id, d: distance(id.slice(0, 80), m.id) })).sort((a2, b2) => a2.d - b2.d)[0]
  ).id;
  throw new ProblemError(
    problem(
      "method",
      `Unknown method. Did you mean ${near}?`,
      `\u092F\u0939 \u0924\u0930\u0940\u0915\u093E \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0915\u094D\u092F\u093E \u0906\u092A\u0915\u093E \u092E\u0924\u0932\u092C ${near} \u0925\u093E?`
    )
  );
}
function rulesFor(ids) {
  return ids.length === 1 ? method(defined(ids[0])).rules : combine(...ids.map((i) => method(i).rules));
}
function frequency(m) {
  const seen = m.sources.find((s) => s.report === "vanlehn-1982")?.seen;
  return seen ? seen.alone + seen.withOthers : 0;
}

// src/core/borrow.ts
function pastZeros(p, c2) {
  let column = c2;
  while (column <= p.last && p.top[column] === 0) column++;
  return { column, zeros: column - c2 };
}
function borrowFromBottom(p, c2) {
  let k = c2;
  while (k <= p.last && p.bottom[k] === 0) p.bottom[k++] = 9;
  const digit = p.bottom[k];
  if (k <= p.last && digit !== null && digit !== void 0) p.bottom[k] = digit - 1;
}
function raiseWithCarry(p, c2) {
  let k = c2;
  while (k <= p.last && p.top[k] === 9) p.top[k++] = 0;
  if (k <= p.last) p.top[k] = topAt(p, k) + 1;
}
function act(p, rules, c2, action) {
  switch (action) {
    case "skip":
      return;
    case "stop":
      throw new Stopped();
    case "reduce": {
      lower(p, c2);
      return;
    }
    case "reduceByTwo": {
      lower(p, c2, 2);
      return;
    }
    case "left": {
      lend(p, rules, c2 + 1);
      return;
    }
    case "leftIfAny":
      if (c2 < p.last) lend(p, rules, c2 + 1);
      return;
    case "leftIfNotZero":
      if (c2 < p.last && p.top[c2 + 1] !== 0) lend(p, rules, c2 + 1);
      return;
    case "leftSkippingZeros": {
      lend(p, rules, pastZeros(p, c2 + 1).column);
      return;
    }
    case "set1":
    case "set8":
    case "set9":
    case "set10": {
      setTop(p, c2, Number(action.slice(3)));
      return;
    }
    case "plusOne": {
      setTop(p, c2, topAt(p, c2) + 1);
      return;
    }
    case "plusTen": {
      setTop(p, c2, topAt(p, c2) + 10);
      return;
    }
    case "plusOneCarry": {
      raiseWithCarry(p, c2);
      return;
    }
    case "reduceBottom":
      p.bottom[c2] = bottomAt(p, c2) - 1;
      return;
    case "bottomNine":
      p.bottom[c2] = 9;
      return;
    case "bottomBorrow": {
      borrowFromBottom(p, c2);
      return;
    }
    case "causeLosesOne":
      p.top[p.cause] = topAt(p, p.cause) - 1;
      return;
    case "drop":
      p.dropped[c2] = true;
      return;
  }
}
function lend(p, rules, c2) {
  if (c2 > p.last) throw new Stopped();
  const actions = rules.take(p, c2);
  if (actions) {
    for (const action of actions) act(p, rules, c2, action);
  } else if (p.top[c2] === 0) {
    lend(p, rules, c2 + 1);
    setTop(p, c2, 9);
  } else {
    lower(p, c2);
  }
}
function lendThroughZerosByPlace(p, rules, c2, countFrom) {
  const { column, zeros } = pastZeros(p, c2);
  if (zeros === 0 || column > p.last) {
    lend(p, rules, c2);
    return;
  }
  for (let i = 0; i < zeros; i++)
    setTop(p, c2 + i, Math.max(0, 10 - (countFrom === "left" ? zeros - i : i + 1)));
  lower(p, column);
}
function lendWithExtraPerZero(p, c2) {
  const { column, zeros } = pastZeros(p, c2);
  for (let k = c2; k < column; k++) setTop(p, k, 9);
  if (column > p.last) throw new Stopped();
  lower(p, column, 1 + zeros);
}
function lender(p, c2, from) {
  if (from === "leftmost") return p.last;
  if (from === "topSmaller") {
    for (let k = c2 + 1; k <= p.last; k++) if (isLess(p, k)) return k;
  }
  return c2 + 1;
}
function receive(p, rules, c2) {
  const actions = rules.add(p, c2) ?? ["ten"];
  const top = topAt(p, c2);
  for (const action of actions) {
    if (action === "ten") p.top[c2] = top + 10;
    else if (action === "nine") p.top[c2] = top + 9;
    else if (action === "set9") p.top[c2] = 9;
    else if (action === "set10") p.top[c2] = 10;
    else if (action === "tenPlusNext") p.top[c2] = top + 10 + (p.printed[c2 + 1] ?? 0);
    else if (action === "tenLessZeros") {
      let zeros = 0;
      while (p.printed[c2 + 1 + zeros] === 0) zeros++;
      p.top[c2] = top + 10 - zeros;
    }
  }
}
function payBack(p, c2) {
  if (c2 > p.last) return;
  p.bottom[c2] = bottomAt(p, c2) + 1;
  p.changed[c2] = true;
}
function takeOne(p, rules, ready, cause, equalAdditions) {
  p.cause = cause;
  const next2 = cause + 1;
  if (equalAdditions) {
    if (!rules.noTake) payBack(p, next2);
    return;
  }
  if (rules.whole === "zerosByLeft") {
    lendThroughZerosByPlace(p, ready, next2, "left");
    return;
  }
  if (rules.whole === "zerosByRight") {
    lendThroughZerosByPlace(p, ready, next2, "right");
    return;
  }
  if (rules.whole === "extraPerZero") {
    lendWithExtraPerZero(p, next2);
    return;
  }
  if (rules.takeFrom === "leftmost") {
    if (p.top[p.last] === 0 || cause === p.last) throw new Stopped();
    lower(p, p.last);
    return;
  }
  if (!rules.noTake) lend(p, ready, lender(p, cause, rules.takeFrom));
}
function borrow(p, rules, ready, c2, equalAdditions) {
  if (rules.whole === "unitDiff") {
    if (c2 === p.last) throw new Stopped();
    lower(p, c2 + 1, bottomAt(p, c2) - topAt(p, c2));
    p.top[c2] = bottomAt(p, c2);
  } else {
    takeOne(p, rules, ready, c2, equalAdditions);
    receive(p, ready, c2);
  }
  if (topAt(p, c2) < bottomAt(p, c2)) throw new Stopped();
  p.cells[c2] = String(topAt(p, c2) - bottomAt(p, c2));
  p.borrowed = true;
}

// src/core/whole.ts
function added(p, passOn) {
  let carry = 0;
  return p.printed.map((top, c2) => {
    const total = top + (p.printedBottom[c2] ?? 0) + (passOn === "take" ? -carry : passOn === "add" ? carry : 0);
    carry = total > 9 ? 1 : 0;
    return String(c2 === p.last ? total : total % 10);
  });
}
function reversed(top, bottom) {
  if (bottom === null || bottom === 0) return top;
  return top > bottom ? Math.min(9, 10 + bottom - (top - 1)) : bottom - top;
}
function wholeAnswer(kind, p) {
  switch (kind) {
    case "add":
      return added(p, "add");
    case "addNoCarry":
      return added(p, "none");
    case "addTakeCarry":
      return added(p, "take");
    case "addLeftToRight":
      return p.printed.map((top, c2) => {
        const received = c2 < p.last ? 1 : 0;
        const passed = c2 > 0 ? 1 : 0;
        return String((top + (p.printedBottom[c2] ?? 0) + received - passed) % 10);
      });
    case "reverse":
      return p.printed.map((top, c2) => String(reversed(top, p.printedBottom[c2] ?? null)));
    case "copy":
      return p.printed.map((top, c2) => String(c2 === p.last ? top : p.printedBottom[c2] ?? top));
    default:
      return void 0;
  }
}
function repeatedBottom(kind, p) {
  const filled = p.printedBottom.filter((b2) => b2 !== null);
  const applies = kind === "stutter" || kind === "simpleStutter" && filled.length === 1 && p.last >= 2;
  return applies ? p.printedBottom.map((b2) => b2 ?? filled.at(-1) ?? null) : p.bottom;
}

// src/core/engine.ts
function write(p, rules, c2, action, equalAdditions) {
  const top = topAt(p, c2);
  const bottom = bottomAt(p, c2);
  const put = (n) => {
    p.cells[c2] = String(n);
  };
  switch (action) {
    case "writeTop": {
      put(top);
      return;
    }
    case "writeBottom": {
      put(isEmpty(p, c2) ? top : bottom);
      return;
    }
    case "writeZero": {
      put(0);
      return;
    }
    case "writeOne": {
      put(1);
      return;
    }
    case "writeNine": {
      put(9);
      return;
    }
    case "writeNothing":
      p.cells[c2] = "";
      return;
    case "writeDifference": {
      put(Math.abs(top - bottom));
      return;
    }
    case "writeTopLessOne": {
      put(Math.max(0, top - 1));
      return;
    }
    case "writeTenLessBottom": {
      put(10 - bottom);
      return;
    }
    case "writeNineLessBottom": {
      put(9 - bottom);
      return;
    }
    case "borrow": {
      borrow(p, rules, compile(rules), c2, equalAdditions);
      return;
    }
    case "takeNext": {
      takeOne(p, rules, compile(rules), c2, equalAdditions);
      return;
    }
    case "stop":
      throw new Stopped();
  }
}
function doColumn(p, rules, c2, equalAdditions) {
  const ready = compile(rules);
  const actions = ready.first(p, c2) ?? (isEmpty(p, c2) ? void 0 : ready.column(p, c2));
  if (actions) {
    for (const action of actions) write(p, rules, c2, action, equalAdditions);
    return actions.includes("borrow");
  }
  if (p.dropped[c2]) return false;
  if (isLess(p, c2)) {
    borrow(p, rules, ready, c2, equalAdditions);
    return true;
  }
  p.cells[c2] = String(topAt(p, c2) - bottomAt(p, c2));
  return false;
}
function changesSince(p, c2, top, bottom) {
  const found = [];
  for (let k = c2 + 1; k <= p.last; k++) {
    const [topWas, bottomWas] = [top[k] ?? 0, bottom[k] ?? 0];
    if (topWas !== topAt(p, k)) found.push({ row: "top", column: k, from: topWas, to: topAt(p, k) });
    if (bottomWas !== bottomAt(p, k))
      found.push({ row: "bottom", column: k, from: bottomWas, to: bottomAt(p, k) });
  }
  return found;
}
function workColumns(p, rules, equalAdditions) {
  const steps = [];
  for (let c2 = 0; c2 <= p.last; c2++) {
    const top = p.top.slice();
    const bottom = p.bottom.slice();
    const step = {
      column: c2,
      top: topAt(p, c2),
      bottom: p.bottom[c2] ?? null,
      used: topAt(p, c2),
      wrote: "",
      borrowed: false,
      stopped: false,
      changes: []
    };
    steps.push(step);
    try {
      step.borrowed = doColumn(p, rules, c2, equalAdditions);
    } catch (e) {
      if (!(e instanceof Stopped)) throw e;
      step.stopped = true;
    }
    step.used = topAt(p, c2);
    step.wrote = p.cells[c2] ?? "";
    step.changes = changesSince(p, c2, top, bottom);
    if (step.stopped) break;
  }
  return steps;
}
function finished(cells, finish) {
  if (finish === "dropZeros") return cells.map((cell) => cell === "0" ? "" : cell);
  if (finish === "unitsOnly") return cells.map((cell) => cell.slice(-1));
  return cells.slice();
}
var withoutLeadingZeros = (text) => text === "" ? "" : text.replace(/^0+/, "") || "0";
function work(rules, [top, bottom], way = "regrouping") {
  if (!Number.isInteger(top) || !Number.isInteger(bottom) || top > 99999 || bottom < 0 || top < bottom)
    throw new RangeError("Use whole numbers from 0 to 99999 with the larger number on top.");
  compile(rules);
  const p = openPage(top, bottom);
  if (rules.whole) p.bottom = repeatedBottom(rules.whole, p).slice();
  const whole = rules.whole && wholeAnswer(rules.whole, p);
  let steps;
  if (whole) {
    steps = whole.map((wrote, column) => {
      p.cells[column] = wrote;
      const digit = topAt(p, column);
      const below = p.bottom[column] ?? null;
      return {
        column,
        top: digit,
        bottom: below,
        used: digit,
        wrote,
        borrowed: false,
        stopped: false,
        changes: []
      };
    });
  } else {
    steps = workColumns(p, rules, way === "equal-additions");
  }
  const cells = finished(p.cells, rules.finish);
  for (const step of steps) step.wrote = cells[step.column] ?? "";
  const asOnPaper = (columns) => columns.slice().reverse();
  return {
    answer: withoutLeadingZeros(asOnPaper(cells).join("")),
    cells: asOnPaper(cells),
    topBefore: asOnPaper(p.printed),
    topAfter: asOnPaper(p.top),
    bottomAfter: asOnPaper(p.bottom),
    steps,
    stopped: steps.at(-1)?.stopped ?? false
  };
}
var answerOf = (rules, sum, way = "regrouping") => work(rules, sum, way).answer;

// src/core/types.ts
var rightAnswer = ([top, bottom]) => String(top - bottom);
var sumText = ([top, bottom]) => `${top}-${bottom}`;

// src/core/digits.ts
var latin = (s) => s.replace(/[०-९０-９]/g, (d) => String(d.charCodeAt(0) - (d >= "\uFF10" ? 65296 : 2406)));
function parseAnswer(text) {
  const a2 = latin(text).replace(/\s/g, "");
  if (!a2) return null;
  if (/\D/.test(a2))
    return problem(
      "digits",
      "Use digits only. For an empty answer choose Left empty.",
      "\u0938\u093F\u0930\u094D\u092B\u093C \u0905\u0902\u0915 \u0932\u093F\u0916\u093F\u090F\u0964 \u0916\u093C\u093E\u0932\u0940 \u0909\u0924\u094D\u0924\u0930 \u0915\u0947 \u0932\u093F\u090F \u201C\u0916\u093C\u093E\u0932\u0940 \u091B\u094B\u0921\u093C\u093E\u201D \u091A\u0941\u0928\u093F\u090F\u0964"
    );
  if (a2.length > 6) return problem("long", "Use at most six digits.", "\u091B\u0939 \u0905\u0902\u0915 \u0924\u0915 \u0932\u093F\u0916\u093F\u090F\u0964");
  return String(Number(a2));
}

// data/sheets.json
var sheets_default = [{ level: 2, n: 8, seed: 3, A: [[75, 5], [88, 60], [24, 6], [16, 8], [13, 7], [32, 27], [20, 6], [80, 78]], B: [[64, 4], [96, 30], [22, 5], [15, 6], [17, 8], [82, 78], [50, 9], [40, 37]] }, { level: 2, n: 10, seed: 2, A: [[73, 3], [75, 5], [96, 70], [17, 8], [13, 4], [21, 4], [82, 29], [95, 89], [20, 2], [70, 66]], B: [[99, 9], [43, 3], [87, 10], [15, 6], [12, 6], [71, 2], [83, 37], [32, 28], [40, 9], [50, 42]] }, { level: 2, n: 12, seed: 1, A: [[97, 7], [92, 2], [35, 10], [25, 9], [15, 7], [14, 5], [21, 3], [12, 5], [43, 39], [20, 9], [30, 24], [60, 22]], B: [[94, 4], [77, 7], [45, 10], [24, 6], [16, 9], [17, 8], [41, 2], [13, 5], [82, 74], [90, 3], [70, 66], [50, 34]] }, { level: 3, n: 8, seed: 5, A: [[106, 6], [973, 70], [635, 28], [222, 80], [711, 399], [102, 8], [210, 17], [900, 704]], B: [[108, 8], [664, 60], [824, 18], [226, 90], [811, 493], [105, 6], [410, 19], [600, 104]] }, { level: 3, n: 10, seed: 5, A: [[106, 6], [973, 70], [635, 28], [222, 80], [711, 399], [411, 112], [102, 8], [210, 17], [700, 98], [900, 704]], B: [[103, 3], [944, 40], [396, 88], [235, 50], [811, 493], [911, 514], [105, 8], [310, 15], [200, 98], [600, 405]] }, { level: 3, n: 12, seed: 2, A: [[105, 5], [121, 10], [872, 69], [256, 70], [924, 315], [411, 93], [912, 317], [103, 5], [701, 504], [610, 211], [800, 4], [400, 297]], B: [[109, 9], [151, 40], [967, 59], [253, 60], [856, 148], [711, 67], [316, 117], [104, 8], [601, 206], [910, 118], [700, 8], [500, 195]] }, { level: 3, n: 15, seed: 6, A: [[104, 4], [142, 40], [547, 39], [925, 60], [975, 406], [615, 16], [811, 494], [617, 118], [103, 5], [102, 9], [220, 52], [701, 199], [600, 9], [700, 91], [800, 304]], B: [[108, 8], [168, 60], [474, 67], [277, 90], [342, 106], [814, 19], [511, 192], [613, 317], [107, 8], [105, 9], [760, 92], [901, 578], [900, 4], [300, 94], [400, 202]] }, { level: 4, n: 8, seed: 3, A: [[107, 7], [3069, 49], [6233, 151], [2434, 530], [2212, 614], [6308, 909], [3010, 32], [2e3, 149]], B: [[102, 2], [9099, 69], [3646, 572], [7428, 620], [8716, 917], [5203, 308], [2010, 81], [4e3, 539]] }, { level: 4, n: 10, seed: 10, A: [[106, 1], [5052, 42], [246, 80], [7542, 238], [9310, 8118], [200, 3], [1191, 598], [8001, 14], [8100, 792], [6001, 809]], B: [[107, 3], [9087, 47], [249, 70], [3782, 275], [9410, 8117], [300, 4], [1161, 965], [2001, 64], [5100, 631], [4001, 306]] }, { level: 4, n: 12, seed: 10, A: [[106, 1], [5052, 42], [382, 3], [3238, 408], [7542, 238], [9310, 8118], [1191, 598], [9103, 904], [8001, 14], [3001, 79], [2200, 405], [2e3, 917]], B: [[104, 3], [9087, 47], [644, 7], [4388, 408], [2784, 176], [2910, 1512], [1161, 965], [2107, 308], [7001, 48], [2001, 64], [8300, 905], [4e3, 866]] }, { level: 4, n: 15, seed: 1, A: [[902, 2], [1086, 36], [735, 9], [8858, 790], [7429, 380], [1810, 415], [500, 3], [4212, 913], [1711, 916], [4014, 45], [5202, 207], [3006, 57], [7100, 306], [3003, 969], [2e3, 287]], B: [[804, 4], [1082, 42], [972, 8], [7926, 840], [2739, 640], [1610, 313], [900, 2], [6212, 917], [1311, 514], [6013, 38], [7606, 609], [9004, 87], [5100, 209], [8004, 917], [6e3, 131]] }];

// src/core/sheet.ts
var sheets = sheets_default.flatMap(
  ({ level, n, A, B }) => ["A", "B"].map((version) => ({
    digits: level,
    count: n,
    version,
    sums: version === "A" ? A : B,
    code: [level, n, version].join("-")
  }))
);
function byCode(code) {
  const s = sheets.find((s2) => s2.code === code);
  if (!s)
    throw new ProblemError(
      problem(
        "sheet",
        "Choose a sheet such as 3-10-A. Two digits allow up to 12 sums.",
        "3-10-A \u091C\u0948\u0938\u093E \u092A\u0930\u094D\u091A\u093E \u091A\u0941\u0928\u093F\u090F\u0964 \u0926\u094B \u0905\u0902\u0915\u094B\u0902 \u092E\u0947\u0902 \u0905\u0927\u093F\u0915\u0924\u092E 12 \u0938\u0935\u093E\u0932 \u0939\u0948\u0902\u0964"
      )
    );
  return s;
}
function sheetPower(sums, way = "regrouping") {
  const groups3 = /* @__PURE__ */ new Map(), showsOnce = [], cannotShow = [];
  const right = sums.map(rightAnswer);
  const ms = methodsFor(way);
  for (const m of ms) {
    const trail = sums.map((s) => answerOf(m.rules, s, way));
    const n = trail.filter((x, i) => x !== right[i]).length;
    if (!n) cannotShow.push(m.id);
    else {
      if (n === 1) showsOnce.push(m.id);
      const key = trail.join("|");
      groups3.set(key, [...groups3.get(key) ?? [], m.id]);
    }
  }
  return {
    behaviours: ms.length + 1,
    toldApart: groups3.size + 1,
    cannotShow,
    showsOnce,
    lookAlike: [...groups3.values()].filter((g) => g.length > 1)
  };
}

// src/core/pool.ts
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = s + 1831565813 >>> 0;
    let t = s;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// src/core/live.ts
var LIVE = [
  [73, 46],
  [403, 167],
  [540, 218],
  [262, 134],
  [62, 27],
  [300, 142],
  [731, 48],
  [812, 365],
  [605, 208],
  [92, 45],
  [430, 125],
  [704, 36],
  [911, 518],
  [206, 79],
  [1003, 358],
  [253, 118],
  [524, 187],
  [850, 407],
  [361, 124],
  [700, 296],
  [143, 88],
  [902, 407],
  [483, 129],
  [610, 245],
  [205, 117],
  [734, 480],
  [56, 8],
  [801, 264],
  [333, 136],
  [420, 85],
  [1200, 465],
  [508, 99],
  [271, 56],
  [640, 327],
  [113, 28],
  [906, 340],
  [752, 389],
  [304, 9],
  [415, 215],
  [820, 611],
  [1052, 86],
  [967, 72],
  [70, 34],
  [600, 1],
  [1034, 527],
  [218, 109],
  [504, 350],
  [2006, 428],
  [95, 31],
  [381, 193],
  [745, 206],
  [4123, 1587],
  [57, 20],
  [71, 38],
  [17, 4],
  [24, 14],
  [83, 13],
  [16, 9],
  [80, 26],
  [40, 10],
  [73, 33],
  [13, 5],
  [11, 3],
  [30, 7],
  [907, 5],
  [343, 28],
  [288, 83],
  [812, 518],
  [348, 2],
  [178, 59],
  [188, 33],
  [4369, 22],
  [1003, 892],
  [8002, 1714],
  [9283, 3566],
  [3005, 28]
];
var opening = [
  { sum: [47, 15], wrote: "32" },
  { sum: [62, 28], wrote: "46" },
  { sum: [253, 117], wrote: "144" },
  { sum: [504, 236], wrote: "332" }
];
var fifth = [621, 357];
var table = /* @__PURE__ */ new Map();
function prediction(m, s) {
  const key = sumText(s);
  if (!table.has(key) && LIVE.some((q) => sumText(q) === key))
    table.set(key, new Map(methods.map((x) => [x, answerOf(x.rules, s)])));
  return table.get(key)?.get(m) ?? answerOf(m.rules, s);
}
function gameReader(list) {
  const fallback = /* @__PURE__ */ new Map();
  function survivors(turns) {
    return list.map((m) => {
      let misses = 0, hits = 0;
      for (const t of turns) {
        const a2 = prediction(m, t.sum);
        if (a2 !== t.wrote) {
          misses++;
          if (misses > 1) break;
        } else if (a2 !== rightAnswer(t.sum)) hits++;
      }
      return { m, misses, hits };
    }).filter((x) => x.misses <= (turns.length >= 6 ? 1 : 0));
  }
  function consensus(alive, sum) {
    const consistent = alive.filter((x) => x.hits >= 2);
    const best = Math.min(...consistent.map((x) => x.misses));
    const answers = new Set(consistent.filter((x) => x.misses === best).map((x) => prediction(x.m, sum)));
    const [a2] = answers;
    return answers.size === 1 && a2 && a2 !== rightAnswer(sum) ? a2 : null;
  }
  function nextSum2(turns, skipped = []) {
    const used = new Set(turns.map((t) => sumText(t.sum)));
    for (const q of skipped) used.add(sumText(q));
    const left = LIVE.filter((s) => s[0] < 1e3 && !used.has(sumText(s)));
    if (turns.length < 2) return left[0] ?? null;
    const alive = survivors(turns);
    const ready = left.find((s) => consensus(alive, s) !== null);
    if (ready) return ready;
    const pool2 = alive.length ? alive.map((x) => x.m) : list;
    let best = null, high = -1;
    for (const s of left) {
      const cached = alive.length ? void 0 : fallback.get(s);
      if (cached !== void 0) {
        if (cached > high) {
          high = cached;
          best = s;
        }
        continue;
      }
      const counts = /* @__PURE__ */ new Map();
      let total = 0;
      for (const m of pool2) {
        const weight = frequency(m) + 1, a2 = prediction(m, s);
        counts.set(a2, (counts.get(a2) ?? 0) + weight);
        total += weight;
      }
      let entropy = 0;
      for (const n of counts.values()) entropy -= n / total * Math.log2(n / total);
      const score = entropy + 0.6 * (1 - (counts.get(rightAnswer(s)) ?? 0) / total);
      if (!alive.length) fallback.set(s, score);
      if (score > high) {
        high = score;
        best = s;
      }
    }
    return best;
  }
  return { nextSum: nextSum2, predictNext: (turns, sum) => consensus(survivors(turns), sum) };
}
var { nextSum, predictNext } = gameReader(methods);

// src/core/read.ts
function accepts(f, wrong, tried, rule2) {
  const most = Math.max(wrong, f.shows);
  return f.hits >= 2 && f.matches * 2 > tried && (rule2 === "half" ? f.hits * 2 > most : rule2 === "thirds" ? f.hits * 3 >= 2 * most : f.hits * 4 >= 3 * most);
}
function prepare(sums, way = "regrouping") {
  const right = sums.map(rightAnswer);
  const known = methodsFor(way).map((m) => m.id);
  const candidates = [
    ...known.map((id) => [id]),
    ...pairs.filter((ids) => ids.every((id) => known.includes(id)))
  ].map((ids) => {
    const rules = rulesFor(ids);
    return { ids, predictions: sums.map((sum) => answerOf(rules, sum, way)) };
  });
  return function assess(answers, without = [], rule2 = "quarters") {
    const triedAt = sums.map((_, i) => i).filter((i) => answers[i] != null && answers[i] !== "");
    const tried = triedAt.length, wrong = triedAt.filter((i) => answers[i] !== right[i]).length;
    let fits = [];
    const weaker = [];
    if (tried >= 4 && wrong) {
      let bestSingle = 0, best = 0;
      for (const { ids, predictions } of candidates) {
        if (without.length && ids.some((id) => without.includes(id))) continue;
        let hits = 0, shows = 0, matches = 0;
        for (const i of triedAt) {
          const same = answers[i] === predictions[i];
          if (same) matches++;
          if (predictions[i] !== right[i]) {
            shows++;
            if (same) hits++;
          }
        }
        const f = { methods: ids, hits, shows, matches };
        if (ids.length === 1) {
          bestSingle = Math.max(bestSingle, matches);
          if (hits >= 2 && hits * 2 > Math.max(wrong, shows)) weaker.push(f);
        } else if (hits < 4 || matches < bestSingle + 2) continue;
        if (matches < best || !accepts(f, wrong, tried, rule2)) continue;
        if (matches > best) fits = [];
        best = matches;
        fits.push(f);
      }
    }
    const verdict = tried < 4 ? "not-enough" : !wrong ? (
      // An empty place is not a right answer: the child may have stopped where the sums got hard.
      tried < sums.length ? "unfinished" : "all-right"
    ) : fits.length ? "named" : wrong <= Math.max(1, Math.floor(tried / 10)) ? "slips" : "no-pattern";
    const trail = fits.length ? candidates.find((c2) => c2.ids === fits[0]?.methods)?.predictions : null;
    const evidence = sums.map((sum, i) => {
      const wrote = answers[i] || null, expected = trail?.[i] ?? null;
      return { sum, right: defined(right[i]), wrote, expected, agrees: wrote !== null && expected === wrote };
    });
    return {
      verdict,
      tried,
      wrong,
      fits,
      weaker: fits.length ? [] : weaker.sort((a2, b2) => b2.matches - a2.matches),
      evidence
    };
  };
}
function readerFor(sums, options = {}) {
  const assess = prepare(sums, options.way);
  return {
    read(answers) {
      if (answers.length !== sums.length)
        throw new ProblemError(
          problem(
            "length",
            "Include one cell per sum, even if empty.",
            "\u0939\u0930 \u0938\u0935\u093E\u0932 \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u0916\u093C\u093E\u0928\u093E \u0930\u0916\u093F\u090F, \u091A\u093E\u0939\u0947 \u0916\u093C\u093E\u0932\u0940 \u0939\u094B\u0964"
          )
        );
      return assess(
        answers.map((a2) => {
          if (a2 != null && typeof a2 !== "string" && !(Number.isInteger(a2) && a2 >= 0))
            throw new ProblemError(
              problem(
                "answer-type",
                "Give each answer as text or a whole number, or null if empty.",
                "\u0939\u0930 \u0909\u0924\u094D\u0924\u0930 \u0905\u0902\u0915\u094B\u0902 \u092E\u0947\u0902 \u0926\u0940\u091C\u093F\u090F, \u092F\u093E \u0916\u093C\u093E\u0932\u0940 \u091C\u0917\u0939 \u0915\u0947 \u0932\u093F\u090F null\u0964"
              )
            );
          const value = a2 == null ? null : parseAnswer(String(a2));
          if (isProblem(value)) throw new ProblemError(value);
          return value;
        }),
        options.without
      );
    }
  };
}

// node_modules/@noble/hashes/utils.js
function isBytes(a2) {
  return a2 instanceof Uint8Array || ArrayBuffer.isView(a2) && a2.constructor.name === "Uint8Array";
}
function abytes(value, length, title = "") {
  const bytes = isBytes(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    throw new Error(prefix + "expected Uint8Array" + ofLen + ", got " + got);
  }
  return value;
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "digestInto() output");
  const min = instance.outputLen;
  if (out.length < min) {
    throw new Error('"digestInto() output" expected to be of length >=' + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += hexes[bytes[i]];
  }
  return hex;
}
function createHasher(hashCons, info = {}) {
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
var oidNist = (suffix) => ({
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/@noble/hashes/_md.js
function Chi(a2, b2, c2) {
  return a2 & b2 ^ ~a2 & c2;
}
function Maj(a2, b2, c2) {
  return a2 & b2 ^ a2 & c2 ^ b2 & c2;
}
var HashMD = class {
  blockLen;
  outputLen;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        continue;
      }
      buffer.set(data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
      }
    }
    this.length += data.length;
    this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    clean(this.buffer.subarray(pos));
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      pos = 0;
    }
    for (let i = pos; i < blockLen; i++)
      buffer[i] = 0;
    view.setBigUint64(blockLen - 8, BigInt(this.length * 8), isLE);
    this.process(view, 0);
    const oview = createView(out);
    const len = this.outputLen;
    if (len % 4)
      throw new Error("_sha2: outputLen must be aligned to 32bit");
    const outLen = len / 4;
    const state = this.get();
    if (outLen > state.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let i = 0; i < outLen; i++)
      oview.setUint32(4 * i, state[i], isLE);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneInto(to) {
    to ||= new this.constructor();
    to.set(...this.get());
    const { blockLen, buffer, length, finished: finished2, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished2;
    to.length = length;
    to.pos = pos;
    if (length % blockLen)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);

// node_modules/@noble/hashes/sha2.js
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA2_32B = class extends HashMD {
  constructor(outputLen) {
    super(64, outputLen, 8, false);
  }
  get() {
    const { A, B, C, D, E, F, G, H } = this;
    return [A, B, C, D, E, F, G, H];
  }
  // prettier-ignore
  set(A, B, C, D, E, F, G, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C | 0;
    this.D = D | 0;
    this.E = E | 0;
    this.F = F | 0;
    this.G = G | 0;
    this.H = H | 0;
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W[i - 15];
      const W2 = SHA256_W[i - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
      SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
    }
    let { A, B, C, D, E, F, G, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
      const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
      const T2 = sigma0 + Maj(A, B, C) | 0;
      H = G;
      G = F;
      F = E;
      E = D + T1 | 0;
      D = C;
      C = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C = C + this.C | 0;
    D = D + this.D | 0;
    E = E + this.E | 0;
    F = F + this.F | 0;
    G = G + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C, D, E, F, G, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var _SHA256 = class extends SHA2_32B {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  A = SHA256_IV[0] | 0;
  B = SHA256_IV[1] | 0;
  C = SHA256_IV[2] | 0;
  D = SHA256_IV[3] | 0;
  E = SHA256_IV[4] | 0;
  F = SHA256_IV[5] | 0;
  G = SHA256_IV[6] | 0;
  H = SHA256_IV[7] | 0;
  constructor() {
    super(32);
  }
};
var sha256 = /* @__PURE__ */ createHasher(
  () => new _SHA256(),
  /* @__PURE__ */ oidNist(1)
);

// src/core/seal.ts
var sha2562 = (text) => bytesToHex(sha256(new TextEncoder().encode(text)));

// src/proof/strangers.ts
var strangers = [
  { id: "s-adds-takes-carry", rules: { whole: "addTakeCarry" } },
  { id: "s-adds-one-instead", rules: { take: [{ if: "", do: "plusOneCarry" }] } },
  { id: "s-adds-one-no-carry", rules: { take: [{ if: "", do: "plusOne" }] } },
  { id: "s-always-borrows", rules: { column: [{ if: "!last", do: "borrow" }] } },
  { id: "s-zero-to-one", rules: { take: [{ if: "topZero", do: "set1" }] } },
  { id: "s-changes-to-ten", rules: { add: [{ if: "", do: "set10" }] } },
  { id: "s-from-bottom", rules: { take: [{ if: "", do: "bottomBorrow" }] } },
  { id: "s-from-larger", rules: { take: [{ if: "bottomLarger", do: "reduceBottom" }] } },
  { id: "s-ten-plus-next", rules: { add: [{ if: "topZero", do: "tenPlusNext" }] } },
  { id: "s-stops-at-zero-gives-up", rules: { take: [{ if: "topZero", do: "stop" }] } },
  { id: "s-copies-last", rules: { column: [{ if: "last changed", do: "writeTop" }] } },
  { id: "s-extra-per-zero", rules: { whole: "extraPerZero" } },
  { id: "s-two-over-two", rules: { take: [{ if: "bottomTwo !topZero", do: "reduceByTwo" }] } },
  { id: "s-first-borrow-nine", rules: { add: [{ if: "!borrowedBefore", do: "nine" }] } },
  { id: "s-one-n-one", rules: { column: [{ if: "less topOne", do: "writeTop" }] } },
  { id: "s-stops-at-borrow", rules: { column: [{ if: "less", do: "stop" }] } },
  { id: "s-second-zero-ten", rules: { take: [{ if: "topZero causeZero", do: "left set10" }] } },
  { id: "s-skip-zero-over-zero", rules: { take: [{ if: "topZero bottomZero", do: "skip" }] } },
  { id: "s-raises-smaller", rules: { take: [{ if: "less", do: "plusOne" }] } },
  { id: "s-raises-zero-over-blank", rules: { take: [{ if: "topZero bottomBlank", do: "plusOne" }] } },
  { id: "s-once-then-always", rules: { column: [{ if: "borrowedBefore !last", do: "borrow" }] } },
  {
    id: "s-smaller-from-larger-with-take",
    rules: { column: [{ if: "less", do: "writeDifference takeNext" }] }
  },
  { id: "s-stops-at-second-zero", rules: { take: [{ if: "topZero", do: "set9 leftIfNotZero" }] } },
  { id: "s-top-zero-as-nine", rules: { column: [{ if: "less topZero", do: "writeNineLessBottom" }] } },
  { id: "s-zero-after-borrow", rules: { column: [{ if: "less", do: "writeZero takeNext" }] } },
  { id: "s-zero-instead-of-zero", rules: { column: [{ if: "less nextTopZero", do: "writeZero" }] } },
  { id: "s-from-zero-nine-left-blank-ok", rules: { take: [{ if: "topZero !nextBottomBlank", do: "set9" }] } }
];
var strangerWords = {
  "s-adds-takes-carry": {
    en: "adding instead of subtracting, but taking the carried one away instead of adding it",
    hi: "\u0918\u091F\u093E\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u091C\u094B\u0921\u093C\u0928\u093E, \u092A\u0930 \u0939\u093E\u0938\u093F\u0932 \u0915\u093E \u090F\u0915 \u091C\u094B\u0921\u093C\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0918\u091F\u093E \u0926\u0947\u0928\u093E"
  },
  "s-adds-one-instead": {
    en: "adding one to the next digit instead of making it one less, and carrying if needed",
    hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u090F\u0915 \u092C\u0922\u093C\u093E \u0926\u0947\u0928\u093E, \u091C\u093C\u0930\u0942\u0930\u0924 \u0939\u094B \u0924\u094B \u0939\u093E\u0938\u093F\u0932 \u0915\u0947 \u0938\u093E\u0925"
  },
  "s-adds-one-no-carry": {
    en: "adding one to the next digit instead of making it one less, without carrying",
    hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u090F\u0915 \u092C\u0922\u093C\u093E \u0926\u0947\u0928\u093E, \u092C\u093F\u0928\u093E \u0939\u093E\u0938\u093F\u0932 \u0915\u0947"
  },
  "s-always-borrows": {
    en: "borrowing in every column, needed or not",
    hi: "\u0939\u0930 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u091A\u093E\u0939\u0947 \u091C\u093C\u0930\u0942\u0930\u0924 \u0939\u094B \u092F\u093E \u0928\u0939\u0940\u0902"
  },
  "s-zero-to-one": {
    en: "turning a 0 into 1 instead of borrowing across it, and lowering no digit beyond it",
    hi: "0 \u0915\u0947 \u092A\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0909\u0938\u0947 1 \u092C\u0928\u093E \u0926\u0947\u0928\u093E, \u0914\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0915\u093F\u0938\u0940 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E"
  },
  "s-changes-to-ten": {
    en: "changing the top digit to 10 when borrowing, instead of adding 10 to it",
    hi: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u090A\u092A\u0930 \u0915\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 10 \u091C\u094B\u0921\u093C\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0909\u0938\u0947 10 \u0939\u0940 \u092C\u0928\u093E \u0926\u0947\u0928\u093E"
  },
  "s-from-bottom": {
    en: "taking the borrowed one from the bottom digit of the next column",
    hi: "\u0909\u0927\u093E\u0930 \u0915\u093E \u090F\u0915 \u0905\u0917\u0932\u0947 \u0915\u0949\u0932\u092E \u0915\u0947 \u0928\u0940\u091A\u0947 \u0935\u093E\u0932\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0915\u092E \u0915\u0930\u0928\u093E"
  },
  "s-from-larger": {
    en: "taking the borrowed one from whichever digit of the next column is larger, top or bottom",
    hi: "\u0909\u0927\u093E\u0930 \u0915\u093E \u090F\u0915 \u0905\u0917\u0932\u0947 \u0915\u0949\u0932\u092E \u0915\u0947 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0915\u092E \u0915\u0930\u0928\u093E, \u091A\u093E\u0939\u0947 \u0935\u0939 \u090A\u092A\u0930 \u0939\u094B \u092F\u093E \u0928\u0940\u091A\u0947"
  },
  "s-ten-plus-next": {
    en: "adding ten plus the next digit to a 0 when borrowing, instead of ten",
    hi: "0 \u0915\u0947 \u0932\u093F\u090F \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0926\u0938 \u0915\u0940 \u091C\u0917\u0939 \u0926\u0938 \u0914\u0930 \u092A\u0921\u093C\u094B\u0938 \u0915\u093E \u0905\u0902\u0915 \u091C\u094B\u0921\u093C \u0926\u0947\u0928\u093E"
  },
  "s-stops-at-zero-gives-up": {
    en: "stopping the sum instead of borrowing across a 0",
    hi: "0 \u0915\u0947 \u092A\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u092A\u0921\u093C\u0947 \u0924\u094B \u0938\u0935\u093E\u0932 \u0935\u0939\u0940\u0902 \u091B\u094B\u0921\u093C \u0926\u0947\u0928\u093E"
  },
  "s-copies-last": {
    en: "copying the top digit as the answer in the last column after borrowing from it",
    hi: "\u0906\u0916\u093C\u093F\u0930\u0940 \u0915\u0949\u0932\u092E \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u0909\u0938\u092E\u0947\u0902 \u090A\u092A\u0930 \u0915\u093E \u0905\u0902\u0915 \u0939\u0940 \u0909\u0924\u094D\u0924\u0930 \u092E\u0947\u0902 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E"
  },
  "s-extra-per-zero": {
    en: "taking one extra from the digit beyond for every 0 borrowed across",
    hi: "\u091C\u093F\u0924\u0928\u0947 0 \u0915\u0947 \u092A\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u093F\u092F\u093E, \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u0909\u0924\u0928\u0947 \u0914\u0930 \u0915\u092E \u0915\u0930 \u0926\u0947\u0928\u093E"
  },
  "s-two-over-two": {
    en: "making the next digit two less instead of one when the digit below it is 2",
    hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u0947 \u0928\u0940\u091A\u0947 2 \u0939\u094B \u0924\u094B \u0909\u0938\u0947 \u090F\u0915 \u0915\u0940 \u091C\u0917\u0939 \u0926\u094B \u0915\u092E \u0915\u0930\u0928\u093E"
  },
  "s-first-borrow-nine": {
    en: "in the first column that needs a borrow, making its own top digit one less before subtracting",
    hi: "\u091C\u093F\u0938 \u092A\u0939\u0932\u0947 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u092A\u0921\u093C\u0947, \u0909\u0938\u092E\u0947\u0902 \u0918\u091F\u093E\u0928\u0947 \u0938\u0947 \u092A\u0939\u0932\u0947 \u090A\u092A\u0930 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0939\u0940 \u090F\u0915 \u0915\u092E \u0915\u0930 \u0926\u0947\u0928\u093E"
  },
  "s-one-n-one": {
    en: "writing 1 when a 1 is over a larger digit",
    hi: "\u090A\u092A\u0930 1 \u0914\u0930 \u0928\u0940\u091A\u0947 \u0909\u0938\u0938\u0947 \u092C\u0921\u093C\u093E \u0905\u0902\u0915 \u0939\u094B \u0924\u094B 1 \u0939\u0940 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E"
  },
  "s-stops-at-borrow": {
    en: "stopping the sum at the first column that needs borrowing",
    hi: "\u091C\u093F\u0938 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E \u092A\u0921\u093C\u0947, \u0935\u0939\u0940\u0902 \u0938\u0935\u093E\u0932 \u091B\u094B\u0921\u093C \u0926\u0947\u0928\u093E"
  },
  "s-second-zero-ten": {
    en: "when a 0 has to borrow across another 0, turning that 0 into 10 instead of 9",
    hi: "0 \u0915\u0947 \u0932\u093F\u090F \u0926\u0942\u0938\u0930\u0947 0 \u0915\u0947 \u092A\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938 0 \u0915\u094B 9 \u0915\u0940 \u091C\u0917\u0939 10 \u092C\u0928\u093E \u0926\u0947\u0928\u093E"
  },
  "s-skip-zero-over-zero": {
    en: "not borrowing from a 0 that has a 0 below it",
    hi: "\u091C\u093F\u0938 0 \u0915\u0947 \u0928\u0940\u091A\u0947 \u092D\u0940 0 \u0939\u094B, \u0909\u0938\u0938\u0947 \u0909\u0927\u093E\u0930 \u0928 \u0932\u0947\u0928\u093E"
  },
  "s-raises-smaller": {
    en: "making the next digit one more instead of one less when it is smaller than the digit below it",
    hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u093E \u0905\u0902\u0915 \u0905\u092A\u0928\u0947 \u0928\u0940\u091A\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0938\u0947 \u091B\u094B\u091F\u093E \u0939\u094B \u0924\u094B \u0909\u0938\u0947 \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u090F\u0915 \u092C\u0922\u093C\u093E \u0926\u0947\u0928\u093E"
  },
  "s-raises-zero-over-blank": {
    en: "making a 0 with nothing below it one more when borrowing across it",
    hi: "\u091C\u093F\u0938 0 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0932\u093F\u0916\u093E \u0939\u094B, \u0909\u0938\u0915\u0947 \u092A\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 \u090F\u0915 \u092C\u0922\u093C\u093E \u0926\u0947\u0928\u093E"
  },
  "s-once-then-always": {
    en: "borrowing in every remaining column once one borrow has been made",
    hi: "\u090F\u0915 \u092C\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u092C\u093E\u0915\u093C\u0940 \u0939\u0930 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E"
  },
  "s-smaller-from-larger-with-take": {
    en: "making the next digit one less, then taking the smaller digit from the larger as if nothing had been borrowed",
    hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E, \u092B\u093F\u0930 \u092D\u0940 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E, \u091C\u0948\u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u093F\u092F\u093E \u0939\u0940 \u0928 \u0939\u094B"
  },
  "s-stops-at-second-zero": {
    en: "turning the first 0 into 9 when borrowing across several, and leaving the others as they were",
    hi: "\u0915\u0908 0 \u0915\u0947 \u092A\u093E\u0930 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u092A\u0939\u0932\u0947 0 \u0915\u094B 9 \u092C\u0928\u093E\u0928\u093E \u0914\u0930 \u092C\u093E\u0915\u093C\u0940 \u0915\u094B \u0935\u0948\u0938\u0947 \u0939\u0940 \u091B\u094B\u0921\u093C \u0926\u0947\u0928\u093E"
  },
  "s-top-zero-as-nine": {
    en: "treating a 0 on top as a 9 instead of borrowing",
    hi: "\u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u0947 \u0915\u0940 \u091C\u0917\u0939 \u090A\u092A\u0930 \u0915\u0947 0 \u0915\u094B 9 \u092E\u093E\u0928 \u0932\u0947\u0928\u093E"
  },
  "s-zero-after-borrow": {
    en: "making the next digit one less, then writing 0 in the column that needed the borrow",
    hi: "\u092A\u0921\u093C\u094B\u0938 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u090F\u0915 \u0915\u092E \u0915\u0930\u0928\u093E, \u092A\u0930 \u091C\u093F\u0938 \u0915\u0949\u0932\u092E \u0915\u0947 \u0932\u093F\u090F \u0909\u0927\u093E\u0930 \u0932\u093F\u092F\u093E \u0909\u0938\u092E\u0947\u0902 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E"
  },
  "s-zero-instead-of-zero": {
    en: "writing 0 in a column whose borrow would have to cross a 0",
    hi: "\u091C\u093F\u0938 \u0915\u0949\u0932\u092E \u0915\u093E \u0909\u0927\u093E\u0930 0 \u0915\u0947 \u092A\u093E\u0930 \u0938\u0947 \u0932\u0947\u0928\u093E \u092A\u0921\u093C\u0947, \u0909\u0938\u092E\u0947\u0902 0 \u0932\u093F\u0916 \u0926\u0947\u0928\u093E"
  },
  "s-from-zero-nine-left-blank-ok": {
    en: "turning a 0 into 9 without going on to the next digit, unless nothing is written below that digit",
    hi: "0 \u0938\u0947 \u0909\u0927\u093E\u0930 \u0932\u0947\u0924\u0947 \u0938\u092E\u092F \u0909\u0938\u0947 9 \u092C\u0928\u093E\u0928\u093E \u0914\u0930 \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u094B \u0915\u092E \u0928 \u0915\u0930\u0928\u093E, \u0938\u093F\u0935\u093E\u092F \u0924\u092C \u091C\u092C \u0906\u0917\u0947 \u0915\u0947 \u0905\u0902\u0915 \u0915\u0947 \u0928\u0940\u091A\u0947 \u0915\u0941\u091B \u0928 \u0932\u093F\u0916\u093E \u0939\u094B"
  }
};
var otherWords = {
  correct: { en: "subtracting correctly", hi: "\u0938\u0939\u0940 \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u0918\u091F\u093E\u0928\u093E" },
  "cannot-subtract": { en: "leaving the whole sum unanswered", hi: "\u092A\u0942\u0930\u093E \u0938\u0935\u093E\u0932 \u0916\u093C\u093E\u0932\u0940 \u091B\u094B\u0921\u093C \u0926\u0947\u0928\u093E" },
  "ones-right": {
    en: "borrowing in the ones column only, and taking the smaller digit from the larger in every other column",
    hi: "\u0938\u093F\u0930\u094D\u092B\u093C \u0907\u0915\u093E\u0908 \u0915\u0947 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u0909\u0927\u093E\u0930 \u0932\u0947\u0928\u093E, \u0914\u0930 \u092C\u093E\u0915\u093C\u0940 \u0939\u0930 \u0915\u0949\u0932\u092E \u092E\u0947\u0902 \u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0905\u0902\u0915 \u0918\u091F\u093E\u0928\u093E"
  },
  "misread-nine": {
    en: "reading the 9 as a 6, then subtracting correctly",
    hi: "9 \u0915\u094B 6 \u092A\u0922\u093C\u0928\u093E, \u092B\u093F\u0930 \u0938\u0939\u0940 \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u0918\u091F\u093E\u0928\u093E"
  },
  "one-place-left": {
    en: "writing the lower number one place to the left, then subtracting correctly",
    hi: "\u0928\u0940\u091A\u0947 \u0915\u0940 \u0938\u0902\u0916\u094D\u092F\u093E \u090F\u0915 \u091C\u0917\u0939 \u092C\u093E\u0908\u0902 \u0913\u0930 \u0932\u093F\u0916\u0928\u093E, \u092B\u093F\u0930 \u0938\u0939\u0940 \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u0918\u091F\u093E\u0928\u093E"
  }
};

// src/measure/game.ts
var full = gameReader(methods);
function play(rules, omit = "", random) {
  const t = [];
  const { nextSum: nextSum2, predictNext: predictNext2 } = omit ? gameReader(methods.filter((m) => m.id !== omit)) : full;
  let first = 0, said = 0, hit = 0;
  for (let i = 1; i <= 8; i++) {
    const sum = defined(nextSum2(t));
    const a2 = predictNext2(t, sum);
    const wrote = random ? String(Math.max(0, sum[0] - sum[1] + Math.round((random() - 0.5) * 40))) : answerOf(rules, sum);
    if (a2) {
      said++;
      if (!first) first = i;
      if (wrote === a2) hit++;
    }
    t.push({ sum, wrote });
  }
  return { first, said, hit };
}

// tests/vectors/second-engine.json
var second_engine_default = {
  sums: [
    [143, 8],
    [1976, 984],
    [6533, 877],
    [8188, 617],
    [8558, 283],
    [603, 321],
    [8587, 174],
    [1452, 891],
    [3880, 740],
    [5111, 926],
    [5075, 516],
    [3436, 992],
    [9927, 971],
    [9100, 238],
    [2307, 448],
    [5366, 129],
    [2231, 471],
    [8634, 623],
    [698, 139],
    [5294, 888],
    [8899, 46],
    [4141, 167],
    [9860, 329],
    [6382, 80],
    [3449, 119],
    [3342, 93],
    [7068, 36],
    [3101, 990],
    [8734, 655],
    [9678, 719],
    [5520, 492],
    [9324, 436],
    [1423, 189],
    [4460, 232],
    [8147, 763],
    [3639, 431],
    [6064, 156],
    [7010, 630],
    [8723, 271],
    [1159, 335],
    [7871, 505],
    [5644, 321],
    [4426, 278],
    [5295, 144],
    [4850, 533],
    [1282, 747],
    [9036, 686],
    [6024, 207],
    [3208, 304],
    [5258, 118],
    [1255, 192],
    [9084, 492],
    [8836, 788],
    [3179, 838],
    [1277, 633],
    [9434, 611],
    [7994, 755],
    [4451, 72],
    [6574, 742],
    [2236, 356]
  ],
  answers: {
    "smaller-from-larger": [
      145,
      1012,
      6344,
      8571,
      8335,
      322,
      8413,
      1441,
      3140,
      5815,
      5561,
      3564,
      9056,
      9138,
      2141,
      5243,
      2240,
      8011,
      561,
      5614,
      8853,
      4026,
      9549,
      6302,
      3330,
      3351,
      7032,
      3891,
      8121,
      9161,
      5172,
      9112,
      1366,
      4232,
      8624,
      3208,
      6112,
      7620,
      8552,
      1224,
      7374,
      5323,
      4252,
      5151,
      4323,
      1545,
      9650,
      6223,
      3104,
      5140,
      1143,
      9412,
      8152,
      3741,
      1444,
      9223,
      7241,
      4421,
      6232,
      2120
    ],
    "stops-at-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8872,
      1869,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6480,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8450,
      5817,
      2904,
      5140,
      1063,
      8692,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "across-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      7872,
      1769,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      5480,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      7450,
      5817,
      2904,
      5140,
      1063,
      7692,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "across-zero-over-blank": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "across-zero-over-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "zero-take-n-is-n": [
      135,
      992,
      5656,
      7571,
      8275,
      322,
      8413,
      561,
      3140,
      4225,
      5559,
      2444,
      8956,
      8938,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4174,
      9549,
      6302,
      3330,
      3249,
      7032,
      2291,
      8079,
      8959,
      5032,
      8888,
      1234,
      4232,
      8784,
      3208,
      6108,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4323,
      535,
      8350,
      6217,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "zero-take-n-is-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      302,
      8413,
      561,
      3140,
      4205,
      5059,
      2444,
      8956,
      8900,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4074,
      9540,
      6302,
      3330,
      3249,
      7032,
      2201,
      8079,
      8959,
      5030,
      8888,
      1234,
      4230,
      8084,
      3208,
      6008,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4320,
      535,
      8350,
      6017,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "zero-facts-swapped": [
      135,
      992,
      5656,
      7571,
      8275,
      302,
      8413,
      561,
      3140,
      4205,
      5059,
      2444,
      8956,
      8900,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4074,
      9540,
      6300,
      3330,
      3249,
      7032,
      2200,
      8079,
      8959,
      5030,
      8888,
      1234,
      4230,
      8084,
      3208,
      6008,
      6380,
      8452,
      824,
      7306,
      5323,
      4148,
      5151,
      4320,
      535,
      8350,
      6007,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "n-take-zero-is-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6300,
      3330,
      3249,
      7032,
      2110,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7306,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5807,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "n-take-n-is-n": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1761,
      8611,
      559,
      4486,
      8853,
      3974,
      9531,
      6382,
      3339,
      3249,
      7032,
      2111,
      8679,
      8959,
      5428,
      8888,
      1234,
      4228,
      7384,
      3238,
      5958,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8356,
      5817,
      2904,
      5148,
      1163,
      8592,
      8748,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1886
    ],
    "no-reduce": [
      145,
      1092,
      6766,
      8571,
      8375,
      382,
      8413,
      1661,
      3140,
      5295,
      5569,
      3544,
      9056,
      9972,
      2969,
      5247,
      2860,
      8011,
      569,
      5416,
      8853,
      4084,
      9541,
      6302,
      3330,
      3359,
      7032,
      3211,
      8189,
      9969,
      5138,
      9998,
      1344,
      4238,
      8484,
      3208,
      6918,
      7480,
      8552,
      1824,
      7376,
      5323,
      4258,
      5151,
      4327,
      1545,
      9450,
      6827,
      3904,
      5140,
      1163,
      9692,
      8158,
      3341,
      1644,
      9823,
      7249,
      4489,
      6832,
      2980
    ],
    "no-reduce-except-last": [
      145,
      1092,
      5766,
      7571,
      8375,
      282,
      8413,
      661,
      3140,
      4295,
      4569,
      2544,
      9056,
      8972,
      1969,
      5247,
      1860,
      8011,
      569,
      4416,
      8853,
      4084,
      9541,
      6302,
      3330,
      3359,
      7032,
      2211,
      8189,
      8969,
      5138,
      8998,
      1344,
      4238,
      7484,
      3208,
      5918,
      6480,
      8552,
      824,
      7376,
      5323,
      4258,
      5151,
      4327,
      545,
      8450,
      5827,
      2904,
      5140,
      1163,
      8692,
      8158,
      2341,
      644,
      8823,
      7249,
      4489,
      5832,
      1980
    ],
    "from-zero-is-nine": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8962,
      1959,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      7380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      9350,
      5817,
      2904,
      5140,
      1063,
      9592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "from-zero-is-ten": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8972,
      1969,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      7480,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      9450,
      5817,
      2904,
      5140,
      1063,
      9692,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "from-one-is-nine": [
      135,
      9992,
      5656,
      7571,
      8275,
      282,
      8413,
      9561,
      3140,
      4275,
      4559,
      2444,
      8956,
      9762,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4874,
      9531,
      6302,
      3330,
      3249,
      7032,
      3011,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      8284,
      3208,
      5908,
      6380,
      8452,
      9824,
      7366,
      5323,
      4148,
      5151,
      4317,
      9535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      9644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "from-one-is-ten": [
      135,
      10992,
      5656,
      7571,
      8275,
      282,
      8413,
      10561,
      3140,
      4285,
      4559,
      2444,
      8956,
      9862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4974,
      9531,
      6302,
      3330,
      3249,
      7032,
      3111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      8384,
      3208,
      5908,
      6380,
      8452,
      10824,
      7366,
      5323,
      4148,
      5151,
      4317,
      10535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      10644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "from-all-zeros-nine": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8962,
      1959,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      7380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      9350,
      5817,
      2904,
      5140,
      1063,
      9592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "into-one-is-ten": [
      135,
      992,
      5656,
      7471,
      8275,
      282,
      8413,
      561,
      3140,
      4184,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1660,
      8011,
      559,
      4406,
      8853,
      3973,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5018,
      8878,
      1224,
      4228,
      7384,
      3208,
      5908,
      6370,
      8452,
      724,
      7365,
      5323,
      4138,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2241,
      644,
      8823,
      7239,
      4378,
      5832,
      1780
    ],
    "once-then-smaller-from-larger": [
      135,
      1192,
      6356,
      7571,
      8275,
      282,
      8413,
      1561,
      3140,
      5825,
      5559,
      3644,
      9156,
      9262,
      2259,
      5237,
      2360,
      8011,
      559,
      5606,
      8853,
      4034,
      9531,
      6302,
      3330,
      3369,
      7032,
      3911,
      8139,
      9159,
      5188,
      9128,
      1374,
      4228,
      8784,
      3208,
      6108,
      6380,
      8452,
      824,
      7366,
      5323,
      4268,
      5151,
      4317,
      1535,
      8350,
      6217,
      2904,
      5140,
      1063,
      8592,
      8168,
      2341,
      644,
      8823,
      7239,
      4439,
      5832,
      2280
    ],
    "only-once": [
      135,
      1992,
      6756,
      7571,
      8275,
      282,
      8413,
      1561,
      3140,
      5285,
      5559,
      3444,
      9956,
      9862,
      2859,
      5237,
      2760,
      8011,
      559,
      5406,
      8853,
      4074,
      9531,
      6302,
      3330,
      3349,
      7032,
      3111,
      8179,
      9959,
      5128,
      9988,
      1334,
      4228,
      8384,
      3208,
      6908,
      6380,
      8452,
      824,
      7366,
      5323,
      4248,
      5151,
      4317,
      1535,
      8350,
      6817,
      2904,
      5140,
      1063,
      8592,
      8148,
      2341,
      644,
      8823,
      7239,
      4479,
      5832,
      2880
    ],
    "skip-equal": [
      135,
      92,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8056,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3074,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "reduce-only-if-bottom-smaller": [
      135,
      1092,
      5766,
      7571,
      8275,
      282,
      8413,
      661,
      3140,
      4295,
      4559,
      2544,
      9056,
      8972,
      1969,
      5237,
      1860,
      8011,
      559,
      4406,
      8853,
      4084,
      9531,
      6302,
      3330,
      3259,
      7032,
      2211,
      8089,
      8959,
      5038,
      8998,
      1244,
      4228,
      7484,
      3208,
      5908,
      6480,
      8452,
      824,
      7366,
      5323,
      4158,
      5151,
      4317,
      535,
      8450,
      5817,
      2904,
      5140,
      1063,
      8692,
      8058,
      2341,
      644,
      8823,
      7239,
      4389,
      5832,
      1980
    ],
    "zero-becomes-ten": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8872,
      1869,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6480,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8450,
      5817,
      2904,
      5140,
      1063,
      8692,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "skip-zero-over-blank": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "forget-over-blank": [
      145,
      1992,
      6656,
      8571,
      8275,
      282,
      8413,
      1561,
      3140,
      5185,
      5559,
      3444,
      9956,
      9862,
      2859,
      5237,
      2760,
      8011,
      559,
      5406,
      8853,
      4974,
      9531,
      6302,
      3330,
      3349,
      7032,
      3111,
      8079,
      9959,
      5028,
      9888,
      1234,
      4228,
      8384,
      3208,
      6908,
      7380,
      8452,
      1824,
      7366,
      5323,
      4148,
      5151,
      4317,
      1535,
      9350,
      6817,
      3904,
      5140,
      1063,
      9592,
      8048,
      3341,
      1644,
      9823,
      7239,
      4479,
      6832,
      2880
    ],
    "ignore-leftmost-one": [
      35,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      859,
      5237,
      760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      63,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      880
    ],
    "quit-at-blank": [
      5,
      992,
      656,
      571,
      275,
      282,
      413,
      561,
      140,
      185,
      559,
      444,
      956,
      862,
      859,
      237,
      760,
      11,
      559,
      406,
      53,
      974,
      531,
      2,
      330,
      49,
      32,
      111,
      79,
      959,
      28,
      888,
      234,
      228,
      384,
      208,
      908,
      380,
      452,
      824,
      366,
      323,
      148,
      151,
      317,
      535,
      350,
      817,
      904,
      140,
      63,
      592,
      48,
      341,
      644,
      823,
      239,
      79,
      832,
      880
    ],
    "equal-borrows": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      31310,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      17510,
      71011,
      559,
      43106,
      8853,
      3974,
      9531,
      62102,
      33210,
      3249,
      7032,
      2111,
      71079,
      8959,
      41028,
      8888,
      1234,
      4228,
      7384,
      31108,
      58108,
      63710,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      83410,
      5817,
      28104,
      51310,
      1063,
      8592,
      71048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      18710
    ],
    "equal-after-take-borrows": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      43106,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      71079,
      8959,
      41028,
      8888,
      1234,
      4228,
      7384,
      3208,
      58108,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      71048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "n-n-one-after-take": [
      135,
      1192,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      9156,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4174,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "only-units": [
      5,
      2,
      6,
      1,
      5,
      2,
      3,
      1,
      0,
      5,
      9,
      4,
      6,
      2,
      9,
      7,
      0,
      1,
      9,
      6,
      3,
      4,
      1,
      2,
      0,
      9,
      2,
      1,
      9,
      9,
      8,
      8,
      4,
      8,
      4,
      8,
      8,
      0,
      2,
      4,
      6,
      3,
      8,
      1,
      7,
      5,
      0,
      7,
      4,
      0,
      3,
      2,
      8,
      1,
      4,
      3,
      9,
      9,
      2,
      0
    ],
    "smaller-from-larger-except-last": [
      145,
      1012,
      5744,
      7571,
      8335,
      282,
      8413,
      641,
      3140,
      4215,
      4561,
      2564,
      9056,
      8938,
      1941,
      5243,
      1840,
      8011,
      561,
      4414,
      8853,
      4026,
      9549,
      6302,
      3330,
      3351,
      7032,
      2291,
      8121,
      8961,
      5172,
      8912,
      1366,
      4232,
      7424,
      3208,
      5912,
      6420,
      8552,
      824,
      7374,
      5323,
      4252,
      5151,
      4323,
      545,
      8450,
      5823,
      2904,
      5140,
      1143,
      8612,
      8152,
      2341,
      644,
      8823,
      7241,
      4421,
      5832,
      1920
    ],
    "smaller-from-larger-instead-of-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8878,
      1861,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6420,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8450,
      5817,
      2904,
      5140,
      1063,
      8612,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "smaller-from-larger-unless-bottom-smaller": [
      145,
      1192,
      6344,
      8571,
      8275,
      282,
      8413,
      1441,
      3140,
      5815,
      5559,
      3564,
      9156,
      9138,
      2141,
      5237,
      2240,
      8011,
      559,
      5606,
      8853,
      4186,
      9531,
      6302,
      3330,
      3351,
      7032,
      3891,
      8081,
      9159,
      5032,
      9112,
      1246,
      4228,
      8624,
      3208,
      6108,
      7620,
      8452,
      1224,
      7366,
      5323,
      4152,
      5151,
      4317,
      1535,
      9650,
      6217,
      3104,
      5140,
      1063,
      9412,
      8052,
      3741,
      1444,
      9223,
      7239,
      4421,
      6232,
      2120
    ],
    "smaller-from-larger-when-changed": [
      135,
      1192,
      5756,
      7571,
      8275,
      282,
      8413,
      1561,
      3140,
      4225,
      4559,
      3644,
      9156,
      9262,
      2259,
      5237,
      2360,
      8011,
      559,
      4406,
      8853,
      4034,
      9531,
      6302,
      3330,
      3369,
      7032,
      3911,
      8139,
      8959,
      5188,
      8928,
      1374,
      4228,
      8784,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4268,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8168,
      2341,
      644,
      8823,
      7239,
      4439,
      5832,
      2280
    ],
    "stops-at-several-zeros": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8862,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8350,
      5817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "one-less-over-blank": [
      25,
      -1992,
      4656,
      6571,
      7275,
      282,
      7413,
      -1561,
      2140,
      3185,
      3559,
      1444,
      7956,
      7862,
      859,
      4237,
      760,
      7011,
      559,
      3406,
      7753,
      2974,
      8531,
      5202,
      2330,
      2149,
      null,
      1111,
      7079,
      7959,
      4028,
      7888,
      234,
      3228,
      6384,
      2208,
      4908,
      5380,
      7452,
      -1824,
      6366,
      4323,
      3148,
      4151,
      3317,
      -1535,
      7350,
      4817,
      1904,
      4140,
      63,
      7592,
      7048,
      1341,
      -1644,
      7823,
      6239,
      3279,
      4832,
      880
    ],
    "top-instead-of-zero": [
      135,
      992,
      5656,
      7571,
      8275,
      282,
      8413,
      561,
      3140,
      4185,
      4559,
      2444,
      8956,
      8870,
      1867,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      3974,
      9531,
      6302,
      3330,
      3249,
      7032,
      2111,
      8079,
      8959,
      5028,
      8888,
      1234,
      4228,
      7384,
      3208,
      5908,
      6410,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4317,
      535,
      8430,
      5817,
      2904,
      5140,
      1063,
      8682,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "top-zero-as-ten": [
      135,
      992,
      5656,
      7571,
      8275,
      382,
      8413,
      561,
      3140,
      4285,
      5559,
      2444,
      8956,
      8972,
      1859,
      5237,
      1760,
      8011,
      559,
      4406,
      8853,
      4974,
      9541,
      6302,
      3330,
      3249,
      7032,
      2211,
      8079,
      8959,
      5038,
      8888,
      1234,
      4238,
      8384,
      3208,
      6908,
      6380,
      8452,
      824,
      7366,
      5323,
      4148,
      5151,
      4327,
      535,
      8350,
      6817,
      2904,
      5140,
      1063,
      8592,
      8048,
      2341,
      644,
      8823,
      7239,
      4379,
      5832,
      1880
    ],
    "x-n-zero-after-take": [
      105,
      1092,
      5706,
      7571,
      8075,
      282,
      8413,
      1061,
      3140,
      4205,
      4509,
      3044,
      9056,
      9002,
      2009,
      5207,
      2060,
      8011,
      509,
      4406,
      8853,
      4004,
      9501,
      6302,
      3330,
      3309,
      7032,
      3011,
      8109,
      8909,
      5108,
      8908,
      1304,
      4208,
      8084,
      3208,
      5908,
      6080,
      8052,
      824,
      7306,
      5323,
      4208,
      5151,
      4307,
      505,
      8050,
      5807,
      2904,
      5140,
      1063,
      8092,
      8108,
      2341,
      644,
      8823,
      7209,
      4409,
      5832,
      2080
    ],
    "x-n-n-after-take": [
      135,
      1992,
      5776,
      7571,
      8275,
      382,
      8413,
      1861,
      3140,
      4225,
      4519,
      3944,
      9956,
      9232,
      2449,
      5227,
      2460,
      8011,
      539,
      4486,
      8853,
      4064,
      9521,
      6302,
      3330,
      3399,
      7032,
      3911,
      8159,
      8919,
      5198,
      8938,
      1384,
      4238,
      8784,
      3208,
      5958,
      6680,
      8252,
      824,
      7306,
      5323,
      4278,
      5151,
      4337,
      545,
      8650,
      5807,
      2904,
      5140,
      1163,
      8492,
      8188,
      2341,
      644,
      8823,
      7259,
      4479,
      5832,
      2380
    ],
    "zero-instead": [
      140,
      1002,
      6e3,
      8071,
      8305,
      302,
      8413,
      1001,
      3140,
      5e3,
      5060,
      3004,
      9006,
      9e3,
      2e3,
      5240,
      2e3,
      8011,
      560,
      5010,
      8853,
      4e3,
      9540,
      6302,
      3330,
      3300,
      7032,
      3001,
      8100,
      9060,
      5100,
      9e3,
      1300,
      4230,
      8004,
      3208,
      6010,
      7e3,
      8502,
      1024,
      7370,
      5323,
      4200,
      5151,
      4320,
      1040,
      9e3,
      6020,
      3004,
      5140,
      1103,
      9002,
      8100,
      3041,
      1044,
      9023,
      7240,
      4400,
      6032,
      2e3
    ],
    "top-low-becomes-eight": [
      135,
      992,
      5716,
      7571,
      8275,
      282,
      8413,
      1061,
      3140,
      4265,
      4559,
      2944,
      8956,
      8952,
      1949,
      5237,
      2460,
      8011,
      559,
      4406,
      8853,
      4024,
      9531,
      6302,
      3330,
      3299,
      7032,
      2911,
      8139,
      8959,
      5098,
      8958,
      1304,
      4228,
      8184,
      3208,
      5908,
      7280,
      8452,
      824,
      7366,
      5323,
      4218,
      5151,
      4317,
      535,
      9250,
      5817,
      2904,
      5140,
      1063,
      9492,
      8108,
      2341,
      644,
      8823,
      7239,
      4419,
      5832,
      2580
    ]
  }
};

// src/proof/published.ts
var examples = [
  ["v85-smaller-from-larger", 253, 118, "145", 39],
  ["v85-stops-at-zero", 203, 178, "35", 40],
  ["v85-across-zero", 303, 78, "135", 32],
  ["v85-zero-take-n-is-n", 140, 21, "121", 37],
  ["v85-no-reduce", 143, 28, "125", 34],
  ["v85-across-zero-over-zero", 303, 208, "5", 32],
  ["v85-zero-take-n-is-n-unless-changed", 80, 25, "65", 31],
  ["v85-from-zero-is-nine", 103, 45, "158", 34],
  ["v85-once-then-smaller-from-larger", 133, 38, "115", 35],
  ["v85-across-zero-over-blank", 103, 8, "5", 32],
  ["v85-zero-take-n-is-zero", 140, 21, "120", 37],
  ["v85-reduce-only-if-bottom-smaller", 563, 388, "185", 33],
  ["v85-no-reduce-top-smaller", 563, 388, "185", 33],
  ["v85-quit-at-blank", 178, 59, "19", 39],
  ["v85-no-reduce-except-last", 313, 228, "95", 35],
  ["v85-zero-becomes-ten", 603, 138, "475", 38],
  ["v85-zero-n-n-after-take", 113, 28, "125", 31],
  ["v85-ignore-leftmost-one", 188, 33, "55", 39],
  ["v85-always-from-leftmost", 602, 137, "375", 32],
  ["v85-one-one-zero-after-take", 113, 18, "105", 31],
  ["v85-into-one-is-ten", 321, 89, "221", 34],
  ["v85-forget-over-blank", 143, 88, "155", 38],
  ["v85-equal-after-take-borrows", 1073, 168, "8105", 39],
  ["v85-only-from-top-smaller", 9283, 3566, "5627", 42],
  ["v85-zero-n-zero-unless-changed", 80, 25, "60", 31],
  ["v85-zero-n-and-small-large-zero", 204, 119, "110", 33],
  ["v85-stops-at-several-zeros", 1003, 358, "655", 40],
  ["v85-smaller-from-larger-instead-of-zero", 101, 56, "55", 40],
  ["v85-one-one-one-after-take", 113, 18, "115", 31],
  ["v85-smaller-from-larger-when-changed", 133, 38, "115", 40],
  ["v85-simple-stutter", 348, 2, "126", 42],
  ["v85-zero-n-zero-after-take", 113, 28, "105", 31],
  ["v85-stutter", 4369, 22, "2147", 42],
  ["v85-skip-equal", 293, 198, "5", 35],
  ["v85-all-zeros-nine", 400, 199, "200", 36],
  ["v85-only-leftmost-zero-nine", 1003, 958, "1055", 36],
  ["v85-zeros-by-place-right", 8002, 1714, "6188", 42],
  ["v85-zero-n-n-from-zero", 1003, 892, "291", 37],
  ["v85-n-take-zero-is-zero", 403, 208, "105", 37],
  ["v85-no-zeros-written", 24, 14, "1", 42],
  ["v85-across-top-smaller", 183, 95, "97", 42],
  ["v85-zeros-by-place-left", 8002, 1714, "6278", 42],
  ["v85-skip-zero-over-blank", 103, 8, "105", 38],
  ["v85-one-becomes-nine-and-on", 313, 128, "175", 38],
  ["v85-from-zero-is-ten", 800, 168, "742", 34],
  ["v85-top-low-becomes-eight", 283, 198, "95", 36],
  ["v85-equal-borrows", 288, 83, "1105", 39],
  ["v85-n-take-n-is-n", 235, 134, "131", 37],
  ["v85-n-n-one-after-take", 354, 159, "215", 39],
  ["v85-from-one-is-nine", 113, 58, "145", 34],
  ["v85-from-one-is-ten", 913, 78, "935", 34],
  ["v85-zero-ten-until-blank", 304, 259, "55", 38],
  ["v85-one-less-over-blank", 343, 28, "215", 41],
  ["v85-x-n-zero-after-take", 313, 98, "305", 41],
  ["v85-adds", 118, 5, "123", 42],
  ["v85-adds-left-to-right", 411, 215, "527", 42],
  ["v85-blank-instead", 208, 113, "15", 32],
  ["v85-from-all-zeros-nine", 203, 98, "205", 33],
  ["v85-from-bottom-instead-of-zero", 203, 158, "65", 33],
  ["v85-from-zero-nine-left-ten-ok", 803, 508, "395", 34],
  ["v85-one-as-zero", 313, 158, "145", 35],
  ["v85-one-to-eleven", 613, 238, "385", 36],
  ["v85-top-zero-as-ten", 109, 81, "128", 41],
  ["v85-x-n-n-after-take", 313, 98, "395", 41],
  ["v85-zero-instead", 140, 28, "120", 41],
  ["v85-takes-just-enough", 86, 29, "30", 42],
  ["v85-top-from-bottom", 4723, 3065, "9742", 42],
  ["v85-copies-digits", 648, 231, "631", 43],
  ["v85-across-second-zero", 1003, 358, "45", 32],
  ["v85-zero-facts-swapped", 308, 293, "105", 37],
  ["v85-zero-n-n-and-n-zero-zero", 302, 192, "290", 37],
  ["v85-stops-unless-last", 345, 120, "225", 38],
  ["v85-only-units", 78, 52, "6", 39],
  ["v85-smaller-from-larger-except-last", 313, 228, "95", 40],
  ["v85-smaller-from-larger-unless-bottom-smaller", 300, 39, "339", 40],
  ["v85-top-instead-of-zero", 300, 39, "270", 41],
  ["v85-only-once", 1250, 1088, "262", 35],
  ["v85-cannot-subtract", 1003, 87, "", 35],
  ["v82-smaller-from-larger-81-38", 81, 38, "57", 41],
  ["v82-stops-at-zero-404-187", 404, 187, "227", 41],
  ["v82-across-zero-904-7", 904, 7, "807", 37],
  ["v82-across-zero-904-237", 904, 237, "577", 37],
  ["v82-zero-take-n-is-n-80-27", 80, 27, "67", 40],
  ["v82-no-reduce-62-44", 62, 44, "28", 38],
  ["v82-across-zero-over-zero-802-304", 802, 304, "308", 37, "408"],
  ["v82-zero-take-n-is-n-unless-changed-906-484", 906, 484, "582", 36],
  ["v82-from-zero-is-nine-306-187", 306, 187, "219", 38],
  ["v82-from-zero-is-nine-3006-1807", 3006, 1807, "1299", 38],
  ["v82-once-then-smaller-from-larger-7127-2389", 7127, 2389, "5278", 38],
  ["v82-across-zero-over-blank-402-6", 402, 6, "306", 37],
  ["v82-zero-take-n-is-zero-40-21", 40, 21, "20", 39],
  ["v82-reduce-only-if-bottom-smaller-732-484", 732, 484, "258", 37],
  ["v82-reduce-only-if-bottom-smaller-732-434", 732, 434, "308", 37],
  ["v82-no-reduce-top-smaller-732-484", 732, 484, "258", 37],
  ["v82-no-reduce-top-smaller-732-434", 732, 434, "298", 37],
  ["v82-quit-at-blank-439-4", 439, 4, "5", 41],
  ["v82-no-reduce-except-last-6262-4444", 6262, 4444, "1828", 38],
  ["v82-zero-becomes-ten-506-318", 506, 318, "198", 40],
  ["v82-zero-n-n-after-take-512-136", 512, 136, "436", 36],
  ["v82-ignore-leftmost-one-143-22", 143, 22, "21", 40],
  ["v82-always-from-leftmost-733-216", 733, 216, "427", 36],
  ["v82-one-one-zero-after-take-812-518", 812, 518, "304", 36],
  ["v82-into-one-is-ten-71-38", 71, 38, "32", 38],
  ["v82-forget-over-blank-347-9", 347, 9, "348", 40],
  ["v82-equal-after-take-borrows-953-147", 953, 147, "7106", 41],
  ["v82-zero-n-zero-unless-changed-906-484", 906, 484, "502", 36],
  ["v82-zero-n-and-small-large-zero-304-179", 304, 179, "270", 37],
  ["v82-stops-at-several-zeros-4004-9", 4004, 9, "4005", 41],
  ["v82-smaller-from-larger-instead-of-zero-306-8", 306, 8, "302", 41],
  ["v82-smaller-from-larger-instead-of-zero-306-148", 306, 148, "162", 41],
  ["v82-one-one-one-after-take-812-518", 812, 518, "314", 36],
  ["v82-smaller-from-larger-when-changed-824-157", 824, 157, "747", 41],
  ["v82-zero-n-zero-after-take-914-486", 914, 486, "508", 36],
  ["v82-skip-equal-923-427", 923, 427, "406", 39],
  ["v82-all-zeros-nine-600-142", 600, 142, "457", 39],
  ["v82-zeros-by-place-right-30005-7", 30005, 7, "27898", 39],
  ["v82-zero-n-n-from-zero-100-32", 100, 32, "72", 40],
  ["v82-zero-n-n-from-zero-400-248", 400, 248, "168", 40],
  ["v82-n-take-zero-is-zero-57-20", 57, 20, "30", 40],
  ["v82-across-top-smaller-513-268", 513, 268, "254", 37],
  ["v82-skip-zero-over-blank-305-9", 305, 9, "306", 40],
  ["v82-one-becomes-nine-and-on-813-515", 813, 515, "288", 40],
  ["v82-from-zero-is-ten-604-235", 604, 235, "479", 38],
  ["v82-top-low-becomes-eight-4013-995", 4013, 995, "3778", 39, "3998"],
  ["v82-equal-borrows-953-152", 953, 152, "7101", 41],
  ["v82-n-take-n-is-n-83-13", 83, 13, "73", 40],
  ["v82-n-n-one-after-take-944-348", 944, 348, "616", 41],
  ["v82-from-one-is-nine-316-139", 316, 139, "267", 38],
  ["v82-from-one-is-ten-414-277", 414, 277, "237", 38],
  ["v82-zero-ten-until-blank-506-318", 506, 318, "198", 40],
  ["v82-zero-ten-until-blank-304-9", 304, 9, "295", 40],
  ["v82-one-less-over-blank-548-2", 548, 2, "436", 42],
  ["v82-x-n-zero-after-take-234-115", 234, 115, "109", 42],
  ["v82-adds-32-15", 32, 15, "47", 36],
  ["v82-blank-instead-425-283", 425, 283, "22", 36],
  ["v82-from-all-zeros-nine-3006-1807", 3006, 1807, "2199", 37],
  ["v82-from-bottom-instead-of-zero-608-249", 608, 249, "379", 37],
  ["v82-from-bottom-instead-of-zero-108-49", 108, 49, "79", 37],
  ["v82-one-as-zero-313-159", 313, 159, "144", 39],
  ["v82-one-to-eleven-314-6", 314, 6, "2118", 39],
  ["v82-top-zero-as-ten-40-27", 40, 27, "23", 42],
  ["v82-x-n-n-after-take-234-165", 234, 165, "169", 42],
  ["v82-zero-instead-42-16", 42, 16, "30", 42],
  ["v82-only-once-535-278", 535, 278, "357", 38],
  ["v82-adds-no-carry-47-25", 47, 25, "62", 36],
  ["v82-ten-less-zeros-crossed-308-139", 308, 139, "168", 37],
  ["v82-ten-less-zeros-crossed-3008-1359", 3008, 1359, "1647", 37],
  ["v82-zero-not-there-505-7", 505, 7, "48", 38],
  ["v82-zero-not-there-508-7", 508, 7, "501", 38],
  ["v82-once-and-zero-nine-535-278", 535, 278, "357", 38],
  ["v82-once-and-zero-nine-408-239", 408, 239, "269", 38],
  ["v82-second-in-row-no-reduce-143-88", 143, 88, "155", 39],
  ["v82-skips-zero-over-blank-907-5", 907, 5, "92", 40],
  ["v82-nine-read-as-one-834-796", 834, 796, "127", 41, "128"],
  ["v82-equal-is-nine-94-34", 94, 34, "59", 41],
  ["v82-s-adds-takes-carry-54-38", 54, 38, "72", 36],
  ["v82-s-adds-one-instead-863-134", 863, 134, "749", 36],
  ["v82-s-adds-one-instead-893-104", 893, 104, "809", 36],
  ["v82-s-adds-one-no-carry-863-134", 863, 134, "749", 36],
  ["v82-s-adds-one-no-carry-893-104", 893, 104, "7109", 36],
  ["v82-s-always-borrows-488-229", 488, 229, "1159", 36],
  ["v82-s-zero-to-one-307-108", 307, 108, "219", 37],
  ["v82-s-changes-to-ten-83-29", 83, 29, "51", 37],
  ["v82-s-from-bottom-87-28", 87, 28, "79", 37],
  ["v82-s-from-bottom-827-208", 827, 208, "839", 37],
  ["v82-s-from-larger-872-294", 872, 294, "598", 38],
  ["v82-s-ten-plus-next-50-38", 50, 38, "17", 39],
  ["v82-s-stops-at-zero-gives-up-8035-2662", 8035, 2662, "3", 39],
  ["v82-s-copies-last-80-34", 80, 34, "76", 39],
  ["v82-s-extra-per-zero-4005-6", 4005, 6, "1999", 39],
  ["v82-s-two-over-two-83-29", 83, 29, "44", 39],
  ["v82-s-first-borrow-nine-832-265", 832, 265, "566", 39],
  ["v82-s-one-n-one-51-27", 51, 27, "31", 40],
  ["v82-s-stops-at-borrow-833-262", 833, 262, "1", 40],
  ["v82-s-second-zero-ten-700-258", 700, 258, "452", 40],
  ["v82-s-skip-zero-over-zero-305-107", 305, 107, "308", 40, "208"],
  ["v82-s-raises-smaller-833-277", 833, 277, "576", 40],
  ["v82-s-raises-zero-over-blank-402-6", 402, 6, "416", 40],
  ["v82-s-once-then-always-488-229", 488, 229, "1159", 41],
  ["v82-s-smaller-from-larger-with-take-73-24", 73, 24, "411", 41, "41"],
  ["v82-s-stops-at-second-zero-4004-9", 4004, 9, "4095", 41],
  ["v82-s-top-zero-as-nine-30-4", 30, 4, "39", 42, "35"],
  ["v82-s-zero-after-borrow-65-48", 65, 48, "10", 42],
  ["v82-s-zero-instead-of-zero-702-8", 702, 8, "700", 42],
  ["v82-s-zero-instead-of-zero-702-348", 702, 348, "360", 42],
  ["v82-s-from-zero-nine-left-blank-ok-306-187", 306, 187, "219", 38],
  ["v82-s-from-zero-nine-left-blank-ok-3006-1807", 3006, 1807, "1299", 38],
  ["v82-s-from-zero-nine-left-blank-ok-103-45", 103, 45, "58", 38],
  ["v82-s-from-zero-nine-left-blank-ok-203-45", 203, 45, "158", 38]
];

// src/proof/answers.ts
var v82 = (page) => ({
  title: "VanLehn (1982)",
  where: `p. ${page}`,
  url: "https://files.eric.ed.gov/fulltext/ED245880.pdf"
});
var v85 = (page) => ({
  title: "VanLehn (1985)",
  where: `p. ${page}`,
  url: "https://archive.org/details/DTIC_ADA169361"
});
var india = {
  title: "Chandra Tiwari (2025)",
  where: "p. 110",
  url: "https://ejournals.ncert.gov.in/index.php/pp/article/download/5336/5084/9861"
};
var cbse = {
  title: "CBSE Grade 2",
  where: "G2.37, p. 92",
  url: "https://cbseacademic.nic.in/fln/pdf/Numeracy%20Compendium-Grade-2(Hindi).pdf"
};
function rule(id) {
  if (id === "correct") return {};
  if (id === "cannot-subtract") return { first: [{ if: "", do: "stop" }] };
  if (id === "ones-right") return { column: [{ if: "less !units", do: "writeDifference" }] };
  if (id === "s-once-then-always")
    return { ...defined(strangers.find((m) => m.id === id)).rules, finish: "unitsOnly" };
  return strangers.find((m) => m.id === id)?.rules ?? method(id).rules;
}
function check(id, source, sum, expected, ids, divergent, why, hi, as) {
  const name = as ? [defined(otherWords[as])] : ids.split("+").map((i) => strangerWords[i] ?? otherWords[i] ?? method(i).words);
  const expr = sum.join(" \u2212 ");
  return {
    id,
    source,
    expected,
    divergent,
    knownDifference: why,
    reasonHi: hi,
    claim: `For ${expr} the report shows ${expected || "a blank"} for this procedure \u2014 ${name.map((m) => m.en).join(" and ")}.`,
    hi: `${expr} \u092E\u0947\u0902 ${name.map((m) => m.hi).join(" \u0914\u0930 ")}\u0964 \u091B\u092A\u093E \u0909\u0924\u094D\u0924\u0930 ${expected || "\u0916\u093C\u093E\u0932\u0940"}\u0964`,
    run: () => answerOf(combine(...ids.split("+").map(rule)), id === "b77-8748" ? [15300, 6522] : sum)
  };
}
var catalogueChecks = examples.map(([id, a2, b2, expected, page, other]) => {
  const old = id.startsWith("v82");
  const key = id.slice(4).replace(/-\d+-\d+$/, "");
  if (key === "s-once-then-always")
    return {
      ...check(id, v82(page), [a2, b2], expected, key),
      run: () => answerOf(defined(strangers.find((m) => m.id === key)).rules, [a2, b2])
    };
  return check(
    id,
    old ? v82(page) : v85(page),
    [a2, b2],
    expected,
    key,
    other,
    other ? "Following the printed rule gives a different number. The example may have a printing mistake." : void 0,
    other ? "\u091B\u092A\u093E \u0924\u0930\u0940\u0915\u093E \u0905\u092A\u0928\u093E\u0928\u0947 \u092A\u0930 \u0905\u0932\u0917 \u0909\u0924\u094D\u0924\u0930 \u0906\u0924\u093E \u0939\u0948\u0964 \u091B\u092A\u093E\u0908 \u092E\u0947\u0902 \u091A\u0942\u0915 \u0939\u094B \u0938\u0915\u0924\u0940 \u0939\u0948\u0964" : void 0
  );
});
var causes = {
  5778: "correct",
  95778: "from-one-is-nine",
  27998: "s-adds-one-instead",
  24822: "adds",
  16888: "no-reduce",
  15778: "forget-over-blank",
  14822: "adds-no-carry",
  14378: "ones-right",
  14222: "smaller-from-larger",
  14200: "smaller-from-larger+zero-take-n-is-zero",
  10022: "zero-n-and-small-large-zero",
  1e4: "zero-instead",
  8748: "correct",
  7998: "s-from-larger",
  6888: "reduce-only-if-bottom-smaller",
  6822: "reduce-only-if-bottom-smaller+zero-take-n-is-n",
  5878: "from-zero-is-nine",
  5822: "zero-take-n-is-n",
  5800: "zero-take-n-is-zero",
  5798: "from-bottom-instead-of-zero",
  5788: "zero-becomes-ten",
  5688: "across-zero",
  5678: "s-once-then-always",
  5372: "s-smaller-from-larger-with-take",
  4822: "s-adds-takes-carry",
  4222: "smaller-from-larger+quit-at-blank"
};
var bbn = Object.entries(causes).map(
  ([answer, id]) => check(
    `b77-${answer}`,
    {
      title: "Brown, Burton et al. (1977)",
      where: "App. 4, pp. 108\u2013109",
      url: "https://archive.org/details/DTIC_ADA043271"
    },
    [15300, 9522],
    answer,
    id,
    answer === "8748" ? "8778" : void 0,
    answer === "8748" ? "Reading 9 as 6 gives 15300 \u2212 6522 = 8778. The printed 8748 may be a misprint." : void 0,
    "9 \u0915\u094B 6 \u092A\u0922\u093C\u0928\u0947 \u092A\u0930 15300 \u2212 6522 = 8778 \u0939\u094B\u0924\u093E \u0939\u0948\u0964 \u091B\u092A\u093E 8748 \u0936\u093E\u092F\u0926 \u091B\u092A\u093E\u0908 \u0915\u0940 \u091A\u0942\u0915 \u0939\u0948\u0964",
    answer === "8748" ? "misread-nine" : void 0
  )
);
var indian = [
  check("in-2025-1", india, [2222, 1869], "1647", "smaller-from-larger"),
  check("in-2025-2", india, [400, 163], "363", "zero-take-n-is-n"),
  check("in-2025-3", india, [400, 163], "300", "zero-take-n-is-zero"),
  check(
    "in-2025-4",
    india,
    [5637, 342],
    "2217",
    "correct",
    "5295",
    "342 was placed one column left, giving 5637 \u2212 3420. Our sheets align the digits. Placement is outside what this tool names.",
    "342 \u090F\u0915 \u091C\u0917\u0939 \u092C\u093E\u0908\u0902 \u0913\u0930 \u0932\u093F\u0916\u093E \u0917\u092F\u093E\u0964 5637 \u2212 3420 \u0915\u093E \u0909\u0924\u094D\u0924\u0930 2217 \u0939\u0948\u0964 \u092A\u0930\u094D\u091A\u0947 \u092E\u0947\u0902 \u0905\u0902\u0915 \u092A\u0939\u0932\u0947 \u0938\u0947 \u0938\u0939\u0940 \u091C\u0917\u0939 \u0939\u0948\u0902\u0964",
    "one-place-left"
  ),
  check("in-cbse-1", cbse, [42, 27], "25", "smaller-from-larger")
];
var p2 = [
  [306, 138],
  [80, 4],
  [183, 95],
  [702, 11],
  [3005, 28],
  [7002, 239],
  [34, 14],
  [251, 47]
];
var p5 = [
  [102, 39],
  [9007, 6880],
  [4015, 607],
  [702, 108],
  [2006, 42],
  [10012, 214],
  [8001, 43]
];
var pair = "across-zero+n-take-n-is-n";
var a = "73 2227 3408 604 2064 10898 8068".split(" ");
var b = "3 1227 3408 504 1064 98 6068".split(" ");
var c = "73 2227 3408 504 1064 10898 6068".split(" ");
var two = "78 76 88 591 1087 4873 24 244".split(" ");
function row(id, answers, expected) {
  const many = id === "p2";
  return {
    id: `v82-read-${id}`,
    source: v82(many ? 2 : 5),
    expected,
    claim: `The entire row (${id}) fits the published interpretation.`,
    hi: `\u092A\u0942\u0930\u0940 \u092A\u0902\u0915\u094D\u0924\u093F (${id}) \u0930\u093F\u092A\u094B\u0930\u094D\u091F \u092E\u0947\u0902 \u0926\u093F\u090F \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u092E\u0947\u0932 \u0916\u093E\u0924\u0940 \u0939\u0948\u0964`,
    divergent: many ? "no-pattern" : void 0,
    knownDifference: many ? "The pair appears once. We consider pairs seen at least twice." : void 0,
    reasonHi: "\u092F\u0939 \u091C\u094B\u0921\u093C\u0940 \u090F\u0915 \u0939\u0940 \u092C\u093E\u0930 \u092E\u093F\u0932\u0940\u0964 \u0939\u092E \u0915\u092E \u0938\u0947 \u0915\u092E \u0926\u094B \u092C\u093E\u0930 \u092E\u093F\u0932\u0940 \u091C\u094B\u0921\u093C\u093F\u092F\u093E\u0901 \u0926\u0947\u0916\u0924\u0947 \u0939\u0948\u0902\u0964",
    run: () => {
      const r = readerFor(many ? p2 : p5).read(answers);
      return r.fits.length === 1 ? r.fits.map((f) => f.methods.join("+") + (many ? "" : ` ${f.hits}/${f.shows}`)).join() : r.verdict;
    }
  };
}
var body = [
  ...p2.map((s, i) => {
    const other = i === 0 ? "178" : i === 3 ? "691" : void 0;
    return check(
      `v82-p2-${i + 1}`,
      v82(2),
      s,
      defined(two[i]),
      pair,
      other,
      other ? "Jumping over zero and retaining equal digits together give a different hundreds digit." : void 0,
      "\u0936\u0942\u0928\u094D\u092F \u0915\u094B \u0932\u093E\u0901\u0918\u0928\u0947 \u0914\u0930 \u092C\u0930\u093E\u092C\u0930 \u0905\u0902\u0915 \u0915\u094B \u0932\u093F\u0916\u0928\u0947 \u092A\u0930 \u0938\u0948\u0915\u0921\u093C\u0947 \u0915\u093E \u0905\u0902\u0915 \u0905\u0932\u0917 \u0906\u0924\u093E \u0939\u0948\u0964"
    );
  }),
  ...[
    [305, 48],
    [305, 48],
    [305, 117],
    [315, 117]
  ].map(
    (s, i) => check(
      `v82-p4-${i + 1}`,
      v82(4),
      s,
      defined(["267", "167", "98", "198"][i]),
      i ? "across-zero" : "stops-at-zero"
    )
  ),
  ...[a, b].flatMap(
    (answers, j) => p5.map(
      (s, i) => check(
        `v82-p5${j ? "b" : "a"}-${i + 1}`,
        v82(5),
        s,
        defined(answers[i]),
        j ? "across-zero" : "stops-at-zero"
      )
    )
  ),
  row("a", a, "stops-at-zero 6/6"),
  row("b", b, "across-zero 6/6"),
  row("c", c, "no-pattern"),
  row("p2", two, pair)
];

// src/proof/checks.ts
var repo = "https://github.com/AnupKumarJha/telltalesums/blob/main/";
var local = (where) => ({ title: "Telltale Sums", url: repo + where, where });
var test = [
  [647, 45],
  [885, 205],
  [83, 44],
  [8305, 3],
  [50, 23],
  [562, 3],
  [742, 136],
  [106, 70],
  [716, 598],
  [1564, 887],
  [6591, 2697],
  [311, 214],
  [1813, 215],
  [102, 39],
  [9007, 6880],
  [4015, 607],
  [702, 108],
  [2006, 42],
  [10012, 214],
  [8001, 43]
];
function countDifferences() {
  return methods.filter((m) => {
    const seen = m.sources.find((s) => s.report === "vanlehn-1982")?.seen;
    if (!seen) return false;
    let alone = 0, withOthers = 0;
    for (const [n, ids] of observations)
      if (ids.includes(m.id)) {
        if (ids.length === 1) alone += n;
        else withOthers += n;
      }
    return seen.alone !== alone || seen.withOthers !== withOthers;
  }).length;
}
function agreements() {
  let n = 0;
  for (const [id, answers] of Object.entries(second_engine_default.answers)) {
    const rules = method(id).rules;
    second_engine_default.sums.forEach(([a2, b2], i) => {
      if (answerOf(rules, [defined(a2), defined(b2)]) === String(answers[i] ?? "")) n++;
    });
  }
  return n;
}
var claims = [
  {
    id: "v82-test-apart",
    claim: "The published test separates all 85 methods.",
    hi: "\u0930\u093F\u092A\u094B\u0930\u094D\u091F \u0915\u093E \u092A\u0930\u094D\u091A\u093E \u0938\u092D\u0940 85 \u0924\u0930\u0940\u0915\u0947 \u0905\u0932\u0917 \u0915\u0930\u0924\u093E \u0939\u0948\u0964",
    source: v82(12),
    expected: 85,
    run: () => new Set(methods.map((m) => test.map((s) => answerOf(m.rules, s)).join("|"))).size
  },
  {
    id: "v82-test-sfl",
    claim: "Taking the smaller digit from the larger gives three right answers.",
    hi: "\u092C\u0921\u093C\u0947 \u0905\u0902\u0915 \u092E\u0947\u0902 \u0938\u0947 \u091B\u094B\u091F\u093E \u0918\u091F\u093E\u0928\u0947 \u092A\u0930 \u0924\u0940\u0928 \u0938\u0939\u0940 \u0909\u0924\u094D\u0924\u0930 \u0906\u0924\u0947 \u0939\u0948\u0902\u0964",
    source: v82("18; Figure 1, p. 19"),
    expected: 3,
    run: () => test.filter((s) => answerOf(method("smaller-from-larger").rules, s) === rightAnswer(s)).length
  },
  {
    id: "v82-test-two",
    claim: "No method misses fewer than two sums.",
    hi: "\u0939\u0930 \u0924\u0930\u0940\u0915\u093E \u0915\u092E \u0938\u0947 \u0915\u092E \u0926\u094B \u0938\u0935\u093E\u0932\u094B\u0902 \u092E\u0947\u0902 \u0926\u093F\u0916\u0924\u093E \u0939\u0948\u0964",
    source: v82(12),
    expected: 0,
    divergent: 2,
    knownDifference: "Skipping a zero over zero and skipping a zero over a blank each show once.",
    reasonHi: "\u0928\u0940\u091A\u0947 \u0936\u0942\u0928\u094D\u092F \u092F\u093E \u0916\u093C\u093E\u0932\u0940 \u091C\u0917\u0939 \u0939\u094B\u0928\u0947 \u092A\u0930 \u090A\u092A\u0930 \u0915\u093E \u0936\u0942\u0928\u094D\u092F \u091B\u094B\u0921\u093C\u0928\u0947 \u0915\u0947 \u0926\u094B \u0924\u0930\u0940\u0915\u0947 \u090F\u0915-\u090F\u0915 \u092C\u093E\u0930 \u0926\u093F\u0916\u0947\u0964",
    run: () => methods.filter((m) => test.filter((s) => answerOf(m.rules, s) !== rightAnswer(s)).length < 2).length
  },
  {
    id: "v82-counts",
    claim: "The two published count tables agree for every method.",
    hi: "\u0926\u094B\u0928\u094B\u0902 \u0924\u093E\u0932\u093F\u0915\u093E\u0913\u0902 \u092E\u0947\u0902 \u0939\u0930 \u0924\u0930\u0940\u0915\u0947 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940 \u092C\u0930\u093E\u092C\u0930 \u0939\u0948\u0964",
    source: v82("43\u201349, App. 2\u20133"),
    expected: 0,
    divergent: 1,
    knownDifference: "Writing zero instead of borrowing appears alone in Appendix 2 and paired in Appendix 3. The 1985 count agrees with Appendix 2.",
    reasonHi: "\u0909\u0927\u093E\u0930 \u0915\u0940 \u091C\u0917\u0939 \u0936\u0942\u0928\u094D\u092F \u0932\u093F\u0916\u0928\u093E \u092A\u0930\u093F\u0936\u093F\u0937\u094D\u091F 2 \u0914\u0930 1985 \u092E\u0947\u0902 \u0905\u0915\u0947\u0932\u093E \u0939\u0948\u0964 \u092A\u0930\u093F\u0936\u093F\u0937\u094D\u091F 3 \u092E\u0947\u0902 \u0926\u0942\u0938\u0930\u0947 \u0924\u0930\u0940\u0915\u0947 \u0915\u0947 \u0938\u093E\u0925 \u0939\u0948\u0964",
    run: countDifferences
  },
  {
    id: "v82-slips-90",
    claim: "One unexplained miss in ten looks like a slip.",
    hi: "\u0926\u0938 \u092E\u0947\u0902 \u090F\u0915 \u092C\u0947\u092E\u0947\u0932 \u0909\u0924\u094D\u0924\u0930 \u091A\u0942\u0915 \u0932\u0917\u0924\u093E \u0939\u0948\u0964",
    source: v82(15),
    expected: "slips",
    run: () => {
      const s = test.slice(0, 10);
      return readerFor(s).read(s.map((q, i) => i ? rightAnswer(q) : "999999")).verdict;
    }
  },
  {
    id: "second-engine",
    claim: "Both programs agree on 43 methods across 60 sums.",
    hi: "\u0926\u094B\u0928\u094B\u0902 \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E 60 \u0938\u0935\u093E\u0932\u094B\u0902 \u092A\u0930 43 \u0924\u0930\u0940\u0915\u094B\u0902 \u092E\u0947\u0902 \u090F\u0915 \u0939\u0940 \u0909\u0924\u094D\u0924\u0930 \u0926\u0947\u0924\u0947 \u0939\u0948\u0902\u0964",
    source: local("research/second-engine/freeze.py"),
    expected: 2580,
    divergent: 2573,
    knownDifference: "Python subtracts one from zero over a blank (six cases) and writes zero after lending over a blank (one case). Here zero stays zero and a missing lower digit is skipped by that rule.",
    reasonHi: "\u0928\u0940\u091A\u0947 \u0916\u093C\u093E\u0932\u0940 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0926\u0942\u0938\u0930\u0947 \u092A\u094D\u0930\u094B\u0917\u094D\u0930\u093E\u092E \u0928\u0947 \u091B\u0939 \u092C\u093E\u0930 \u0936\u0942\u0928\u094D\u092F \u0938\u0947 \u090F\u0915 \u0918\u091F\u093E\u092F\u093E \u0914\u0930 \u090F\u0915 \u092C\u093E\u0930 \u0909\u0927\u093E\u0930 \u0926\u0947\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u0936\u0942\u0928\u094D\u092F \u0932\u093F\u0916\u093E\u0964",
    run: agreements
  }
];
var power = {
  "2-8": [34, 34],
  "2-10": [35, 34],
  "2-12": [35, 35],
  "3-8": [75, 75],
  "3-10": [75, 75],
  "3-12": [76, 76],
  "3-15": [77, 77],
  "4-8": [84, 84],
  "4-10": [86, 86],
  "4-12": [86, 86],
  "4-15": [86, 86]
};
var sheetChecks = Object.entries(power).flatMap(
  ([size, counts]) => counts.map((expected, i) => {
    const code = size + (i ? "-B" : "-A");
    return {
      id: `sheet-${code}-power`,
      source: local("docs/VALIDATION.md#separation"),
      claim: `Sheet ${code} produces ${expected} different trails.`,
      hi: `\u092A\u0930\u094D\u091A\u0947 ${code} \u092A\u0930 ${expected} \u0924\u0930\u0939 \u0915\u0947 \u0909\u0924\u094D\u0924\u0930 \u092E\u093F\u0932\u0924\u0947 \u0939\u0948\u0902\u0964`,
      expected,
      run: () => sheetPower(byCode(code).sums).toldApart
    };
  })
);
sheetChecks.push(
  {
    id: "live-known",
    claim: "No wrong prediction in eight turns per known method.",
    hi: "\u0939\u0930 \u091C\u094D\u091E\u093E\u0924 \u0924\u0930\u0940\u0915\u0947 \u0915\u0947 \u0906\u0920 \u0938\u0935\u093E\u0932\u094B\u0902 \u092E\u0947\u0902 \u0915\u094B\u0908 \u0905\u0928\u0941\u092E\u093E\u0928 \u0917\u093C\u0932\u0924 \u0928\u0939\u0940\u0902 \u0928\u093F\u0915\u0932\u093E\u0964",
    source: local("src/measure/game.ts"),
    expected: 0,
    run: () => methods.reduce((n, m) => {
      const g = play(m.rules);
      return n + g.said - g.hit;
    }, 0)
  },
  {
    // Replaces 'correct-never-named', which fed only right answers and so could not fail.
    id: "one-wrong-never-named",
    claim: "On no sheet does one wrong answer alone get a method name, whichever method it comes from.",
    hi: "\u0915\u093F\u0938\u0940 \u092D\u0940 \u092A\u0930\u094D\u091A\u0947 \u092A\u0930 \u0905\u0915\u0947\u0932\u0947 \u090F\u0915 \u0917\u093C\u0932\u0924 \u0909\u0924\u094D\u0924\u0930 \u0938\u0947 \u0915\u094B\u0908 \u0924\u0930\u0940\u0915\u093E \u0928\u0939\u0940\u0902 \u092C\u0924\u093E\u092F\u093E \u0917\u092F\u093E, \u091A\u093E\u0939\u0947 \u0935\u0939 \u0915\u093F\u0938\u0940 \u092D\u0940 \u0924\u0930\u0940\u0915\u0947 \u0915\u093E \u0939\u094B\u0964",
    source: local("docs/VALIDATION.md#published-work"),
    expected: 0,
    run: () => {
      let named = 0;
      for (const { sums } of sheets) {
        const read = readerFor(sums).read;
        const right = sums.map(rightAnswer);
        const tried = /* @__PURE__ */ new Set();
        for (const m of methods)
          sums.forEach((s, i) => {
            const wrote = answerOf(m.rules, s);
            if (!wrote || wrote === right[i] || tried.has(`${i} ${wrote}`)) return;
            tried.add(`${i} ${wrote}`);
            if (read(right.map((a2, j) => j === i ? wrote : a2)).fits.length) named++;
          });
      }
      return named;
    }
  }
);
var arithmetic = ["regrouping", "equal-additions"].map((way) => ({
  id: `right-${way}`,
  claim: `No difference from subtraction on 5000 sums with ${way}.`,
  hi: `5000 \u0938\u0935\u093E\u0932\u094B\u0902 \u092E\u0947\u0902 ${way === "regrouping" ? "\u0926\u0939\u093E\u0908 \u0916\u094B\u0932\u0928\u0947" : "\u092C\u0930\u093E\u092C\u0930 \u091C\u094B\u0921\u093C\u0928\u0947"} \u092A\u0930 \u0918\u091F\u093E\u0935 \u0938\u0947 \u0915\u094B\u0908 \u0905\u0902\u0924\u0930 \u0928\u0939\u0940\u0902\u0964`,
  source: local("tests/engine.test.ts"),
  expected: 0,
  run: () => {
    const rand = rng(42);
    let n = 0;
    const rules = {};
    for (let i = 0; i < 5e3; i++) {
      const a2 = Math.floor(rand() * 1e5), b2 = Math.floor(rand() * (a2 + 1));
      if (answerOf(rules, [a2, b2], way) !== String(a2 - b2)) n++;
    }
    return n;
  }
}));
arithmetic.push({
  id: "opening-page",
  claim: "Exactly one method fits the opening four and gives 336 next.",
  hi: "\u091A\u093E\u0930\u094B\u0902 \u0938\u0935\u093E\u0932\u094B\u0902 \u092E\u0947\u0902 \u090F\u0915 \u0939\u0940 \u0924\u0930\u0940\u0915\u093E \u092E\u093F\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0905\u0917\u0932\u093E \u0909\u0924\u094D\u0924\u0930 336 \u0906\u0924\u093E \u0939\u0948\u0964",
  expected: "1/336",
  source: local("src/core/live.ts"),
  run: () => [
    methods.filter((m) => opening.every((t) => answerOf(m.rules, t.sum) === t.wrote)).length,
    predictNext(opening, fifth)
  ].join("/")
});
for (const [i, [message, expected]] of [
  ["", "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"],
  ["abc", "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"],
  [
    "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq",
    "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1"
  ]
].entries())
  arithmetic.push({
    id: `seal-${i}`,
    claim: `The seal agrees with the ${message.length * 8}-bit SHA-256 example.`,
    hi: `\u092E\u0941\u0939\u0930 ${message.length * 8} \u092C\u093F\u091F \u0915\u0947 SHA-256 \u0909\u0926\u093E\u0939\u0930\u0923 \u0938\u0947 \u092E\u0947\u0932 \u0916\u093E\u0924\u0940 \u0939\u0948\u0964`,
    expected,
    source: {
      title: "NIST",
      where: `SHA-256, ${message.length * 8} bits`,
      url: "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/example-values"
    },
    run: () => sha2562(message)
  });
function group(id, title, about, checks) {
  return {
    id,
    title,
    about,
    checks: checks.map((c2) => ({ ...c2, tolerance: 0, toleranceReason: "Exact digits, counts or wording." }))
  };
}
var groups = [
  group(
    "v85",
    "VanLehn 1985",
    "The catalogue, including a blank page.",
    catalogueChecks.filter((c2) => c2.id.startsWith("v85"))
  ),
  group(
    "v82",
    "VanLehn 1982",
    "Additional glossary examples.",
    catalogueChecks.filter((c2) => c2.id.startsWith("v82"))
  ),
  group("bbn", "Brown, Burton et al. 1977", "One sum with many different answers.", bbn),
  group("rows", "Published work, 1982", "Individual sums and whole rows.", body),
  group("india", "Indian examples", "Examples from NCERT and CBSE.", indian),
  group("claims", "Claims and counts", "Published counts and an independent program.", claims),
  group(
    "sheets",
    "Sheets and predictions",
    "Distinct trails, predictions and single wrong answers.",
    sheetChecks
  ),
  group("math", "Arithmetic and seals", "Both borrowing procedures, opening sums and SHA-256.", arithmetic)
];

// src/proof/exchange.ts
var asNumber = (v) => typeof v === "string" && /^(0|[1-9]\d*)$/.test(v) ? Number(v) : v;
var groups2 = groups.map((g) => ({
  ...g,
  checks: g.checks.map(({ divergent, ...c2 }) => ({
    ...c2,
    expected: asNumber(c2.expected),
    ...divergent === void 0 ? {} : { codeGives: asNumber(divergent) },
    run: async () => asNumber(await c2.run())
  }))
}));
export {
  groups2 as groups
};
/*! Bundled license information:

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
