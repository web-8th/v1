export interface Project {
  title: string;
  /** The one outcome worth reading if a visitor reads nothing else. */
  result: string;
  summary: string;
  description: string;
  tags: string[];
  url: string;
  image: { src: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    title: "Don's Fences & Services",
    result: 'Live in 2 days, with invoicing built in 6 hours.',
    summary:
      'Don used to fill out every invoice by hand in a Word document. Now he adds a client, adds line items, and sends. The PDF reaches the client by email within seconds.',
    description:
      "A website and custom invoicing system built for Don's Fences & Services, a fencing and contracting business in Enderby. The site went from concept to live in 2 days. Don previously filled out every invoice by hand in a Word document. The new system replaces that with a simple flow: add a client, create an invoice, add line items, and send. The client receives a professional PDF invoice by email within seconds, all built in 6 hours.",
    tags: ['Web Design', 'SEO', 'Custom CMS', 'Invoicing System'],
    url: 'https://donsfences.ca',
    image: { src: '/fullpage-donsfns.png', width: 2560, height: 4636 },
  },
  {
    title: 'Tseng Photo',
    result: 'Yearly costs cut by 88%.',
    summary:
      'We moved photographer Matthew Tseng off Squarespace and built him a media manager. He uploads photos, makes albums, and runs the whole site himself.',
    description:
      'A photography portfolio and booking website built for Matthew Tseng, our first real client outside of school projects, taken on pro bono to prove what we could deliver. Migrated him off Squarespace, cutting his annual costs by 88%. We built him an internal media manager to create albums and collections and upload photos and videos, so he runs all of the site content himself without needing us. Fast, smooth animations and an image system built to keep every photo loading quickly at scale.',
    tags: ['Web Design', 'SEO', 'Custom CMS', 'Media Manager'],
    url: 'https://tsengphoto.ca',
    image: { src: '/fullpage-tsengphoto.png', width: 2560, height: 5598 },
  },
  {
    title: 'InspirED Sask',
    result: 'Their team posts without calling a developer.',
    summary:
      'A site for an education group in Saskatchewan, with an admin panel where the team writes, edits, and publishes its own blog.',
    description:
      "InspirED aims to educate citizens in society to promote a better environment. They focus on fostering practical education rather than traditional academic education. The site includes a custom admin panel where InspirED's team can log in to write, edit, and manage their own blog posts, no developer needed for day-to-day updates.",
    tags: ['Web Design', 'SEO', 'Custom CMS'],
    url: 'https://www.inspiredsk.ca/',
    image: { src: '/fullpage-inspired.png', width: 2560, height: 2417 },
  },
  {
    title: 'KDT @ SUO',
    result: 'Now on its fourth version.',
    summary:
      'The site for the K-pop dance team at UBC Okanagan. The club updates its own links, members, contacts, and sponsors.',
    description:
      "A website built for the Kpop Dance Team (KDT), a club under the SUO at the University of British Columbia Okanagan. We led the website's development and ongoing maintenance as Digital Producer, including a custom CMS that lets the club manage their own content (links, member positions, contacts, and sponsors) without needing a developer. Now on its fourth version, the site is built for speed and discoverability.",
    tags: ['Web Design', 'SEO', 'Custom CMS'],
    url: 'https://kdtsuo.vercel.app',
    image: { src: '/fullpage-kdtsuo.png', width: 2560, height: 7142 },
  },
];
