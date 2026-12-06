import { createClient } from "@/supabase/server";
import { PROJECT_SERVICE, type ServiceId } from "@/data/services";
import { PROJECT_IMAGES } from "@/data/selected-work";

export type WorkItem = {
  id: string;
  name: string;
  link: string | null;
  image: string;
  service?: ServiceId;
};

/**
 * Projects for server-rendered lists, in showcase order (or in the order of `ids` when given).
 * On a database error the list is empty: the pages around it still render.
 */
export async function getWork(ids?: string[]): Promise<WorkItem[]> {
  const supabase = await createClient();
  let query = supabase.from("projects").select("id, name, link, thumbnail, showcase_order");
  if (ids) query = query.in("id", ids);
  const { data } = await query.order("showcase_order", { ascending: true, nullsFirst: false });

  const rows = (data ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    link: r.link,
    image: PROJECT_IMAGES[r.id] ?? r.thumbnail,
    service: PROJECT_SERVICE[r.id],
  }));
  return ids ? ids.flatMap((id) => rows.filter((r) => r.id === id)) : rows;
}
