/* ΜΑΓΕΙΡΕΜΑΤΑ — content you can edit without touching the layout.
   TODAY  — today's counter (the "vitrina"). Change it every morning: name, English, price, description,
            photo (images/… or null), colours [base, accent] used when there is no photo, lent (νηστίσιμο) true/false, out (sold out) true/false.
   MENU   — the full menu by category (prices from the restaurant's current printed menu).
   Prices shown as [ΤΙΜΗ] are not on the printed menu yet — fill them in. */

export const TODAY = [
  { gr: "Γεμιστά", en: "Stuffed tomatoes & peppers with potatoes", price: "7.50 €", desc: "Ντομάτες και πιπεριές γεμιστές με ρύζι και μυρωδικά, με πατάτες φούρνου.", photo: "/images/dish-gemista.jpg", colors: ["#b9412a", "#6f8a3a"], lent: true, out: false },
  { gr: "Spaghetti κοτόπουλο μανιτάρι", en: "Chicken, mushrooms & cream", price: "9.00 €", desc: "Κοτόπουλο, μανιτάρια πορτοσίνι, εστραγκόν και κρέμα γάλακτος.", photo: "/images/dish-pasta.jpg", colors: ["#e2c98f", "#b98a55"], lent: false, out: false },
  { gr: "[Κοκκινιστό με πιπεριές]", en: "Stew with peppers, served with fries", price: "[ΤΙΜΗ]", desc: "Κρέας σιγομαγειρεμένο σε κόκκινη σάλτσα με πιπεριές, με πατάτες τηγανητές.", photo: "/images/dish-stew.jpg", colors: ["#8a4a2c", "#c98a3a"], lent: false, out: false },
  { gr: "Σαλάτα εποχής", en: "Tomato & cucumber, oregano", price: "4.30 / 7.00 €", desc: "Ντομάτα, αγγούρι, ρίγανη και παρθένο ελαιόλαδο.", photo: "/images/dish-salad.jpg", colors: ["#c23b2b", "#9fbf6a"], lent: true, out: false },
  { gr: "Μοσχάρι γιουβέτσι", en: "Beef with orzo, baked in clay", price: "9.90 €", desc: "Μοσχάρι σιγοψημένο με κριθαράκι και ντομάτα.", photo: null, colors: ["#a9472b", "#d07a4c"], lent: false, out: false },
  { gr: "Φασολάκια λαδερά", en: "Green beans in tomato & olive oil", price: "6.80 €", desc: "Φρέσκα φασολάκια με πατάτα, ντομάτα και παρθένο ελαιόλαδο.", photo: null, colors: ["#6b7a35", "#c4683a"], lent: true, out: false },
  { gr: "Αγκινάρες", en: "Artichokes à la polita", price: "7.50 €", desc: "Αγκινάρες αλά πολίτα με άνηθο και λεμόνι.", photo: null, colors: ["#9aa06a", "#d8c98a"], lent: true, out: true },
  { gr: "Τσιπούρα σχάρας", en: "Grilled sea bream", price: "9.50 €", desc: "Ολόκληρη τσιπούρα στα κάρβουνα, με λαδολέμονο.", photo: null, colors: ["#b3ad9d", "#8c8677"], lent: false, out: false }
];

export const MENU = {
  mag: { label: "Μαγειρευτά", note: "Πιάτα κατσαρόλας και φούρνου, μαγειρεμένα με έξτρα παρθένο ελαιόλαδο.", items: [
    ["Μουσακάς", "Moussaka", "7.50 €"], ["Παστίτσιο", "Baked pasta with minced meat", "7.50 €"], ["Σουφλέ", "Pasta soufflé", "7.60 €"],
    ["Σουτζουκάκια", "Spiced meatballs in tomato sauce", "9.00 €"], ["Λαχανοντολμάδες", "Cabbage rolls", "9.50 €"],
    ["Κοτόπουλο λεμονάτο", "Lemon chicken", "7.40 €"], ["Κόκκορας κοκκινιστός", "Rooster in red sauce", "9.00 €"], ["Μοσχάρι στιφάδο", "Beef stifado with onions", "11.00 €"]] },
  lad: { label: "Λαδερά & Όσπρια", note: "Λαδερά και όσπρια με έξτρα παρθένο ελαιόλαδο.", items: [
    ["Φασολάκια", "Green beans in tomato", "6.80 €", 1], ["Αρακάς*", "Peas with tomato & dill", "6.80 €", 1], ["Μελιτζάνες ιμάμ", "Imam aubergines", "6.80 €", 1],
    ["Μπριάμ", "Roasted summer vegetables", "7.00 €", 1], ["Γεμιστά", "Stuffed tomatoes & peppers", "7.50 €", 1], ["Γίγαντες", "Baked giant beans", "7.50 €", 1],
    ["Φασολάδα", "Bean soup", "5.80 €", 1], ["Φακές", "Lentil soup", "5.80 €", 1]] },
  grill: { label: "Σχάρας", note: "Σερβίρονται με πατάτες, ρύζι ή σαλάτα.", items: [
    ["Χοιρινή μπριζόλα", "Grilled pork chop", "9.50 €"], ["Φιλέτο κοτόπουλο", "Grilled chicken fillet", "9.50 €"], ["Ψαρονέφρι χοιρινό", "Grilled pork tenderloin", "11.00 €"]] },
  pasta: { label: "Ζυμαρικά", note: "Επιλογή ζυμαρικών: spaghetti, linguini, πέννες.", items: [
    ["Ναπολιτέν", "Tomato sauce", "7.00 €"], ["Μπολονέζ", "Bolognese", "8.00 €"], ["Καρμπονάρα", "Carbonara", "8.50 €"],
    ["Λαχανικών", "Vegetables & cream", "8.50 €"], ["Linguini με σολομό", "Smoked salmon, vodka & cream", "9.50 €"]] },
  fish: { label: "Ψαρικά", note: "", items: [
    ["Γαύρος τηγανητός", "Fried anchovies", "8.80 €"], ["Σαρδέλες", "Sardines", "9.00 €"], ["Καλαμάρι* τηγανητό", "Fried squid", "9.00 €"],
    ["Βακαλάος σκορδαλιά", "Salt cod with garlic dip", "10.50 €"], ["Τσιπούρα σχάρας", "Grilled sea bream", "9.50 €"], ["Λαβράκι σχάρας", "Grilled sea bass", "9.00 €"]] },
  sal: { label: "Σαλάτες", note: "Ατομική ή μερίδα.", items: [
    ["Χωριάτικη", "Greek salad", "4.80 / 8.50 €", 1], ["Εποχής", "Seasonal salad", "4.30 / 7.00 €", 1],
    ["Καίσαρα", "Caesar salad", "4.80 / 8.50 €"], ["Μαγειρέματα", "House salad with fig & walnuts", "5.00 / 9.00 €"]] }
};

/* Reviews for section 5 — SAMPLE texts for the mockup. Replace with real Google reviews (text, first name + initial, stars). */
export const RATING = { score: "4,6", count: 535, url: "https://share.google/xcHJBhVi6Kd8LuDoM" };
export const REVIEWS = [
  { text: "Σαν το φαγητό της γιαγιάς! Ο μουσακάς ήταν τέλειος.", name: "Μαρία Κ.", stars: 5 },
  { text: "Μεγάλες μερίδες, λογικές τιμές και πολύ ευγενικό προσωπικό.", name: "Νίκος Π.", stars: 5 },
  { text: "Τα γεμιστά… απλά τα καλύτερα στην Πάτρα.", name: "Ελένη Δ.", stars: 5 },
  { text: "Real Greek home cooking. The lemon chicken was amazing!", name: "Anna W.", stars: 5 },
];
