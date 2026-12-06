/**
 * The homepage shortlist: up to three real projects (Supabase ids), one per YCB service.
 * `service` reuses the hero's service link ids and labels; `image` overrides the project thumbnail where a real screen exists.
 */
export const SELECTED_WORK: { id: string; service: "automation" | "website" | "ecommerce" | "custom"; image?: string }[] = [
  {
    id: "4880cee2-fc96-451a-ac57-9ab72b104574", // Sugár Mozi
    service: "custom",
    image:
      "https://xlrbnndmoofhuzmejjfa.supabase.co/storage/v1/object/public/project_images/sugarmozi/sugarmozi_reservation-page.png",
  },
  { id: "1ac51529-6ee6-4915-9fda-0c8193f7a7a9", service: "ecommerce" }, // Chocoflow
  { id: "b293e061-5725-4bb2-89a5-a21179918562", service: "website" }, // BarkDate
];
