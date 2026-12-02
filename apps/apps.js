/*
  ============================================================
  APP LIST — this is the only file you need to edit.
  ============================================================

  To add a new app, copy one of the objects below and paste it
  at the TOP of the list (newest first). Then drop its images in:

      apps/images/<your-app-id>/icon.png        (1024x1024 works great)
      apps/images/<your-app-id>/1.png, 2.png …  (iPhone screenshots)

  Fields
    id          short, unique, no spaces — also used as the #anchor in the URL
    name        app name
    tagline     one short line under the name
    icon        path to the app icon
    appStore    full App Store URL (leave "" to show "Coming soon")
    status      optional small label, e.g. "Live", "In development", "Beta"
    tags        optional list of short chips (frameworks, categories…)
    description a paragraph or two (array of strings = multiple paragraphs)
    features    optional list of { title, text } highlights
    screenshots list of image paths, shown in a swipeable strip.
                Missing files are hidden automatically, so you can list
                them before you've exported them.
*/

window.APPS = [
  {
    id: "trek-tracker",
    name: "Trek Tracker",
    tagline: "GPS workout tracking & logs",
    icon: "../images/Trek-Tracker-Icon.png",
    appStore: "https://apps.apple.com/us/app/trek-tracker-workout-gps-logs/id1531415833",
    status: "Live",
    tags: ["Swift", "MapKit", "HealthKit", "Core Location"],
    description: [
      "A GPS-based workout tracker I designed, built and shipped to the App Store on my own. Record a walk, run or ride, then look back at exactly where you went."
    ],
    features: [
      { title: "Outdoor GPS tracking", text: "Follow and retrace adventures on a satellite map." },
      { title: "Real-time stats",      text: "Distance, speed, averages and more as you move." },
      { title: "History log",          text: "Every saved session, one tap away." },
      { title: "Personal profile",     text: "A profile that reflects your saved maps." },
      { title: "Apple Fitness",        text: "Counts toward your daily goals on Apple Watch and Fitness." }
    ],
    screenshots: [
      "images/trek-tracker/1.png",
      "images/trek-tracker/2.png",
      "images/trek-tracker/3.png",
      "images/trek-tracker/4.png"
    ]
  }

  // , { id: "next-app", name: "…", … }
];
