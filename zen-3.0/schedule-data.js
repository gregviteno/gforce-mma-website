/* =====================================================================
   G-FORCE CLASS SCHEDULE: edit this one file to update every page
   (schedule page, "Class times" on the program pages, booking form).
   ---------------------------------------------------------------------
   Source: G-Force's schedule board, sent by Dawn on 2026-12-03.

   One line per class:
     { day: "Mon", start: "4:00 PM", end: "4:30 PM", cls: "ninjas" }
   day   Mon Tue Wed Thu Fri Sat Sun
   cls   one of the ids in GF_CLASSES below
   Delete a line to remove a class. Copy a line to add one.
   ===================================================================== */
window.GF_SCHEDULE_IS_SAMPLE = false;

window.GF_SCHEDULE = [
  { day: "Mon", start: "8:00 AM",  end: "9:00 AM",  cls: "kickfit" },
  { day: "Mon", start: "9:15 AM",  end: "10:00 AM", cls: "gfit" },
  { day: "Mon", start: "10:30 AM", end: "11:30 AM", cls: "bjj" },
  { day: "Mon", start: "4:00 PM",  end: "4:30 PM",  cls: "ninjas" },
  { day: "Mon", start: "4:30 PM",  end: "5:30 PM",  cls: "ymma" },
  { day: "Mon", start: "5:30 PM",  end: "6:00 PM",  cls: "yakb" },
  { day: "Mon", start: "6:00 PM",  end: "7:00 PM",  cls: "kickfit" },
  { day: "Mon", start: "7:00 PM",  end: "8:00 PM",  cls: "bjj" },
  { day: "Mon", start: "8:00 PM",  end: "9:30 PM",  cls: "crash" },

  { day: "Tue", start: "8:00 AM",  end: "11:30 AM", cls: "private" },
  { day: "Tue", start: "4:00 PM",  end: "4:30 PM",  cls: "ninjas" },
  { day: "Tue", start: "4:30 PM",  end: "5:30 PM",  cls: "ymma" },
  { day: "Tue", start: "5:30 PM",  end: "6:00 PM",  cls: "yabjj" },
  { day: "Tue", start: "6:30 PM",  end: "7:30 PM",  cls: "bjj" },
  { day: "Tue", start: "7:30 PM",  end: "8:30 PM",  cls: "kickfit" },
  { day: "Tue", start: "8:30 PM",  end: "9:00 PM",  cls: "sparring" },

  { day: "Wed", start: "8:00 AM",  end: "9:00 AM",  cls: "kickfit" },
  { day: "Wed", start: "9:15 AM",  end: "10:00 AM", cls: "gfit" },
  { day: "Wed", start: "10:30 AM", end: "11:30 AM", cls: "nogi" },
  { day: "Wed", start: "4:00 PM",  end: "4:30 PM",  cls: "ninjas" },
  { day: "Wed", start: "4:30 PM",  end: "5:00 PM",  cls: "yakb" },
  { day: "Wed", start: "5:00 PM",  end: "6:00 PM",  cls: "ymma" },
  { day: "Wed", start: "6:00 PM",  end: "7:00 PM",  cls: "kickfit" },
  { day: "Wed", start: "7:00 PM",  end: "8:00 PM",  cls: "nogi" },
  { day: "Wed", start: "8:00 PM",  end: "9:30 PM",  cls: "crash" },

  { day: "Thu", start: "8:00 AM",  end: "11:30 AM", cls: "private" },
  { day: "Thu", start: "4:00 PM",  end: "4:30 PM",  cls: "ninjas" },
  { day: "Thu", start: "4:30 PM",  end: "5:30 PM",  cls: "ymma" },
  { day: "Thu", start: "5:30 PM",  end: "6:00 PM",  cls: "yabjj" },
  { day: "Thu", start: "6:30 PM",  end: "7:30 PM",  cls: "bjj" },
  { day: "Thu", start: "7:30 PM",  end: "8:30 PM",  cls: "kickfit" },
  { day: "Thu", start: "8:30 PM",  end: "9:00 PM",  cls: "sparring" },

  { day: "Fri", start: "8:00 AM",  end: "9:00 AM",  cls: "kickfit" },
  { day: "Fri", start: "9:15 AM",  end: "10:00 AM", cls: "gfit" },
  { day: "Fri", start: "10:30 AM", end: "11:30 AM", cls: "bjj" },
  { day: "Fri", start: "4:00 PM",  end: "4:30 PM",  cls: "ninjas" },
  { day: "Fri", start: "4:30 PM",  end: "5:00 PM",  cls: "yakb" },
  { day: "Fri", start: "5:00 PM",  end: "6:00 PM",  cls: "ymma" },
  { day: "Fri", start: "6:30 PM",  end: "7:15 PM",  cls: "gfit" },

  { day: "Sat", start: "10:00 AM", end: "12:00 PM", cls: "crash" },
  { day: "Sat", start: "",         end: "",         cls: "parties" },

  { day: "Sun", start: "8:00 AM",  end: "8:45 AM",  cls: "gfit" },
  { day: "Sun", start: "9:00 AM",  end: "10:00 AM", cls: "ymma" },
  { day: "Sun", start: "10:00 AM", end: "10:30 AM", cls: "yabjj" },
  { day: "Sun", start: "10:30 AM", end: "11:30 AM", cls: "kickfit" },
  { day: "Sun", start: "11:30 AM", end: "12:30 PM", cls: "nogi" }
];

/* Class types on the board.
   color     the colour of that class on G-Force's board (styles: .c-<color> in site.css)
   ink       text colour on the yellow kids' cards, as on the board
   group     kids | adults | all (all = shown under every filter)
   page      where the class links to (Greg, 2026-12-03: every class goes to the contact page for now)
   programs  which program pages (ids in GF_PROGRAMS) list this class under "Class times"
   book      false = not offered as a free-class time in the booking form */
window.GF_CLASSES = {
  kickfit:  { name: "KickFit",                   sub: "",                    color: "red",    group: "adults", page: "contact.html#book",      programs: ["kickboxing"] },
  gfit:     { name: "G-Fit 360",                 sub: "45 mins",             color: "orange", group: "adults", page: "contact.html#book",       programs: ["g-fit-360"] },
  bjj:      { name: "BJJ",                       sub: "",                    color: "green",  group: "adults", page: "contact.html#book",       programs: ["jiu-jitsu"] },
  nogi:     { name: "No-Gi BJJ",                 sub: "",                    color: "green",  group: "adults", page: "contact.html#book",       programs: ["jiu-jitsu"] },
  sparring: { name: "Sparring",                  sub: "Invite only",         color: "pink",   group: "adults", page: "contact.html#book",      programs: ["kickboxing"], book: false },
  private:  { name: "Private Lessons & Small Group Training", sub: "",       color: "teal",   group: "all",    page: "contact.html#book",    programs: [], book: false },
  ninjas:   { name: "Little Ninjas",             sub: "Ages 3–5",            color: "yellow", ink: "red",   group: "kids", page: "contact.html#book",   programs: ["little-ninjas"] },
  ymma:     { name: "Youth MMA",                 sub: "Kickboxing & BJJ",    color: "yellow", ink: "blue",  group: "kids", page: "contact.html#book", programs: ["kids-kickboxing", "kids-jiu-jitsu"] },
  yakb:     { name: "Youth Advanced Kickboxing", sub: "Instructor approval", color: "yellow", ink: "green", group: "kids", page: "contact.html#book", programs: ["kids-kickboxing"], book: false },
  yabjj:    { name: "Youth Advanced BJJ",        sub: "Instructor approval", color: "yellow", ink: "green", group: "kids", page: "contact.html#book",  programs: ["kids-jiu-jitsu"], book: false },
  crash:    { name: "CRASH Girls Wrestling",     sub: "March to November",   color: "purple", group: "kids",   page: "contact.html#book", programs: ["girls-wrestling"] },
  parties:  { name: "Birthday Parties",          sub: "",                    color: "white",  ink: "sky",   group: "kids", page: "contact.html#book",         programs: [], book: false }
};

/* Program list: names, ages and pages (menu order). Used by the booking form. */
window.GF_PROGRAMS = {
  "little-ninjas":   { name: "Little Ninjas",        ages: "Ages 3–5",              group: "kids",   page: "little-ninjas.html" },
  "kids-kickboxing": { name: "Kids Kickboxing",      ages: "Ages 6+",               group: "kids",   page: "kids-kickboxing.html" },
  "kids-jiu-jitsu":  { name: "Kids Jiu-Jitsu",       ages: "Ages 6+",               group: "kids",   page: "kids-jiu-jitsu.html" },
  "girls-wrestling": { name: "Girls Wrestling",      ages: "Middle & High School",  group: "kids",   page: "girls-wrestling.html" },
  "kickboxing":      { name: "Kickboxing",           ages: "Adults · All Levels",   group: "adults", page: "kickboxing.html" },
  "jiu-jitsu":       { name: "Brazilian Jiu-Jitsu",  ages: "Adults · All Levels",   group: "adults", page: "jiu-jitsu.html" },
  "g-fit-360":       { name: "G-Fit 360",            ages: "Adults · 45 Minutes",   group: "adults", page: "g-fit-360.html" }
};
