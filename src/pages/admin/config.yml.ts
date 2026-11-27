// Decap CMS configuration, generated at build time so it always uses the
// current domain (astro.config.mjs → site). Staff edit content at /admin;
// every save becomes a commit in GitHub and Vercel redeploys automatically.
import type { APIRoute } from 'astro';

const REPO = import.meta.env.PUBLIC_CMS_REPO || 'your-github-account/syjadd-website';

export const GET: APIRoute = ({ site }) => {
  const yml = `
backend:
  name: github
  repo: ${REPO}
  branch: main
  base_url: ${site!.origin}
  auth_endpoint: api/oauth/auth

site_url: ${site!.origin}
display_url: ${site!.origin}
media_folder: public/images/uploads
public_folder: /images/uploads
locale: en

collections:
  - name: news
    label: News
    label_singular: Article
    folder: src/content/news
    create: true
    slug: "{{slug}}"
    sortable_fields: [date, title]
    summary: "{{date | date('YYYY-MM-DD')}} · {{title}}"
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Date, name: date, widget: datetime, date_format: YYYY-MM-DD, time_format: false, format: YYYY-MM-DD }
      - { label: Category, name: category, widget: select, options: [Education, Health, Environment, Youth, Updates] }
      - { label: Short summary, name: excerpt, widget: text, hint: "1–2 sentences shown on cards and in search results" }
      - { label: Photo, name: image, widget: image, required: false }
      - { label: Photo description (alt text), name: imageAlt, widget: string, required: false, hint: "Describe the photo for people who cannot see it" }
      - { label: Featured on News page, name: featured, widget: boolean, default: false }
      - { label: Draft (hidden), name: draft, widget: boolean, default: false }
      - { label: Body, name: body, widget: markdown }

  - name: programs
    label: Programs
    folder: src/content/programs
    create: false
    delete: false
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Key, name: key, widget: hidden }
      - { label: Order, name: order, widget: number }
      - { label: Summary, name: summary, widget: text }
      - { label: Photo, name: image, widget: image, required: false }
      - { label: Photo description, name: imageAlt, widget: string, required: false }
      - label: Key number
        name: keyStat
        widget: object
        fields: [{ label: Value, name: value, widget: string }, { label: Label, name: label, widget: string }]
      - { label: The challenge, name: challenge, widget: text }
      - label: Approach (3 steps)
        name: approach
        widget: list
        fields: [{ label: Title, name: title, widget: string }, { label: Text, name: text, widget: text }]
      - { label: Activities, name: activities, widget: list, field: { label: Activity, name: activity, widget: string } }
      - label: Impact numbers
        name: stats
        widget: list
        fields: [{ label: Value, name: value, widget: string }, { label: Label, name: label, widget: string }]
      - label: Gallery
        name: gallery
        widget: list
        required: false
        fields: [{ label: Photo, name: src, widget: image }, { label: Description, name: alt, widget: string }]
      - { label: Donate line, name: donateLine, widget: string, hint: 'e.g. "Your gift helps provide school supplies for students in rural villages."' }
      - { label: Body, name: body, widget: markdown }

  - name: data
    label: Site data
    files:
      - name: settings
        label: Settings (contact, impact numbers, emergency banner, donations)
        file: src/data/settings.json
        fields:
          - label: Emergency banner
            name: emergencyBanner
            widget: object
            fields:
              - { label: Show banner, name: enabled, widget: boolean }
              - { label: Message, name: message, widget: string }
              - { label: Link text, name: linkText, widget: string }
              - { label: Link URL, name: linkUrl, widget: string }
          - label: Organization
            name: organization
            widget: object
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Tagline, name: tagline, widget: string }
              - { label: Mission line, name: mission, widget: text }
              - { label: Address, name: address, widget: string }
              - { label: Email, name: email, widget: string }
              - { label: Donations email, name: donationEmail, widget: string }
              - { label: Volunteer email, name: volunteerEmail, widget: string }
              - { label: Phone, name: phone, widget: string, required: false }
              - { label: WhatsApp number, name: whatsapp, widget: string, required: false }
              - { label: Registration number, name: registrationNumber, widget: string, required: false }
              - { label: Founded year, name: foundedYear, widget: string, required: false }
              - { label: Office hours, name: officeHours, widget: string }
              - { label: Map search text, name: mapQuery, widget: string }
          - label: Social links
            name: social
            widget: object
            fields:
              - { label: Facebook URL, name: facebook, widget: string, required: false }
              - { label: Instagram URL, name: instagram, widget: string, required: false }
              - { label: LinkedIn URL, name: linkedin, widget: string, required: false }
              - { label: X URL, name: x, widget: string, required: false }
          - label: Impact numbers
            name: impact
            widget: object
            fields:
              - { label: Numbers are verified, name: verified, widget: boolean, hint: "Turn on only when the numbers come from verified SYJADD data" }
              - label: Numbers
                name: stats
                widget: list
                fields: [{ label: Value, name: value, widget: string }, { label: Label, name: label, widget: string }]
          - label: Donations
            name: donation
            widget: object
            fields:
              - { label: Currency, name: currency, widget: string }
              - { label: Donate page photo, name: image, widget: image, required: false }
              - { label: Donate page photo description, name: imageAlt, widget: string, required: false }
              - { label: Amount buttons, name: amounts, widget: list, field: { label: Amount, name: amount, widget: number } }
              - label: Impact per amount
                name: impactExamples
                widget: list
                fields: [{ label: Amount, name: amount, widget: number }, { label: What it does, name: text, widget: string }]
              - label: Bank transfer
                name: bankTransfer
                widget: object
                fields:
                  - { label: Bank name, name: bankName, widget: string, required: false }
                  - { label: Account name, name: accountName, widget: string }
                  - { label: IBAN / account number, name: iban, widget: string, required: false }
                  - { label: SWIFT/BIC, name: swift, widget: string, required: false }
              - label: Mobile money
                name: mobileMoney
                widget: list
                fields: [{ label: Provider, name: provider, widget: string }, { label: Number, name: number, widget: string, required: false }]
          - label: Home page story
            name: story
            widget: object
            fields:
              - { label: Quote, name: quote, widget: text }
              - { label: Name, name: name, widget: string }
              - { label: Role / place, name: role, widget: string }
              - { label: Photo, name: image, widget: image }
              - { label: Photo description, name: imageAlt, widget: string }
              - { label: Sample story (not real yet), name: placeholder, widget: boolean }
          - { label: Hero photo, name: heroImage, widget: image }
          - { label: Hero photo description, name: heroImageAlt, widget: string, required: false }
          - label: Reports (PDF)
            name: reports
            widget: list
            fields: [{ label: Title, name: title, widget: string }, { label: PDF file, name: url, widget: file }]

      - name: projects
        label: Map projects
        file: src/data/projects.json
        fields:
          - { label: Note, name: _note, widget: hidden, required: false }
          - label: Projects
            name: projects
            widget: list
            summary: "{{fields.name}} · {{fields.region}}"
            fields:
              - { label: Name, name: name, widget: string }
              - { label: Program, name: program, widget: select, options: [education, health, civic, environment] }
              - { label: Region, name: region, widget: select, options: [Savanes, Kara, Centrale, Plateaux, Maritime] }
              - { label: Latitude, name: latitude, widget: number, value_type: float, hint: "Right-click the place in Google Maps to copy coordinates" }
              - { label: Longitude, name: longitude, widget: number, value_type: float }
              - { label: Status, name: status, widget: select, options: [ongoing, completed] }

      - name: team
        label: Partners & timeline
        file: src/data/team.json
        fields:
          - { label: Note, name: _note, widget: hidden, required: false }
          - label: Partners
            name: partners
            widget: list
            required: false
            fields: [{ label: Name, name: name, widget: string }, { label: Logo, name: logo, widget: image }, { label: Website, name: url, widget: string, required: false }]
          - label: Our story timeline
            name: timeline
            widget: list
            fields: [{ label: Year, name: year, widget: string }, { label: Title, name: title, widget: string }, { label: Text, name: text, widget: text }]
`.trimStart();
  return new Response(yml, { headers: { 'content-type': 'text/yaml; charset=utf-8' } });
};
