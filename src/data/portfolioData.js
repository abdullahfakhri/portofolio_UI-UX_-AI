export const personalInfo = {
  name: "Abdullah Hasan Mufid Fakhri",
  shortName: "Abdullah Fakhri",
  roles: [
    "UI/UX Designer",
    "Product Designer",
    "Product Manager",
    "Performance Marketing",
    "Front End Developer",
    "AI Design Engineer",
  ],
  bio: "I craft meaningful digital experiences that blend beautiful design with clean, performant code. Passionate about bridging the gap between user needs and technical excellence through thoughtful design and modern web technologies.",
  location: "Jakarta, Indonesia",
  university: "Brawijaya University",
  email: "abdullahfakhri17@gmail.com",
  social: {
    github: "https://github.com/abdullahfakhri",
    linkedin: "https://www.linkedin.com/in/abdullah-hasan-mufid-fakhri-21815b199/",
    instagram: "https://www.instagram.com/abdullahfakhri_?igsh=MThwaHZyN2RqbmVzdw%3D%3D&utm_source=qr",
    behance: "https://www.behance.net/abdullahfakhri",
  },
};

export const skills = {
  design: [
    { name: "Figma", level: 95, icon: "figma" },
    { name: "Adobe XD", level: 88, icon: "xd" },
    { name: "UI/UX Design", level: 92, icon: "design" },
    { name: "Prototyping", level: 90, icon: "prototype" },
    { name: "Wireframing", level: 93, icon: "wireframe" },
    { name: "UX Research", level: 85, icon: "research" },
    { name: "UX Writing", level: 82, icon: "writing" },
  ],
  development: [
    { name: "React JS", level: 90, icon: "react" },
    { name: "Next.js", level: 85, icon: "next" },
    { name: "JavaScript", level: 88, icon: "js" },
    { name: "Tailwind CSS", level: 92, icon: "tailwind" },
    { name: "Vite", level: 87, icon: "vite" },
    { name: "React Native", level: 80, icon: "native" },
    { name: "Laravel", level: 75, icon: "laravel" },
    { name: "Python", level: 72, icon: "python" },
  ],
  database: [
    { name: "MySQL", level: 80, icon: "mysql" },
    { name: "PostgreSQL", level: 78, icon: "postgres" },
    { name: "REST API", level: 85, icon: "api" },
  ],
};

export const projects = [
  {
    id: 1,
    slug: "bacaanku",
    title: "BacaanKu",
    techstack: "Figma, UI/UX, Prototyping, Mobile App, Brand",
    category: "UI/UX Designer",
    discipline: "UI/UX Designer",
    year: "2025",
    role: "UI/UX Designer",
    timeline: "2 weeks",
    client: null,
    description:
      "A reading tracker and habit-building mobile app that helps users record the books they read, track progress, set goals, and build a more consistent reading routine.",
    image: "/assets/bacaanku.png",
    color: "#8b73e6",
    link: "https://www.figma.com/proto/Nj8Azo0ythQx0sVUH20NCz/BacaanKu-Abdullah-Hasan-Mufid-Fakhri--Project-?page-id=72%3A517&node-id=72-1041&starting-point-node-id=72%3A519",
    overview:
      "BacaanKu is a reading tracker and habit-building application that helps users record the books they read, track their reading progress, set personal goals, and develop a more consistent reading routine, created in response to Indonesia's low reading culture.",
    sections: [
      {
        title: "Get to know about BacaanKu",
        body: "BacaanKu is a reading tracker and habit-building app that helps users record the books they read, track progress, set personal goals, and build a more consistent reading routine. It was created in response to Indonesia's low reading culture. While adult literacy is high (92.8%), active reading interest is only 0.001%, about 1 in every 1,000 people, and students rank around 70th of 80 countries on PISA 2022.",
      },
      {
        title: "Examining the problem",
        body: "People struggle to stay consistent because they don't record their progress or goals, and there are very few local reading-tracker apps that are simple and easy to understand. Reading motivation is low without tracking, statistics, or reminders, and limited access to reading facilities pushes users toward digital platforms to support their literacy habits.",
      },
      {
        title: "The solutions we came up with",
        body: "A clean, minimalist UI suitable for users aged 17–45, with complete book-tracking features (want to read, currently reading, finished). Reading goals and progress tracking let users monitor their performance, a reading calendar helps them evaluate their habits, and reading statistics keep motivation high, all wrapped in a fun, lightweight experience that works even for beginners.",
      },
      {
        title: "Brand concept",
        body: "Developed as a modern, friendly digital literacy brand centered on calmness, consistency, and self-development. The tone is calm yet motivating, built around a soft purple core color symbolizing creativity, calmness, and focus. Clean, minimal, rounded UI and readable typography make it feel like a supportive 'digital reading companion' rather than just an app.",
      },
      {
        title: "User flow",
        body: "The user flow is designed to provide a simple, intuitive, and consistent reading experience. It covers onboarding and registration, the home screen, searching and discovering books, book detail, the reading screen with bookmarks and notes, the library and wishlist, an optional purchase flow, and notes & highlights. Every step is crafted to minimize friction so users can reach their goals easily.",
        images: ["/assets/bacaanku-userflow.png"],
      },
      {
        title: "Moodboard",
        body: "The moodboard defines a visual direction that feels calm, modern, and comfortable for reading. Purple tones convey creativity, focus, and softness, while clean, minimalist references with ample white space and rounded shapes make the app feel light and approachable, like an intuitive, enjoyable personal digital library.",
        images: ["/assets/bacaanku-moodboard.png"],
      },
      {
        title: "Design system",
        body: "A consistent, readable, and scalable visual foundation. It defines a purple-led color system with neutral, success, warning, danger, and info states; a clear typographic hierarchy tuned for long-form reading comfort; a grid system for balanced, responsive layouts; multiple shadow levels for depth; and rounded, friendly components like book cards and reading lists, plus consistent logo usage.",
        images: ["/assets/bacaanku-designsystem-2.jpg", "/assets/bacaanku-designsystem-1.png"],
      },
      {
        title: "Low-fidelity",
        body: "Grayscale wireframes visualize the basic structure, user flow, and content hierarchy before detailed visual design: home, book detail, reading screen, text-display settings, bookmarks and notes, and the payment flow. Working in low fidelity keeps the focus on usability, flow consistency, and information clarity as a foundation for the high-fidelity stage.",
        images: ["/assets/bacaanku-lowfi.jpg"],
      },
      {
        title: "High-fidelity",
        body: "The final visual implementation applies the design system consistently across colors, typography, icons, grids, and components: home, search & book list, detail & reading screen, text-display settings, bookmarks/notes/highlights, and payment. Purple anchors the brand identity while generous margins keep the reading experience calm and focused.",
        images: ["/assets/bacaanku-hifi.jpg"],
      },
    ],
  },
  {
    id: 2,
    slug: "setirn",
    title: "Setir'n",
    techstack: "Figma, UI/UX, Prototyping, Mobile App, Brand",
    category: "UI/UX Designer",
    discipline: "UI/UX Designer",
    year: "2025",
    role: "UI/UX Designer",
    timeline: "2 weeks",
    client: null,
    description:
      "A vehicle rental app for cars and motorcycles, built so people with idle vehicles can rent them out, and renters can book quickly, clearly, and securely.",
    image: "/assets/setirn.png",
    color: "#387dc9",
    link: "https://www.figma.com/proto/f5q0BIvhZNnuCqdtDrdI6n/Setir-n--Project-?page-id=0%3A1&node-id=3219-1830&starting-point-node-id=3219%3A1830",
    overview:
      "Setir'n is an application that provides vehicle rental services for both cars and motorcycles. It was created out of the frustration of people who own extra vehicles but don't know what to do with them. Instead of letting them sit idle in the garage, they can rent them out to those who need transportation.",
    sections: [
      {
        title: "Get to know about Setir'n",
        body: "Setir'n is an app that provides vehicle rental services, including both cars and motorcycles. It was created out of the frustration experienced by people who own extra vehicles but don't know what to do with them. Instead of letting these vehicles sit idle in the garage, it's better to rent them out to those in need of transportation.",
      },
      {
        title: "Examining the problem",
        body: "Users want an app that can process bookings quickly, clearly, and securely, but not everyone is familiar with current technology, especially older adults. Security in vehicle rental transactions can make users hesitant to proceed, and uncertainty about pricing and scheduling can lead to miscommunication or conflicts.",
      },
      {
        title: "The solutions we came up with",
        body: "Because the target users are teenagers aged 17 up to adults aged 45, the design style is clean and minimalist so it doesn't confuse less tech-savvy users. To secure transactions, the UI surfaces user verification and ratings so people can rent with peace of mind. Users can also book and set the schedule for the vehicle they want in real time, choosing the vehicle type and the area where they need it.",
      },
      {
        title: "Brand concept",
        body: "As a self-initiated project, Setir'n represents a conceptual mobility brand (modern, tech-driven, and friendly) focused on simplifying urban transportation through smart rental solutions. Its tone is playful yet professional, built around blue as the core color (trust, technology, reliability), with rounded shapes and smooth UI for a friendly visual impression. Target users are young professionals and city commuters aged 20–40 in metros like Jakarta, Bandung, and Surabaya.",
      },
      {
        title: "User flow",
        body: "The user flow is designed to be simple, intuitive, and consistent, letting users rent vehicles in just a few easy steps. It focuses on clarity, speed, and trust, ensuring users can navigate the process effortlessly for a smoother, more delightful rental experience.",
        images: ["/assets/setirn-userflow.png"],
      },
      {
        title: "Moodboard",
        body: "The moodboard establishes a clean, modern, and trustworthy visual direction that reflects Setir'n's identity as a smart and reliable vehicle rental app. It emphasizes simplicity, comfort, and user confidence through balanced colors and a clear visual hierarchy.",
        images: ["/assets/setirn-moodboard.png"],
      },
      {
        title: "Design system",
        body: "A consistent, scalable, and user-friendly visual foundation that keeps design harmony across all screens while maintaining the brand's modern, dynamic, and trustworthy personality. It defines color palettes, typography, logo usage, and interactive elements like buttons, with blue reinforcing reliability and confidence, and rounded shapes and balanced typography conveying approachability and simplicity.",
        images: ["/assets/setirn-designsystem-1.png", "/assets/setirn-designsystem-2.png"],
      },
      {
        title: "Low-fidelity",
        body: "Grayscale wireframes visualize the core structure and user flow before detailed design, defining layout hierarchy, navigation patterns, and key interactions to keep the experience simple, intuitive, and easy to navigate. Keeping this stage minimal prioritized usability and content placement and validated flow efficiency before high fidelity.",
        images: ["/assets/setirn-lowfi.png"],
      },
      {
        title: "High-fidelity",
        body: "The final visual implementation transforms the wireframes into a fully visualized, interactive interface, applying the brand identity, color palette, typography, and components from the design system for visual consistency across every screen. The goal is a clean, intuitive, engaging experience where users can browse, select, and rent vehicles with confidence.",
        images: ["/assets/setirn-hifi.png"],
      },
    ],
  },
  {
    id: 3,
    slug: "kalbe-dashboard",
    title: "Kalbe Dashboard Rebuild",
    techstack: "React (Vite), Tailwind CSS, JavaScript, HTML & CSS",
    category: "Web Developer",
    discipline: "Web Developer",
    year: "2025",
    role: "Front End Developer",
    timeline: "1 week",
    client: "Kalbe",
    description:
      "A rebuild of Kalbe's lab dashboard: a more modern, responsive interface that simplifies managing laboratory test parameter data.",
    image: "/assets/kalbe.jpg",
    color: "#43a047",
    link: "https://github.com/abdullahfakhri/mini_project_kalbe.git",
    overview:
      "In this project, I performed a rebuild of the previous Kalbe application design. The app simplifies the management of laboratory test parameter data with a more modern and responsive interface, updating the design, improving functionality, and enhancing the overall user experience so users can manage lab data without confusion.",
    sections: [
      {
        title: "Get to know about the project",
        body: "This is a rebuild of the previous Kalbe interface. On the main dashboard, users can view and manage the test parameters recorded in the system, each equipped with a unique code and a clear description that makes data easier to identify and manage. I updated the design to be more modern, improved its functionality, and enhanced the UX, giving the Kalbe application a cleaner look and more efficient navigation.",
      },
      {
        title: "Examining the problem",
        body: "The previous dashboard looked outdated and lacked a clear visual hierarchy, making it hard to quickly understand and manage laboratory parameter data. The layout wasn't optimized for usability, so simple tasks like editing or adding parameters took longer, and some features weren't intuitive, causing confusion for users juggling multiple data categories such as sample types, analysis methods, and parameters. The interface needed a more structured, modern design.",
      },
      {
        title: "The solutions we came up with",
        body: "I improved the table layout and action buttons (Edit/Delete) to make data management faster and clearer, and enhanced navigation with a well-organized sidebar so users can easily switch between modules like Request, Tracking Progress, Data History, and Master Data. I built a more responsive layout for consistent display across screen sizes, and simplified the user flow so viewing, editing, deleting, and searching parameters can all be done quickly without confusion.",
      },
    ],
  },
  {
    id: 4,
    slug: "wonocoyo",
    title: "Wonocoyo",
    techstack: "Figma, UI/UX, Prototyping, Brand",
    category: "UI/UX Designer",
    discipline: "UI/UX Designer",
    year: "2023",
    role: "UI/UX Designer",
    timeline: "4 months",
    client: null,
    description:
      "A tourism website for the Wonocoyo area, designed to showcase its beaches (like Pelang and Kili-Kili) to visitors planning a trip.",
    image: "/assets/wonocoyo.jpg",
    color: "#10b981",
    link: "https://www.figma.com/design/PZaI9D5km7nvbMJDZyDFC1/Metris-for-tourist?node-id=38-90701&t=mH4JaoBP0AD4volB-1",
    overview:
      "The Wonocoyo website is a real project to showcase tourism in the Wonocoyo area. It targets users who want to visit beaches in and around Wonocoyo, such as Pelang beach, Kili-Kili beach, and more.",
    sections: [
      {
        title: "Get to know about Wonocoyo",
        body: "The Wonocoyo website is a real project I worked on to show tourism in the Wonocoyo area. It targets users who want to visit beaches in the Wonocoyo area and its surroundings, such as Pelang beach, Kili-Kili beach, and others.",
      },
      {
        title: "Examining the problem",
        body: "Because this is a new tourism project, we were constrained by the ideas we wanted to implement for the website. There was no base UI or existing design to build on, so we had to create a basic concept for the UI/UX design of the Wonocoyo website from scratch.",
      },
      {
        title: "The solutions we came up with",
        body: "We made a simple UI and clearly explained the tourism the website offers, so there wasn't too much text to read. Eye-catching coloring was used so users could comfortably access the site, and we kept the features minimal so users wouldn't get confused while using it.",
      },
    ],
  },
  {
    id: 5,
    slug: "binausaha",
    title: "Binausaha.id",
    techstack: "Figma, UI/UX, Prototyping, Website, Brand",
    category: "UI/UX Designer",
    discipline: "UI/UX Designer",
    year: "2023",
    role: "UI/UX Designer",
    timeline: "4 months",
    client: "ANGIN",
    description:
      "An online-based training platform to build the capacity of rural Indonesian women entrepreneurs in the food & beverage, craft, and fashion sectors.",
    image: "/assets/binausaha.jpg",
    color: "#6aa84f",
    link: "https://www.figma.com/proto/cC5TmIhFg6cKIAo9eFa3lb/Magang-Binausaha-team-library?page-id=567%3A29&node-id=603-50&starting-point-node-id=603%3A50",
    overview:
      "Bina Usaha is an online-based training platform to increase the capacity of rural Indonesian entrepreneurs and advance the competitiveness of small and medium businesses through learning materials, access to networks, and business guidance consultations, delivered fully online.",
    sections: [
      {
        title: "Get to know about Binausaha.id",
        body: "Bina Usaha is an online-based training platform to increase the capacity of rural Indonesian entrepreneurs and advance the competitiveness of small and medium businesses through learning materials, network access, and business guidance consultations using online methods. It's an independent learning platform for women entrepreneurs across Indonesia working in the food & beverage, craft, and fashion sectors, with financial, marketing, and product-market fit materials accessible anytime, anywhere. Bina Usaha is brought to you by ANGIN, in collaboration with a consortium of Australian universities (Torrens, New England, RMIT, and Curtin) and supported by the Australian Department of Foreign Affairs and Trade (DFAT).",
      },
      {
        title: "Examining the problem",
        body: "Because this is a training website for rural Indonesian entrepreneurs, and more specifically the users are older adults who aren't familiar with app interfaces, it can be difficult for them to access an application. The website also had to be responsive, since the target audience is likely to access it more often from their smartphones.",
      },
      {
        title: "The solutions we came up with",
        body: "Create a UI design that's easy for the target users to understand, with eye-catching, bright coloring since the average users are older adults. Provide minimalist features so users don't have to deal with too many options that could confuse them. And keep the user flow clear and simple, so the points the binausaha.id website wants to convey come across briefly, concisely, and clearly.",
      },
    ],
  },
  {
    id: 6,
    slug: "voice-institute-meta-ads",
    title: "Voice Institute Indonesia Meta Ads Campaign",
    tagline: "Marketing with purpose:",
    tools: ["Meta Ads", "Google Sheets", "Lark"],
    techstack: "Meta Ads, Audience Targeting, Budgeting, Campaign Optimization, Performance Reporting",
    category: "Performance Marketing",
    discipline: "Performance Marketing",
    year: "2026",
    date: "2026-04", // shown in the navbar Projects menu; use "YYYY-MM-DD" for an exact day
    role: "Performance Marketing (Team)",
    timeline: "April 2026",
    client: "Voice Institute Indonesia",
    description:
      "A sales campaign on Meta Ads for Voice Institute Indonesia's online voice-over classes, run as a team at WIZ. It grew ROAS by 24% and revenue by 52%.",
    image: "/assets/voice-institute.jpg",
    color: "#c9a24a",
    link: null,
    overview:
      "Voice Institute Indonesia trains people for the voice industry, covering voice over, public speaking, dubbing, and MC work, and sells online voice-over classes. Our performance marketing team at WIZ ran a Meta Ads campaign in April 2026 to drive class sales.",
    sections: [
      {
        title: "Get to know about Voice Institute Indonesia",
        body: "Voice Institute Indonesia is a training institution for the voice industry: voice over, public speaking, dubbing, and MC. Its main product is a set of online voice-over classes for people who want to learn the craft from anywhere.",
      },
      {
        title: "Objective",
        body: "Generate sales of the online voice-over classes through Meta Ads on Facebook and Instagram, while keeping ad spend efficient.",
      },
      {
        title: "My Roles",
        points: [
          "Defined budgeting for campaigns.",
          "Defined target audience.",
          "Performed campaign set up on Meta Ads dashboard.",
          "Conducted day-to-day optimization.",
          "Analyzed ads performance (ad set level, ad level, product performance).",
          "Defined insights and recommendations for future improvements.",
        ],
      },
      {
        title: "Results",
        body: "The campaign increased ROAS by 24% and revenue by 52%. The campaign deck and detailed data are not shared because of a non-disclosure agreement.",
      },
    ],
  },
  {
    id: 7,
    slug: "velora",
    title: "Velora",
    techstack: "Figma, UI/UX, Prototyping, Mobile App, Fintech, Product Thinking",
    category: "UI/UX Designer",
    discipline: "UI/UX Designer",
    year: "2026",
    date: "2026-11", // shown in the navbar Projects menu
    role: "UI/UX Designer",
    tools: ["Figma"],
    timeline: "1 week",
    client: null,
    description:
      "A concept iOS mobile banking app that shows where your money went right on Home, and keeps every sensitive action under your control.",
    image: "/assets/velora.png",
    color: "#3989F5",
    // Product requirements doc, shown under Techstack on the detail page.
    prd: {
      src: "/assets/docs/velora-prd.pdf",
      title: "PRD: Velora Mobile Banking",
      pages: 6,
    },
    // Homepage showcase: the media strip under the featured card. `src` is the
    // full-size file shown on the stage, `thumb` the small strip preview.
    showcase: [
      { type: "image", src: "/assets/opt/velora.webp", thumb: "/assets/opt/velora-thumb.webp", width: 1920, height: 1080, label: "See your money clearly" },
      { type: "video", src: "/assets/video/velora-motion.mp4", poster: "/assets/opt/velora-motion-poster.webp", thumb: "/assets/opt/velora-motion-thumb.webp", width: 1280, height: 720, label: "Motion video", duration: "0:29" },
      { type: "image", src: "/assets/opt/velora-cashflow.webp", thumb: "/assets/opt/velora-cashflow-thumb.webp", width: 2048, height: 1536, label: "Cashflow, right on Home" },
      { type: "image", src: "/assets/opt/velora-hide-amounts.webp", thumb: "/assets/opt/velora-hide-amounts-thumb.webp", width: 2048, height: 1536, label: "Every amount can be hidden" },
      { type: "image", src: "/assets/opt/velora-slide-to-send.webp", thumb: "/assets/opt/velora-slide-to-send-thumb.webp", width: 2048, height: 1536, label: "Slide to send" },
      { type: "image", src: "/assets/opt/velora-security.webp", thumb: "/assets/opt/velora-security-thumb.webp", width: 2048, height: 1536, label: "Security without the hassle" },
      { type: "image", src: "/assets/opt/velora-card-control.webp", thumb: "/assets/opt/velora-card-control-thumb.webp", width: 2048, height: 1536, label: "Freeze a card in one tap" },
    ],
    link: "https://www.figma.com/proto/W7f1skd67y2a15sGWcAJCT/App-Mobile-Banking-Velora?node-id=101-1674&p=f&viewport=-142%2C323%2C0.04&t=GpjpBpqilLOzobVm-9&scaling=scale-down&content-scaling=fixed&starting-point-node-id=101%3A1674&show-proto-sidebar=1&page-id=0%3A1",
    overview:
      "Velora is a concept mobile banking app for iOS, built on two pillars: cashflow right on Home, and security as visible control. Spending, income and monthly cashflow sit on Home with nothing to log by hand, every amount can be hidden, sending money takes a slide that shows the total, and no money figure appears before login. It is a concept project, not a real bank.",
    sections: [
      {
        title: "Get to know about Velora",
        body: "Velora is a self-initiated concept for an iOS mobile banking app, not a real bank. It is designed around Fakhri, a 24-year-old first-jobber with a monthly salary who pays by transfer and QRIS every day and often opens the bank app in public. The project comes with a PRD (v0.2), user flows, high-fidelity screens in Indonesian and English, and a clickable prototype in Figma. When the documents and the Figma file differ, the Figma file wins. The goal is a portfolio piece built on one product decision I can defend. The primary success metric is an assumption that has not been measured yet: a reviewer can name both pillars after looking at the work for about 90 seconds. Merchant names and amounts are sample data, and avatars use Apple Memoji.",
      },
      {
        title: "Examining the problem",
        body: "Velora is for workers aged 18 to 30 with a monthly salary who move money every day by transfer and QRIS. I wrote down five problems. All five are assumptions: there are no interviews or user tests behind them yet.",
        points: [
          "Not knowing where the money went. A transaction history is a record, not an answer, so people have to scroll and add it up themselves.",
          "Not knowing whether this month is up or down. Income and spending are never shown side by side.",
          "Worrying that someone can see the balance. It appears the moment the app opens.",
          "Being afraid of sending money by mistake. One tap is too easy for an action that cannot be undone.",
          "Feeling lost after forgetting the PIN or losing the phone. In many apps the recovery path is hidden or leads nowhere.",
        ],
        images: ["/assets/velora-challenge.png"],
      },
      {
        title: "The solutions we came up with",
        body: "One principle guides every screen: everything important should be visible, and everything sensitive should be under your control. It becomes two pillars. Pillar 1, cashflow on Home: spending, income and cashflow for the month appear on Home by category, with nothing to log. Pillar 2, security as visible control: no money figure before login, an eye icon on every amount, sending and paying take a slide that shows the total, the virtual card can be frozen, and every failed login has a way out. Spending by category is common in finance apps, so what sets Velora apart is where it sits, on Home instead of in a report menu, and that it can be hidden like every other amount. The tagline sums it up: \"See your money clearly. Keep it safe, calmly.\"",
        images: ["/assets/velora-principle.png"],
      },
      {
        title: "Visual language",
        body: "Calm blue, light surfaces, and SF Pro so the app feels native on iOS. Screens use auto layout, colors, radii and spacing live as Figma variables instead of loose hex codes, and formats are local: Rupiah with dot separators, no decimals, and 24-hour time.",
        images: ["/assets/velora-visual-language.png"],
      },
      {
        title: "User flow",
        body: "The flow starts at opening the app and follows each goal to a clear end point: logging in and recovering access, seeing money, sending money, paying a bill with a Virtual Account, and controlling the card. Every failure has a way back to Home, and every end point has a Done button that returns there. Only flows that have final screens are included.",
        images: ["/assets/velora-userflow.png"],
      },
      {
        title: "Pillar 1: Cashflow on Home",
        body: "User story 1, see where the money goes: as Fakhri, I want to see this month's spending by category right on Home, so I know where my money goes without logging anything. After login, the Money insights card shows the total and each category's share for the current month. The arrows switch between Spending, Income and Cashflow in the same place, so 'am I up or down this month?' is answered without opening a report. The month picker does not let you pick a month that has not started, and the detail screen lists every category with its share.",
        images: ["/assets/velora-cashflow.png"],
      },
      {
        title: "Pillar 2: Security as visible control",
        body: "Five user stories cover the second pillar. Each one says what Fakhri wants and what the screens do about it.",
        points: [
          "Story 2, hide amounts: as Fakhri, I want to hide my balance and amounts with one tap, so I can open the app safely in public. An eye icon sits next to every amount and turns the figures in that view into Rp••••••, including the balance, the cashflow card and each category. No money figure appears before login.",
          "Story 3, send money without mistakes: I want to see the total before money leaves, so I do not send the wrong amount. The slider shows the total including the fee, a slide (not a tap) moves it forward, and the PIN screen repeats amount, fee and total before the PIN is entered. Transfers to other banks cost Rp2.500, a sample fee that is an assumption.",
          "Story 4, pay a Virtual Account: I want to check who is billing me and how much before I pay. Check bill shows the biller, the issuing bank, the amount as the largest element and the deadline. The amount is set by the biller and cannot be changed, the fee is Rp0, and expired, already paid or low balance cases are written as Figma annotations, not drawn.",
          "Story 5, never locked out: I want a way out when I get the PIN wrong or my account is locked. Face ID starts on its own and falls back to a 6-digit PIN after two failed attempts. Three wrong PINs bring an increasing delay, and every wrong PIN, cooldown and locked screen offers Forgot PIN. The reset takes three steps (code, face check, new PIN) and ends on Home.",
          "Story 6, freeze the card: I want to freeze my virtual card quickly, so nothing slips through when something looks wrong. One tap shows the card as Frozen, and by rule new transactions are declined. There is no physical card, only a virtual card with Apple Wallet.",
        ],
        images: ["/assets/velora-hide-amounts.png", "/assets/velora-slide-to-send.png", "/assets/velora-security.png", "/assets/velora-card-control.png"],
      },
      {
        title: "High-fidelity",
        body: "The final interface applies the visual language to the main screens: Home, All features, Transfer, Other banks, Pay Virtual Account and Cards. Every screen is in English with an Indonesian version that mirrors it, and all of them are linked into one clickable prototype that starts from login.",
        images: ["/assets/velora-showcase.png"],
      },
      {
        title: "Trade-offs",
        body: "Every choice has a cost, and I wrote them down. Cashflow takes a large space on Home, so promo cards have no room. Sliding is one gesture slower than a tap, for an action that cannot be undone. No balance before login means no quick peek. A virtual-only card leaves out merchants without contactless payment. These were left out on purpose:",
        points: [
          "The \"safe to spend\" figure and automatic pockets from the first PRD (v0.1), replaced by the Cashflow pillar.",
          "A physical card, because its logistics never show on screen.",
          "Open Virtual Accounts where the user types the amount. One fixed Virtual Account path is enough.",
          "Split bill, points, referrals and gamification, because they do not support the two pillars.",
          "Credit, paylater and investments, which need a licence and a risk model.",
          "Joint and business accounts, which serve a different segment.",
          "International transfers, which need a separate compliance path.",
          "An AI assistant, which is outside the focus.",
          "Web and tablet versions, because Velora is mobile-first.",
          "Some Home tiles are drawn but not linked in the prototype yet: Scan QRIS, Top up, Pay bills, Pockets, History and the full transaction list. Whether to link them is still an open question.",
        ],
        images: ["/assets/velora-tradeoffs.png"],
      },
      {
        title: "What is next",
        body: "This is a concept, and there is no user evidence yet: no interviews and no user tests. The five problems, the success metric and its 90-second target are all assumptions. Three of them need checking first: that people want a money summary every time they open the app, that sliding to send prevents mistakes instead of just adding a step, and that an eye icon on every amount feels protective rather than tiresome. The plan is to give the prototype to 6 to 8 people with a monthly salary and two tasks: find this month's biggest spending, then send money to one contact. If Velora became a real product, I would track how many people open Money insights at least once a week, how often money is sent by mistake, and how many people finish login recovery. There is no data for any of these yet.",
        images: ["/assets/velora-next.png"],
      },
    ],
  },
  {
    id: 8,
    slug: "coming-soon",
    title: "Coming Soon",
    comingSoon: true,
    lottie: "https://lottie.host/ba1d1fd5-b7d9-4764-8d7b-acb490af6c43/ex9SuLjnGE.lottie",
    techstack: "Something new is in the works",
    category: "New",
    year: "2026",
    role: null,
    timeline: null,
    client: null,
    description:
      "A new project is on the way. Stay tuned! The next case study is currently in the works.",
    image: null,
    color: "#8b73e6",
    link: null,
  },
];

export const experience = [
  {
    role: "UI/UX Designer & Product Manager Intern",
    company: "WIZ",
    location: "Jakarta, Indonesia",
    period: "Apr 2026 – Present",
    current: true,
    points: [
      "Own end-to-end delivery of digital products, from requirement gathering and scoping to release, managing timelines and dependencies across the design, engineering, and content production teams.",
      "Translate business objectives into product requirements and a prioritized backlog, defining user stories, acceptance criteria, and success metrics (conversion rate, ROAS, revenue) for each release.",
      "Lead cross-functional coordination between the UI/UX, Tech, creative, and marketing teams, tracking progress and resolving blockers to keep product and campaign launches on schedule.",
      "Design mobile-first web interfaces from wireframe to high-fidelity prototype, then perform design QA on live pages to ensure the implementation matches the specification.",
      "Drive data-informed iteration through A/B testing on landing pages, funnels, and creatives, translating results into prioritized product and UX improvements.",
      "Plan, execute, and optimize paid acquisition campaigns on Meta Ads with full ownership of budget allocation, audience targeting, and full-funnel performance toward conversion targets.",
      "Analyze full-funnel product and campaign data to pinpoint drop-off points, and build per-product performance reports that turn insights into roadmap and prioritization decisions.",
      "Manage KOL/influencer partnerships as the primary point of contact, aligning content deliverables and go-live timelines with product release schedules.",
    ],
  },
  {
    role: "Fullstack Developer & UI/UX Designer",
    company: "PT. Talenta Sembilan",
    location: "Jakarta, Indonesia",
    period: "Sept 2025 – Jan 2026",
    current: false,
    points: [
      "Built and maintained websites with React JS and Next.js, ensuring cross-device and cross-browser compatibility.",
      "Developed server-side logic and RESTful APIs using Laravel and MySQL.",
      "Designed the user interface and experience later used to build the company website.",
    ],
  },
  {
    role: "UI/UX Designer",
    company: "Freelance · Upwork",
    location: "Remote",
    period: "Jan 2024 – Present",
    current: true,
    points: [
      "Create UI/UX designs based on client needs, for companies, individuals, and more.",
      "Redesign existing features on clients' websites to improve usability and visual appeal.",
    ],
  },
  {
    role: "UI/UX Designer Intern",
    company: "PT. Angin Utama Jaya",
    location: "Jakarta, Indonesia",
    period: "Sept 2021 – Dec 2021",
    current: false,
    points: [
      "Created the UI concept and user flow for Binausaha.id, a platform to train women entrepreneurs across Indonesia, improving accessibility and engagement.",
      "Redesigned the PT Angin Utama Jaya website, enhancing visual appeal and navigation for a more intuitive experience.",
      "Conducted user research and usability testing, improving overall user satisfaction by 20%.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor's Degree",
    major: "Information Systems",
    institution: "Brawijaya University",
    location: "Malang, Indonesia",
    period: "2022 – 2025",
    description:
      "GPA 3.39/4.00. Coursework in web programming, data warehouse, and UX evaluation & design. Thesis on teacher acceptance of a digital learning advisory system.",
  },
  {
    degree: "Associate's Degree",
    major: "Information & Computer Technology",
    institution: "Brawijaya University",
    location: "Malang, Indonesia",
    period: "2019 – 2022",
    description:
      "GPA 3.52/4.00. Coursework in web programming, web-based system development, front-end programming, and UI/UX design implementation.",
  },
];

export const services = [
  {
    id: 1,
    title: "UI/UX Design",
    description:
      "Designing intuitive, accessible interfaces, from research and wireframes to polished high-fidelity prototypes.",
    skills: ["UX Research", "Wireframing", "Prototyping", "Figma", "Adobe XD", "UX Writing"],
    color: "#8b73e6",
  },
  {
    id: 2,
    title: "Product Design",
    description:
      "End-to-end product thinking that turns user needs and business goals into cohesive, scalable design systems.",
    skills: ["User Journey", "Design Systems", "Usability Testing", "Personas", "Information Architecture"],
    color: "#6366f1",
  },
  {
    id: 3,
    title: "Front End Development",
    description:
      "Building fast, responsive, cross-browser web apps with modern frameworks and clean, maintainable code.",
    skills: ["React JS", "Next.js", "Tailwind CSS", "JavaScript", "Vite", "React Native"],
    color: "#3b82f6",
  },
  {
    id: 4,
    title: "AI Design Engineering",
    description:
      "Leveraging AI tools to accelerate design and development workflows and craft smarter user experiences.",
    skills: ["AI Tools", "Design Tokens", "Automation", "Prompting", "Rapid Prototyping"],
    color: "#06b6d4",
  },
];
