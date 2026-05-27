import type { TrendTags } from "@/lib/types";

function Group({ title, tags }: { title: string; tags: string[] }) {
  return (
    <div className="row">
      <strong>{title}</strong>
      <div className="tag-cloud">
        {tags.map((t) => (
          <span key={t} className="tag tag-soft">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TrendTagsPanel({ tags }: { tags: TrendTags }) {
  return (
    <div>
      <Group title="Macro" tags={tags.macro} />
      <Group title="Sector rotation" tags={tags.sector} />
      <Group title="Technicals" tags={tags.technical} />
    </div>
  );
}

