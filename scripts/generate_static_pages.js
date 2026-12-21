import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const pages = [
  // 1. Core Pages (No separate /services page per SEO architecture)
  {
    targetFile: 'about.html',
    canonical: 'https://www.aksdentalclinic.in/about',
    title: "About Dr. Khalidh Khan | Dental Specialist in Madurai",
    description: "Meet the best dental specialist in Madurai, Dr. Khalidh Khan (BDS, MDS Orthodontics), at AK’s Elite Dental in K.Pudur.",
    ogImage: 'https://www.aksdentalclinic.in/og/about-og.jpg',
  },
  {
    targetFile: 'gallery.html',
    canonical: 'https://www.aksdentalclinic.in/gallery',
    title: "Dental Treatment Gallery in Madurai | AK’s Elite Dental",
    description: "Explore AK’s Elite Dental gallery in Madurai featuring clinic photos and treatment results. Discover our dental care services.",
    ogImage: 'https://www.aksdentalclinic.in/og/gallery-og.jpg',
  },
  {
    targetFile: 'contact.html',
    canonical: 'https://www.aksdentalclinic.in/contact',
    title: "Dental Clinic in K.Pudur Madurai | AK’s Elite Dental",
    description: "Contact AK’s Elite Dental, a dental clinic in K.Pudur Madurai, for appointments, treatments and expert dental care.",
    ogImage: 'https://www.aksdentalclinic.in/og/contact-og.jpg',
  },
  {
    targetFile: 'blog.html',
    canonical: 'https://www.aksdentalclinic.in/blog',
    title: "Dental Health Blog &amp; Oral Care Tips | AK’s Elite Dental",
    description: "Read dental care tips and expert insights from AK’s Elite Dental on braces, aligners, implants, root canals and children's oral health.",
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },

  // 2. The 9 Dedicated Location-Targeted Pages in Madurai (SEO Team Official URLs)
  {
    targetFile: 'orthodontics-madurai.html',
    dirAlias: 'orthodontics-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/orthodontics-madurai/',
    title: 'Orthodontic Treatment in Madurai | Braces &amp; Aligners',
    description: 'Explore orthodontic treatment in Madurai, including metal braces, ceramic braces, clear aligners and Invisalign options.',
    ogImage: 'https://www.aksdentalclinic.in/og/orthodontics-og.jpg',
  },
  {
    targetFile: 'general-dentistry-madurai.html',
    dirAlias: 'general-dentistry-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/general-dentistry-madurai/',
    title: "General Dentistry in Madurai | AK's Elite Dental Clinic",
    description: 'Get general dentistry in Madurai, including dental check-ups, teeth cleaning, fillings and tooth extractions at AK’s Elite Dental.',
    ogImage: 'https://www.aksdentalclinic.in/og/general-dentistry-og.jpg',
  },
  {
    targetFile: 'root-canal-treatment-madurai.html',
    dirAlias: 'root-canal-treatment-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/root-canal-treatment-madurai/',
    title: 'Root Canal Treatment in Madurai | RCT &amp; Tooth Pain Care',
    description: 'Get root canal treatment in Madurai for infected teeth, with expert assessment, RCT procedures and tooth restoration options.',
    ogImage: 'https://www.aksdentalclinic.in/og/endodontics-og.jpg',
  },
  {
    targetFile: 'prosthodontics-madurai.html',
    dirAlias: 'prosthodontics-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/prosthodontics-madurai/',
    title: 'Prosthodontics in Madurai | Implants, Crowns &amp; Dentures',
    description: 'Consult a prosthodontist in Madurai for dental implants, crowns, bridges and dentures, including full-mouth restoration options.',
    ogImage: 'https://www.aksdentalclinic.in/og/prosthodontics-og.jpg',
  },
  {
    targetFile: 'cosmetic-dentistry-madurai.html',
    dirAlias: 'cosmetic-dentistry-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/cosmetic-dentistry-madurai/',
    title: "Cosmetic Dentistry in Madurai | AK's Elite Dental Clinic",
    description: 'Explore cosmetic dentistry in Madurai, including teeth whitening, veneers and smile designing for a confident, brighter smile.',
    ogImage: 'https://www.aksdentalclinic.in/og/cosmetic-dentistry-og.jpg',
  },
  {
    targetFile: 'preventive-dentistry-madurai.html',
    dirAlias: 'preventive-dentistry-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/preventive-dentistry-madurai/',
    title: "Preventive Dentistry in Madurai | AK's Elite Dental",
    description: 'Get preventive dentistry in Madurai with routine check-ups, fluoride treatment and dental sealants to help protect your oral health.',
    ogImage: 'https://www.aksdentalclinic.in/og/preventive-dentistry-og.jpg',
  },
  {
    targetFile: 'oral-maxillofacial-surgery-madurai.html',
    dirAlias: 'oral-maxillofacial-surgery-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/oral-maxillofacial-surgery-madurai/',
    title: "Oral and Maxillofacial Surgery in Madurai | AK's Dental",
    description: 'Get oral and maxillofacial surgery in Madurai for impacted wisdom teeth, surgical treatment and selected oral or facial conditions.',
    ogImage: 'https://www.aksdentalclinic.in/og/oral-surgery-og.jpg',
  },
  {
    targetFile: 'pediatric-dentistry-madurai.html',
    dirAlias: 'pediatric-dentistry-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/pediatric-dentistry-madurai/',
    title: "Pediatric Dentist in Madurai | AK's Elite Dental Care",
    description: "Children's dental care in Madurai, including dental check-ups, kids' teeth fillings and pulpotomy when clinically indicated.",
    ogImage: 'https://www.aksdentalclinic.in/og/pediatric-dentistry-og.jpg',
  },
  {
    targetFile: 'periodontics-madurai.html',
    dirAlias: 'periodontics-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/periodontics-madurai/',
    title: 'Gum Treatment in Madurai | Periodontics &amp; Gum Surgery',
    description: 'Get gum treatment in Madurai at AK’s Elite Dental, including gum disease care, deep cleaning and gum surgery when needed.',
    ogImage: 'https://www.aksdentalclinic.in/og/periodontics-og.jpg',
  },

  // 3. Blog Posts
  {
    targetFile: 'blog/clear-aligners-vs-metal-braces-cost-madurai.html',
    canonical: 'https://www.aksdentalclinic.in/blog/clear-aligners-vs-metal-braces-cost-madurai',
    title: 'Clear Aligners vs Metal Braces in Madurai | Cost &amp; Benefits',
    description: 'Compare teeth braces cost in Madurai, including metal braces and clear aligners. Explore treatment options and cost factors.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
  {
    targetFile: 'blog/single-sitting-root-canal-pain-relief-facts.html',
    canonical: 'https://www.aksdentalclinic.in/blog/single-sitting-root-canal-pain-relief-facts',
    title: 'Single-Sitting Root Canal in Madurai | Pain &amp; Recovery',
    description: 'Learn about root canal treatment in Madurai, including single-sitting procedures, recovery and when multiple visits may be needed.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
  {
    targetFile: 'blog/full-mouth-dental-implants-madurai.html',
    dirAlias: 'blog/full-mouth-dental-implants-madurai/index.html',
    canonical: 'https://www.aksdentalclinic.in/blog/full-mouth-dental-implants-madurai/',
    title: 'Dental Implants &amp; Full-Mouth Restoration Guide | Madurai',
    description: 'Explore dental implants in Madurai for tooth replacement and full-mouth restoration. Learn about treatment, suitability and recovery.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
  {
    targetFile: 'blog/parents-guide-child-milk-teeth-care.html',
    canonical: 'https://www.aksdentalclinic.in/blog/parents-guide-child-milk-teeth-care',
    title: 'Pediatric Dentist in Madurai | Milk Teeth Care Guide',
    description: 'Learn essential milk teeth care tips from a pediatric dentist in Madurai. Prevent cavities and build healthy dental habits.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
  {
    targetFile: 'blog/do-braces-change-your-face-shape.html',
    dirAlias: 'blog/do-braces-change-your-face-shape/index.html',
    canonical: 'https://www.aksdentalclinic.in/blog/do-braces-change-your-face-shape/',
    title: 'Do Braces Change Your Face Shape? | AKS Dental Clinic',
    description: 'Learn how braces affect your lips, jawline and facial profile, and why results may vary from person to person.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
  {
    targetFile: 'blog/are-teeth-braces-painful.html',
    dirAlias: 'blog/are-teeth-braces-painful/index.html',
    canonical: 'https://www.aksdentalclinic.in/blog/are-teeth-braces-painful/',
    title: 'Are Teeth Braces Painful? What to Expect | AKS Dental',
    description: 'Are braces painful? Learn what fitting and adjustments feel like, how to ease soreness, and how braces compare with Invisalign.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
  {
    targetFile: 'blog/how-to-make-teeth-and-gums-stronger.html',
    canonical: 'https://www.aksdentalclinic.in/blog/how-to-make-teeth-and-gums-stronger',
    title: 'How to Make Your Teeth and Gums Stronger: 7 Tips',
    description: 'Discover 7 effective ways to make your teeth and gums stronger. Learn simple oral hygiene tips and preventive dental care at Madurai.',
    ogImage: 'https://www.aksdentalclinic.in/og/blog-og.jpg',
  },
];

for (const p of pages) {
  let pageHtml = baseHtml;

  // Replace Canonical
  pageHtml = pageHtml.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${p.canonical}" />`
  );

  // Replace Title
  pageHtml = pageHtml.replace(
    /<title>[^<]*<\/title>/i,
    `<title>${p.title}</title>`
  );

  // Replace Meta Title
  pageHtml = pageHtml.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${p.title}" />`
  );

  // Replace Meta Description
  pageHtml = pageHtml.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${p.description}" />`
  );

  // Replace Open Graph Tags
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${p.title}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${p.description}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${p.canonical}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${p.ogImage}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:secure_url" content="${p.ogImage}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${p.title}" />`
  );

  // Replace Schema.org clinic image so structured data audits see distinct image
  pageHtml = pageHtml.replace(
    /"image":\s*"https:\/\/www\.aksdentalclinic\.in\/og\/home-og\.jpg"/i,
    `"image": "${p.ogImage}"`
  );

  // Replace Twitter Card Tags
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${p.title}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${p.description}" />`
  );

  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${p.ogImage}" />`
  );

  // Flat `<route>.html` lets Cloudflare Pages serve `/route` directly (200),
  // matching the canonical URL without a trailing-slash 308 redirect.
  const targetFilePath = path.join(distDir, p.targetFile);
  fs.mkdirSync(path.dirname(targetFilePath), { recursive: true });
  fs.writeFileSync(targetFilePath, pageHtml, 'utf8');
  console.log(`Generated static page: ${p.targetFile} (Canonical: ${p.canonical})`);

  // If a directory alias exists (e.g. `orthodontics-madurai/index.html`), write it too so `/route/` with trailing slash serves 200 directly
  if (p.dirAlias) {
    const dirAliasPath = path.join(distDir, p.dirAlias);
    fs.mkdirSync(path.dirname(dirAliasPath), { recursive: true });
    fs.writeFileSync(dirAliasPath, pageHtml, 'utf8');
    console.log(`Generated trailing-slash alias: ${p.dirAlias}`);
  }
}

console.log(`All ${pages.length} static sub-pages generated successfully!`);
