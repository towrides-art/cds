import LottieAnimation from "@/components/client/animation/lottie";
import ContactForm from "@/components/client/form/contact";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="section jumbo">
        <div className="background--drop"></div>
        <div className="jumbo--inner">
          <div className="app-container">
            <div className="jumbo--content-wrap">
              <div className="jumbo--header">
                <div className="flex justify-center items-center">
                  <Image
                    src="https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/cds-lifesciences-group-leaf.png?t=2024-10-09T10%3A58%3A56.479Z"
                    alt="CDS Lifesciences Group"
                    width={200}
                    height={85}
                  />
                </div>
                <h1 className="title">{`CDS LifeSciences Group`}</h1>
              </div>
              <div className="jumbo--subtitle">
                <p className="jumbo--text">
                  {`A boutique advisory firm for your licensing, divestitures,`}
                  <br className="hidden md:inline-block" />
                  {` M&A and fundraising solutions.`}
                </p>
              </div>
              <br />
              <div className="jumbo--subtitle">
                <p className="jumbo--text">
                  <strong>{`Our Mission - `}</strong> <br />
                  {`"Focus on Science + Data and Get Deals Done for Clients”`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="section--divider">
        <svg
          className="triangle--show"
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          width="100%"
          height="100"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path className="path--1" d="M0 0 L50 100 L100 0 Z"></path>
          <path className="path--2" d="M50 100 L100 40 L100 0 Z"></path>
        </svg>
      </div>
      <main>
        <section className="section type--centered" id="our-services">
          <div className="section--inner">
            <div className="app-container">
              <div className="section--header">
                <h2 className="title">{`What we do`}</h2>
                <p className="sub--title">{`We provide BD services with a focused approach & speed`}</p>
              </div>
              <div className="grid gap-6 md:gap-10">
                <div className="our--service-item">
                  <div className="animation--wrapper">
                    <LottieAnimation path={`/json/business-target.json`} />
                  </div>
                  <div className="service--content">
                    <div className="content--heading">{`BD Strategy`}</div>
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Pipeline`}</strong>{" "}
                          {`competitiveness & prioritization`}
                        </span>
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Competitive`}</strong>
                          {` intelligence & market landscape`}
                        </span>
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Technical assessment`}</strong>
                          {` of program for BD readiness`}
                        </span>
                      </li>
                      {/* <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Proprietary Model`}</strong>
                        </span>
                      </li> */}
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Asset and Company Valuation`}</strong>
                        </span>
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Website, SEO, PR and BD`}</strong>{" "}
                          {` communication strategies`}
                        </span>
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`AI-BD:`}</strong>{" "}
                          {`Database to search for your AI partner/vendor to enhance your capabilities across all functions e.g. R&D, Clinical, Commercial & Operations`}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="our--service-item">
                  <div className="animation--wrapper">
                    <LottieAnimation path={`/json/singing-contract.json`} />
                  </div>
                  <div className="service--content">
                    <div className="content--heading">{`Deal Execution`}</div>
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Deal Readiness;`}</strong>
                          {` Pitch decks, conference & diligence support, project management, term-sheet preparation, deal comps, deal structuring, negotiations and contract closure`}
                        </span>
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        <span>
                          <strong>{`Business Development;`}</strong>
                          {` In and Out-Licensing, M&A, Asset Divestitures & Fundraising`}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section bg--alt" id="why-us">
          <div className="section--inner">
            <div className="app-container">
              <div>
                <div>
                  <div className="section--header">
                    <h2 className="title">{`Why Us?`}</h2>
                    <p className="sub--title">{`Start with Science and Finish with Business Deal`}</p>
                  </div>
                </div>
                <div>
                  <ul className="list style--numbered">
                    <li>
                      {`Team comes from the Industry - S&P 500 Lifesciences`}
                      <br />
                      {`(Real experience & not brokers)`}
                    </li>
                    <li>
                      {`Significant buy & sell side experience, >$20B deals done`}
                      <br />
                      {`(Knows Buyer's Mindset)`}
                    </li>
                    <li>{`Hit the ground running from day 1 with lean teams - dedicated & economical business model`}</li>
                    <li>{`Deep & real connections with buyers esp. the big pharma players and VC's`}</li>
                    <li>{`Focused approach: quality & not quantity of projects and get the deal done attitude!`}</li>
                    <li>{`One stop shop - Trusted partner from BD strategy to deal execution`}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/**
       * Deal Process
       */}
      <section
        className="section type--centered type--divider"
        id="partnering-process"
      >
        <div className="divider divider--style-1"></div>
        <div className="section--inner">
          <div className="app-container">
            <div className="section--header">
              <h2 className="title">{`Typical Deal Process`}</h2>
            </div>
            <br />
            <div className="section--content">
              <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
                <div className="deal--process-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/planning-and-preparation.svg`}
                      alt={`Planning & Preparation`}
                      fill
                    />
                  </div>
                  <div className="title">{`Planning & Preparation`}</div>
                  <div className="content">
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Portfolio prioritization`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Deal readiness check`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Non-confidential and Confidential pitch deck`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Overall strategy for outreach efforts`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Conference planning`}
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="deal--process-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/market-contact.svg`}
                      alt={`Market Contact`}
                      fill
                    />
                  </div>
                  <div className="title">{`Market Contact`}</div>
                  <div className="content">
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`List of targets`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Launch deal process`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Gauge interest`}
                      </li>

                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Execute CDAs`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Feedback & corrective actions`}
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="deal--process-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/due-diligence.svg`}
                      alt={`Due Diligence`}
                      fill
                    />
                  </div>
                  <div className="title">{`Due Diligence`}</div>
                  <div className="content">
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Data room`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Q&A preparations`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Technical & business calls`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Cross-functional engagement`}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <br />
              <br />
              <div className="grid gap-6 md:grid-cols-2 md:gap-12 lg:max-w-2xl lg:mx-auto lg:grid-cols-2">
                <div className="deal--process-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/negotiation.svg`}
                      alt={`Term-Sheet & Negotiation`}
                      fill
                    />
                  </div>
                  <div className="title">{`Term-Sheet & Negotiation`}</div>
                  <div className="content">
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Valuation`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Term sheet`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Deal comps`}
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="deal--process-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/deal-execution.svg`}
                      alt={`Deal Execution`}
                      fill
                    />
                  </div>
                  <div className="title">{`Deal Execution`}</div>
                  <div className="content">
                    <ul className="list style--1 list-type-none">
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Definitive contract`}
                      </li>

                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Negotiation`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Closing`}
                      </li>
                      <li>
                        <span className="icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            x="0px"
                            y="0px"
                            width="17"
                            viewBox="0 0 17 20"
                            xmlSpace="preserve"
                          >
                            <polyline
                              className="path-arrow"
                              points="7.1,3.9 13,9.8 7.1,15.9 "
                            ></polyline>
                            <rect
                              className="path-line"
                              width="1"
                              height="20"
                            ></rect>
                          </svg>
                        </span>
                        {`Funds flow`}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/**
       * Team Section
       */}
      <section className="section type--centered" id="team">
        <div className="section--inner">
          <div className="app-container">
            <div className="section--header">
              <h2 className="title">{`Our Team`}</h2>
              <p className="sub--title">{`Global and Experienced Team`}</p>
            </div>
            <div className="grid gap-10 md:gap-20 md:grid-cols-2">
              <div className="team--item">
                <div className="image--wrapper">
                  <div className="team--image">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav.png`}
                      alt={`Gaurav (Vik)`}
                      fill
                    />
                  </div>
                </div>
                <div className="team--author">
                  <div className="author--name">{`Gaurav (Vik)`}</div>
                  <div className="author--title">{`President and CEO`}</div>
                  <div className="author--expertise">
                    {`Pharma / Biotech`}
                    <span className="author--location">{`(San Diego)`}</span>
                  </div>
                </div>
                <div className="team--author-content">
                  <ul className="list style--1 list-type-none">
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      <span>
                        <strong>{`~15 years`}</strong>
                        {` of buy & sell side deal making`}
                      </span>
                    </li>
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      {`$20B+ deals across multiple therapeutics e.g., oncology, inflammation & cell therapy`}
                    </li>
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      {`Deals include; In & Out licensing, M&A, R&D collaborations & international`}
                    </li>
                  </ul>
                </div>
                <div className="team--author-experience">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav/amgen-blue.svg`}
                      alt={`Amgen`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav/shire.jpg`}
                      alt={`Shire`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav/gilead_logo.svg`}
                      alt={`Gilead`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav/logo-kite.png`}
                      alt={`Kite`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav/curate_biosciences.jpg`}
                      alt={`Curate Biosciences`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Gaurav/pg-logo.png`}
                      alt={`Precigen`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                </div>
              </div>
              {/* <div className="team--item">
                <div className="image--wrapper">
                  <div className="team--image">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Hiro.png`}
                      alt={`Hiro`}
                      fill
                    />
                  </div>
                </div>
                <div className="team--author">
                  <div className="author--name">{`Hiro`}</div>
                  <div className="author--expertise">
                    {`Pharma / Asia`}
                    <span className="author--location">{`(Tokyo)`}</span>
                  </div>
                </div>
                <div className="team--author-content">
                  <ul className="list style--1 list-type-none">
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      <span>
                        <strong>{`>30 years experience `}</strong>
                        {`in sales and marketing at major multi-national pharma co.'s `}
                      </span>
                    </li>
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      {`Deep knowledge of markets in Japan, US, Taiwan & Asia Pacific`}
                    </li>
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      {`Leadership level roles in commercial at large pharma's across continents`}
                    </li>
                  </ul>
                </div>
                <div className="team--author-experience">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Hiro/pfizer.svg`}
                      alt={`Pfizer`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Hiro/Schering-Plough.svg.png`}
                      alt={`Schering Plough`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Hiro/Ferring-logo-7.png`}
                      alt={`Ferring`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Hiro/meiji.svg`}
                      alt={`Meiji`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Hiro/galderma.svg`}
                      alt={`Galderma`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                </div>
              </div> */}
              <div className="team--item">
                <div className="image--wrapper">
                  <div className="team--image">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick.jpg`}
                      alt={`Nick`}
                      fill
                    />
                  </div>
                </div>
                <div className="team--author">
                  <div className="author--name">{`Nick`}</div>
                  <div className="author--expertise">
                    {`Banker / Biotech`}
                    <span className="author--location">{`(London)`}</span>
                  </div>
                  <div className="author--title">&nbsp;</div>
                </div>
                <div className="team--author-content">
                  <ul className="list style--1 list-type-none">
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      <span>
                        <strong>{`>20 years experience `}</strong>
                        {`in healthcare advisory, operating and board level roles`}
                      </span>
                    </li>
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      {`Nick's advisory career has included advising on the sale of STADA to Bain and Cinven, CareFusion to Becton Dickinson, Cascadian to Seattle Genetics`}
                    </li>
                    <li>
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          width="17"
                          viewBox="0 0 17 20"
                          xmlSpace="preserve"
                        >
                          <polyline
                            className="path-arrow"
                            points="7.1,3.9 13,9.8 7.1,15.9 "
                          ></polyline>
                          <rect
                            className="path-line"
                            width="1"
                            height="20"
                          ></rect>
                        </svg>
                      </span>
                      {`Significant deal experience both buy and sell side`}
                    </li>
                  </ul>
                </div>
                <div className="team--author-experience">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/JPM-Logo-Brown.svg`}
                      alt={`J.P. Morgan`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/pwp-logo.svg`}
                      alt={`PWP Logo`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/parion-sciences.png`}
                      alt={`Parion Sciences`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/Candesic_Logo.png`}
                      alt={`Candesic`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/esteve.png`}
                      alt={`Esteve`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/stada.png`}
                      alt={`Stada`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/sirakoss.png`}
                      alt={`Sirakoss`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/Nick/concordia-healthcare.png`}
                      alt={`Concordia Healthcare`}
                      fill
                      style={{
                        objectFit: "contain", // cover, contain, none
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*
      Why Choose Us
      
      <section className="section type--centered type--divider">
        <div className="divider divider--style-1"></div>
        <div className="section--inner">
          <div className="app-container">
            <div className="section--header">
              <h2 className="title">{`Why Choose Us?`}</h2>
              <p className="sub--title">{`We bring right experience, validated set of tools and technologies, highest quality service and someone you can trust`}</p>
            </div>
            <div className="section--content">
              <div className="grid gap-6 md:gap-10 md:grid-cols-4">
                <div className="why--us-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/experience.svg`}
                      alt={`Experience`}
                      fill
                    />
                  </div>
                  <div className="title">{`Experience across various customer segments and industries`}</div>
                </div>
                <div className="why--us-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/needs.svg`}
                      alt={`Listen to Customer needs`}
                      fill
                    />
                  </div>
                  <div className="title">{`Listen to Customer needs, pain points and wish-list`}</div>
                </div>
                <div className="why--us-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/digital-tools.svg`}
                      alt={`Digital tools`}
                      fill
                    />
                  </div>
                  <div className="title">{`Access to latest digital tools / software to deliver best & optimized solution`}</div>
                </div>
                <div className="why--us-item">
                  <div className="image--wrapper">
                    <Image
                      src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/support.svg`}
                      alt={`End-to-End Support`}
                      fill
                    />
                  </div>
                  <div className="title">{`Hand in hand with customer from start to finish and continued support`}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}
      {/*
      Deal Experience
      */}
      <section
        className="section type--centered type--divider"
        id="deal-experience"
      >
        <div className="section--inner">
          <div className="app-container">
            <div className="section--header">
              <h2 className="title">{`Deal Experience`}</h2>
              <p className="sub--title">{`Active Projects`}</p>
            </div>
            <div className="section--content">
              <div className="mx-auto">
                <div className="table type--four-col with-extend--last">
                  <div className="table--header">
                    <div className="item">
                      <p>
                        <strong>{`Type of Client (Confidential)`}</strong>
                      </p>
                    </div>
                    <div className="item">
                      <p>
                        <strong>{`Stage of Dev.`}</strong>
                      </p>
                    </div>
                    <div className="item">
                      <p>
                        <strong>{`Technology / MOA / Business Model`}</strong>
                      </p>
                    </div>
                    <div className="item">
                      <p>
                        <strong>{`Key Data and Differentiation`}</strong>
                      </p>
                    </div>
                  </div>
                  <div className="table--body">
                    <div className="table--row">
                      <div className="table--cell">
                        <p>
                          <strong>{`Oncology`}</strong> <br />{" "}
                          <strong>{`(US Based)`}</strong>
                        </p>
                      </div>
                      <div className="table--cell">
                        <p>{`Phase 1 - US`}</p>
                      </div>
                      <div className="table--cell">
                        <p>
                          {`Small Molecule`} <br />{" "}
                          {`Hippo-YAP inhibitor of GPR35 for solid tumor indications`}
                        </p>
                      </div>
                      <div className="table--cell">
                        <ul>
                          <li>{`Not directly targeting Hippo-YAP pathway, avoiding any class effect issues & strong PC data package`}</li>
                          <li>{`First-in-Class program`}</li>
                        </ul>
                      </div>
                    </div>
                    <div className="table--row">
                      <div className="table--cell">
                        <p>
                          <strong>{`Oncology`}</strong> <br />{" "}
                          <strong>{`(US Based)`}</strong>
                        </p>
                      </div>
                      <div className="table--cell">
                        <p>{`Phase 1 - US`}</p>
                      </div>
                      <div className="table--cell">
                        <p>{`Cell Therapy, Autologous TILs`}</p>
                      </div>
                      <div className="table--cell">
                        <ul>
                          <li>{`Unique approach in directly targeting subset of T-cells`}</li>
                          <li>{`Several PR's & SD observed across multiple solid tumors`}</li>
                        </ul>
                      </div>
                    </div>
                    <div className="table--row">
                      <div className="table--cell">
                        <p>
                          <strong>{`Ophthalmology`}</strong> <br />{" "}
                          <strong>{`(US Based)`}</strong>
                        </p>
                      </div>
                      <div className="table--cell">
                        <p>{`Phase 2 - US`}</p>
                      </div>
                      <div className="table--cell">
                        <p>
                          {`VEGF / RTKi conjugated to a nanomedicine to target retinal inflammation`}
                        </p>
                      </div>
                      <div className="table--cell">
                        <ul>
                          <li>{`SubQ injection at home administration, clean safety profile`}</li>
                          <li>{`Significant reduction (>70%) in VEGF / IVT injections`}</li>
                          <li>{`Broad indication application; wet-AMD, DME & RVO`}</li>
                        </ul>
                      </div>
                    </div>
                    <div className="table--row">
                      <div className="table--cell">
                        <p>
                          <strong>{`Cell Therapy`}</strong> <br />{" "}
                          <strong>{`(US Based)`}</strong>
                        </p>
                      </div>
                      <div className="table--cell">
                        <p>{`Commercial Stage`}</p>
                      </div>
                      <div className="table--cell">
                        <p>
                          {`CT manufacturing platform - microfluidics approach for gene editing`}
                        </p>
                      </div>
                      <div className="table--cell">
                        <ul>
                          <li>{`Rapid manufacturing with no virus`}</li>
                          <li>{`Validated and tested by industry and academia`}</li>
                          <li>{`A safer complex editing capability (sequential workflow) leads to fewer translocations & negative cell outcomes`}</li>
                        </ul>
                      </div>
                    </div>
                    <div className="table--row">
                      <div className="table--cell">
                        <p>
                          <strong>{`MENA Distributor`}</strong> <br />{" "}
                          <strong>{`(Middle-East & North Africa)`}</strong>
                        </p>
                      </div>
                      <div className="table--cell">
                        <p>{`Multiple Programs`}</p>
                      </div>
                      <div className="table--cell">
                        <p>
                          {`Collaborate with Co's across therapeutics for distribution rights to MENA markets`}
                        </p>
                      </div>
                      <div className="table--cell">
                        <ul>
                          <li>{`Established footprint and experience in MENA markets`}</li>
                          <li>{`Already selling commercial products for big pharma`}</li>
                          <li>{`Unique and dedicated sales and marketing channels`}</li>
                        </ul>
                      </div>
                    </div>
                    <div className="table--row">
                      <div className="table--cell">
                        <p>
                          <strong>{`Oncology`}</strong> <br />{" "}
                          <strong>{`(China)`}</strong>
                        </p>
                      </div>
                      <div className="table--cell">
                        <p>{`Ph 1/2 - China`}</p>
                      </div>
                      <div className="table--cell">
                        <p>{`ADC - Antibody Drug Conjugate, Multiple Targets`}</p>
                      </div>
                      <div className="table--cell">
                        <ul>
                          <li>{`Significant efficacy improvement seen across various solid tumor indications`}</li>
                          <li>{`Better safety profile with no ILD’s across indications`}</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3.5 border border-gray-300 px-4 py-2">
                  <ul>
                    <li>
                      <strong>Currently negotiating</strong> and signed several
                      term sheets for clients
                    </li>
                    <li>
                      <strong>Deal structure;</strong> straight out-licensing,
                      option to acquire asset rights / M&A, and/or equity
                      investments
                    </li>
                    <li>
                      <strong>Typical deal terms;</strong> e.g. upfront
                      ~$10-$45M and total deal package ~$500M to $875M plus
                      tiered royalties on commercial sales
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="section--header pt-7 md:pt-10">
              <p className="sub--title">{`Selected Deals and from Corporate Experience`}</p>
            </div>
            <div className="section--content">
              <div className="grid gap-4 grid-cols-2 md:grid-cols-5">
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/gilead-logo.svg`}
                        alt={`Gilead`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`M & A`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/fortyseven-logo.png`}
                        alt={`FortySeven`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Oncology`}</span>
                    </div>
                    <div>
                      <span>{`$4.9B`}</span>
                    </div>
                    <div>
                      <span>{`2020`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/gilead-logo.svg`}
                        alt={`Gilead`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`M & A`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/celldesignlabs.jpg`}
                        alt={`celldesignlabs`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Cell Therapy`}</span>
                    </div>
                    <div>
                      <span>{`$567M`}</span>
                    </div>
                    <div>
                      <span>{`2017`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/amgen-blue.svg`}
                        alt={`Amgen`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`M & A`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/onyx-pharma.png`}
                        alt={`onyx`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Oncology`}</span>
                    </div>
                    <div>
                      <span>{`$10.4B`}</span>
                    </div>
                    <div>
                      <span>{`2013`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/amgen-blue.svg`}
                        alt={`Amgen`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`M & A`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/decode-genetics.jpg`}
                        alt={`Decode Genetics`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Platform`}</span>
                    </div>
                    <div>
                      <span>{`$415M`}</span>
                    </div>
                    <div>
                      <span>{`2012`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/gilead-logo.svg`}
                        alt={`Gilead`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`R&D Collab.`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/tango.jpg?t=2024-10-06T16%3A51%3A27.902Z`}
                        alt={`Tango`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Oncology`}</span>
                    </div>
                    <div>
                      <span>{`~$200M / $6B+`}</span>
                    </div>
                    <div>
                      <span>{`2018 & 2020`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/gilead-logo.svg`}
                        alt={`Gilead`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`R&D Collab.`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/nurix-logo.png`}
                        alt={`nurix`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Oncology`}</span>
                    </div>
                    <div>
                      <span>{`~$45M / $2B+`}</span>
                    </div>
                    <div>
                      <span>{`2019`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/gilead-logo.svg`}
                        alt={`Gilead`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`R&D Collab.`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/insitro.jpg`}
                        alt={`insitro`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`AI/ML (Nash)`}</span>
                    </div>
                    <div>
                      <span>{`Upfront & Milestones`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/gilead-logo.svg`}
                        alt={`Gilead`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`R&D Collab.`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/second-genome.jpg`}
                        alt={`Second Genome`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Microbiome`}</span>
                    </div>
                    <div>
                      <span>{`Inflammation`}</span>
                    </div>
                    <div>
                      <span>{`$38M / ~$1.5B`}</span>
                    </div>
                  </div>
                </div>
                <div className="deal--item">
                  <div className="deal--item-inner">
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/shire.jpg`}
                        alt={`Shire`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Licensing`}</span>
                    </div>
                    <div className="image--wrapper">
                      <Image
                        src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/parion-sciences.png`}
                        alt={`parion sciences`}
                        fill
                        style={{
                          objectFit: "contain", // cover, contain, none
                        }}
                      />
                    </div>
                    <div>
                      <span>{`Dry Eye`}</span>
                    </div>
                    <div>
                      <span>{`$20M / $535M`}</span>
                    </div>
                    <div>
                      <span>{`2017`}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section type--centered bg--alt" id="news">
        <div className="section--inner">
          <div className="app-container">
            <div>
              <div>
                <div className="section--header">
                  <h2 className="title">{`News`}</h2>
                  <p className="sub--title">{`CDS LifeSciences Group Deals and News Update`}</p>
                </div>
              </div>
              <div>
                <ul className="list no-style news-grid">
                  <li className="news-item">
                    <p>{`Cantargia announces the acquisition of its CAN10/IL1RAP immunology program by Otsuka Pharmaceutical.`}</p>
                    <Link
                      href={`https://cantargia.com/en/press-releases/cantargia-announces-the-acquisition-of-its-can10-il1rap-immunology-program-by-otsuka-pharmaceutical`}
                      target={`_blank`}
                      className="read-more"
                    >
                      {`Read More`} {" "}
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M5 12l14 0" />
                          <path d="M13 18l6 -6" />
                          <path d="M13 6l6 6" />
                        </svg>
                      </span>
                    </Link>
                  </li>
                  <li className="news-item">
                    <p>{`Qilu has acquired Minghui's MHB088C, a B7-H3-targeting ADC, for an upfront payment of $39 million.`}</p>
                    <Link
                      href={`https://www.oncologypipeline.com/apexonco/qilu-nabs-new-b7-h3-contender`}
                      target={`_blank`}
                      className="read-more"
                    >
                      {`Read More`}{" "}
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M5 12l14 0" />
                          <path d="M13 18l6 -6" />
                          <path d="M13 6l6 6" />
                        </svg>
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/**
       * Contact Us
       */}
      <section className="section" id="contact">
        <div className="px-4 max-w-3xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="section--header">
                <h2 className="title">{`Get in touch`}</h2>
                <p className="sub--title">{`Talk to us about what your organisation wants to achieve.`}</p>
              </div>
              <div className="section--content">
                <div className="social--medias">
                  <div className="social--item">
                    <Link
                      href={`https://www.linkedin.com/in/gauravvij1`}
                      className="link"
                      target={`_blank`}
                    >
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={48}
                          height={48}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#19747E"
                          strokeWidth={1.75}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="icon icon-tabler icons-tabler-outline icon-tabler-brand-linkedin"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
                          <path d="M8 11l0 5" />
                          <path d="M8 8l0 .01" />
                          <path d="M12 16l0 -5" />
                          <path d="M16 16v-3a2 2 0 0 0 -4 0" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
