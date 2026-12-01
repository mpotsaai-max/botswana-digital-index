import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Business from './pages/Business'
import BusinessProfile from './pages/BusinessProfile'
import Compare from './pages/Compare'
import Corrections from './pages/Corrections'
import Explore from './pages/Explore'
import Home from './pages/Home'
import Industries from './pages/Industries'
import IndustryDetail from './pages/IndustryDetail'
import Insights from './pages/Insights'
import Methodology from './pages/Methodology'
import NotFound from './pages/NotFound'
import Placeholder from './pages/Placeholder'
import Privacy from './pages/Privacy'
import Rankings from './pages/Rankings'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="businesses/:slug" element={<BusinessProfile />} />
        <Route path="industries" element={<Industries />} />
        <Route path="industries/:slug" element={<IndustryDetail />} />
        <Route path="rankings" element={<Rankings />} />
        <Route path="compare" element={<Compare />} />
        <Route path="insights" element={<Insights />} />
        <Route path="about" element={<About />} />
        <Route path="methodology" element={<Methodology />} />
        <Route path="business" element={<Business />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="corrections" element={<Corrections />} />
        <Route
          path="sign-in"
          element={
            <Placeholder
              title="Sign in"
              description="Accounts for businesses and administrators are being built. You do not need an account to browse BDI."
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}