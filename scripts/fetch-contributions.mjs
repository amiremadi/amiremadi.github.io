import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GH_USERNAME || "amiremadi";
const TOKEN = process.env.GH_CONTRIB_TOKEN;

if (!TOKEN) {
  console.error("Missing GH_CONTRIB_TOKEN environment variable.");
  process.exit(1);
}

const to = new Date();
const from = new Date();
from.setUTCFullYear(to.getUTCFullYear() - 1);

const query = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const levelMap = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4
};

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json",
    "User-Agent": "amiremadi-contribution-sync"
  },
  body: JSON.stringify({
    query,
    variables: {
      login: USERNAME,
      from: from.toISOString(),
      to: to.toISOString()
    }
  })
});

if (!response.ok) {
  const text = await response.text();
  throw new Error(`GitHub GraphQL HTTP ${response.status}: ${text}`);
}

const payload = await response.json();
if (payload.errors) {
  throw new Error(`GitHub GraphQL Error: ${JSON.stringify(payload.errors)}`);
}

const calendar = payload?.data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar) {
  throw new Error("Unable to read contributionCalendar from GitHub response.");
}

let activeDays = 0;
const weeks = calendar.weeks.map((week) =>
  week.contributionDays.map((day) => {
    if (day.contributionCount > 0) activeDays += 1;
    return {
      date: day.date,
      count: day.contributionCount,
      level: levelMap[day.contributionLevel] ?? 0
    };
  })
);

const output = {
  updatedAt: new Date().toISOString(),
  totalContributions: calendar.totalContributions,
  activeDays,
  weeks
};

const outFile = path.resolve("data/contributions.json");
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(`Updated ${outFile}: ${output.totalContributions} contributions across ${activeDays} active days.`);
