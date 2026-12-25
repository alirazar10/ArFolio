import { SKILLS } from "@/content";

export default function Skills(): React.ReactElement {
  return (
    <div className="mt-20">
      <h3 className="text-3xl">What I work with</h3>
      <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(({ group, items }) => (
          <div key={group} className="border-t-4 border-line pt-4">
            <dt className="font-semibold">{group}</dt>
            <dd className="mt-1 text-muted">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
