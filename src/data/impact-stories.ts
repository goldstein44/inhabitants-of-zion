import { ImpactStory } from "@/types";

export const impactStories: ImpactStory[] = [
  {
    id: "1",
    title: "Supporting Widows with Essential Relief Packages",
    slug: "supporting-widows-essential-relief-packages",
    shortDescription:
      "A group of widows in Ajah received carefully prepared relief packages containing food items and basic household essentials.",
    fullStory: `In a quiet residential community in Ajah, a group of widows gathered to receive relief packages prepared by the Foundation.

Each package contained staple food items and basic household essentials selected to provide immediate practical support. The distribution was carried out with dignity and care, recognising that behind every package is a woman carrying significant responsibility.

This activity forms part of the Foundation’s ongoing commitment to standing with widows during seasons of need. While one package cannot solve every challenge, it communicates that they are seen and not forgotten.

The Foundation continues to explore ways to complement relief efforts with longer-term empowerment pathways.`,
    featuredImage: "/images/impact/widow-relief-1.jpg",
    gallery: [
      "/images/impact/widow-relief-1.jpg",
      "/images/impact/widow-relief-2.jpg",
      "/images/impact/widow-relief-3.jpg",
    ],
    date: "2025-11-18",
    location: "Ajah, Lagos",
    category: "Widow Empowerment",
    beneficiaries: 12,
    imageAlt: "Widows receiving relief packages from Inhabitants of Zion Charitable Foundation",
    isSample: true,
  },
  {
    id: "2",
    title: "School Support for Children from Vulnerable Homes",
    slug: "school-support-children-vulnerable-homes",
    shortDescription:
      "Educational materials and school-related assistance were provided to children from low-income and vulnerable households.",
    fullStory: `Education remains one of the strongest foundations a child can receive. In this activity, the Foundation provided selected school-related support to children from vulnerable homes within the Ajah and surrounding communities.

The support included learning materials and practical assistance aimed at reducing the barriers that sometimes force children out of school. Parents and caregivers expressed appreciation for the timely help, especially during periods when household resources are stretched.

The Foundation believes that consistent educational encouragement, even in small increments, can make a meaningful difference in a child’s trajectory.`,
    featuredImage: "/images/impact/education-support-1.jpg",
    gallery: [
      "/images/impact/education-support-1.jpg",
      "/images/impact/education-support-2.jpg",
    ],
    date: "2025-10-22",
    location: "Ajah, Lagos",
    category: "Educational Support",
    beneficiaries: 18,
    imageAlt: "Children receiving educational support materials",
    isSample: true,
  },
  {
    id: "3",
    title: "Skills Training Orientation for Women",
    slug: "skills-training-orientation-women",
    shortDescription:
      "An orientation session introduced a group of women to practical skills pathways that can support household income.",
    fullStory: `A group of women participated in an orientation session focused on practical skills that can contribute to household income and personal confidence.

The session provided an overview of available skill areas and the importance of consistent learning. Participants were encouraged to identify pathways that align with their interests and local market opportunities.

While this was an introductory gathering, it represents the Foundation’s intention to move beyond one-time relief toward more sustainable forms of support. Skills development remains a core focus area as the organisation grows.`,
    featuredImage: "/images/impact/skills-orientation-1.jpg",
    gallery: [
      "/images/impact/skills-orientation-1.jpg",
      "/images/impact/skills-orientation-2.jpg",
    ],
    date: "2025-09-14",
    location: "Harmony Estate, Ajah",
    category: "Skills Acquisition",
    beneficiaries: 15,
    imageAlt: "Women attending skills training orientation session",
    isSample: true,
  },
  {
    id: "4",
    title: "Community Welfare Outreach in Okeira-nla",
    slug: "community-welfare-outreach-okeira-nla",
    shortDescription:
      "A community outreach provided practical welfare support and encouragement to selected vulnerable families.",
    fullStory: `The Foundation conducted a community welfare outreach within the Okeira-nla area, focusing on families facing particular hardship.

The outreach combined practical assistance with the simple but powerful message that the community has not forgotten them. Volunteers and Foundation representatives engaged with recipients in a respectful and organised manner.

Community-level support remains an important expression of the Foundation’s values. As capacity grows, the organisation aims to deepen both the reach and the quality of these interventions.`,
    featuredImage: "/images/impact/community-outreach-1.jpg",
    gallery: [
      "/images/impact/community-outreach-1.jpg",
      "/images/impact/community-outreach-2.jpg",
      "/images/impact/community-outreach-3.jpg",
    ],
    date: "2025-08-30",
    location: "Okeira-nla, Ajah",
    category: "Community Outreach",
    beneficiaries: 22,
    imageAlt: "Community welfare outreach activity in Okeira-nla",
    isSample: true,
  },
  {
    id: "5",
    title: "Encouragement Visit to Selected Widows",
    slug: "encouragement-visit-selected-widows",
    shortDescription:
      "Personal visits were made to a number of widows to offer encouragement, listen to their stories and assess practical needs.",
    fullStory: `Beyond material support, the Foundation places value on presence and relationship. A series of encouragement visits were carried out to selected widows in the local area.

These visits provided space for conversation, prayerful support and careful listening. In many cases, the simple act of being visited and heard brought visible comfort.

Understanding individual circumstances also helps the Foundation respond more thoughtfully in future interventions. Relationship-based care remains central to the organisation’s approach.`,
    featuredImage: "/images/impact/widow-visit-1.jpg",
    gallery: [
      "/images/impact/widow-visit-1.jpg",
      "/images/impact/widow-visit-2.jpg",
    ],
    date: "2025-07-19",
    location: "Ajah, Lagos",
    category: "Widow Empowerment",
    beneficiaries: 8,
    imageAlt: "Foundation representatives visiting widows",
    isSample: true,
  },
];

// Helper functions
export function getLatestImpactStories(count: number = 6): ImpactStory[] {
  return [...impactStories]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export function getImpactStoryBySlug(slug: string): ImpactStory | undefined {
  return impactStories.find((story) => story.slug === slug);
}

export function getRelatedStories(
  currentSlug: string,
  category: string,
  limit: number = 3
): ImpactStory[] {
  return impactStories
    .filter((story) => story.slug !== currentSlug && story.category === category)
    .slice(0, limit);
}

export function getAllCategories(): string[] {
  const categories = impactStories.map((s) => s.category);
  return Array.from(new Set(categories));
}