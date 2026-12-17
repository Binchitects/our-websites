import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { Page } from '@/pages/registry'

/** English at the root; Persian under /fa. Page chunks load on demand. */
export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Page key="Home" name="Home" />} />
        <Route path="features" element={<Page key="Features" name="Features" />} />
        <Route path="install" element={<Page key="Install" name="Install" />} />
        <Route path="security" element={<Page key="Security" name="Security" />} />
        <Route path="farzan-arena" element={<Page key="FarzanArena" name="FarzanArena" />} />
        <Route path="privacy" element={<Page key="Privacy" name="Privacy" />} />

        <Route path="fa" element={<Page key="Home" name="Home" />} />
        <Route path="fa/features" element={<Page key="Features" name="Features" />} />
        <Route path="fa/install" element={<Page key="Install" name="Install" />} />
        <Route path="fa/security" element={<Page key="Security" name="Security" />} />
        <Route path="fa/farzan-arena" element={<Page key="FarzanArena" name="FarzanArena" />} />
        <Route path="fa/privacy" element={<Page key="Privacy" name="Privacy" />} />
        <Route path="*" element={<Page key="NotFound" name="NotFound" />} />
      </Route>
    </Routes>
  )
}
