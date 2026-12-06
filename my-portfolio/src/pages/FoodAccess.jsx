import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ChartFrame from "@/components/ChartFrame";
import { Sparkle } from "@/components/Decor";

const linkClass = "break-words font-semibold text-rose underline decoration-pink underline-offset-2 hover:text-ink";

// Page for the food access design study (mini design study for my visualization class)
function FoodAccess() {
  return (
    <article className="px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-3xl">
        <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-rose">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        <header className="mb-12">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rose">
            <Sparkle className="h-3 w-3 text-pink" /> Design study
          </p>
          <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">Distance to Supermarkets by State</h1>
          <p className="mt-4 text-lg italic leading-relaxed text-ink-soft">
            a mini design study using USDA food access data
          </p>
          <p className="mt-2 font-semibold text-ink-soft">By Elle Miller - December 2026</p>
        </header>

        <div className="space-y-5 text-lg leading-relaxed text-ink">
          <p>
            For this design study, I wanted to look at food access and how far people live from a supermarket. My main
            question was: Which states have the highest percentage of people living far from a supermarket, and does the
            answer change if "far" means 1 mile or 10 miles? The USDA uses 1 mile as the cutoff for urban areas and 10 miles
            as the cutoff for rural areas, so I included both.
          </p>
          <p>
            To use the chart, click the buttons below it to switch between 1 mile and 10 miles. The bars re-sort each time,
            and the dashed line shows the U.S. average. You can also hover over a bar to see that state's exact numbers.
          </p>

          <ChartFrame
            src="/food-access/chart.html"
            name="food-access"
            title="Percent of people living far from a supermarket by state, with a 1 mile / 10 mile switch (Altair)"
            height={900}
            minWidth={640}
          />

          <h2 className="pt-8 font-display text-3xl text-ink">What I found</h2>
          <p>
            At 1 mile, Mississippi has the highest percentage of people far from a supermarket (68.7%), followed by West
            Virginia, New Hampshire, Maine, Vermont, and Alabama. The U.S. average is 39.8%. When I switched to 10 miles,
            the ranking changed a lot. North Dakota is the highest (17.2%), followed by South Dakota and Montana, compared to
            a U.S. average of 1.7%. North Dakota was only 29th at 1 mile, but it is first at 10 miles.
          </p>
          <p>
            This shows that the Plains and Mountain states have a different kind of problem. Fewer people overall live far
            from a store, but the ones who do are really far away.
          </p>
        </div>

        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-3xl text-ink">Sources</h2>
          <ul className="mt-5 list-disc space-y-3 pl-6 leading-relaxed text-ink-soft marker:text-pink">
            <li>
              CORGIS Datasets Project.{" "}
              <a href="https://corgis-edu.github.io/corgis/csv/food_access/" target="_blank" rel="noreferrer" className={linkClass}>
                Food Access CSV File
              </a>
            </li>
            <li>
              USDA Economic Research Service.{" "}
              <a href="https://www.ers.usda.gov/data-products/food-access-research-atlas/documentation" target="_blank" rel="noreferrer" className={linkClass}>
                Food Access Research Atlas Documentation
              </a>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}

export default FoodAccess;
