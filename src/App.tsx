import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Layout } from "@/components/layout/Layout"
import { Home } from "@/pages/Home"
import { About } from "@/pages/About"
import { Services } from "@/pages/Services"
import { ServiceDetail } from "@/pages/ServiceDetail"
import { WhoWeSupport } from "@/pages/WhoWeSupport"
import { SupportAreaDetail } from "@/pages/SupportAreaDetail"
import { Referrals } from "@/pages/Referrals"
import { News } from "@/pages/News"
import { NewsDetail } from "@/pages/NewsDetail"
import { Contact } from "@/pages/Contact"
import { Legal } from "@/pages/Legal"
import { NotFound } from "@/pages/NotFound"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="who-we-support" element={<WhoWeSupport />} />
          <Route path="who-we-support/:slug" element={<SupportAreaDetail />} />
          <Route path="referrals" element={<Referrals />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<NewsDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal kind="privacy" />} />
          <Route path="terms" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
