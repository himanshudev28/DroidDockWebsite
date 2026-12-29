import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

/** The build prerenders every page into #root, so production hydrates that
 *  markup. `npm run dev` serves an empty #root and renders from scratch. */
export function mount(page: ReactNode) {
  const root = document.getElementById('root')
  if (!root) throw new Error('#root missing from the page shell')
  const app = <StrictMode>{page}</StrictMode>
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
