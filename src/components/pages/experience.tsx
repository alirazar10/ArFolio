import { EXPERIENCE } from "@/content";

const current = EXPERIENCE.filter((job) => job.end_date === "Present");
const earlier = EXPERIENCE.filter((job) => job.end_date !== "Present");

export default function Experience(): React.ReactElement {
  return (
    <>
      <h2 className="section-title">Experience</h2>
      <ol className="mt-10">
        {current.map((job) => (
          <li
            key={job.company}
            className="grid gap-x-12 gap-y-3 border-t border-line py-9 lg:grid-cols-[18rem_1fr]"
          >
            <div>
              <p className="font-semibold tabular-nums">
                {job.start_date} – {job.end_date}
              </p>
              <p className="text-base text-muted">{job.location}</p>
            </div>
            <div className="max-w-[44rem]">
              <h3 className="text-xl font-semibold leading-snug">
                {job.title},{" "}
                {job.link ? (
                  <a href={job.link} className="text-link">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p className="mt-2">{job.summary}</p>
              {job.highlights.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-action">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
              {job.skills.length > 0 && (
                <p className="mt-4 text-base text-muted">{job.skills.join(", ")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="border-t border-line pt-9 text-xl font-semibold">Earlier</h3>
      <ul className="mt-5 space-y-5">
        {earlier.map((job) => (
          <li key={job.company} className="grid gap-x-12 lg:grid-cols-[18rem_1fr]">
            <span className="text-muted">
              {job.start_date} – {job.end_date}
            </span>
            <p className="max-w-[44rem]">
              <span className="font-semibold">
                {job.title}, {job.company}.
              </span>{" "}
              {job.summary}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
