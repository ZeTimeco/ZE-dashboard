'use client'
import { Dialog } from '@mui/material'
import { LocalizationProvider, MobileTimePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import 'dayjs/locale/ar'
import React from 'react'
import { useTranslation } from 'react-i18next'

function TimeAndDate({
  dateTimeOpen,
  setDateTimeOpen,
  isLtr,
  tempFromTime,
  setTempFromTime,
  tempToTime,
  setTempToTime,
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
              {t("Daily working hours")}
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

          <div className="grid grid-cols-2 gap-6 mt-4">
            {/* From Time */}
            <div className="flex flex-col">
              <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={isLtr ? 'en' : 'ar'}>
                <MobileTimePicker
                  label={t("From")}
                  ampm
                  views={["hours", "minutes"]}
                  value={tempFromTime}
                  onChange={(newValue) => setTempFromTime(newValue)}
                  sx={{ width: "100%" }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>

            {/* To Time */}
            <div className="flex flex-col">
              <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={isLtr ? 'en' : 'ar'}>
                <MobileTimePicker
                  label={t("To")}
                  ampm
                  views={["hours", "minutes"]}
                  value={tempToTime}
                  minTime={tempFromTime || undefined}
                  onChange={(newValue) => setTempToTime(newValue)}
                  sx={{ width: "100%" }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>
          </div>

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