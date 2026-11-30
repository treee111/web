<template>
  <div
    class="oc-sidebar-nav-resize-handle relative z-40 -mx-1 w-2 shrink-0 cursor-col-resize touch-none"
    aria-hidden="true"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="stop"
    @pointercancel="stop"
    @lostpointercapture="stop"
  />
</template>

<script setup lang="ts">
import { isRtl } from '@opencloud-eu/design-system/helpers'
import { useSidebarNavStore } from '@opencloud-eu/web-pkg'

// the edge between the sidebar nav and the content: dragging it makes the nav wider, up to a limit,
// and back to its default width. the width is kept for the session only. it takes no room, it lies
// over the edge, and only the cursor tells about it.
const sidebarNavStore = useSidebarNavStore()

let dragStart: { x: number; width: number; direction: number } | null = null

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) {
    return
  }
  // no text selection while dragging
  event.preventDefault()
  // the drag goes on over the content, also over the iframe of an app
  const handle = event.currentTarget as HTMLElement
  handle.setPointerCapture?.(event.pointerId)
  dragStart = { x: event.clientX, width: sidebarNavStore.width, direction: isRtl() ? -1 : 1 }
}

function onPointerMove(event: PointerEvent) {
  if (!dragStart) {
    return
  }
  sidebarNavStore.setWidth(dragStart.width + (event.clientX - dragStart.x) * dragStart.direction)
}

function stop() {
  dragStart = null
}
</script>
