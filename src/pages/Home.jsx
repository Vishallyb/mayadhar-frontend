import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../utils/api'
import Header from '../components/Header'
import Hero from '../components/Hero'
import SearchSection from '../components/SearchSection'
import PropertyCard from '../components/PropertyCard'
import RecommendedProperties from '../components/RecommendedProperties'
import TrendingProjects from '../components/TrendingProjects'
import DeveloperSection from '../components/DeveloperSection'
import TestimonialCards from '../components/TestimonialCards'
import { bhkMatcher } from '../utils/propertySearch'
import { currentPropertyLink } from '../utils/slug'
import { DEFAULT_HEADINGS, mergeHeadings, HeadingText } from '../data/homeHeadings'
import './Home.css'
import Footer from '../components/Footer'
import LeadPopup from '../components/LeadPopup'

const GOLD = '#D4AF37'
const GOLD_DARK = '#B9943A'
const BLACK = '#0A0A0A'

export default function Home(){

  const [banners, setBanners] = useState({
    hero: [],
    slider: [],
    small: []
  })

  const [properties, setProperties] = useState([])
  const [locations, setLocations] = useState([])
  const [offers, setOffers] = useState([])
  const [builders, setBuilders] = useState([])
  const [testimonials, setTestimonials] = useState(undefined) // undefined = loading, null = failed
  const [recommendedCards, setRecommendedCards] = useState([])
  const [brandedFeature, setBrandedFeature] = useState({})
  const [developersContent, setDevelopersContent] = useState({})
  // Admin → Homepage Headings (built-in text until loaded / for empty fields)
  const [headings, setHeadings] = useState(DEFAULT_HEADINGS)
  useEffect(() => {
    API.get('/features/headings').then((r) => setHeadings(mergeHeadings(r.data?.sections))).catch(() => {})
  }, [])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    async function load(){

      try{

        const [
          b,
          p,
          l,
          o,
          bd,
          tm,
          rc,
          bf,
          dv
        ] = await Promise.all([

          API.get('/banners'),

          API.get('/properties'),

          API.get('/locations'),

          API.get('/offers'),

          API.get('/builders')
            .catch(() => ({ data: [] })),

          API.get('/testimonials')
            .catch(() => ({ data: null })),

          API.get('/recommended')
            .catch(() => ({ data: [] })),

          // Admin → Branded Banner ({} = use the built-in content)
          API.get('/features/branded')
            .catch(() => ({ data: {} })),

          // Admin → Developers: section heading + numbers band
          API.get('/features/developers')
            .catch(() => ({ data: {} }))

        ])

        setBanners(b.data)

        setProperties(p.data || [])

        setLocations(l.data)

        setOffers(o.data)

        setBuilders(bd.data || [])

        setTestimonials(tm.data ?? null)

        setRecommendedCards(rc.data || [])

        setBrandedFeature(bf.data || {})

        setDevelopersContent(dv.data || {})

      }catch(e){

        console.error(e)

        setTestimonials((t) => (t === undefined ? null : t))

      }finally{

        setLoading(false)

      }

    }

    load()

  }, [])


  /* ==============================
     PROPERTY DATA
  ============================== */

  const recommended =
    properties
      .filter(
        p => p.category === 'recommended'
      )
      .slice(0, 4)


  const trending =
    properties
      .filter(
        p => p.category === 'trending'
      )
      .slice(0, 4)


  const commercial =
    properties
      .filter(
        p => p.category === 'commercial'
      )
      .slice(0, 4)


  const sco =
    properties
      .filter(
        p => p.category === 'sco'
      )
      .slice(0, 4)


  const upcoming =
    properties
      .filter(
        p => p.category === 'upcoming'
      )
      .slice(0, 4)


  const newlaunch =
    properties
      .filter(
        p => p.category === 'newlaunch'
      )
      .slice(0, 4)


  /* ==============================
     LOADING
  ============================== */

  if(loading){

    return (

      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#fff'
        }}
      >

        <div
          style={{
            textAlign: 'center'
          }}
        >

          <div
            style={{
              width: 48,
              height: 48,
              border: '3px solid #eee',
              borderTopColor: GOLD,
              borderRadius: '50%',
              animation:
                'spin 1s linear infinite',
              margin: '0 auto 12px'
            }}
          />

          <div
            style={{
              fontWeight: 600,
              color: '#6b7280'
            }}
          >
            Loading Mayadhar Estate luxury...
          </div>

          <style>
            {`
              @keyframes spin{
                to{
                  transform:rotate(360deg)
                }
              }
            `}
          </style>

        </div>

      </div>

    )

  }


  /* ==============================
     BHK
  ============================== */

  const bhkData = [

    {
      name: 'Studio',
      sub: 'Apartment',
      dark: false,
      img:
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=500&fit=crop'
    },

    {
      name: '1 BHK',
      sub: 'Homes',
      dark: false,
      img:
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=500&fit=crop'
    },

    {
      name: '2 BHK',
      sub: 'Homes',
      dark: false,
      img:
        'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=500&fit=crop'
    },

    {
      name: '3 BHK',
      sub: 'Homes',
      dark: false,
      img:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=500&fit=crop'
    },

    {
      name: '4 BHK',
      sub: 'Homes',
      dark: false,
      img:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=500&fit=crop'
    },

    {
      name: '5 BHK',
      sub: 'Homes',
      dark: false,
      img:
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=500&fit=crop'
    },

    {
      name: 'Penthouse',
      sub: 'Homes',
      dark: true,
      img:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=500&fit=crop'
    }

  ]


  /* ==============================
     TESTIMONIALS
  ============================== */

  // saved links like /property/p8 → the property's current web address
  const withLinks = (list) => (list || []).map((x) => (x?.link ? { ...x, link: currentPropertyLink(x.link, properties) } : x))

  const testimonialList = testimonials || []

  // live number of listings for each BHK card
  const bhkCount = (name) => {
    const matches = bhkMatcher(name)
    const n = properties.filter(matches).length
    return n ? `${n} ${n === 1 ? 'Property' : 'Properties'}` : 'No listings yet'
  }


  // "Which BHK suits your lifestyle best?" — shown inside TrendingProjects, between
  // Prime Locations and Top Budget Projects (homepage order lives in TrendingProjects' SECTION_ORDER)
  const bhkSection = (
      <section
        className="container hw-bhk-premium-section"
        style={{
          padding: '38px 16px 0'
        }}
      >

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 2
          }}
        >
          <span
            style={{
              width: 42,
              height: 1,
              background: '#D4AF37',
              display: 'inline-block'
            }}
          />
          <span
            style={{
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: '#9A7A22'
            }}
          >
            {headings.bhk.eyebrow}
          </span>
          <span
            style={{
              width: 42,
              height: 1,
              background: '#D4AF37',
              display: 'inline-block'
            }}
          />
        </div>

        <h2
          style={{
            fontSize: 29,
            lineHeight: 1.08,
            fontWeight: 800,
            color: '#102A43',
            margin: '2px 0 3px',
            fontFamily: "'Playfair Display', Georgia, serif",
            letterSpacing: '-.5px'
          }}
        >
          <HeadingText h={headings.bhk} style={{ color: '#9A7418' }} />
        </h2>

        <p
          style={{
            fontSize: 11,
            color: '#64748B',
            margin: 0,
            lineHeight: 1.4
          }}
        >
          {headings.bhk.description}
        </p>

        <div
          className="bhk-grid hw-bhk-premium-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
            gap: 9,
            marginTop: 10,
            overflowX: 'auto',
            paddingBottom: 2
          }}
        >

          {bhkData.slice(0, 6).map((b, i) => {
            const palette = [
              { bg: '#FFF8ED', iconBg: '#FFF0D6', icon: '#A87522' },
              { bg: '#F2F8FD', iconBg: '#DDECF8', icon: '#2871A8' },
              { bg: '#FFF5F6', iconBg: '#FBE0E3', icon: '#C75B66' },
              { bg: '#F3F6FC', iconBg: '#DDE7F7', icon: '#31598C' },
              { bg: '#F2F8F3', iconBg: '#DDEEDC', icon: '#5B7D3C' },
              { bg: '#F6F2FC', iconBg: '#E7DFF7', icon: '#66509A' }
            ][i]

            const icons = ['▦', '▰', '▰', '♟', '◇', '♛']

            return (
              <Link
                key={b.name}
                to={`/search?bhk=${encodeURIComponent(b.name)}`}
                className="hw-bhk-premium-card"
                style={{
                  minWidth: 0,
                  borderRadius: 7,
                  overflow: 'hidden',
                  border: '1px solid #E5E7EB',
                  background: palette.bg,
                  display: 'block',
                  textDecoration: 'none',
                  boxShadow: '0 1px 5px rgba(15,23,42,.04)'
                }}
              >
                <div
                  style={{
                    padding: '8px 8px 7px',
                    minHeight: 103
                  }}
                >
                  <div
                    style={{
                      width: 27,
                      height: 27,
                      borderRadius: '50%',
                      background: palette.iconBg,
                      color: palette.icon,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 15,
                      fontWeight: 900,
                      marginBottom: 7
                    }}
                  >
                    {icons[i]}
                  </div>

                  <div
                    style={{
                      fontSize: 13,
                      lineHeight: 1.1,
                      fontWeight: 800,
                      color: '#183B5B'
                    }}
                  >
                    {b.name}
                  </div>

                  <div
                    style={{
                      fontSize: 8.5,
                      fontWeight: 600,
                      color: '#64748B',
                      marginTop: 2
                    }}
                  >
                    {[b.sub, b.place].filter(Boolean).join(' ')}
                  </div>

                  <div
                    style={{
                      fontSize: 8,
                      color: '#64748B',
                      marginTop: 8
                    }}
                  >
                    {bhkCount(b.name)}
                  </div>
                </div>

                <div
                  style={{
                    height: 143,
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src={b.img}
                    alt={b.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 38,
                      background: 'linear-gradient(to top, rgba(15,23,42,.22), transparent)'
                    }}
                  />
                </div>
              </Link>
            )
          })}

        </div>

      </section>
  )

  return (

    <div
      style={{
        background: '#fcfcfc'
      }}
    >

      {/* =========================================
          HEADER
      ========================================= */}

      <Header />


      {/* =========================================
          HERO + FLOATING SEARCH
      ========================================= */}

      <section
        className="hw-home-hero"
      >

        <Hero
          banners={withLinks(banners.hero)}
        />


        {/* FLOATING SEARCH BOX */}

        <div
          className="hw-search-overlay hw-search-flow"
        >

          <SearchSection />

        </div>

      </section>
{/* recommended properties */}

<RecommendedProperties items={withLinks(recommendedCards)} heading={headings.recommended} />

 {/* =========================================
          TRENDING
      ========================================= */}
<TrendingProjects
  bhkSection={bhkSection}
  headings={headings}
  brandedFeature={brandedFeature}
  properties={properties}
  locations={locations}
  upcoming={upcoming}
  newlaunch={newlaunch}
  offers={offers}
  branded={properties.filter(p => p.category === 'branded').slice(0, 4)}
  luxury={properties.filter(p => p.category === 'luxury').slice(0, 4)}
/>
      {/* <section
        className="container"
        style={{
          padding:
            '28px 16px 0'
        }}
      >

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent:
              'space-between',
            marginBottom: 12
          }}
        >

          <h2
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: '#111'
            }}
          >
            Trending Projects in Chandigarh
          </h2>

          <Link
            to="/search?category=trending"
            style={{
              fontWeight: 700,
              fontSize: 12,
              color: '#fff',
              background: BLACK,
              padding: '7px 12px',
              borderRadius: 20,
              border:
                `1px solid ${GOLD}`
            }}
          >
            View All Projects
          </Link>

        </div>


        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(4,1fr)',
            gap: 14
          }}
          className="grid-4"
        >

          {trending.map(
            p => (
              <PropertyCard
                key={p.id}
                p={p}
              />
            )
          )}

        </div>

      </section> */}


<DeveloperSection builders={builders} properties={properties} content={developersContent} />

      {/* =========================================
          CUSTOMER TESTIMONIALS - PREMIUM
      ========================================= */}

      {testimonialList?.length > 0 && (
      <section
        className="container hw-testimonials-premium"
        style={{
          padding: '34px 16px 0'
        }}
      >

        


       {/* =========================================
    CUSTOMER TESTIMONIALS
========================================= */}

<section className="container hw-testimonials-premium">

  {/* Heading */}
  <div className="hw-testimonial-heading">

    <div className="hw-testimonial-eyebrow">
      <span></span>
      <strong>{headings.testimonials.eyebrow}</strong>
      <span></span>
    </div>

    <h2>
      <HeadingText h={headings.testimonials} />
    </h2>

    <p>
      {headings.testimonials.description}
    </p>

  </div>


  {/* Testimonial Cards (managed in Admin → Testimonials) */}
  <TestimonialCards items={testimonialList} limit={4} />

</section>

        {/* Slider dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            marginTop: 10
          }}
        >
          {[0, 1, 2, 3].map((d, i) => (
            <span
              key={d}
              style={{
                width: i === 0 ? 7 : 6,
                height: i === 0 ? 7 : 6,
                borderRadius: '50%',
                background: i === 0 ? GOLD_DARK : '#D1D5DB',
                display: 'none'
              }}
            />
          ))}
        </div>

      </section>
      )}
      {/* =========================================
          WHY CHOOSE MAYADHAR ESTATE - PREMIUM
      ========================================= */}

      <section
        className="container hw-why-premium-section"
        style={{
          padding: '30px 16px 0'
        }}
      >

        {/* Heading */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 18
          }}
        >

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 4
            }}
          >
            <span
              style={{
                width: 34,
                height: 1,
                background: GOLD,
                display: 'inline-block'
              }}
            />

            <span
              style={{
                fontSize: 10,
                letterSpacing: 2.5,
                fontWeight: 800,
                color: '#9A7A22'
              }}
            >
              {headings.trust.eyebrow}
            </span>

            <span
              style={{
                width: 34,
                height: 1,
                background: GOLD,
                display: 'inline-block'
              }}
            />
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 36,
              lineHeight: 1.08,
              fontWeight: 800,
              color: '#102A43',
              fontFamily: "'Playfair Display', Georgia, serif",
              letterSpacing: '-.4px'
            }}
          >
            <HeadingText h={headings.trust} style={{ color: '#9A7418' }} />
          </h2>

          <p
            style={{
              margin: '5px auto 0',
              maxWidth: 650,
              fontSize: 12,
              lineHeight: 1.5,
              color: '#64748B'
            }}
          >
            {headings.trust.description}
          </p>

        </div>


        {/* Feature cards */}
        <div
          className="hw-why-feature-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 8
          }}
        >

          {[
            {
              no: '01',
              title: '100% Verified Listings',
              desc: 'Every property listing undergoes rigorous physical and legal verification. Genuine photos, accurate pricing, and title ownership put fake listings.',
              icon: '✓',
              iconBg: '#FFF0D2',
              iconColor: '#A66A18',
              bg: '#FFF9EF',
              image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700&h=520&fit=crop'
            },
            {
              no: '02',
              title: 'Direct Builder Rates',
              desc: 'We connect you directly with top-tier developers, ensuring transparent deal structures, best price guarantees, and zero hidden brokerage charges.',
              icon: '◇',
              iconBg: '#E5F0FC',
              iconColor: '#376D9F',
              bg: '#F4F9FD',
              image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&h=520&fit=crop'
            },
            {
              no: '03',
              title: 'Free Guided Site Visits',
              desc: 'Schedule doorstep property site visits with experienced specialists who provide personalized advice tailored to your budget.',
              icon: '♟',
              iconBg: '#DDF0DE',
              iconColor: '#3F7D4C',
              bg: '#F3FAF3',
              image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&h=520&fit=crop'
            }
          ].map(c => (

            <div
              key={c.title}
              className="hw-why-feature-card"
              style={{
                position: 'relative',
                
                minWidth: 0,
                overflow: 'hidden',
                borderRadius: 6,
                border: '1px solid #E5E7EB',
                background: c.bg,
                display: 'flex'
              }}
            >

              {/* Left content */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: '58%',
                  padding: '17px 14px 10px',
                  background: c.bg,
                  clipPath: 'ellipse(90% 78% at 0% 50%)'
                }}
              >

                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: c.iconBg,
                    color: c.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 17,
                    fontWeight: 900,
                    marginBottom: 6
                  }}
                >
                  {c.icon}
                </div>

                <div
                  style={{
                    width: 26,
                    height: 1,
                    background: c.iconColor,
                    opacity: .35,
                    margin: '0 0 5px'
                  }}
                />

                <div
                  style={{
                    fontSize: 15,
                    lineHeight: 1.12,
                    fontWeight: 800,
                    color: '#17324D'
                  }}
                >
                  {c.title}
                </div>

                <div
                  style={{
                    fontSize: 11.2,
                    lineHeight: 1.4,
                    color: '#64748B',
                    marginTop: 5,
                    maxWidth: 170
                  }}
                >
                  {c.desc}
                </div>

                <div
                  style={{
                    position: 'absolute',
                    left: 10,
                    bottom: 2,
                    fontSize: 28,
                    lineHeight: 1,
                    fontWeight: 800,
                    color: c.iconColor,
                    opacity: .20
                  }}
                >
                  {c.no}
                </div>

              </div>

              {/* Right image */}
              <div
                style={{
                  position: 'absolute',
                  inset: '0 0 0 42%',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block'
                  }}
                />
              </div>

            </div>

          ))}

        </div>


        {/* Bottom stats strip */}
        <div
          className="hw-why-stats"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            marginTop: 7,
            background: '#fff',
            border: '1px solid #E8E1D3',
            borderRadius: 5,
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(15,23,42,.05)'
          }}
        >

          {[
            ['25K+', 'Verified Properties', '▦'],
            ['10K+', 'Happy Customers', '♟'],
            ['500+', 'Top Developers', '▦'],
            ['50+', 'Cities Covered', '●'],
            ['24×7', 'Expert Support', '◉']
          ].map((s, i) => (

            <div
              key={s[1]}
              style={{
                minWidth: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '11px 7px',
                borderRight: i < 4 ? '1px solid #E8E1D3' : 'none'
              }}
            >

              <div
                style={{
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  borderRadius: '50%',
                  background: '#FFF7ED',
                  color: GOLD_DARK,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 800
                }}
              >
                {s[2]}
              </div>

              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 12,
                    lineHeight: 1,
                    fontWeight: 800,
                    color: '#17324D'
                  }}
                >
                  {s[0]}
                </div>

                <div
                  style={{
                    fontSize: 10,
                    lineHeight: 1.25,
                    color: '#64748B',
                    marginTop: 2,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {s[1]}
                </div>
              </div>

            </div>

          ))}

        </div>

      </section>




      <Footer />

      <LeadPopup context="Homepage" />


      {/* =========================================
          RESPONSIVE + HERO SEARCH POSITIONING
      ========================================= */}

    </div>

  )

}