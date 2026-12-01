import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="explore"
          element={
            <Placeholder
              title="Explore Businesses"
              description="Search and browse the directory of established businesses in Botswana, by name, industry and location."
            />
          }
        />
        <Route
          path="rankings"
          element={
            <Placeholder
              title="Rankings"
              description="Rankings will appear here only for businesses with enough real evidence. Not enough data is never treated as a poor score."
            />
          }
        />
        <Route
          path="industries"
          element={
            <Placeholder
              title="Industries"
              description="Browse businesses by sector, such as banking, telecommunications, fuel retail and supermarkets."
            />
          }
        />
        <Route
          path="compare"
          element={
            <Placeholder
              title="Compare"
              description="Compare businesses side by side, with the amount and freshness of the evidence shown for each."
            />
          }
        />
        <Route
          path="insights"
          element={
            <Placeholder
              title="Consumer Insights"
              description="Aggregated industry and consumer-experience findings. No private consumer information is ever shown."
            />
          }
        />
        <Route
          path="about"
          element={
            <Placeholder
              title="About BDI"
              description="BDI is an independent consumer intelligence platform for Botswana. Paying for a report never changes a public score or ranking."
            />
          }
        />
        <Route
          path="methodology"
          element={
            <Placeholder
              title="Methodology"
              description="How the Botswana Digital Reputation Index (BDRI) is calculated, which sources are used, and where the limits are."
            />
          }
        />
        <Route
          path="business"
          element={
            <Placeholder
              title="For Businesses"
              description="Optional business profile claiming and detailed reputation reports. Payment never influences public scores."
            />
          }
        />
        <Route
          path="sign-in"
          element={
            <Placeholder
              title="Sign in"
              description="Accounts for businesses and administrators will be added once the database and security are in place."
            />
          }
        />
        <Route
          path="privacy"
          element={
            <Placeholder
              title="Privacy Notice"
              description="How BDI handles data, in line with Botswana's Data Protection Act. This notice will be written and legally reviewed before launch."
            />
          }
        />
        <Route
          path="corrections"
          element={
            <Placeholder
              title="Corrections and Disputes"
              description="A process for businesses and the public to request factual corrections and submit evidence."
            />
          }
        />
      </Route>
    </Routes>
  )
}