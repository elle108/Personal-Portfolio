// Content for the food access design study page (/projects/food-access).
// Block types: "h2", "p", "list" (bullets), "olist" (numbered), "table", "chart", "figure"
// A "p" can use `parts` (strings and { text, href } links) or `lead` (bold label) + `text`.

export const foodAccessStory = {
  path: "/projects/food-access",
  title: "Distance to Supermarkets by State",
  subtitle: "a mini design study using USDA food access data",
  byline: "By Elle Miller",
  blocks: [
    { type: "h2", text: "1. Learning" },
    {
      type: "p",
      text: "For this design study, I wanted to look at food access and how far people live from a supermarket. Living far away from a supermarket can make it really hard to get healthy food, especially for people who don't have a car or who live in rural areas. In 2009, the USDA did a report for Congress that found people with limited food access usually live far from a store and don't have easy transportation, and that in rural areas transportation was the biggest problem (ERS, 2009). This is important because if the USDA knows which states have the most people living far from a supermarket, they can figure out where to focus programs that improve food access.",
    },
    {
      type: "p",
      text: 'From there, I narrowed it down to one main question: Which states have the highest percentage of people living far from a supermarket, and does the answer change if "far" means 1 mile or 10 miles? The USDA uses 1 mile as the cutoff for urban areas and 10 miles as the cutoff for rural areas (ERS, n.d.), so I wanted to see if the same states would stand out for both.',
    },

    { type: "h2", text: "2. Winnowing" },
    {
      type: "p",
      text: "I used the Food Access dataset from CORGIS, which comes from the USDA's Food Access Research Atlas. Each row in the dataset is a county in the U.S. (3,142 rows total) and there are 25 columns. The population numbers are from the 2010 Census, so the data shows what things looked like around 2010.",
    },
    {
      type: "p",
      text: "There are a few possible biases in this data that I had to keep in mind. The dataset only measures distance to supermarkets and large grocery stores, so it doesn't include smaller stores, food prices, public transportation, or online grocery shopping (ERS, n.d.). It is also over 15 years old, so it may not match what things look like today. Since I combined the counties into states, the state numbers also hide the differences between cities and rural areas within the same state.",
    },
    { type: "p", text: "Below are the columns I used and their data abstractions:" },
    {
      type: "table",
      head: ["Column", "Data type", "Key or value", "Why I used it"],
      rows: [
        ["State", "Categorical", "Key", "To group the counties into states"],
        ["Population", "Quantitative", "Value", "To turn the counts into percentages"],
        ["Low Access Numbers.People.1 Mile", "Quantitative", "Value", "Number of people more than 1 mile from a supermarket"],
        ["Low Access Numbers.People.10 Miles", "Quantitative", "Value", "Number of people more than 10 miles from a supermarket"],
      ],
    },
    {
      type: "p",
      text: "After picking my columns, I added up the counties for each state and created two derived attributes: the percent of people more than 1 mile from a supermarket and the percent of people more than 10 miles from a supermarket. Each one is the number of people that far away divided by the state's population, times 100. Both of these are quantitative attributes.",
    },
    {
      type: "p",
      text: "At the dataset level, the data is a static table. Each item (row) is a county and each column is an attribute, with State being the key I used to group the counties. After grouping, my visualization uses a smaller table with 51 items (the 50 states and DC) and the two derived percentages.",
    },
    {
      type: "p",
      text: "These columns are necessary and sufficient for my question because they give me the number of people far from a supermarket at both distances, and the population lets me turn those numbers into percentages so big and small states can be compared fairly. I decided not to use the columns about income, age, or vehicle access to keep the project focused.",
    },

    { type: "h2", text: "3. Discover" },
    {
      type: "p",
      text: 'To come up with my tasks, I started with my question from the Learning step and broke it down into two smaller parts. I thought about what someone at the USDA would want to know first ("Which states are the worst?") and then what they would probably wonder next ("Does it depend on how you measure it?"). From there, I made sure my columns could actually answer both questions, and then I described each task using the 5Ws so they don\'t depend on a specific chart.',
    },
    { type: "p", lead: "Task 1:", text: "Find the states with the highest and lowest percentage of people living more than 1 mile from a supermarket." },
    { type: "p", lead: "Task 2:", text: "Compare the 1 mile and 10 mile results to see which states change the most." },
    {
      type: "table",
      head: ["", "Task 1", "Task 2"],
      rows: [
        ["Why", "Explore and present", "Explore and confirm"],
        ["How", "Organization (sort the states)", "Relation (compare the 1 mile and 10 mile rankings)"],
        ["What", "Extremes (highest and lowest states)", "Differences between the two rankings"],
        ["Where", "One attribute (% far at 1 mile) for all 51 states", "Two attributes (% far at 1 mile and at 10 miles) for all 51 states"],
        ["When", "First", "After Task 1"],
        ["Who", "USDA analysts and policy makers", "USDA analysts"],
      ],
    },
    {
      type: "p",
      text: "Task 1 will show me where the problem is the biggest. Task 2 will show me if the problem is the same everywhere or if some states have more of a rural, long-distance problem, which could change what kind of help they need.",
    },

    { type: "h2", text: "4. Design" },
    {
      type: "p",
      text: "My low-fi prototype is a horizontal bar chart with one bar for each state, sorted from highest to lowest. Above the chart, there are buttons to switch between 1 mile and 10 miles, and a dashed line shows the U.S. average. When you hover over a bar, a tooltip shows that state's exact numbers.",
    },
    // Drop the prototype image in public/food-access/ and set `src` to show it here
    { type: "figure", src: null, caption: "Figure 1. Low-fi prototype (placeholder data)" },
    {
      type: "p",
      text: "I chose a sorted bar chart because bar length is easy to compare and sorting makes it easy to find the top and bottom states (Task 1). I went with horizontal bars since they fit the state names better. The buttons let the user compare the two distances (Task 2) without needing two big charts, and the average line makes it easy to see which states are above or below average.",
    },
    {
      type: "p",
      text: "There were a few trade-offs with these choices. A map would show where the states are and could help show regional patterns, but it is harder to compare exact values using color. With the buttons, you also can't see both distances at the same time, so you have to remember where a state was before switching. Lastly, a chart with 51 bars ends up being pretty tall.",
    },

    { type: "h2", text: "5. Implement" },
    {
      type: "p",
      text: "I created the visualization in Python. I used pandas to add up the counties by state and calculate the percentages, and then I used Altair to make the interactive chart. For Task 1, the bars are sorted from highest to lowest so the top and bottom states are easy to find. For Task 2, clicking the 1 mile or 10 miles button changes the bars and re-sorts them, so you can see which states move up or down. The U.S. average line also updates with the button, and the tooltip shows both percentages when you hover over a bar. I also changed a few things from the defaults, like sorting the bars, adding the average line, and adding the data source under the title so it shows up in screenshots.",
    },
    {
      type: "p",
      text: "My research from Steps 1 and 2 had a big effect on my design. Since the USDA uses 1 mile for urban areas and 10 miles for rural areas, I decided to include both instead of just picking one. I also used percentages instead of counts so that states with big populations wouldn't automatically look the worst.",
    },
    {
      type: "p",
      text: "Before landing on the final version, I tried putting both distances on the same chart as grouped bars. The 10 mile bars were tiny next to the 1 mile bars, which made them really hard to compare, so I switched to using buttons instead.",
    },
    {
      type: "chart",
      caption:
        "Final visualization. Click 1 mile or 10 miles to switch distances (the bars re-sort), and hover over a bar to see that state's exact numbers.",
    },

    { type: "h2", text: "6. Deploy" },
    {
      type: "p",
      lead: "Task 1:",
      text: "At 1 mile, Mississippi has the highest percentage of people far from a supermarket (68.7%), followed by West Virginia (66.3%), New Hampshire (65.2%), Maine (65.1%), Vermont (64.3%), and Alabama (61.4%). The U.S. average is 39.8%. On the other end, the lowest are DC (4.6%), California (18.5%), New York (23.4%), Nevada (27.7%), and New Jersey (30.0%). The states at the top are mostly rural states in the South and New England, while the states at the bottom have big cities.",
    },
    {
      type: "p",
      lead: "Task 2:",
      text: "When I switched to 10 miles, the ranking changed a lot. North Dakota is the highest (17.2%), followed by South Dakota (13.5%), Montana (11.2%), Alaska (9.1%), Wyoming (9.1%), and New Mexico (8.4%), compared to a U.S. average of 1.7%. North Dakota was only 29th at 1 mile, but it is first at 10 miles. Connecticut, Delaware, and DC have almost no one more than 10 miles from a supermarket. This shows that the Plains and Mountain states have a different kind of problem. Fewer people overall live far from a store, but the ones who do are really far away.",
    },

    { type: "h2", text: "7. Iterate" },
    {
      type: "p",
      text: "After using my visualization, a new task I would want to do is see if low-income people are more likely to live far from a supermarket in these states. This came up because some of the top states at 1 mile, like Mississippi and West Virginia, are also some of the poorer states in the country, and low-income people may have a harder time getting to a store. Using the 5Ws, the goal is to explore (why) by comparing two groups (how) to look for differences between all people and low-income people (what) across all 51 states (where). This would happen after Tasks 1 and 2 (when) and would be for USDA analysts (who).",
    },
    {
      type: "p",
      text: "To support this task, I would add the low-income columns from the dataset (Low Access Numbers.Low Income People) and add a second set of buttons to switch between all people and low-income people. I did not implement this change, but it would be a pretty simple addition to my current chart.",
    },

    { type: "h2", text: "8. Reflect, Part 1" },
    {
      type: "p",
      text: "Putting my domain expert hat on, my visualization shows that there are really two different kinds of food access problems. In states like Mississippi, West Virginia, and Maine, a lot of people live more than a mile from a supermarket, which is hard for anyone without a car. In states like North Dakota, South Dakota, and Montana, fewer people are affected, but the people who are affected live more than 10 miles away, which is hard for almost everyone.",
    },
    {
      type: "p",
      text: "This lines up with what the USDA has found in the past. Their 2009 report said that in rural areas, the biggest problem is transportation (ERS, 2009). They also found that the number of people in low-income areas more than 1 mile from a supermarket grew from 23.5 million in 2006 to 29.7 million in 2010, and that this was mostly because more areas became low-income, not because stores closed (Ver Ploeg et al., 2012). This happened around the same time as the 2007-2009 recession, which shows how much the economy can affect food access. From 2010 to 2015, low-income, low-access areas went up in cities but went down in rural areas, and the USDA said the increase in cities may have been caused by the recession (ERS, 2017). This shows the problem keeps changing over time.",
    },
    { type: "p", text: "Based on what I found, my recommendations at the federal and state level are:" },
    {
      type: "olist",
      items: [
        "In the states that are highest at 1 mile, the federal government should help open more grocery stores through programs like the Healthy Food Financing Initiative. This program was created in the 2014 Farm Bill but only received $1 to $5 million a year from 2017 to 2020 (NSAC, n.d.), so it could definitely use more funding.",
        "In the states that are highest at 10 miles, building new stores may not make sense because so few people live there. Instead, the federal government could help with grocery delivery. SNAP online shopping is now available in almost every state, but SNAP benefits can't be used to pay delivery fees (ERS, 2022), so covering those fees could make a big difference in rural areas.",
        "At the state level, states like North Dakota, South Dakota, and Montana could fund mobile markets or rides to grocery stores for people in remote areas, while states like Mississippi and West Virginia could work with grocery stores to open locations in towns that don't have one.",
      ],
    },

    { type: "h2", text: "9. Reflect, Part 2" },
    {
      type: "p",
      text: "Putting my designer hat on, the main thing I learned is that how you define the problem changes what the visualization shows. The same data gave very different top states depending on whether I used 1 mile or 10 miles, and adding the buttons made that really easy to see.",
    },
    {
      type: "p",
      text: "The simple bar chart worked well because it is easy to read, and sorting the bars made the answers to my tasks easy to find. Changing the counts into percentages was also really important, because otherwise the biggest states would always look the worst.",
    },
    {
      type: "p",
      text: "The hardest part was that with 51 states, the chart is very tall and you can't see both distances at once. If I did this again, I would add a map next to the bar chart to show the regional patterns, and I would have someone else try out the visualization early on to see if it is easy to understand.",
    },
  ],
  sources: [
    ["CORGIS Datasets Project. (n.d.). Food Access CSV File. ", { href: "https://corgis-edu.github.io/corgis/csv/food_access/" }],
    [
      "Economic Research Service (ERS), USDA. (n.d.). Food Access Research Atlas: Documentation. ",
      { href: "https://www.ers.usda.gov/data-products/food-access-research-atlas/documentation" },
    ],
    [
      "Economic Research Service (ERS), USDA. (2009). Access to Affordable and Nutritious Food: Measuring and Understanding Food Deserts and Their Consequences. ",
      { href: "https://econpapers.repec.org/RePEc:ags:uersap:292130" },
    ],
    [
      "Economic Research Service (ERS), USDA. (2017). Number of low-income, low-supermarket-access census tracts in urban areas rose from 2010 to 2015, but declined in rural areas. ",
      { href: "https://ers.usda.gov/data-products/charts-of-note/83293" },
    ],
    [
      "Economic Research Service (ERS), USDA. (2022). SNAP Online Purchasing Expanded in First Two Years of Pandemic. ",
      {
        href: "https://www.ers.usda.gov/amber-waves/2022/september/supplemental-nutrition-assistance-program-online-purchasing-expanded-in-first-two-years-of-pandemic",
      },
    ],
    ["National Sustainable Agriculture Coalition (NSAC). (n.d.). Healthy Food Financing Initiative. ", { href: "https://sustainableagriculture.net/?p=53418" }],
    [
      "Ver Ploeg, M., et al. (2012). Access to Affordable and Nutritious Food: Updated Estimates of Distance to Supermarkets Using 2010 Data. USDA Economic Research Service. ",
      { href: "https://ers.usda.gov/webdocs/publications/45032/33844_err143_summary.pdf?v=3755.3" },
    ],
  ],
};
