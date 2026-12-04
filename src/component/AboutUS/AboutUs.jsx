import React from 'react'
import { useSiteContent } from "../../cms/SiteContent";

const AboutUs = () => {
  const content = useSiteContent("about-us");
  return (
    <>
        <section className="about-us-page" style={{ maxWidth: 1120, margin: "0 auto", padding: "90px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center", gap: 42 }}>
          <div><p className="popular-h1-span">Pangaea Pathways</p><h1 className="popular-h1">{content.title}</h1><p style={{ color: "#536078", lineHeight: 1.8, whiteSpace: "pre-line" }}>{content.description}</p></div>
          <img src={content.image} alt={content.title} style={{ width: "100%", borderRadius: 22, objectFit: "cover" }} />
        </section>
    </>
  )
}

export default AboutUs
