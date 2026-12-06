/**
 * The homepage shortlist: up to three real projects (Supabase ids), each a different service (see PROJECT_SERVICE).
 * `image` overrides the project thumbnail where a real screen exists; it applies wherever the project is listed.
 */
export const SELECTED_WORK = [
  "4880cee2-fc96-451a-ac57-9ab72b104574", // Sugár Mozi
  "1ac51529-6ee6-4915-9fda-0c8193f7a7a9", // Chocoflow
  "b293e061-5725-4bb2-89a5-a21179918562", // BarkDate
];

export const PROJECT_IMAGES: Record<string, string> = {
  "4880cee2-fc96-451a-ac57-9ab72b104574":
    "https://xlrbnndmoofhuzmejjfa.supabase.co/storage/v1/object/public/project_images/sugarmozi/sugarmozi_reservation-page.png",
};

/**
 * Projects with their own case-study page (/portfolio/<slug>). A project gets one only when verified material
 * explains the problem, what was built and the outcome (pages.caseStudies.<slug> in both locale files).
 * None qualifies yet: Supabase has no problem or result data for any project.
 */
export const CASE_STUDIES: { slug: string; projectId: string }[] = [];
