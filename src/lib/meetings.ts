import { addDays, format } from "date-fns";

export const TEAMS = ["Editors", "Stylists", "Photo Desk", "Partnerships"] as const;
export type Team = (typeof TEAMS)[number];

export interface Meeting {
  id: string;
  /** yyyy-MM-dd */
  date: string;
  /** HH:mm, 24-hour */
  time: string;
  person: string;
  team: Team;
  topic: string;
}

export const dateKey = (date: Date) => format(date, "yyyy-MM-dd");

const SAMPLES: Array<Omit<Meeting, "id" | "date"> & { offset: number }> = [
  { offset: -6, time: "11:00", person: "Ines Moreau", team: "Editors", topic: "Spring issue pitch" },
  { offset: -3, time: "15:30", person: "Tomás Reyes", team: "Stylists", topic: "Wardrobe pull review" },
  { offset: 0, time: "10:00", person: "Ines Moreau", team: "Editors", topic: "Cover story briefing" },
  { offset: 0, time: "14:30", person: "Mei Tanaka", team: "Photo Desk", topic: "Location scouting notes" },
  { offset: 1, time: "09:30", person: "Samuel Okoro", team: "Partnerships", topic: "Jewellery house collaboration" },
  { offset: 2, time: "16:00", person: "Tomás Reyes", team: "Stylists", topic: "Fitting for the resort shoot" },
  { offset: 4, time: "11:30", person: "Mei Tanaka", team: "Photo Desk", topic: "Portfolio review" },
  { offset: 7, time: "13:00", person: "Samuel Okoro", team: "Partnerships", topic: "Event sponsorship terms" },
  { offset: 9, time: "10:30", person: "Ines Moreau", team: "Editors", topic: "Feature edit sign-off" },
  { offset: 12, time: "15:00", person: "Tomás Reyes", team: "Stylists", topic: "Trend board walkthrough" },
];

/** Sample meetings placed around today, so the calendar is never empty. */
export function sampleMeetings(today: Date): Meeting[] {
  return SAMPLES.map(({ offset, ...rest }, index) => ({
    ...rest,
    id: `sample-${index}`,
    date: dateKey(addDays(today, offset)),
  }));
}

export function meetingsOn(meetings: Meeting[], date: Date): Meeting[] {
  const key = dateKey(date);
  return meetings.filter((m) => m.date === key).sort((a, b) => a.time.localeCompare(b.time));
}
