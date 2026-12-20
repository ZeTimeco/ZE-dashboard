'use client'
import { Dialog } from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import 'leaflet/dist/leaflet.css'

const DEFAULT_CENTER = [24.7136, 46.6753]

function Map({ open, setOpen, initialLocation, onSelectLocation }) {
  const { t, i18n } = useTranslation()
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markerRef = useRef(null)

  const [selectedCoords, setSelectedCoords] = useState(
    initialLocation?.lat && initialLocation?.lng
      ? { lat: initialLocation.lat, lng: initialLocation.lng }
      : null
  )
  const [selectedAddress, setSelectedAddress] = useState(initialLocation?.address || '')
  const [loadingAddress, setLoadingAddress] = useState(false)

  useEffect(() => {
    if (!open) return
    if (initialLocation?.lat && initialLocation?.lng) {
      setSelectedCoords({ lat: initialLocation.lat, lng: initialLocation.lng })
    }
    if (initialLocation?.address !== undefined) {
      setSelectedAddress(initialLocation.address)
    }
  }, [open, initialLocation])

  useEffect(() => {
    if (!open) return

    let cancelled = false
    let map = null

    const initMap = async () => {
      const L = (await import('leaflet')).default
      if (cancelled || !mapContainerRef.current) return

      const startLat = initialLocation?.lat || DEFAULT_CENTER[0]
      const startLng = initialLocation?.lng || DEFAULT_CENTER[1]

      map = L.map(mapContainerRef.current).setView([startLat, startLng], 13)
      mapInstanceRef.current = map

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map)

      const pinIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `<div style="width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#C69C2E" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3" fill="#ffffff"/>
          </svg>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
      })

      const placeMarker = async (lat, lng) => {
        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng])
        } else {
          markerRef.current = L.marker([lat, lng], { icon: pinIcon }).addTo(map)
        }

        setSelectedCoords({ lat, lng })
        setLoadingAddress(true)
        try {
          const lang = i18n?.language?.startsWith('en') ? 'en' : 'ar'
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=${lang}`
          )
          const data = await res.json()
          if (!cancelled) {
            setSelectedAddress(data?.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`)
          }
        } catch {
          if (!cancelled) {
            setSelectedAddress(`${lat.toFixed(6)}, ${lng.toFixed(6)}`)
          }
        } finally {
          if (!cancelled) {
            setLoadingAddress(false)
          }
        }
      }

      if (initialLocation?.lat && initialLocation?.lng) {
        markerRef.current = L.marker([initialLocation.lat, initialLocation.lng], {
          icon: pinIcon,
        }).addTo(map)
      }

      map.on('click', (e) => {
        placeMarker(e.latlng.lat, e.latlng.lng)
      })

      setTimeout(() => {
        map?.invalidateSize()
      }, 150)
    }

    initMap()

    return () => {
      cancelled = true
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      markerRef.current = null
    }
  }, [open, i18n?.language])

  const handleConfirm = () => {
    if (selectedCoords) {
      onSelectLocation?.({
        lat: selectedCoords.lat,
        lng: selectedCoords.lng,
        address: selectedAddress || `${selectedCoords.lat.toFixed(6)}, ${selectedCoords.lng.toFixed(6)}`,
      })
    }
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: '8px', overflow: 'hidden' },
      }}
    >
      <div className="bg-white p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-[#E3E8EF] pb-3">
          <h2 className="text-[#171202] text-lg font-medium">
            {t("Address and Street")}
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="text-[#697586] hover:text-[#171202] text-xl leading-none cursor-pointer px-1"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div
          ref={mapContainerRef}
          className="w-full h-96 rounded-3px border border-[#CDD5DF] overflow-hidden"
        />

        <div className="text-sm text-[#364152] bg-[#F8FAFC] border border-[#E3E8EF] rounded-3px px-3 py-2 min-h-10 flex items-center">
          {loadingAddress
            ? t("Loading...")
            : selectedAddress || t("Click on the map to select location")}
        </div>

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            disabled={!selectedCoords || loadingAddress}
            onClick={handleConfirm}
            className="px-5 py-2.5 bg-primary text-white rounded-3px text-sm cursor-pointer hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("confirmation")}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="px-5 py-2.5 border border-[#CDD5DF] text-[#364152] rounded-3px text-sm cursor-pointer hover:bg-gray-50"
          >
            {t("cancel")}
          </button>
        </div>
      </div>
    </Dialog>
  )
}

export default Map
