/** The four YCB services. Ids match pages.homepage.services.homeItems, the hero links and pages.servicePages. */
export const SERVICE_IDS = ["automation", "website", "ecommerce", "custom"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const servicePath = (id: ServiceId) => `/services/${id}` as const;

/**
 * Which service each Supabase project shows under (portfolio rows, service pages' related work).
 * A project missing here still appears in the portfolio, without a service link.
 */
export const PROJECT_SERVICE: Record<string, ServiceId> = {
  "4880cee2-fc96-451a-ac57-9ab72b104574": "custom", // Sugár Mozi
  "1ac51529-6ee6-4915-9fda-0c8193f7a7a9": "ecommerce", // Chocoflow
  "b293e061-5725-4bb2-89a5-a21179918562": "website", // BarkDate
  "500de9e9-8911-4aa0-a58f-b21ac26c1aa3": "custom", // PDU-SBC
  "56219b28-ce9d-4c0f-983e-9d151f7ea4ff": "custom", // ReelU
  "618b69a5-5382-4519-99c8-6c7856982839": "custom", // Mentortools
};
