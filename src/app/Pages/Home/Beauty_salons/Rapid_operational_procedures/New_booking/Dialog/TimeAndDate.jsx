'use client'
import { Dialog } from '@mui/material'
import { DatePicker, LocalizationProvider, TimePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import 'dayjs/locale/ar'
import React from 'react'
import { useTranslation } from 'react-i18next'

function TimeAndDate({
  dateTimeOpen,
  setDateTimeOpen,
  isLtr,
  tempDate,
  setTempDate,
  tempTime,
  setTempTime,
  handleConfirmDateTime,
}) {
  const {t} = useTranslation()
  return (
    <>
      <Dialog
        open={dateTimeOpen}
        onClose={() => setDateTimeOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { borderRadius: '8px', overflow: 'hidden' },
        }}
      >
        <div className="bg-white p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#E3E8EF] pb-3">
            <h2 className="text-[#171202] text-lg font-medium">
              {t("Select date and time")}
            </h2>
            <button
              type="button"
              onClick={() => setDateTimeOpen(false)}
              className="text-[#697586] hover:text-[#171202] text-xl leading-none cursor-pointer px-1"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <LocalizationProvider
            dateAdapter={AdapterDayjs}
            adapterLocale={isLtr ? 'en' : 'ar'}
          >
            <div className="flex flex-col gap-4">
              <DatePicker
                label={t("Date")}
                value={tempDate}
                onChange={(newValue) => setTempDate(newValue)}
                slotProps={{
                  textField: { fullWidth: true },
                }}
              />
              <TimePicker
                label={t("Time")}
                value={tempTime}
                onChange={(newValue) => setTempTime(newValue)}
                slotProps={{
                  textField: { fullWidth: true },
                }}
              />
            </div>
          </LocalizationProvider>

          <div className="flex justify-end gap-3 pt-2">
            
            <button
              type="button"
              onClick={handleConfirmDateTime}
              className="px-5 py-2.5 bg-primary text-white rounded-3px text-sm cursor-pointer hover:opacity-90"
            >
              {t("confirmation")}
            </button>
            <button
              type="button"
              onClick={() => setDateTimeOpen(false)}
              className="px-5 py-2.5 border border-[#CDD5DF] text-[#364152] rounded-3px text-sm cursor-pointer hover:bg-gray-50"
            >
              {t("cancel")}
            </button>
          </div>
        </div>
      </Dialog>    
    </>
  )
}

export default TimeAndDate