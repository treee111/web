import { defineStore } from 'pinia'
import { ref } from 'vue'

// the width of the sidebar nav, and how wide the user can drag it
const DEFAULT_WIDTH = 230
const MAX_WIDTH = 395

/**
 * State of the sidebar nav for the session, kept when the nav gets rendered again, e.g. after
 * visiting the account page. Nothing gets persisted, a reload starts from scratch.
 */
export const useSidebarNavStore = defineStore('sidebarNav', () => {
  /** the nav items showing their expandable content, by their ids, see NavItem */
  const expandedItemIds = ref(new Set<string>())

  function setItemExpanded(id: string, expanded: boolean) {
    if (expanded) {
      expandedItemIds.value.add(id)
      return
    }
    expandedItemIds.value.delete(id)
  }

  /** the width in pixels, the user can drag the edge of the nav */
  const width = ref(DEFAULT_WIDTH)

  function setWidth(value: number) {
    width.value = Math.round(Math.min(Math.max(value, DEFAULT_WIDTH), MAX_WIDTH))
  }

  return { expandedItemIds, setItemExpanded, width, setWidth }
})

export type SidebarNavStore = ReturnType<typeof useSidebarNavStore>
