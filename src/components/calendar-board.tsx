import {
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dateKey, meetingsOn, sampleMeetings, TEAMS, type Meeting, type Team } from "@/lib/meetings";
import { cn } from "@/lib/utils";

type View = "month" | "week";

interface CalendarBoardProps {
  view: View;
  booking: boolean;
  onViewChange: (view: View) => void;
  onBookingChange: (open: boolean) => void;
}

const WEEK = { weekStartsOn: 1 } as const;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarBoard({ view, booking, onViewChange, onBookingChange }: CalendarBoardProps) {
  const [today] = useState(() => startOfDay(new Date()));
  const [cursor, setCursor] = useState(today);
  const [selected, setSelected] = useState(today);
  const [meetings, setMeetings] = useState<Meeting[]>(() => sampleMeetings(today));

  const days = useMemo(
    () =>
      view === "month"
        ? eachDayOfInterval({
            start: startOfWeek(startOfMonth(cursor), WEEK),
            end: endOfWeek(endOfMonth(cursor), WEEK),
          })
        : eachDayOfInterval({ start: startOfWeek(cursor, WEEK), end: endOfWeek(cursor, WEEK) }),
    [cursor, view],
  );

  const firstDay = days[0] ?? cursor;
  const lastDay = days[days.length - 1] ?? cursor;
  const heading =
    view === "month"
      ? format(cursor, "MMMM yyyy")
      : `${format(firstDay, "d MMM")} – ${format(lastDay, "d MMM yyyy")}`;

  const step = (direction: 1 | -1) =>
    setCursor((current) =>
      view === "month" ? addMonths(current, direction) : addWeeks(current, direction),
    );

  const selectDay = (day: Date) => {
    setSelected(day);
    setCursor(day);
  };

  const selectedMeetings = meetingsOn(meetings, selected);

  const addMeeting = (meeting: Meeting) => {
    setMeetings((current) => [...current, meeting]);
    selectDay(parseISO(meeting.date));
    onBookingChange(false);
    toast.success("Meeting booked", {
      description: `${meeting.team} · ${format(parseISO(meeting.date), "EEEE d MMMM")} at ${meeting.time}`,
    });
  };

  return (
    <>
      <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <h1 className="text-5xl sm:text-7xl">{heading}</h1>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex border border-foreground" role="group" aria-label="Calendar view">
            {(["month", "week"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => onViewChange(option)}
                className={cn(
                  "eyebrow cursor-pointer px-4 py-3 transition-colors",
                  view === option ? "bg-foreground text-background" : "hover:bg-accent",
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="flex">
            <Button
              variant="outline"
              size="icon-lg"
              aria-label={view === "month" ? "Previous month" : "Previous week"}
              onClick={() => step(-1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              className="-ml-px"
              aria-label={view === "month" ? "Next month" : "Next week"}
              onClick={() => step(1)}
            >
              <ChevronRight />
            </Button>
          </div>
          <Button variant="ghost" className="eyebrow h-10" onClick={() => selectDay(today)}>
            Today
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
        <div>
          {view === "month" ? (
            <>
              <div className="grid grid-cols-7 border-b border-foreground pb-3">
                {WEEKDAYS.map((name) => (
                  <p key={name} className="eyebrow text-center text-muted-foreground">
                    {name}
                  </p>
                ))}
              </div>
              <div className="grid grid-cols-7 border-l border-border">
                {days.map((day) => {
                  const dayMeetings = meetingsOn(meetings, day);
                  const isToday = isSameDay(day, today);
                  const isSelected = isSameDay(day, selected);
                  return (
                    <button
                      key={dateKey(day)}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${format(day, "EEEE d MMMM yyyy")}, ${dayMeetings.length} ${
                        dayMeetings.length === 1 ? "meeting" : "meetings"
                      }`}
                      onClick={() => selectDay(day)}
                      className={cn(
                        "flex min-h-16 cursor-pointer flex-col items-center gap-1.5 border-b border-r border-border p-1.5 text-left transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt md:min-h-28 md:items-start md:p-3",
                        isSelected && "bg-accent",
                        !isSameMonth(day, cursor) && "text-muted-foreground/50",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-8 items-center justify-center rounded-full font-serif text-lg",
                          isToday && "ring-2 ring-primary text-primary",
                        )}
                      >
                        {format(day, "d")}
                      </span>
                      {dayMeetings.length > 0 && (
                        <>
                          <span className="flex gap-1 md:hidden" aria-hidden="true">
                            {dayMeetings.slice(0, 3).map((meeting) => (
                              <span key={meeting.id} className="size-1.5 rounded-full bg-cobalt" />
                            ))}
                          </span>
                          <span className="hidden w-full flex-col gap-1 md:flex" aria-hidden="true">
                            {dayMeetings.slice(0, 2).map((meeting) => (
                              <span
                                key={meeting.id}
                                className="flex min-w-0 items-center gap-1.5 text-xs text-foreground"
                              >
                                <span className="size-1.5 shrink-0 rounded-full bg-cobalt" />
                                <span className="truncate">
                                  {meeting.time} {meeting.team}
                                </span>
                              </span>
                            ))}
                            {dayMeetings.length > 2 && (
                              <span className="text-xs text-muted-foreground">
                                +{dayMeetings.length - 2} more
                              </span>
                            )}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="grid border-t border-foreground md:grid-cols-7 md:border-l md:border-border md:border-t-foreground">
              {days.map((day) => {
                const dayMeetings = meetingsOn(meetings, day);
                const isToday = isSameDay(day, today);
                const isSelected = isSameDay(day, selected);
                return (
                  <div
                    key={dateKey(day)}
                    className={cn(
                      "border-b border-border md:min-h-96 md:border-r",
                      isSelected && "bg-accent",
                    )}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={format(day, "EEEE d MMMM yyyy")}
                      onClick={() => selectDay(day)}
                      className="flex w-full cursor-pointer items-center gap-3 p-3 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt md:flex-col md:items-start md:gap-1"
                    >
                      <span className="eyebrow text-muted-foreground">{format(day, "EEE")}</span>
                      <span
                        className={cn(
                          "flex size-9 items-center justify-center rounded-full font-serif text-xl",
                          isToday && "ring-2 ring-primary text-primary",
                        )}
                      >
                        {format(day, "d")}
                      </span>
                    </button>
                    <ul className="flex flex-col gap-2 px-3 pb-3">
                      {dayMeetings.map((meeting) => (
                        <li
                          key={meeting.id}
                          className="border-l-2 border-cobalt bg-card px-2.5 py-2 text-xs"
                        >
                          <p className="font-medium text-cobalt">{meeting.time}</p>
                          <p className="mt-0.5 font-light">{meeting.team}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <aside aria-label="Selected day" className="lg:border-l lg:border-border lg:pl-12">
          <p className="eyebrow text-muted-foreground">{format(selected, "EEEE")}</p>
          <h2 className="mt-3 text-4xl">{format(selected, "d MMMM")}</h2>

          {selectedMeetings.length === 0 ? (
            <p className="mt-8 font-light text-muted-foreground">
              Nothing in the diary. The day is yours.
            </p>
          ) : (
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {selectedMeetings.map((meeting) => (
                <li key={meeting.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-5">
                  <p className="font-serif text-2xl text-cobalt">{meeting.time}</p>
                  <div className="min-w-0">
                    <p className="font-serif text-xl">{meeting.topic}</p>
                    <p className="mt-1 text-sm font-light text-muted-foreground">
                      with {meeting.person}
                    </p>
                    <span className="eyebrow mt-3 inline-block bg-saffron px-2 py-1 text-saffron-foreground">
                      {meeting.team}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <Button
            className="eyebrow mt-8 h-12 w-full"
            onClick={() => onBookingChange(true)}
          >
            Book a meeting
          </Button>
          <p className="mt-4 text-xs font-light text-muted-foreground">
            These are sample meetings. New bookings stay until you leave the page.
          </p>
        </aside>
      </div>

      <Dialog open={booking} onOpenChange={onBookingChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif text-3xl font-normal">Book a meeting</DialogTitle>
            <DialogDescription>Tell us who you would like to meet, and when.</DialogDescription>
          </DialogHeader>
          <BookingForm key={dateKey(selected)} defaultDate={dateKey(selected)} onSubmit={addMeeting} />
        </DialogContent>
      </Dialog>
    </>
  );
}

const PEOPLE: Record<Team, string> = {
  Editors: "Ines Moreau",
  Stylists: "Tomás Reyes",
  "Photo Desk": "Mei Tanaka",
  Partnerships: "Samuel Okoro",
};

function BookingForm({
  defaultDate,
  onSubmit,
}: {
  defaultDate: string;
  onSubmit: (meeting: Meeting) => void;
}) {
  const [team, setTeam] = useState<Team>("Editors");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const name = text("name");
    onSubmit({
      id: `booked-${Date.now()}`,
      date: text("date"),
      time: text("time"),
      team,
      person: `${PEOPLE[team]} · booked by ${name}`,
      topic: text("topic"),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-2 grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="booking-name">Your name</Label>
        <Input id="booking-name" name="name" required maxLength={80} autoComplete="name" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="booking-team">Team to meet</Label>
        <Select value={team} onValueChange={(value) => setTeam(value as Team)}>
          <SelectTrigger id="booking-team">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TEAMS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="booking-date">Date</Label>
          <Input id="booking-date" name="date" type="date" required defaultValue={defaultDate} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="booking-time">Time</Label>
          <Input id="booking-time" name="time" type="time" required defaultValue="10:00" />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="booking-topic">Topic</Label>
        <Input id="booking-topic" name="topic" required maxLength={120} />
      </div>
      <Button type="submit" className="eyebrow mt-2 h-12">
        Confirm booking
      </Button>
    </form>
  );
}
