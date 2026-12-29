// Single source of truth for the Growth Shop: prices, copy, scope and questionnaires.
// Safe to import anywhere (no secrets). Checkout reads prices from here, never from the browser.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.braganda.co.uk").replace(/\/$/, "");
export const CONTACT_EMAIL = "hello@braganda.co.uk";
export const TERMS_VERSION = "2027-01"; // bump when the terms change; stored with every order

export type Field = {
  id: string;
  label: string;
  help?: string;
  type: "text" | "url" | "textarea" | "select";
  options?: string[];
  required?: boolean;
};

export type Service = {
  slug: string;
  name: string;
  kind: "service" | "bundle";
  /** Which part of the shop the service appears in. Bundles have their own section. */
  group?: "found" | "noticed" | "customers";
  /** Total price in pounds. */
  price: number;
  /** Amount charged at checkout in pounds. Less than `price` means the rest is invoiced on completion. */
  payNow: number;
  /** Bundles only: the combined price of the services inside. */
  standardPrice?: number;
  contains?: string[];
  headline: string;
  problem: string;
  outcome: string;
  intro: string;
  highlights: string[];
  includes: { title: string; body: string }[];
  excludes: string[];
  goodFit: string[];
  delivery: string;
  deliveryNote: string;
  faqs: { q: string; a: string }[];
  next: string[];
  seo: { title: string; description: string };
  serviceType: string;
  questions: Field[];
};

export const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

const businessQuestions: Field[] = [
  { id: "business", label: "Business name", type: "text", required: true },
  { id: "what_you_do", label: "What do you sell, and who buys it?", type: "textarea", required: true, help: "Two or three sentences is plenty." },
  { id: "area", label: "Where are your customers?", type: "text", required: true, help: "For example: Bristol and Bath, or UK-wide." },
];

const pageQuestions: Field[] = [
  { id: "offer", label: "What is the one offer this page should sell?", type: "textarea", required: true },
  { id: "action", label: "What should visitors do?", type: "select", required: true, options: ["Send an enquiry", "Request a quote", "Book a call or appointment", "Phone us", "Something else"] },
  { id: "proof", label: "What proof can we use?", type: "textarea", help: "Reviews, accreditations, years trading, guarantees. We only publish what you can back up." },
  { id: "leads_to", label: "Which email address should enquiries go to?", type: "text", required: true },
  { id: "brand", label: "Link to your logo, photos and brand colours", type: "text", help: "A Google Drive, Dropbox or WeTransfer link. You can also email files to hello@braganda.co.uk." },
  { id: "hosting", label: "Where should the page live?", type: "select", required: true, options: ["On my existing website", "On a new domain", "Not sure, please advise"] },
];

const searchQuestions: Field[] = [
  { id: "site", label: "Your website address", type: "url", required: true },
  { id: "priority_page", label: "Which service page matters most?", type: "url", required: true, help: "Paste the link. This is the page we will optimise." },
  { id: "customer_questions", label: "What do customers ask before they buy?", type: "textarea", required: true, help: "The questions you hear on calls and in emails." },
  { id: "competitors", label: "Up to three competitors", type: "textarea", required: true, help: "Names or website addresses, one per line." },
  { id: "platform", label: "What is your website built with?", type: "select", required: true, options: ["WordPress", "Webflow", "Wix", "Squarespace", "Shopify", "Custom build", "Not sure"] },
  { id: "access", label: "How should we make the changes?", type: "select", required: true, options: ["I will invite you as a user", "My developer will add them", "Not sure, please advise"], help: "Please don't send passwords. We will tell you how to invite us." },
];

const adQuestions: Field[] = [
  { id: "offer", label: "Which service or offer should we advertise?", type: "textarea", required: true },
  { id: "destination", label: "Which page should the ads lead to?", type: "text", help: "Paste the link, or leave blank if you need advice." },
  { id: "budget", label: "What is your monthly ad budget?", type: "text", required: true, help: "You pay this directly to the ad platform. It isn't part of our fee." },
  { id: "account", label: "Do you already have an ad account?", type: "select", required: true, options: ["Yes", "No, please help me set one up", "Not sure"], help: "Please don't send passwords. We will tell you how to invite us." },
];

const anythingElse: Field = { id: "notes", label: "Anything else we should know?", type: "textarea" };

export const services: Service[] = [
  {
    slug: "landing-page",
    name: "Conversion Landing Page",
    kind: "service",
    group: "customers",
    price: 250,
    payNow: 250,
    headline: "One page, built to turn visitors into enquiries.",
    problem: "People visit your website, look around and leave without getting in touch.",
    outcome: "A focused page with one offer, one clear next step and a form that sends enquiries to you.",
    intro: "Send ads, emails and social traffic to a page with a single job. We write it, design it and set up the enquiry form.",
    highlights: ["Copywriting included", "Responsive design", "Enquiry form", "Basic on-page SEO", "One revision"],
    includes: [
      { title: "Copywriting", body: "We write the page from your questionnaire answers, leading with what your customer needs to know." },
      { title: "Responsive design", body: "A Braganda template tailored with your logo, colours and images." },
      { title: "Clear calls to action", body: "One main action, repeated where people are ready to take it." },
      { title: "Enquiry form", body: "A short form that sends each enquiry to the email address you choose." },
      { title: "Mobile optimisation", body: "Laid out and checked for phones, where much of your traffic is likely to be." },
      { title: "Basic on-page SEO", body: "Page title, description, headings and image text." },
      { title: "One revision", body: "Send one list of changes and we make them before handover." },
    ],
    excludes: ["Hosting and domain costs", "CRM, booking or payment integrations", "Photography and paid stock images", "Running ads to the page"],
    goodFit: ["You are running, or about to run, ads or outreach", "You have one service you want to sell more of", "You want a page live without a full website project"],
    delivery: "5 working days",
    deliveryNote: "from when we have your completed questionnaire and brand files",
    faqs: [
      { q: "Can the page go on my existing website?", a: "Usually, yes. Tell us your platform in the questionnaire. If it can't host the page as designed, we will suggest the simplest alternative before we start." },
      { q: "Is it a custom design?", a: "It is built on a Braganda template and tailored to your brand, offer and copy. That is how we keep the price at £250. If you need a bespoke design, contact us for a quote." },
      { q: "What does one revision mean?", a: "You review the finished page and send us one list of changes. Further rounds, or a change of offer after we have written the page, are quoted separately." },
      { q: "Will the page guarantee me leads?", a: "No. Results depend on your offer, your traffic and your market. The page gives the visitors you send to it a clear reason and an easy way to get in touch." },
    ],
    next: ["get-found-bundle", "business-website"],
    seo: { title: "Landing Page Design for £250 | Braganda Growth Shop", description: "A conversion-focused landing page for £250: copywriting, responsive design, enquiry form and basic SEO. Fixed price, order online, no discovery call." },
    serviceType: "Landing page design",
    questions: [...businessQuestions, ...pageQuestions, anythingElse],
  },
  {
    slug: "ai-search-optimisation",
    name: "AI Search Visibility Sprint",
    kind: "service",
    group: "found",
    price: 250,
    payNow: 250,
    headline: "Help Google and AI assistants understand what you do.",
    problem: "Customers now ask ChatGPT and Google's AI for recommendations, and your business may not come up.",
    outcome: "A clear picture of where you appear today, and one priority page rewritten to answer what buyers ask.",
    intro: "We check how you show up in Google, ChatGPT, Claude, Gemini, Perplexity and Copilot, then optimise your most important service page.",
    highlights: ["AI search visibility audit", "Three-competitor comparison", "One page optimised", "FAQs and structured data", "Written report"],
    includes: [
      { title: "AI search visibility audit", body: "We test ten buying questions for your service across six platforms and record where you appear." },
      { title: "Competitor comparison", body: "The same questions checked for up to three competitors you name." },
      { title: "Search intent research", body: "The conversational questions and phrases your customers use when they are choosing." },
      { title: "One priority page optimised", body: "On-page SEO plus answer-focused writing (AEO and GEO) on the service page that matters most." },
      { title: "FAQ content", body: "Direct answers to real customer questions, written for the page." },
      { title: "Structured data", body: "Relevant schema that tells search engines what the page is about." },
      { title: "Crawler access checks", body: "We check whether search engines and AI crawlers can reach and read your site." },
      { title: "Optimisation report", body: "What we found, what we changed and what to do next, in plain English." },
    ],
    excludes: ["Guaranteed rankings, AI citations or recommendations", "Optimising more than one page", "Link building and digital PR", "Rebuilding or migrating your website"],
    goodFit: ["You have a website and at least one service page", "You want to know how AI assistants describe your market", "You would rather test one page than sign a monthly retainer"],
    delivery: "7 working days",
    deliveryNote: "from when we have your completed questionnaire and any website access we need",
    faqs: [
      { q: "Will this get my business recommended by ChatGPT?", a: "We can't promise that, and nobody honestly can. AI platforms choose their own sources and their answers vary. We improve the things you control: clear content, structure and technical access." },
      { q: "What are AEO and GEO?", a: "Answer Engine Optimisation (AEO) means writing content that answers a question directly. Generative Engine Optimisation (GEO) means making content easier for AI assistants to understand and use. Both build on good SEO." },
      { q: "Do you need access to my website?", a: "To make the changes for you, yes. You invite us as a user and can remove us afterwards. If you prefer, we supply the finished copy and code for your developer to add." },
      { q: "How soon will I see a difference?", a: "Search engines and AI platforms update on their own schedules, so it can take weeks or longer. Your report records today's position so you can compare later." },
    ],
    next: ["get-found-bundle", "business-website"],
    seo: { title: "AI Search Optimisation (AEO & GEO) for £250 | Braganda", description: "See how your business appears in Google, ChatGPT, Claude, Gemini, Perplexity and Copilot, and get one key page optimised. £250 fixed price, no retainer." },
    serviceType: "AI search optimisation",
    questions: [...businessQuestions, ...searchQuestions, anythingElse],
  },
  {
    slug: "business-website",
    name: "Business Website Launch",
    kind: "service",
    group: "customers",
    price: 1000,
    payNow: 500,
    headline: "A professional website, without the long project.",
    problem: "Your website is missing, out of date or not something you want to send customers to.",
    outcome: "A 3–5 page website that explains what you do and makes it easy to enquire.",
    intro: "Everything a small business needs to look credible and take enquiries online. Pay £500 to start and £500 when it is complete.",
    highlights: ["3–5 responsive pages", "Contact and enquiry forms", "Basic SEO", "Analytics set up", "£500 now, £500 on completion"],
    includes: [
      { title: "3–5 pages", body: "Typically home, services, about and contact. Built on a Braganda template and tailored to your brand." },
      { title: "Responsive design", body: "Laid out and checked for phones, tablets and desktops." },
      { title: "Contact and enquiry forms", body: "Enquiries go straight to the email address you choose." },
      { title: "Clear customer journeys", body: "Each page leads to an obvious next step." },
      { title: "Basic SEO", body: "Titles, descriptions, headings and a sitemap for search engines." },
      { title: "Analytics", body: "Google Analytics connected, so you can see visits and enquiries." },
    ],
    excludes: ["Hosting and domain costs", "Online shops, memberships and booking systems", "CRM and automation", "Photography and logo design"],
    goodFit: ["You are launching or replacing an old site", "You need up to five pages", "You are happy with a template-based design"],
    delivery: "15 working days",
    deliveryNote: "from when we have your completed questionnaire, content and brand files",
    faqs: [
      { q: "How do the payments work?", a: "You pay £500 online today to start. We send an invoice for the remaining £500 when the website is complete and ready to launch." },
      { q: "How is this different from your £2,000 website?", a: "This is a template-based site with a set scope. Our Starter Site is a project with custom design work and a discovery call. Choose this one if you want a simpler site and a fixed process." },
      { q: "Who owns the website?", a: "You do, once the final payment has been made. Hosting and your domain should be in your own name, and we help you set them up." },
      { q: "Can I add more later?", a: "Yes. Extra pages, a CRM connection or automated follow-up can be quoted at any point." },
    ],
    next: ["ai-search-optimisation"],
    seo: { title: "Small Business Website for £1,000 | Braganda Growth Shop", description: "A 3–5 page business website for £1,000: responsive design, enquiry forms, basic SEO and analytics. Pay £500 to start and £500 on completion." },
    serviceType: "Website design",
    questions: [
      ...businessQuestions,
      { id: "current_site", label: "Current website, if you have one", type: "url" },
      { id: "pages", label: "Which pages do you need?", type: "textarea", required: true, help: "Up to five. For example: home, services, about, contact." },
      { id: "services_list", label: "List your main services", type: "textarea", required: true },
      { id: "action", label: "What should visitors do?", type: "select", required: true, options: ["Send an enquiry", "Request a quote", "Book a call or appointment", "Phone us", "Something else"] },
      { id: "likes", label: "Two or three websites you like, and why", type: "textarea" },
      { id: "leads_to", label: "Which email address should enquiries go to?", type: "text", required: true },
      { id: "brand", label: "Link to your logo, photos and brand colours", type: "text", help: "A Google Drive, Dropbox or WeTransfer link. You can also email files to hello@braganda.co.uk." },
      { id: "domain", label: "Do you own a domain name?", type: "text", help: "If so, which one and who is it registered with? Please don't send passwords." },
      anythingElse,
    ],
  },
  {
    slug: "local-search",
    name: "Local Search Optimisation",
    kind: "service",
    group: "found",
    price: 250,
    payNow: 250,
    headline: "Show up when people nearby are looking.",
    problem: "People search Google Maps for what you do, and find other local businesses first.",
    outcome: "A complete, accurate Google Business Profile and a local page that supports it.",
    intro: "We improve your Google Business Profile, tidy your key listings and optimise one page of your website for your area.",
    highlights: ["Google Business Profile optimised", "One local page optimised", "Listings check", "Review request kit"],
    includes: [
      { title: "Google Business Profile", body: "Categories, services, description, opening hours, service area and photos, reviewed and improved." },
      { title: "Local search research", body: "The services and place names your customers combine when they search." },
      { title: "One local page optimised", body: "Title, headings, copy and structured data on the page that matters most for your area." },
      { title: "Listings check", body: "Your name, address and phone number checked across ten online listings, with a list of what to correct." },
      { title: "Review request kit", body: "Your direct review link and a short message you can send to real customers." },
      { title: "Summary report", body: "What we changed, where you stand today and what to do next." },
    ],
    excludes: ["Guaranteed Google Maps positions", "More than one business location", "Writing or buying reviews", "Recovering a suspended profile"],
    goodFit: ["You serve customers in a town, city or region", "You have a Google Business Profile, or qualify for one", "Most of your work comes from nearby"],
    delivery: "7 working days",
    deliveryNote: "from when we have your completed questionnaire and access to your profile and website",
    faqs: [
      { q: "Can you get me to the top of Google Maps?", a: "We can't guarantee a position. Google weighs how relevant you are, how close you are to the searcher and how well known you are. We improve the parts you control." },
      { q: "I don't have a Google Business Profile. Can I still order?", a: "Yes, if you meet customers in person at your premises or theirs. We help you set it up, but Google has to verify you, and that can add time we don't control." },
      { q: "How is this different from the AI Search Visibility Sprint?", a: "This one focuses on Google Maps and local results. The sprint looks at how you appear in AI assistants and Google for your most important service page." },
    ],
    next: ["ai-search-optimisation", "google-ads"],
    seo: { title: "Local SEO & Google Maps Optimisation for £250 | Braganda", description: "Google Business Profile optimisation, one local page, a listings check and a review request kit. £250 fixed price for one location, no retainer." },
    serviceType: "Local search engine optimisation",
    questions: [
      ...businessQuestions,
      { id: "address", label: "Business address, or the areas you travel to", type: "textarea", required: true, help: "Tell us if the address shouldn't be shown publicly." },
      { id: "profile", label: "Link to your Google Business Profile", type: "text", help: "Leave blank if you don't have one yet." },
      { id: "local_page", label: "Which page of your website should we optimise?", type: "url", required: true },
      { id: "main_services", label: "List your main services, most important first", type: "textarea", required: true },
      anythingElse,
    ],
  },
  {
    slug: "google-ads",
    name: "Google Ads Launch",
    kind: "service",
    group: "noticed",
    price: 250,
    payNow: 250,
    headline: "Get in front of people already searching for you.",
    problem: "People are searching for your service right now, and your business isn't on the page.",
    outcome: "A Google Search campaign, set up in your own account with conversion tracking, ready to run.",
    intro: "We build one focused Search campaign, from keywords to ad copy. The £250 covers our setup work. You pay Google for your ads.",
    highlights: ["One Search campaign", "Keywords and ad copy", "Conversion tracking", "Setup fee only, ad budget separate"],
    includes: [
      { title: "One Search campaign", body: "Built around one service, with up to three ad groups." },
      { title: "Keyword research", body: "Searches that suggest someone is ready to buy, plus a list of searches to block." },
      { title: "Ad copy", body: "One responsive search ad for each ad group, with relevant links and call details." },
      { title: "Targeting and budget", body: "Your locations, hours and daily budget set to the amount you choose." },
      { title: "Conversion tracking", body: "One action tracked, such as an enquiry form or a phone call." },
      { title: "Handover notes", body: "What is running, what to watch and how to pause it." },
    ],
    excludes: ["Your advertising budget, paid directly to Google", "Ongoing campaign management, quoted separately", "Display, Shopping and YouTube campaigns", "Building a landing page"],
    goodFit: ["People already search for what you sell", "You have a page to send visitors to", "You have a monthly budget set aside for ads"],
    delivery: "5 working days",
    deliveryNote: "from when we have your completed questionnaire and account access. Google's own ad review can add time",
    faqs: [
      { q: "Does the £250 include the ad spend?", a: "No. It is our setup fee. You choose a budget and pay Google directly from your own account, so you stay in control of it." },
      { q: "Who looks after the campaign afterwards?", a: "You can run it yourself from our handover notes, or ask us to quote for ongoing management. There is no obligation." },
      { q: "Can you advertise any business?", a: "No. Google restricts some sectors, and UK rules ban advertising prescription-only medicines such as Botox to the public. If you work in health, finance or another regulated field, please contact us before you order." },
      { q: "How many leads will I get?", a: "We can't promise a number. It depends on your budget, your market, competitors' bids and the page people land on." },
    ],
    next: ["landing-page", "lead-follow-up"],
    seo: { title: "Google Ads Setup for £250 | Braganda Growth Shop", description: "One Google Search campaign built in your own account: keywords, ad copy, targeting and conversion tracking. £250 setup fee. Ad budget paid separately." },
    serviceType: "Google Ads campaign setup",
    questions: [
      ...businessQuestions,
      ...adQuestions,
      { id: "keywords", label: "What would a customer type into Google to find you?", type: "textarea", required: true },
      { id: "avoid", label: "What work don't you want?", type: "textarea", help: "Services, areas or types of customer to avoid." },
      anythingElse,
    ],
  },
  {
    slug: "facebook-instagram-ads",
    name: "Facebook & Instagram Ads Launch",
    kind: "service",
    group: "noticed",
    price: 250,
    payNow: 250,
    headline: "Put your offer in front of the right local audience.",
    problem: "The people you want to reach are scrolling every day, but they don't know you exist.",
    outcome: "A targeted Facebook and Instagram campaign, set up in your own account and ready to run.",
    intro: "We plan the audience, write and design the ads, and set up the campaign. The £250 covers our setup work. You pay Meta for your ads.",
    highlights: ["One campaign, two audiences", "Three ad variations", "Enquiry tracking", "Setup fee only, ad budget separate"],
    includes: [
      { title: "One campaign", body: "Built around one offer and one goal, such as enquiries or website visits." },
      { title: "Two audiences", body: "Chosen by location, interests or people who already know your business." },
      { title: "Three ad variations", body: "Copy and still-image designs made from your photos and logo, sized for Facebook and Instagram." },
      { title: "Enquiry tracking", body: "An instant form, or tracking for one action on your website." },
      { title: "Budget setup", body: "Your daily or total budget set to the amount you choose." },
      { title: "Handover notes", body: "What is running, what to watch and how to pause it." },
    ],
    excludes: ["Your advertising budget, paid directly to Meta", "Ongoing campaign management, quoted separately", "Video production and photography", "Managing your page, comments or messages"],
    goodFit: ["You have an offer people will stop for", "You have good photos of your work, product or team", "You have a monthly budget set aside for ads"],
    delivery: "5 working days",
    deliveryNote: "from when we have your completed questionnaire, images and account access. Meta's own ad review can add time",
    faqs: [
      { q: "Does the £250 include the ad spend?", a: "No. It is our setup fee. You choose a budget and pay Meta directly from your own account, so you stay in control of it." },
      { q: "Should I choose this or Google Ads?", a: "Google Ads reaches people already searching for your service. Facebook and Instagram reach people who weren't looking yet, so they suit visual work, local offers and building awareness." },
      { q: "Can you advertise any business?", a: "No. Meta restricts some sectors, and UK rules ban advertising prescription-only medicines such as Botox to the public. If you work in health, finance or another regulated field, please contact us before you order." },
      { q: "Do I need a website?", a: "Not always. We can use an instant form that people complete inside Facebook or Instagram. You will need a Facebook page and a link to your privacy policy." },
    ],
    next: ["landing-page", "lead-follow-up"],
    seo: { title: "Facebook & Instagram Ads Setup for £250 | Braganda", description: "One Facebook and Instagram campaign: audiences, three ad designs, copy and enquiry tracking. £250 setup fee. Ad budget paid separately to Meta." },
    serviceType: "Facebook and Instagram advertising setup",
    questions: [
      ...businessQuestions,
      ...adQuestions,
      { id: "page", label: "Links to your Facebook page and Instagram account", type: "textarea", required: true },
      { id: "images", label: "Link to your logo and photos", type: "text", required: true, help: "A Google Drive, Dropbox or WeTransfer link. Please only send images you have permission to use in ads." },
      anythingElse,
    ],
  },
  {
    slug: "lead-follow-up",
    name: "Automated Lead Follow-Up",
    kind: "service",
    group: "customers",
    price: 250,
    payNow: 250,
    headline: "Reply to every enquiry, even when you're busy.",
    problem: "Enquiries arrive while you are working, and by the time you reply they have gone elsewhere.",
    outcome: "Each new enquiry gets a quick reply and polite follow-ups, and you get an alert.",
    intro: "We connect one enquiry form to an automatic email reply and follow-up sequence, written in your voice.",
    highlights: ["Automatic first reply", "Two follow-up emails", "Alert to you", "One enquiry form connected"],
    includes: [
      { title: "One enquiry form connected", body: "Your website form or a Facebook instant form, if your platform allows it." },
      { title: "Automatic first reply", body: "Confirms you have the enquiry and says what happens next." },
      { title: "Two follow-up emails", body: "Sent on the days you choose, and easy to stop once someone replies." },
      { title: "Alert to you", body: "An email with the enquiry details, so you can call while it is fresh." },
      { title: "Enquiry log", body: "Each enquiry recorded in a spreadsheet you own." },
      { title: "Testing and handover", body: "Checked from start to finish, with notes on how to edit or pause it." },
    ],
    excludes: ["Subscriptions for email or automation tools", "Text messages, WhatsApp and phone calls", "CRM setup and sales pipelines", "More than one form"],
    goodFit: ["You get enquiries through an online form", "You can't always reply straight away", "You don't need a full CRM yet"],
    delivery: "7 working days",
    deliveryNote: "from when we have your completed questionnaire and access to your form and email tools",
    faqs: [
      { q: "Will I need to pay for other tools?", a: "Possibly. We use what you already have where we can. If you need a paid tool, we tell you the cost before we start, and you can cancel for a full refund." },
      { q: "Will the emails sound automated?", a: "We write them in your voice, using your answers. You approve the wording before anything is switched on." },
      { q: "How is this different from the Digital Growth System?", a: "This connects one form to a short email sequence. The Digital Growth System, at £2,000, includes a website or landing page, a CRM and wider automation." },
    ],
    next: ["customer-reactivation", "landing-page"],
    seo: { title: "Automated Lead Follow-Up for £250 | Braganda", description: "Reply to every enquiry automatically. One form connected to an instant email reply, two follow-ups and an alert to you. £250 fixed price setup." },
    serviceType: "Lead follow-up automation",
    questions: [
      ...businessQuestions,
      { id: "form", label: "Link to the page with your enquiry form", type: "url", required: true },
      { id: "platform", label: "What is your website built with?", type: "select", required: true, options: ["WordPress", "Webflow", "Wix", "Squarespace", "Shopify", "Custom build", "I use a Facebook form", "Not sure"] },
      { id: "email_tool", label: "Which email service do you use?", type: "text", required: true, help: "For example: Gmail, Outlook, Mailchimp or HubSpot." },
      { id: "next_step", label: "What should happen after someone enquires?", type: "textarea", required: true, help: "For example: we call within a day, then visit to quote." },
      { id: "alerts", label: "Which email address should get the alerts?", type: "text", required: true },
      anythingElse,
    ],
  },
  {
    slug: "customer-reactivation",
    name: "Customer Reactivation Campaign",
    kind: "service",
    group: "customers",
    price: 250,
    payNow: 250,
    headline: "Bring back customers who already know you.",
    problem: "Past customers drift away quietly, while you spend time and money looking for new ones.",
    outcome: "A three-email campaign with a clear reason to come back, set up in your email tool.",
    intro: "We plan the offer, write the emails and set up the campaign for the customers you haven't heard from lately.",
    highlights: ["Campaign plan and offer", "Three emails written", "Set up in your email tool", "Results summary"],
    includes: [
      { title: "Campaign plan", body: "Who to contact, what to offer and when to send it." },
      { title: "Customer segment", body: "One group from your existing list, such as people who haven't bought in a year." },
      { title: "Three emails", body: "Subject lines, copy and a simple branded layout." },
      { title: "Setup and testing", body: "Built and scheduled in your email tool, with a working unsubscribe link." },
      { title: "Results summary", body: "Opens, clicks and replies, sent one week after the last email." },
    ],
    excludes: ["Buying or finding contact lists", "Email tool subscriptions", "Text messages and WhatsApp", "Emailing people who have opted out or never agreed to hear from you"],
    goodFit: ["You have a list of past customers", "They can buy from you again", "You have permission to email them"],
    delivery: "7 working days",
    deliveryNote: "from when we have your completed questionnaire and access to your email tool, until the campaign is ready to send",
    faqs: [
      { q: "Am I allowed to email my past customers?", a: "Often, but not always. UK rules generally require consent, or that they bought something similar from you and had a clear chance to opt out. You confirm that your list meets the rules. The ICO website has guidance." },
      { q: "Do I need to send you my customer list?", a: "No, please don't send it by email or in the questionnaire. You invite us to your email tool and we work inside it. You can remove our access afterwards." },
      { q: "How many contacts can I include?", a: "Our price stays the same whatever the size of the list. Your email tool may charge more for larger lists." },
      { q: "How many customers will come back?", a: "We can't promise a number. It depends on your list, your offer and how long it has been since they heard from you." },
    ],
    next: ["lead-follow-up", "landing-page"],
    seo: { title: "Customer Reactivation Email Campaign for £250 | Braganda", description: "Win repeat business from past customers with a planned three-email campaign, written and set up in your email tool. £250 fixed price, no retainer." },
    serviceType: "Customer reactivation email marketing",
    questions: [
      ...businessQuestions,
      { id: "email_tool", label: "Which email tool do you use?", type: "text", required: true, help: "For example: Mailchimp, HubSpot or Klaviyo. Write \"none\" if you don't have one." },
      { id: "list_size", label: "Roughly how many past customers are on your list?", type: "text", required: true, help: "Please don't send us the list itself." },
      { id: "permission", label: "Do you have permission to email these customers?", type: "select", required: true, options: ["Yes, they agreed to marketing emails", "They bought from us and could opt out", "Not sure, please advise"] },
      { id: "target", label: "Which customers would you most like back?", type: "textarea", required: true },
      { id: "comeback_offer", label: "What could you offer them?", type: "textarea", help: "A discount, a check-up, something new. We can suggest ideas." },
      anythingElse,
    ],
  },
  {
    slug: "get-found-bundle",
    name: "Get Found & Convert Bundle",
    kind: "bundle",
    price: 450,
    payNow: 450,
    standardPrice: 500,
    contains: ["landing-page", "ai-search-optimisation"],
    headline: "Get discovered, then give people a reason to enquire.",
    problem: "Being found is wasted if the page doesn't convert, and a good page is wasted if nobody finds it.",
    outcome: "A new landing page and a visibility sprint, planned together around the same offer.",
    intro: "The Conversion Landing Page and the AI Search Visibility Sprint in one order, for £50 less than buying them separately.",
    highlights: ["Conversion Landing Page", "AI Search Visibility Sprint", "One questionnaire", "Save £50"],
    includes: [
      { title: "Conversion Landing Page", body: "Copywriting, responsive design, enquiry form, basic SEO and one revision. Worth £250 on its own." },
      { title: "AI Search Visibility Sprint", body: "Visibility audit, competitor comparison, one priority page optimised and a written report. Worth £250 on its own." },
      { title: "One joined-up plan", body: "What we learn in the search research shapes the wording of your landing page." },
    ],
    excludes: ["Hosting and domain costs", "Guaranteed rankings, AI citations or leads", "CRM, booking or payment integrations"],
    goodFit: ["You have a website and want to promote one offer", "You want both services this month", "You would like one brief instead of two"],
    delivery: "10 working days",
    deliveryNote: "from when we have your completed questionnaire, brand files and any access we need",
    faqs: [
      { q: "Is it the same work as buying the two separately?", a: "Yes. You get the full scope of both services. The search research is done first so it can inform the landing page." },
      { q: "Can I split the two across different businesses?", a: "No, the bundle covers one business. For two businesses, please order the services separately." },
    ],
    next: ["business-website"],
    seo: { title: "Landing Page + AI Search Bundle for £450 | Braganda", description: "A conversion landing page and an AI search visibility sprint together for £450, instead of £500 bought separately. Fixed price, order online." },
    serviceType: "Landing page design and AI search optimisation",
    questions: [...businessQuestions, ...pageQuestions, ...searchQuestions, anythingElse],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const groups = [
  { id: "found", title: "Get found", body: "Be easier to discover on Google, Google Maps and AI assistants." },
  { id: "noticed", title: "Get noticed", body: "Put your offer in front of people with paid ads. Ad budgets are paid separately." },
  { id: "customers", title: "Get customers", body: "Turn visitors and past customers into enquiries and sales." },
].map((g) => ({ ...g, services: services.filter((s) => s.group === g.id) }));
export const bundles = services.filter((s) => s.kind === "bundle");

export const shopFaqs = [
  { q: "Do I need a call before I buy?", a: "No. Each page lists what is included, what isn't and how long it takes. If you have a question first, email hello@braganda.co.uk." },
  { q: "What happens after I pay?", a: "You go straight to a short questionnaire about your business, and we email you the link too. The delivery time starts once we have your answers and files." },
  { q: "Am I signing up to a contract or a retainer?", a: "No. Every order is a one-off with a fixed price. If you want ongoing help afterwards, that is a separate decision." },
  { q: "Are there extra costs?", a: "Hosting, domains, advertising budgets and third-party tools are paid by you directly. Anything outside the listed scope is quoted before we do it." },
  { q: "Can I get a refund?", a: "Yes, in full, if you cancel before we start work. Once work has started, we refund the part we haven't done. The details are in our terms." },
  { q: "I need something bigger. Can you help?", a: "Yes. Our Digital Growth System connects a website, CRM and automated follow-up for £2,000. Contact us and we will confirm the scope with you first." },
];
