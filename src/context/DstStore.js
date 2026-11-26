import { create } from 'zustand'

/**
 * DST Dashboard Store — Zustand
 * Loads JSON data files produced by the ETL script (dst_etl.py).
 * Controls selectedFY filter state and data caching.
 */
const useDstStore = create((set, get) => ({
  // Loading & Error States
  loading: true,
  error: null,
  config: null,

  // 23 Raw Datasets
  rawSOF43: null,
  rawSOF42: null,
  rawSOF39: null,
  rawSOF22_1: null,
  rawSOF22_2: null,
  rawG20: null,
  rawG19: null,
  rawG01: null,
  rawG02: null,
  rawG11: null,
  rawG12: null,
  rawG13: null,
  rawG10: null,
  rawG14: null,
  rawG18: null,
  rawG18_2: null,
  rawSOF30: null,
  rawSOF30_2: null,
  rawSOF14: null,
  rawSOF14_2: null,
  rawSOF14_3: null,
  rawSOF44: null,
  rawG16: null,

  // Selected Financial Year Filter (Pages 2-6)
  selectedFY: null,

  // Actions
  initData: async () => {
    try {
      set({ loading: true, error: null })

      const sheetFiles = [
        'SOF-43', 'SOF-42', 'SOF-39', 'SOF-22_1', 'SOF-22_2',
        'G-20', 'G-19', 'G-01', 'G-02', 'G-11',
        'G-12', 'G-13', 'G-10', 'G-14', 'G-18',
        'G-18_2', 'SOF-30', 'SOF-30_2', 'SOF-14', 'SOF-14_2',
        'SOF-14_3', 'SOF-44', 'G-16', 'dstConfig'
      ]

      const responses = await Promise.all(
        sheetFiles.map(f => fetch(`/data/${f}.json`))
      )

      const failedIdx = responses.findIndex(r => !r.ok)
      if (failedIdx !== -1) {
        throw new Error(`Failed to load /data/${sheetFiles[failedIdx]}.json`)
      }

      const [
        rawSOF43, rawSOF42, rawSOF39, rawSOF22_1, rawSOF22_2,
        rawG20, rawG19, rawG01, rawG02, rawG11,
        rawG12, rawG13, rawG10, rawG14, rawG18,
        rawG18_2, rawSOF30, rawSOF30_2, rawSOF14, rawSOF14_2,
        rawSOF14_3, rawSOF44, rawG16, config
      ] = await Promise.all(responses.map(r => r.json()))

      set({
        rawSOF43, rawSOF42, rawSOF39, rawSOF22_1, rawSOF22_2,
        rawG20, rawG19, rawG01, rawG02, rawG11,
        rawG12, rawG13, rawG10, rawG14, rawG18,
        rawG18_2, rawSOF30, rawSOF30_2, rawSOF14, rawSOF14_2,
        rawSOF14_3, rawSOF44, rawG16, config,
        loading: false,
      })
    } catch (err) {
      console.error('DST Store init error:', err)
      set({ error: err.message, loading: false })
    }
  },

  setFY: (fy) => set((state) => ({
    // Clicking active FY deselects it (null = nothing emphasized)
    selectedFY: state.selectedFY === fy ? null : fy
  })),

  resetFilters: () => set({ selectedFY: null }),
}))

export default useDstStore
