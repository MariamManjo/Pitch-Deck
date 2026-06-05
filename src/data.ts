import { PitchDeckData, StaticContent } from "./types";

export const translations: Record<string, StaticContent> = {
  ka: {
    title: "PitchCraft",
    subtitle: "ინტერაქტიული გზამკვლევი და AI გენერატორი გამარჯვებული სტარტაპ პრეზენტაციების შესაქმნელად",
    proTipsHeader: "💡 პიტჩინგის პრო რჩევები (Startup Pro Tips)",
    objectiveHeader: "🎯 სლაიდის მიზანი (Objective)",
    visualsHeader: "🎨 რეკომენდებული ვიზუალი (Visual Guidelines)",
    sidebarTitle: "პრეზენტაციის სტრუქტურა",
    learnMode: "🎓 საგანმანათლებლო ნიმუში (Moitane)",
    aiMode: "⚡ ჩემი AI სტარტაპ დეკი",
    aiTitle: "შექმენი შენი Pitch Deck სტრუქტურა AI-ით",
    aiSubtitle: "შეიყვანე შენი იდეა და Gemini წამებში მოგიმზადებს 14-სლაიდიან გამარჯვებულ სტრუქტურას კონკრეტული რჩევებით",
    aiNameLabel: "სტარტაპის სახელი (სასურველი)",
    aiIdeaLabel: "აღწერე შენი სტარტაპ იდეა დეტალურად *",
    aiSectorLabel: "ინდუსტრია / სექტორი",
    aiBtnGenerate: "პოტენციურად მომგებიანი დეკის გენერირება (Gemini AI)",
    aiBtnGenerating: "Gemini აანალიზებს ბაზარს და ქმნის დეკს...",
    exportBtn: "დეკის ოფლაინ PDF/MD ექსპორტი",
    copiedMsg: "ქოფი გაკეთდა!",
    startupNamePlaceholder: "მაგ: რეციკლი",
    companyIdeaPlaceholder: "აღწერე აქ რას აკეთებ, ვინ არის კლიენტი, რა პრობლემას წყვეტ...",
    sectorPlaceholder: "მაგ: GreenTech, EdTech, FinTech...",
    slideOf: "სლაიდი",
    moitaneLabel: "Moitane - ულტრა ლოკალური მიწოდება",
    customDeckLabel: "ჩემი გენერირებული სტარტაპი",
    noCustomDeckYet: "დააჭირე ქვემოთ მოცემულ ღილაკს, რათა Gemini AI-მ შექმნას შენი იდეის 14-სლაიდიანი სრულყოფილი სტრუქტურა!",
    viewDeckOutline: "თეორიიდან პრაქტიკამდე - დააკავშირე შენი იდეა"
  },
  en: {
    title: "PitchCraft",
    subtitle: "Interactive guide & AI generator to design winning startup pitch decks.",
    proTipsHeader: "💡 Pitching Pro Tips",
    objectiveHeader: "🎯 Slide Objective",
    visualsHeader: "🎨 Visual Guidelines",
    sidebarTitle: "Pitch Deck Structure",
    learnMode: "🎓 Educational Example (Moitane)",
    aiMode: "⚡ My AI Startup Deck",
    aiTitle: "Generate Your Pitch Deck Outline via AI",
    aiSubtitle: "Describe your workspace idea and Gemini will generate a custom 14-slide blueprint with tailored advices",
    aiNameLabel: "Startup Name (Optional)",
    aiIdeaLabel: "Describe your startup idea in detail *",
    aiSectorLabel: "Industry / Sector",
    aiBtnGenerate: "Generate Winning Pitch Structure (Gemini AI)",
    aiBtnGenerating: "Gemini is analyzing and drafting your masterpiece...",
    exportBtn: "Export Deck to PDF/Markdown",
    copiedMsg: "Copied!",
    startupNamePlaceholder: "e.g., Recycli",
    companyIdeaPlaceholder: "Describe what you make, who the target is, how you solve the issue...",
    sectorPlaceholder: "e.g., GreenTech, EdTech, FinTech...",
    slideOf: "Slide",
    moitaneLabel: "Moitane - Ultra-local delivery",
    customDeckLabel: "My Customized Startup Blueprint",
    noCustomDeckYet: "Please enter your startup details and generate! Gemini will analyze your concept and outline exactly what to write on every slide.",
    viewDeckOutline: "From Theory to Practice - Connect Your Idea"
  }
};

// Winning Georgian Startup baseline example "Moitane"
export const moitaneDeck: PitchDeckData = {
  startupName: "Moitane (მოიტანე)",
  tagline: "ულტრა-ლოკალური ლოჯისტიკა და სწრაფი მიწოდება რეგიონებში",
  hook: "სანამ თბილისში საკვებს 15 წუთში იღებენ, საქართველოს რეგიონების 70%-ს უმარტივეს მიწოდების სერვისებზეც კი არ აქვს წვდომა. ჩვენ ეს გადავწყვიტეთ.",
  problemPoints: [
    "რეგიონული ტრანსპორტისა და ლოჯისტიკური ქსელის სრული არარსებობა.",
    "ადგილობრივი მცირე ბიზნესების (მარკეტები, საოჯახო სამზარეულოები) დაბალი გაციფრულება.",
    "მომხმარებლისთვის შეკვეთის მაღალი ფასი, ხანგრძლივი და არასაიმედო მოლოდინი."
  ],
  customerSegments: [
    {
      segment: "რეგიონის მოსახლეობა (18-45 წელი)",
      description: "ადამიანები, რომელთაც სურთ კომფორტი, მზა კერძები და პროდუქტები სახლში სწრაფად."
    },
    {
      segment: "ადგილობრივი მცირე ბიზნესები",
      description: "კაფეები, რესტორნები და მაღაზიები, რომლებსაც არ აქვთ საკუთარი მიწოდების რესურსი."
    },
    {
      segment: "შიდა და გარე ტურისტები",
      description: "ადამიანები, რომლებიც მოგზაურობენ რეგიონულ ზონებში და სჭირდებათ ნაცნობი მიწოდების სერვისი."
    }
  ],
  socialImpact: "რეგიონებში 150+ ახალი ავტონომიური სამუშაო ადგილის (კურიერების) შექმნა. ადგილობრივი მცირე მეწარმეების გაყიდვების საშუალოდ 40%-ით ზრდა, რაც აფერხებს რეგიონებიდან მოსახლეობის გადინებას.",
  solutionFeatures: [
    {
      feature: "ულტრა-ლოკალური Moitane App",
      description: "მინიმალისტური აპლიკაცია დაბალი ინტერნეტის პირობებშიც კი შეუფერხებლად მუშაობისთვის."
    },
    {
      feature: "Decentralized Micro-Hubs (Dark Stores)",
      description: "წერტილოვანი მიკრო-საწყობები, სადაც პოპულარული პროდუქტები წინასწარაა განთავსებული და მიწოდება ხდება 15 წუთში."
    },
    {
      feature: "რეგიონზე მორგებული კურიერების ქსელი",
      description: "მოტო და ელექტრო როლერებს მორგებული მარშრუტიზაციის ალგორითმი სოფლებსა და პატარა ქალაქებში."
    }
  ],
  marketTam: "$140 მლნ - კავკასიის მცირე რეგიონების მიწოდების სრული ბაზრის ზომა",
  marketSam: "$22 მლნ - საქართველოს რეგიონებში მიწოდების მიღწევადი წლიური ზომა",
  marketSom: "$4.1 მლნ - პირველი 2 წლის ფოკუსი საპილოტე ქალაქებში (მაგ: თელავი, გორი, ზუგდიდი)",
  marketGrowth: "ამჟამად რეგიონალური ელექტრონული კომერცია ყოველწლიურად 28%-ით იზრდება, რაც ორჯერ ასწრებს თბილისის ზრდას.",
  revenueModel: [
    {
      channel: "კომერციული საკომისიო (B2B)",
      description: "ყოველი შეკვეთიდან 20% - 25% საკომისიო პარტნიორი რესტორნებისგან და მაღაზიებისგან."
    },
    {
      channel: "მიწოდების ფიქსირებული ტარიფი",
      description: "დაბალი ფიქსირებული საკომისიო მომხმარებლისგან (2 - 3 ლარი) მანძილის შესაბამისად."
    }
  ],
  revenueForecast: "მომდევნო 3 წელიწადში საპილოტე ქალაქებში აქტიური ბაზრის 35%-ის ათვისება და 12X შემოსავლის ზრდა, ლოკალური ფრენჩაიზების საფუძველზე.",
  competitors: [
    {
      name: "Glovo / Wolt",
      weakness: "მხოლოდ მსხვილ ქალაქებზე (თბილისი, ბათუმი) არიან კონცენტრირებულები მაღალი საოპერაციო ხარჯების გამო და უგულებელყოფენ პატარა რეგიონებს."
    },
    {
      name: "ლოკალური ტაქსები / ტელეფონის კურიერები",
      weakness: "ძვირი, არასაიმედო, ქაოტური დროით, ციფრული რეტრეკინგისა და ჰიგიენის სტანდარტების გარეშე."
    }
  ],
  competitiveAdvantages: [
    "ავტონომიური მიკრო-ჰაბების მოდელი, რომელიც ამცირებს საოპერაციო ხარჯს 45%-ით.",
    "პირველი შესვლის უპირატესობა (First-Mover Edge) რეგიონულ ბაზარზე.",
    "ექსკლუზიური პარტნიორობა ადგილობრივ რესტორნებთან."
  ],
  milestones: [
    "20,000 წარმატებით შესრულებული მიწოდება საპილოტე ქალაქ თელავში.",
    "350,000 ლარის მთლიანი ბრუნვა (GMV) პირველივე 4 თვეში.",
    "GITA-ს 150,000 ლარიანი გრანტის გამარჯვებული სტარტაპი."
  ],
  investmentAsk: "$150,000 Seed ინვესტიცია (ან 150,000 ₾ გრანტი) 12-თვიანი გეგმის დასაფინანსებლად.",
  investmentAllocation: [
    { category: "R&D და აპლიკაციის ოპტიმიზაცია", percentage: 32 },
    { category: "სარეკლამო კამპანია & პარტნიორების მოზიდვა", percentage: 43 },
    { category: "საოპერაციო ტრანსპორტი & Micro-Hub-ები", percentage: 17 },
    { category: "ადმინისტრაციული და იურიდიული ხარჯები", percentage: 8 }
  ],
  teamMembers: [
    {
      name: "ლევან მჭედლიძე",
      role: "Founder & CEO",
      avatarType: "CEO",
      bio: "ყოფილი Wolt Operations Manager. ლოჯისტიკის და ქალაქების გაშვების 5 წლიანი გამოცდილებით."
    },
    {
      name: "მარიამ ბერიძე",
      role: "Co-Founder & CTO",
      avatarType: "CTO",
      bio: "Full-Stack დეველოპერი 6 წლიანი გამოცდილებით. აპლიკაციების არქიტექტურის ექსპერტი."
    },
    {
      name: "გია ჩიქოვანი",
      role: "Operations & Logistics Head",
      avatarType: "LOGISTICS",
      bio: "ყოფილი DHL რეგიონალური ლოჯისტიკის სპეციალისტი. კურიერების მართვის გურუ."
    }
  ],
  closingCta: "მოიტანე - უსწრაფესი მიწოდება რეგიონებში! დაგვიკავშირდით: contact@moitane.ge"
};

// Metadata mapping for teaching guidelines of each of the 14 slides
export interface SlideTeachingGuide {
  id: number;
  slug: string;
  titleKa: string;
  titleEn: string;
  objectiveKa: string;
  objectiveEn: string;
  proTipsKa: string[];
  proTipsEn: string[];
  visualGuidelinesKa: string;
  visualGuidelinesEn: string;
}

export const slideTeachingCatalog: SlideTeachingGuide[] = [
  {
    id: 1,
    slug: "title",
    titleKa: "1. სტარტაპის დასახელება და სლოგანი",
    titleEn: "1. Startup Name & Tagline",
    objectiveKa: "გააცნოთ სტარტაპის სახელი და შექმნათ პირველი უძლიერესი შთაბეჭდილება. ნათელი გახადოთ პროდუქტის არსი 3 წამში.",
    objectiveEn: "Introduce the startup name and generate an immediate powerful first impression, clarifying the core concept within 3 seconds.",
    proTipsKa: [
      "სლოგანი უნდა იყოს მოკლე და ზუსტი (მაქსიმუმ 5 სიტყვა).",
      "მოერიდეთ გაურკვეველი აბრევიატურების გამოყენებას.",
      "ინვესტორი პირველივე სლაიდიდან უნდა მიხვდეს, რა ინდუსტრიაზეა საუბარი."
    ],
    proTipsEn: [
      "Keep the tagline extremely short and concise (max 5 words).",
      "Avoid confusing acronyms or buzzwords that complicate understanding.",
      "An investor must instantly align with the industry from the first slide."
    ],
    visualGuidelinesKa: "მინიმალისტური, მაღალკონტრასტული დიდი ფონტი, ბრენდის ძირითადი ფერი და უხვი თავისუფალი არე (Negative Space).",
    visualGuidelinesEn: "Minimalist layout with bold display typography, high-contrast brand background accent, and generous negative space."
  },
  {
    id: 2,
    slug: "hook",
    titleKa: "2. გამხსნელი განაცხადი",
    titleEn: "2. Opening Hook / Statement",
    objectiveKa: "ყურადღების მიპყრობა 20-30 წამში. შექმნათ ემოციური ემპათია ან აჩვენოთ შოკისმომგვრელი სტატისტიკური რეალობა.",
    objectiveEn: "Capture audience attention within 20-30 seconds. Build emotional empathy or introduce a shocking market statistic.",
    proTipsKa: [
      "არ დაიწყოთ მშრალად: 'გამარჯობა, მე ვარ...'. დაიწყეთ კითხვით ან რეალური პრობლემის მაგალითით.",
      "ეს სლაიდი ადგენს მთელი პრეზენტაციის 'ტემპს' და განზომილებას.",
      "ტექსტი უნდა იყოს მინიმალური, რათა ხალხმა თქვენ გისმინოთ და არა სლაიდი იკითხოს."
    ],
    proTipsEn: [
      "Do not start with dry greetings like 'Hello, my name is...'. Start with a powerful question or real story.",
      "This slide sets the tempo and mood for the entire pitch.",
      "Text must be lightweight so investors listen to you instead of reading slides."
    ],
    visualGuidelinesKa: "დიდი ციტატის ფორმატი, დიდი შრიფტი, აქცენტირებული ერთი მნიშვნელოვანი ციფრი (მაგ: 70%, 1.2 მლრდ).",
    visualGuidelinesEn: "Large quote display format, high typographic scale, with focal emphasis on a single key metric (e.g., 70%)."
  },
  {
    id: 3,
    slug: "problem",
    titleKa: "3. პრობლემა",
    titleEn: "3. Problem Statement",
    objectiveKa: "მკაფიოდ განსაზღვროთ რეალური ტკივილი (Pain Point). აჩვენოთ, რომ პრობლემა დიდია, მტკივნეული და გადაუჭრელი.",
    objectiveEn: "Detail the specific target pain point clearly. Prove that this problem is severe, widespread, and currently unsolved.",
    proTipsKa: [
      "ნუ ჩამოწერთ 10 პრობლემას. ფოკუსირდით მაქსიმუმ 3 კონკრეტულ, ყველაზე მტკივნეულ წერტილზე.",
      "პრობლემის სლაიდი განსაზღვრავს თქვენი სტარტაპის არსებობის ძირითად მიზეზს (Why).",
      "გამოიყენეთ ემოციური და პრაქტიკული არგუმენტები."
    ],
    proTipsEn: [
      "Never list a laundry list of 10 problems. Focus on exactly 3 severe pain points.",
      "This slide defines the fundamental 'Why' behind your startup.",
      "Combine emotional user perspectives with objective, factual proof."
    ],
    visualGuidelinesKa: "წითელი/ნარინჯისფერი აქცენტები, ხატულები (Icons), ნეგატიური ემოციის გამომხატველი მინიმალისტური ბარათები.",
    visualGuidelinesEn: "Subtle warning/error alert visual theme (red/amber accents), minimal card elements with status icons."
  },
  {
    id: 4,
    slug: "customer",
    titleKa: "4. მომხმარებელი / სამიზნე აუდიტორია",
    titleEn: "4. Target Customer Segment",
    objectiveKa: "აჩვენოთ ზუსტად ვინ არიან ის ადამიანები ან კომპანიები, ვისაც ეს პრობლემა ყველაზე მეტად აწუხებს.",
    objectiveEn: "Describe the specific demographic, professional, or psychological user groups suffering most from this problem.",
    proTipsKa: [
      "მოერიდეთ ფრაზას 'ჩვენი კლიენტი ყველასია'. ეს არასწორია.",
      "მიუთითეთ კონკრეტული სეგმენტები (მაგ: სტუდენტები, რეგიონული კაფეები).",
      "აჩვენეთ, რომ კარგად იცნობთ თქვენს მომხმარებელს."
    ],
    proTipsEn: [
      "Avoid claiming 'Our customer is everyone'. It is an instant red flag for investors.",
      "Define distinct micro-cohorts (e.g., local grocers, active suburban youth).",
      "Demonstrate empathy and firsthand user interviews (Customer Discovery)."
    ],
    visualGuidelinesKa: "სეგმენტების ბარათები (Grid), ილუსტრაციები ან პერსონაჟის მინიმალისტური ხაზოვანი ნახაზები.",
    visualGuidelinesEn: "Clean grid layout of segment cards, clear user avatar types, and lightweight bullet points."
  },
  {
    id: 5,
    slug: "social",
    titleKa: "5. სოციალური მისია და გავლენა",
    titleEn: "5. Social Mission & Impact",
    objectiveKa: "აღწეროთ რა დადებით საზოგადოებრივ, ეკოლოგიურ თუ სოციალურ ცვლილებას მოიტანს თქვენი ბიზნესი.",
    objectiveEn: "Articulate the positive societal, environmental, or community benefits driven by your venture's growth.",
    proTipsKa: [
      "სოციალური მეწარმეობა დღეს ტრენდულია. აჩვენეთ რომ ბიზნესს კარგი გავლენა აქვს საზოგადოებაზე.",
      "მიუთითეთ კონკრეტული სარგებელი (მაგ: ახალი სამუშაო ადგილები, ნარჩენების შემცირება).",
      "გავლენა უნდა იყოს გაზომვადი."
    ],
    proTipsEn: [
      "Impact entrepreneurship is highly valued. Showcase how financial gain aligns with ecological or community welfare.",
      "Highlight concrete deliverables (e.g., local job creation, reduced carbon footprint).",
      "Keep your impact goals measurable and realistic."
    ],
    visualGuidelinesKa: "მწვანე ან თბილი ფერები, გავლენის სქემა (Impact flow) - 'მიზეზი და შედეგი'.",
    visualGuidelinesEn: "Eco-friendly green or warm tones, organic badge tags, cause-and-effect relationship flow chart."
  },
  {
    id: 6,
    slug: "solution",
    titleKa: "6. იდეა და გადაჭრის გზა",
    titleEn: "6. Solution / Innovation",
    objectiveKa: "მოახდინოთ თქვენი პროდუქტის ან სერვისის პრეზენტაცია. აჩვენოთ, რომ ის არის მარტივი, ჭკვიანი და უნიკალური.",
    objectiveEn: "Present your product or service clearly. Prove that your approach is simple, highly intuitive, and technologically sound.",
    proTipsKa: [
      "არ ისაუბროთ ბევრ ტექნიკურ ტერმინოლოგიაზე. აჩვენეთ როგორ იყენებს ადამიანი თქვენს აპლიკაციას.",
      "სასურველია რეალური პროტოტიპის, დიზაინის ან ვიდეოს ჩვენება.",
      "აკავშირებდით გადაწყვეტას პირდაპირ პრობლემის სლაიდზე აღწერილ წერტილებთან."
    ],
    proTipsEn: [
      "Keep technical jargon minimal. Focus on customer interaction and direct utility.",
      "Show a dynamic mockup, UI dashboard, or high-fidelity prototype screenshot.",
      "Link this solution seamlessly back to the specific pain points identified earlier."
    ],
    visualGuidelinesKa: "ტელეფონის/ეკრანის მოდელი (Mockup) აპლიკაციის დიზაინით ან ინტერაქტიული ინტერფეისით.",
    visualGuidelinesEn: "Realistic mobile/desktop app skeleton frame with elegant features callout lines."
  },
  {
    id: 7,
    slug: "market",
    titleKa: "7. ბაზარი (TAM, SAM, SOM)",
    titleEn: "7. Market Sizing (TAM, SAM, SOM)",
    objectiveKa: "დაარწმუნოთ ინვესტორები, რომ თქვენი სამიზნე ბაზარი არის უზარმაზარი და ზრდადი, რაც მათ მაღალ მოგებას მოუტანს.",
    objectiveEn: "Establish the sheer financial magnitude of the market opportunity and potential return on investment.",
    proTipsKa: [
      "გამოიყენეთ TAM (Total Market), SAM (Addressable), SOM (Obtainable). ჟიურიმ უნდა ნახოს რომ ადეკვატურები ხართ.",
      "მიუთითეთ წყარო (მაგ: Statista, Geostat).",
      " SOM არის თქვენი პირველი წლის რეალური შემოსავლის სამიზნე."
    ],
    proTipsEn: [
      "Standardize on the TAM-SAM-SOM model. Investors love seeing rigorous, down-to-earth estimates.",
      "Always quote credible sources (e.g., Geostat, Statista, Gartner).",
      "SOM represents your near-term capturing objective for year 1-2."
    ],
    visualGuidelinesKa: "კონცენტრული წრეების დიაგრამა (TAM -> SAM -> SOM) ან პროგრესული სვეტოვანი დიაგრამა.",
    visualGuidelinesEn: "Concentric Venn-like circles or nested blocks displaying progressive capture scales."
  },
  {
    id: 8,
    slug: "business",
    titleKa: "8. ბიზნეს მოდელი",
    titleEn: "8. Business Model",
    objectiveKa: "აჩვენოთ ზუსტი გზა, თუ როგორ იღებთ ფულს მომხმარებლისგან. მონეტიზაციის სტრატეგია.",
    objectiveEn: "Demonstrate exactly how your company drives sustainable revenue. Outline the pricing, transaction channels and margins.",
    proTipsKa: [
      "ნუ მიუთითებთ მონეტიზაციის 6 განსხვავებულ გზას. აირჩიეთ 1-2 ძირითადი (მაგ: საკომისიო და გამოწერა).",
      "აჩვენეთ საშუალო შეკვეთის ფასი (Average order value) ან მომხმარებლის ღირებულება (LTV).",
      "გახადეთ მარტივი აღსაქმელი."
    ],
    proTipsEn: [
      "Do not muddy the waters with 6 streams. Pick 1-2 robust models (e.g., 20% commission + monthly SaaS).",
      "If known, showcase metrics like Average Order Value (AOV) or Customer Lifetime Value (LTV).",
      "Keep pricing and cash flow flows incredibly straightforward."
    ],
    visualGuidelinesKa: "მონეტიზაციის ხატულები, მარტივი სქემა პროცესის ჩვენებით (ხელშეკრულება -> შეკვეთა -> ტრანზაქცია -> მოგება).",
    visualGuidelinesEn: "Icons representing pricing models, paired with financial workflow arrows showing money transfer."
  },
  {
    id: 9,
    slug: "competitors",
    titleKa: "9. კონკურენტები",
    titleEn: "9. Competitive Landscape",
    objectiveKa: "დაამტკიცოთ, რომ იცნობთ ბაზარს და ხედავთ სხვების სუსტ წერტილებს.",
    objectiveEn: "Map out existing direct and indirect competitors, highlighting their crucial operational or technological weak points.",
    proTipsKa: [
      "არასოდეს თქვათ 'ჩვენ კონკურენტები არ გვყავს'. ეს ნიშნავს რომ ან უხარისხო კვლევა ჩაატარეთ, ან ბაზარი არ არსებობს.",
      "არაპირდაპირი კონკურენტი (მაგ: ჩვეულებრივი ტაქსი) ასევე კონკურენტია.",
      "იყავით ობიექტური."
    ],
    proTipsEn: [
      "Never claim 'No competitors exist'. It implies a lack of research or a non-existent market.",
      "Indirect workarounds (such as cash taxi couriers) are very valid competitors.",
      "Be entirely objective about rival strengths and avoid mudslinging."
    ],
    visualGuidelinesKa: "2D კოორდინატთა სისტემა (Competitor Landscape Grid), სადაც თქვენი სტარტაპი მარჯვენა ზედა კუთხეშია (საუკეთესო პოზიციაზე).",
    visualGuidelinesEn: "2-Axis quadrant mapping (e.g. Price vs Delivery Speed) with your startup situated in the optimal top-right corner."
  },
  {
    id: 10,
    slug: "advantage",
    titleKa: "10. კონკურენტული უპირატესობა",
    titleEn: "10. Competitive Advantages / Matrix",
    objectiveKa: "აჩვენოთ თქვენი უნიკალური უპირატესობა (Unfair Edge) შედარებით ცხრილში.",
    objectiveEn: "Demonstrate your unique competitive advantages ('Unfair/Moat edge') with comparative metric tick boxes.",
    proTipsKa: [
      "გამოიყენეთ მატრიცა/ცხრილი სადაც თქვენს სტარტაპს ყველა უპირატესობა აქვს მონიშნული, სხვებს კი ნაწილობრივ.",
      "ეს ვიზუალურად ყველაზე მარტივად აღსაქმელი მეთოდია შეჯიბრზე შესაფასებლად.",
      "უპირატესობა უნდა იყოს რეალური და დაცვადი (Defensible Moat)."
    ],
    proTipsEn: [
      "Utilize a grid checkmark matrix where your startup possesses all features while competitors lack them.",
      "This is structurally the most persuasive visual layout in startup contests.",
      "Make sure advantages are defensible and difficult to clone or copy."
    ],
    visualGuidelinesKa: "ცხრილი (Table/Grid) მწვანე ჩეკმარკებით (Checkmarks) და წითელი გადახაზული ნიშნებით კონკურენტებისთვის.",
    visualGuidelinesEn: "Grid checkmarks comparison matrix featuring green highlight ticks vs red crosses for rivals."
  },
  {
    id: 11,
    slug: "progress",
    titleKa: "11. პროგრესი და ტრექშენი (Traction)",
    titleEn: "11. Progress & Traction",
    objectiveKa: "აჩვენოთ ჟიურის, რომ თქვენ უკვე გადახვედით იდეიდან საქმეზე და გაქვთ პირველი პრაქტიკული შედეგები.",
    objectiveEn: "Prove execution speed. Show that you have moved past theory and entered the market with real validation milestones.",
    proTipsKa: [
      "თუ გაქვთ, აჩვენეთ რეალური გაყიდვების ზრდის გრაფიკი.",
      "თუ გაყიდვები არ გაქვთ, პროგრესია: ხელი მოწერილი მემორანდუმები, MVP-ის ტესტირება, მოზიდული მომხმარებლები.",
      "აქტივობა ყოველთვის ილაპარაკებს იდეაზე ხმამაღლა."
    ],
    proTipsEn: [
      "Show a dynamic growth chart representing revenue, platform users, or volume transactions.",
      "If pre-revenue, list milestones like signed LOIs, waitlist sizes, or successful pilot tests.",
      "Action and rapid execution speak much louder than slide concepts."
    ],
    visualGuidelinesKa: "პროგრესული დინამიკის ხაზოვანი ჩარტი, ქრონოლოგიური თაიმლაინი (Timeline) გასული თვეების შედეგებით.",
    visualGuidelinesEn: "Stunning timeline chain representing milestone dates, or a dynamic upward line chart."
  },
  {
    id: 12,
    slug: "investment",
    titleKa: "12. ინვესტიცია და თანხის განაწილება",
    titleEn: "12. Investment Ask & Allocation",
    objectiveKa: "აუხსნათ ჟიურის, რა რესურსი გჭირდებათ და როგორ აპირებთ მის გონივრულად დახარჯვას.",
    objectiveEn: "Clarify the precise funding requirements and detail the spending priorities for the upcoming runway months.",
    proTipsKa: [
      "ყოველთვის მიუთითეთ, რა რაოდენობის თვეების ყოფნაში გვეხმარება ეს თანხა (მაგ: 12-18 თვე).",
      "თანხის მიღების შემდეგ, რა ძირითად შედეგს დადებთ? (მაგ: 10,000 ტრანზაქციას).",
      "თანხის პროცენტული განაწილება უნდა იყოს ლოგიკური."
    ],
    proTipsEn: [
      "Always tie your ask to a clear runway period (e.g., 'provides 18 months of runway to hit Series A').",
      "Mention which target milestones you will unlock using these funds.",
      "Ensure your allocation percentages reflect lean startup principles."
    ],
    visualGuidelinesKa: "მრგვალი პი-ჩარტი (Pie Chart) ან სეგმენტირებული ბარი ფერადი განაწილებით.",
    visualGuidelinesEn: "Circular Pie chart or segmented bar component with distinct percentage layouts."
  },
  {
    id: 13,
    slug: "team",
    titleKa: "13. გუნდი",
    titleEn: "13. Foundational Team",
    objectiveKa: "დაარწმუნოთ პარტნიორები, რომ ეს გუნდი არის იდეალური სინერგია ამ იდეის შესასრულებლად.",
    objectiveEn: "Convince the judge panel that this group possesses the required domain chemistry and execution capability to win.",
    proTipsKa: [
      "აჩვენეთ ძირითადი წევრები (ბალანსი: ბიზნესი, ტექნიკური, მარკეტინგი).",
      "მიუთითეთ წინა მიღწევები და პოზიციები (მაგ: ex-Wolt, ex-Google).",
      "ინვესტორი კლიენტზე ადრე გენდობათ თქვენ."
    ],
    proTipsEn: [
      "Introduce core co-founders displaying the golden balance: Hustler (Business), Hacker (Tech), Hipster (Design).",
      "Highlight previous professional brand logos or achievements (ex-Wolt, exit track record, etc.).",
      "Early-stage investors invest in people and resilience, not just pure ideas."
    ],
    visualGuidelinesKa: "3 წევრზე გადანაწილებული სუფთა ბარათები, მომღიმარი პროფესიონალური ფოტოები, მოკლე ბუნდოვანი ბიოგრაფიით და ლოგოებით.",
    visualGuidelinesEn: "Horizontal layout of clean profile cards with professional avatars, roles tags, and background bullet bios."
  },
  {
    id: 14,
    slug: "closing",
    titleKa: "14. მადლობა ყურადღებისთვის / საკონტაქტო",
    titleEn: "14. Thank You / Call to Action",
    objectiveKa: "პოზიტიური, დასამახსოვრებელი დასასრული, რომელიც დატოვებს მკაფიო საკონტაქტო ინფორმაციას კითხვა-პასუხის სესიისთვის.",
    objectiveEn: "Provide a strong, inspiring wrap-up containing direct contact gateways and a visual anchor for the Q&A session.",
    proTipsKa: [
      "მოერიდეთ უბრალოდ 'Questions?' წერას. დატოვეთ თქვენი მთავარი სლოგანი სლაიდზე.",
      "განათავსეთ QR კოდი, რომლითაც ჟიური აპლიკაციის ტესტზე გადავა.",
      "მადლობა გადაიხადეთ ენერგიულად!"
    ],
    proTipsEn: [
      "Avoid lazy 'Questions?' templates. Keep the grand startup tagline displayed as an anchor in the center.",
      "Add a clean QR code redirecting to your prototype, demo app, or waitlist lander.",
      "Thank the judges with high energy and confidence!"
    ],
    visualGuidelinesKa: "ცენტრში განთავსებული დიდი ბრენდის ლოგო, QR კოდი, ელ-ფოსტის და ტელეფონის ხატულები, სუფთა სლაიდი.",
    visualGuidelinesEn: "Clean, spacious centered exit logo with interactive QR mockup and elegant contact items lists."
  }
];
