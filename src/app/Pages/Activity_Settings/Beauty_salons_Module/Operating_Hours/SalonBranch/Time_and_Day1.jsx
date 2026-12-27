'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LocalizationProvider, MobileTimePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import 'dayjs/locale/ar'

const days = [
  { id: 7, name: 'Saturday' },
  { id: 1, name: 'Sunday' },
  { id: 2, name: 'Monday' },
  { id: 3, name: 'Tuesday' },
  { id: 4, name: 'Wednesday' },
  { id: 5, name: 'Thursday' },
  { id: 6, name: 'Friday' },
]

const checkboxClass =
  "w-4 h-4 appearance-none border border-[#E3E8EF] rounded-[3px] bg-white cursor-pointer relative checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-[10px] checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2"

const allDayFrom = () => dayjs().hour(12).minute(0).second(0)
const allDayTo = () => dayjs().hour(23).minute(59).second(0)

function TimeField({ value, onChange, locale }) {
  const [open, setOpen] = useState(false)
  const label = value ? value.locale(locale).format('hh:mm A') : '--:--'

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-11 w-full items-center justify-between rounded-lg border border-[#E3E8EF] bg-[#F8FAFC] px-3 cursor-pointer"
      >
        <span dir="ltr" className="text-sm text-[#364152]">{label}</span>
        <img src="/images/icons/clock-gray.svg" alt="" className="w-4 h-4" />
      </button>
      <MobileTimePicker
        open={open}
        onClose={() => setOpen(false)}
        value={value}
        onChange={onChange}
        ampm
        views={['hours', 'minutes']}
        slotProps={{
          textField: {
            sx: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0, pointerEvents: 'none' },
          },
        }}
      />
    </div>
  )
}

function Time_and_Day1() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language?.startsWith('ar') ? 'ar' : 'en'

  const [selectedDays, setSelectedDays] = useState([])
  const [allDays, setAllDays] = useState(false)
  const [allTime, setAllTime] = useState(false)
  const [timeSlots, setTimeSlots] = useState([{ id: 1, from: null, to: null }])
  const [savedPeriods, setSavedPeriods] = useState({})

  const handleAllDays = (checked) => {
    setAllDays(checked)
    setSelectedDays(checked ? days.map((day) => day.id) : [])
  }

  const toggleDay = (dayId) => {
    setSelectedDays((prev) => {
      const updated = prev.includes(dayId) ? prev.filter((id) => id !== dayId) : [...prev, dayId]
      setAllDays(updated.length === days.length)
      return updated
    })
  }

  const handleAllTime = (checked) => {
    setAllTime(checked)
    if (checked) {
      setTimeSlots([{ id: Date.now(), from: allDayFrom(), to: allDayTo() }])
    } else {
      setTimeSlots([{ id: Date.now(), from: null, to: null }])
    }
  }

  const addTimeSlotRow = () => {
    setAllTime(false)
    setTimeSlots((prev) => [...prev, { id: Date.now() + Math.random(), from: null, to: null }])
  }

  const removeTimeSlotRow = (slotId) => {
    setTimeSlots((prev) => (prev.length > 1 ? prev.filter((s) => s.id !== slotId) : prev))
  }

  const updateTimeSlot = (slotId, field, value) => {
    setAllTime(false)
    setTimeSlots((prev) =>
      prev.map((slot) => (slot.id === slotId ? { ...slot, [field]: value } : slot))
    )
  }

  const addPeriod = () => {
    const validSlots = timeSlots.filter((slot) => slot.from && slot.to)
    if (validSlots.length === 0 || selectedDays.length === 0) return

    setSavedPeriods((prev) => {
      const next = { ...prev }
      selectedDays.forEach((dayId) => {
        const list = next[dayId] ? [...next[dayId]] : []
        validSlots.forEach((slot) => {
          const isDuplicate = list.some(
            (item) =>
              item.from.format('HH:mm') === slot.from.format('HH:mm') &&
              item.to.format('HH:mm') === slot.to.format('HH:mm')
          )
          if (!isDuplicate) {
            list.push({ id: Date.now() + Math.random(), from: slot.from, to: slot.to })
          }
        })
        next[dayId] = list
      })
      return next
    })

    setTimeSlots([{ id: Date.now(), from: null, to: null }])
    setAllTime(false)
  }

  const removePeriod = (dayId, periodId) => {
    setSavedPeriods((prev) => {
      const list = (prev[dayId] || []).filter((period) => period.id !== periodId)
      const next = { ...prev }
      if (list.length === 0) delete next[dayId]
      else next[dayId] = list
      return next
    })
  }

  const formatTime = (value) => (value ? value.locale(locale).format('hh:mm A') : '')

  return (
    <>
    <p className="text-lg text-[#0F022E]">{t('Available days and times')}</p>
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={locale}>
      <section className="flex flex-col gap-4   rounded-3px mb-3">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg text-[#697586]">{t('days')}</p>
            <label className="flex shrink-0 items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={allDays}
                onChange={(event) => handleAllDays(event.target.checked)}
                className={checkboxClass}
              />
              <span className="text-base text-[#364152]">{t('All days')}</span>
            </label>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            {days.map((day) => {
              const selected = selectedDays.includes(day.id)
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => toggleDay(day.id)}
                  className={`h-10 min-w-0 flex-1 rounded-3px border text-sm cursor-pointer transition-colors duration-200 ${
                    selected
                      ? 'border-primary bg-white text-primary'
                      : 'border-[#E3E8EF] bg-white text-[#9AA4B2] hover:border-[#CDD5DF]'
                  }`}
                >
                  {t(day.name)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg text-[#697586]">{t('the time')}</p>
            <label className="flex shrink-0 items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={allTime}
                onChange={(event) => handleAllTime(event.target.checked)}
                className={checkboxClass}
              />
              <span className="text-base text-[#364152]">{t('All the time')}</span>
            </label>
          </div>
          <div className="flex flex-col gap-3">
            {timeSlots.map((slot) => (
              <div key={slot.id} className="flex items-center gap-3 w-full">
                <div className="grid grid-cols-2 gap-4 flex-1">
                  <div className="flex items-center gap-2 w-full">
                    <span className="shrink-0 text-sm text-[#697586]">{t('From')}</span>
                    <TimeField
                      value={slot.from}
                      locale={locale}
                      onChange={(value) => updateTimeSlot(slot.id, 'from', value)}
                    />
                  </div>
                  <div className="flex items-center gap-2 w-full">
                    <span className="shrink-0 text-sm text-[#697586]">{t('To')}</span>
                    <TimeField
                      value={slot.to}
                      locale={locale}
                      onChange={(value) => updateTimeSlot(slot.id, 'to', value)}
                    />
                  </div>
                </div>
                {timeSlots.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTimeSlotRow(slot.id)}
                    className="shrink-0 h-11 w-11 flex items-center justify-center rounded-lg border border-[#E3E8EF] text-[#D92D20] hover:bg-red-50 cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addTimeSlotRow}
              className="w-fit text-xs text-primary font-medium flex items-center gap-1 cursor-pointer hover:underline"
            >
              <span className="text-base leading-none">+</span>
              {t('Add another time')}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={addPeriod}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-3px border border-primary text-sm text-primary cursor-pointer "
        >
          <span className="text-lg leading-none">+</span>
          {t('Add period')}
        </button>

        <div className="flex flex-col gap-3 ">
          <p className="text-sm text-[#697586]">{t('Added periods')}</p>
          {days.map((day) => {
            const periods = savedPeriods[day.id]
            if (!periods?.length) return null
            return (
              <div
                key={day.id}
                className="flex flex-col gap-1 justify-center  rounded-lg  border border-[#E3E8EF] px-4 py-3"
              >
                <p className="shrink-0 text-sm text-[#364152]">{t(day.name)}</p>
                <div className="flex flex-wrap gap-2">
                  {periods.map((period) => (
                    <span
                      key={period.id}
                      className="inline-flex h-8 items-center gap-2 rounded-full bg-[#F2F4F7] px-3 text-xs text-[#364152]"
                    >
                      <span dir="ltr">
                        {formatTime(period.from)} – {formatTime(period.to)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removePeriod(day.id, period.id)}
                        className="flex h-4 w-4 items-center justify-center rounded-full text-[#697586] text-sm leading-none cursor-pointer"
                      >
                        <img src="/images/icons/delete Red.svg" alt="" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </LocalizationProvider>
    </>
  )
}

export default Time_and_Day1
