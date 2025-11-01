import { Trophy, ChevronLeft, ChevronRight, FileText, Check } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

interface DayPill {
  day: string
  date: number
  hasCheck: boolean
  isHighlighted: boolean
}

interface AchievementCardProps {
  sessionNumber: number
  message: string
  currentMonth: string
  currentYear: number
  goal: string
  weekDays: DayPill[]
  notesPlaceholder?: string
}

export function AchievementCard({
  sessionNumber,
  message,
  currentMonth,
  currentYear,
  goal,
  weekDays,
  notesPlaceholder = "Jot down anything you'd like to bring up before or after your session. Only you can see or delete these notes.",
}: AchievementCardProps) {
  const getSessionText = (num: number) => {
    const ordinals = [
      "First",
      "Second",
      "Third",
      "Fourth",
      "Fifth",
      "Sixth",
      "Seventh",
      "Eighth",
      "Ninth",
      "Tenth",
    ]
    return num <= 10 ? `${ordinals[num - 1]} session` : `${num}th session`
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Achievement Section */}
      <Card className="p-10 border border-[#E0E0E0] shadow-[0px_10px_40px_0px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col gap-10">
          {/* Icon and Text Row */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-6">
              {/* Trophy Icon */}
              <div className="w-16 h-16 flex items-center justify-center bg-[#BFD962] rounded-full">
                <Trophy className="w-10 h-10 text-[#85B831]" strokeWidth={1.5} />
              </div>

              {/* Text Content */}
              <div className="flex flex-col">
                <h3 className="text-base font-medium leading-[1.5em]">
                  {getSessionText(sessionNumber)}
                </h3>
                <p className="text-base leading-[1.5em] text-black">
                  {message}
                </p>
              </div>
            </div>

            {/* Progress Bar Section */}
            <div className="flex flex-col gap-8">
              {/* Custom Segmented Progress Bar */}
              <div className="flex items-center -gap-[2px] w-full">
                <div className="w-3 h-3 rounded-full bg-[#BFD962]" />
                <div className="flex-1 h-1 bg-[#BFD962]" />
                <div className="w-3 h-3 rounded-full bg-[#BFD962]" />
                <div className="flex-1 h-1 bg-[#BFD962]" />
                <div className="w-3 h-3 rounded-full bg-[#BFD962]" />
                <div className="flex-1 h-1 bg-[#BFD962]" />
                <div className="w-5 h-5 rounded-full border-2 border-[#E0E0E0] bg-white" />
                <div className="w-20 h-1 bg-[#E0E0E0]" />
              </div>
            </div>
          </div>

          {/* Calendar Section */}
          <div className="flex flex-col gap-6">
            {/* Date Header and Goal */}
            <div className="flex flex-col gap-2">
              {/* Date Navigation */}
              <div className="flex items-center justify-center gap-2.5">
                <h4 className="text-xl font-medium leading-[1em]">
                  {currentMonth}, {currentYear}
                </h4>
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                    <ChevronLeft className="h-4 w-4 text-[#8A8987]" strokeWidth={1.5} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                    <ChevronRight className="h-4 w-4 text-[#8A8987]" strokeWidth={1.5} />
                  </Button>
                </div>
              </div>

              {/* Goal Row */}
              <div className="flex items-center gap-2 w-[440px]">
                <Checkbox
                  checked
                  className="h-5 w-5 border-[#9CBD25] data-[state=checked]:bg-[#9CBD25] data-[state=checked]:text-white"
                />
                <span className="text-sm leading-[1.5em]">{goal}</span>
                <button className="ml-auto text-sm leading-[1.5em] text-[#425DB6]">
                  Edit
                </button>
              </div>
            </div>

            {/* Calendar Pills */}
            <div className="flex gap-2">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className={`flex-1 flex flex-col items-center gap-0.5 p-2 rounded-xl ${
                    day.isHighlighted
                      ? "bg-[#BFD962]"
                      : day.hasCheck
                      ? "bg-[rgba(226,242,199,0.5)]"
                      : "bg-white border border-[#E0E0E0]"
                  }`}
                >
                  {/* Checkmark */}
                  {day.hasCheck && (
                    <div className="py-1">
                      <Check className="h-[5.5px] w-[5.5px] text-[#85B831]" strokeWidth={1} />
                    </div>
                  )}

                  {/* Day Label */}
                  <span className="text-xs leading-[1.5em] text-center text-[#7F7F7F]">
                    {day.day}
                  </span>

                  {/* Date Number */}
                  <span
                    className={`text-lg leading-[1.5em] text-center ${
                      day.isHighlighted ? "text-black" : "text-black"
                    }`}
                  >
                    {day.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Notes Section */}
      <Card className="flex gap-4 p-4 pb-6 border border-[#E0E0E0]">
        <div className="flex flex-col gap-4 w-[408px]">
          {/* Notes Header */}
          <div className="flex gap-2">
            <div className="p-1">
              <FileText className="h-4 w-4" strokeWidth={1.2} />
            </div>
            <span className="text-base leading-[1.5em]">Your notes</span>
          </div>

          {/* Notes Content */}
          <div className="flex gap-3">
            <p className="text-sm leading-[1.5em] text-[#7F7F7F]">
              {notesPlaceholder}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
