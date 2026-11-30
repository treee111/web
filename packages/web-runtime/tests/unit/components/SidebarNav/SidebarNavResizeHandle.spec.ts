import { defaultPlugins, mount } from '@opencloud-eu/web-test-helpers'
import { useSidebarNavStore } from '@opencloud-eu/web-pkg'
import SidebarNavResizeHandle from '../../../../src/components/SidebarNav/SidebarNavResizeHandle.vue'

const grip = '.oc-sidebar-nav-resize-handle'
const defaultWidth = 230
const maxWidth = 395

describe('SidebarNavResizeHandle', () => {
  it('makes the nav wider while its edge gets dragged', async () => {
    const { wrapper, store } = getWrapper()
    await wrapper.find(grip).trigger('pointerdown', { button: 0, clientX: 230 })
    await wrapper.find(grip).trigger('pointermove', { clientX: 300 })

    expect(store.width).toBe(defaultWidth + 70)
  })
  it.each([
    { name: 'not wider than the limit', clientX: 900, width: maxWidth },
    { name: 'not narrower than its default width', clientX: 100, width: defaultWidth }
  ])('gets $name', async ({ clientX, width }) => {
    const { wrapper, store } = getWrapper()
    await wrapper.find(grip).trigger('pointerdown', { button: 0, clientX: 230 })
    await wrapper.find(grip).trigger('pointermove', { clientX })
    expect(store.width).toBe(width)
  })
  it('can be dragged back to the default width', async () => {
    const { wrapper, store } = getWrapper()
    await wrapper.find(grip).trigger('pointerdown', { button: 0, clientX: 230 })
    await wrapper.find(grip).trigger('pointermove', { clientX: 380 })
    await wrapper.find(grip).trigger('pointerup')
    await wrapper.find(grip).trigger('pointerdown', { button: 0, clientX: 380 })
    await wrapper.find(grip).trigger('pointermove', { clientX: 200 })
    expect(store.width).toBe(defaultWidth)
  })
  it.each(['pointerup', 'pointercancel', 'lostpointercapture'])('stops on %s', async (type) => {
    const { wrapper, store } = getWrapper()
    await wrapper.find(grip).trigger('pointerdown', { button: 0, clientX: 230 })
    await wrapper.find(grip).trigger(type)
    await wrapper.find(grip).trigger('pointermove', { clientX: 300 })
    expect(store.width).toBe(defaultWidth)
  })
  it('only reacts to the primary button', async () => {
    const { wrapper, store } = getWrapper()
    await wrapper.find(grip).trigger('pointerdown', { button: 2, clientX: 230 })
    await wrapper.find(grip).trigger('pointermove', { clientX: 300 })
    expect(store.width).toBe(defaultWidth)
  })
  it('gets wider towards the content in a right-to-left layout', async () => {
    const { wrapper, store } = getWrapper()
    document.documentElement.dir = 'rtl'
    await wrapper.find(grip).trigger('pointerdown', { button: 0, clientX: 1000 })
    await wrapper.find(grip).trigger('pointermove', { clientX: 940 })
    document.documentElement.dir = ''
    expect(store.width).toBe(defaultWidth + 60)
  })
})

function getWrapper() {
  const wrapper = mount(SidebarNavResizeHandle, {
    global: { plugins: [...defaultPlugins({ piniaOptions: { stubActions: false } })] }
  })
  return { wrapper, store: useSidebarNavStore() }
}
