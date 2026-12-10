import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumb from '@/components/Breadcrumb'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import RelatedGuides from '@/components/RelatedGuides'

const PAGE_URL = 'https://esgiso.com/circular-economy-medical-equipment-iso-14001'
const PAGE_TITLE = 'Circular Economy for Medical Equipment in ISO 14001 and ESG'
const PAGE_DESCRIPTION =
  'Renting, repairing, refurbishing and buying back hospital beds, oxygen concentrators and wheelchairs: where it fits in ISO 14001 (6.1.2, 8.1), SW110 scheduled waste rules and ESG reporting.'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'circular economy healthcare Malaysia',
    'circular economy medical equipment',
    'ISO 14001 life cycle perspective',
    'ISO 14001 healthcare',
    'SW110 e-waste Malaysia',
    'ESG waste management reporting',
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  alternates: {
    canonical: PAGE_URL,
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Circular Economy for Medical Equipment: Renting, Reuse and Buy-Back in ISO 14001 and ESG Reporting',
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  mainEntityOfPage: PAGE_URL,
  datePublished: '2026-12-09',
  dateModified: '2026-12-10',
  inLanguage: 'en-MY',
  author: { '@id': 'https://esgiso.com/#founder' },
  publisher: { '@id': 'https://esgiso.com/#organization' },
}

const link = 'text-primary-600 underline hover:text-primary-700'

export default function CircularEconomyMedicalEquipment() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <Breadcrumb
          items={[
            { name: 'Home', href: '/' },
            {
              name: 'Circular Economy for Medical Equipment',
              href: '/circular-economy-medical-equipment-iso-14001',
            },
          ]}
        />

        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Circular Economy for Medical Equipment: Renting, Reuse and Buy-Back in ISO 14001 and ESG Reporting
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Care homes, clinics, home-nursing providers and medical equipment suppliers own or handle durable
              equipment such as hospital beds, oxygen concentrators and wheelchairs. Buying a unit, using it and
              throwing it away is one way to run that equipment. Renting it, keeping it in service longer,
              refurbishing it or selling it back are others. This guide shows where those choices sit in an ISO
              14001 environmental management system (EMS), what Malaysian scheduled waste rules say about
              equipment with electrical parts at the end of its life, and which records make the result
              reportable.
            </p>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                What &ldquo;circular&rdquo; means for durable medical equipment
              </h2>
              <p className="text-gray-600 mb-4">
                The Circular Economy Blueprint for Solid Waste in Malaysia (2025&ndash;2035), issued by the
                Ministry of Housing and Local Government (KPKT), sets out circular models for the private sector.
                As summarised by the Malaysian Green Technology and Climate Change Corporation (MGTC), two of them
                describe durable medical equipment almost directly:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Shared Use Platforms:</strong> &ldquo;resource optimisation through shared models, such
                  as renting or partnering for machinery and equipment.&rdquo;
                </li>
                <li>
                  <strong>Extending Product Lifespan:</strong> &ldquo;Maximise product value through repair,
                  maintenance, refurbishment, resale, or remanufacturing, minimising waste.&rdquo;
                </li>
              </ul>
              <p className="text-gray-600 mb-4">
                The same list adds Product-as-a-Service and Resource Recovery (collection, recycling and
                upcycling). For equipment used in patient care, those models turn into three everyday decisions:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Rent when the need is short.</strong> With a{' '}
                  <a href="https://www.katil-hospital-bed.my/en/rent-hospital-bed/" className={link}>
                    hospital bed rental
                  </a>
                  , an{' '}
                  <a href="https://oxygen-concentrator.my/en/rent-oxygen-concentrator/" className={link}>
                    oxygen concentrator rental
                  </a>{' '}
                  or an{' '}
                  <a href="https://ewheelchair.my/en/electric-wheelchair-rental-malaysia" className={link}>
                    electric wheelchair rental
                  </a>
                  , the unit goes back to the supplier when the patient no longer needs it, instead of staying
                  with you as an asset you will one day have to dispose of.
                </li>
                <li>
                  <strong>Buy when the need is long, then keep the unit in service.</strong> A comparison of{' '}
                  <a href="https://www.katil-hospital-bed.my/en/buy-hospital-bed/" className={link}>
                    renting versus buying a hospital bed
                  </a>{' '}
                  shows how the answer changes with the months of use. Once bought, maintenance and repair are
                  what extend its life.
                </li>
                <li>
                  <strong>Sell back or pass on.</strong> Some suppliers offer a{' '}
                  <a href="https://www.katil-hospital-bed.my/en/answers/hospital-bed-buy-back/" className={link}>
                    hospital bed buy-back
                  </a>{' '}
                  under set conditions, so a frame you no longer need returns to the supplier rather than
                  entering your waste stream. Ask what happens to equipment after it is collected; that answer
                  belongs in your records too.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Where this sits in ISO 14001
              </h2>
              <p className="text-gray-600 mb-4">
                ISO published the fourth edition of the standard, ISO 14001:2026, in April 2026, and iso.org now
                lists ISO 14001:2015 as withdrawn. ISO advises organisations certified to the 2015 edition to
                consult their certification body about transition; DNV, a certification body, says 2015
                certificates must move to the new edition before May 2029 to remain valid. According to
                DNV&apos;s summary of the revision, the two clauses that matter most here keep their numbers in
                the 2026 edition.
              </p>

              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Clause 6.1.2 Environmental aspects: follow one unit through its life
                </h3>
                <p className="text-gray-600 mb-3">
                  Clause 6.1.2 is where you determine the environmental aspects of your activities, products and
                  services. DNV notes that the 2026 edition adds a note to explain and strengthen the concept of
                  life cycle perspective in this clause. Following a single bed or concentrator from purchase to
                  disposal gives a care provider or equipment supplier a practical list of aspects to assess:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>buying new equipment (materials and manufacturing happen upstream, outside your site)</li>
                  <li>delivery, collection and service trips</li>
                  <li>electricity used by electric beds and oxygen concentrators in use</li>
                  <li>cleaning and disinfection between users (chemicals, water)</li>
                  <li>repairs and spare parts</li>
                  <li>
                    end of life: metal frames, mattresses and cushions, and electrical parts such as motors,
                    control boards, batteries and cables
                  </li>
                </ul>
                <p className="text-gray-600 mt-3">
                  Which of these are significant depends on the criteria you set and document. Our page on{' '}
                  <a href="/iso-14001-requirements" className={link}>
                    ISO 14001 requirements, clause by clause
                  </a>{' '}
                  shows how aspects connect to the rest of the planning clauses.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Clause 8.1 Operational planning and control: decide how equipment is bought, rented and returned
                </h3>
                <p className="text-gray-600 mb-3">
                  DNV notes that in the 2026 edition the focus of clause 8.1 widens from outsourced processes to
                  &ldquo;externally provided processes, products and services&rdquo;. Bought equipment, rented
                  equipment and the collection or buy-back of equipment are all externally provided, so this is
                  where your operating criteria can sit:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>a rule for when to rent and when to buy, based on expected duration of use</li>
                  <li>
                    purchase and rental terms that state what happens at the end: collection, return, buy-back,
                    or who is responsible for disposal
                  </li>
                  <li>maintenance and repair intervals that keep equipment safely in service</li>
                  <li>
                    a written route for retired equipment: resale or donation for reuse, return to the supplier,
                    or a licensed contractor for parts that are scheduled waste
                  </li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                End of life: when equipment parts become scheduled waste in Malaysia
              </h2>
              <p className="text-gray-600 mb-4">
                In Malaysia, e-waste is scheduled waste under code SW110 in the First Schedule of the
                Environmental Quality (Scheduled Wastes) Regulations 2005. The text published by the Department
                of Environment (DOE) describes SW110 as &ldquo;waste from electrical and electronic assemblies
                containing components such as accumulators, mercury-switches, glass from cathode-ray tubes and
                other activated glass or polychlorinated biphenyl-capacitors, or contaminated with cadmium,
                mercury, lead, nickel, chromium, copper, lithium, silver, manganese or polychlorinated
                biphenyl&rdquo;.
              </p>
              <p className="text-gray-600 mb-4">
                Electric beds, oxygen concentrators and powered wheelchairs contain motors, control boards and in
                some cases batteries. When those assemblies are thrown away, check whether they fall under SW110;
                DOE lists guidance on clarifying waste classification under the Regulations on its scheduled
                waste page. Batteries removed from equipment have codes of their own, set out in our guide to{' '}
                <a href="/waste-batteries-mobility-equipment-iso-14001" className={link}>
                  waste batteries from mobility and care equipment
                </a>
                . Where they do, the Regulations place duties on the waste generator, including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  notifying the Director General of new categories and quantities of scheduled waste within 30
                  days of generating them (regulation 3)
                </li>
                <li>
                  sending scheduled waste for treatment, disposal or recovery only to prescribed premises, or to
                  on-site treatment or recovery facilities (regulations 4 to 6)
                </li>
                <li>
                  storing it for 180 days or less, with no more than 20 metric tonnes on site unless DOE approves
                  more (regulation 9)
                </li>
                <li>
                  labelling containers with the date the waste was first generated, the generator&apos;s details
                  and the scheduled waste code (regulation 10)
                </li>
                <li>
                  keeping an accurate inventory of scheduled waste generated, treated and disposed of, for up to
                  three years (regulation 11)
                </li>
                <li>
                  keeping a signed copy of the Sixth Schedule consignment record for at least three years
                  (regulation 12)
                </li>
              </ul>
              <p className="text-gray-600 mb-4">
                These duties belong in your register of compliance obligations. Keeping equipment in use pushes
                this point further away. DOE&apos;s guidelines on the transboundary movement of used electrical
                and electronic equipment say used equipment should first be evaluated for direct reuse, reuse,
                repair or refurbishment, and describe that approach as a way to &ldquo;enhance the resource
                efficiency and contribute to a circular economy&rdquo;. Those guidelines are written for imports
                and exports, but the order they set out, checking for reuse before treating equipment as waste,
                works as an internal rule in an EMS as well.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Reporting it in sustainability statements
              </h2>
              <p className="text-gray-600 mb-4">
                Bursa Malaysia&apos;s Sustainability Reporting Guide (3rd edition) is written for listed issuers
                preparing the sustainability statement required under Bursa&apos;s Listing Requirements. Its
                summary of common indicators includes waste management, indicator C10(a): total waste generated,
                broken down into total waste diverted from disposal and total waste directed to disposal. The
                guide also describes, as advanced practice, extending the reporting scope into the value chain,
                which it defines as running from procurement through manufacturing to the &ldquo;end of life or
                after-sales period&rdquo;.
              </p>
              <p className="text-gray-600 mb-4">
                Whether you report under that framework or answer a customer&apos;s sustainability questionnaire,
                the EMS records described above give you real numbers to work with:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>units bought, and units rented and returned to the supplier</li>
                <li>units repaired and kept in service</li>
                <li>units sold on, donated or bought back for reuse</li>
                <li>units and weights sent to licensed contractors, backed by consignment records</li>
              </ul>
              <p className="text-gray-600 mb-4">
                How returned or resold equipment is counted, as waste diverted from disposal or as not waste at
                all, depends on the definitions you report under. Agree the treatment with whoever prepares your
                statement, apply it the same way every year, and report only what you measured rather than
                estimated savings. The{' '}
                <a href="/iso-14001-certification-process" className={link}>
                  ISO 14001 certification process
                </a>{' '}
                covers how these records are set up from gap analysis through to the certification body audit,
                and the{' '}
                <a href="/iso-14001-benefits" className={link}>
                  benefits of an ISO 14001 environmental management system
                </a>{' '}
                sets out what an EMS can help an organisation with.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-8">
                <li>
                  ISO, ISO 14001:2026 Environmental management systems:{' '}
                  <a href="https://www.iso.org/standard/14001" className={link}>
                    iso.org/standard/14001
                  </a>
                </li>
                <li>
                  ISO, ISO 14001:2015 (withdrawn) and transition FAQ:{' '}
                  <a href="https://www.iso.org/standard/60857.html" className={link}>
                    iso.org/standard/60857.html
                  </a>
                </li>
                <li>
                  DNV, ISO 14001 revision (changes to clauses 6.1.2 and 8.1):{' '}
                  <a href="https://www.dnv.com/assurance/Management-Systems/new-iso/transition/iso-14001-revision/" className={link}>
                    dnv.com ISO 14001 revision
                  </a>
                </li>
                <li>
                  DNV, New edition of ISO 14001 published (15 April 2026):{' '}
                  <a href="https://www.dnv.com/news/2026/new-edition-of-iso-14001-published/" className={link}>
                    dnv.com news
                  </a>
                </li>
                <li>
                  DOE, Environmental Quality (Scheduled Wastes) Regulations 2005, P.U.(A) 294/2005, incorporating
                  amendments to P.U.(A) 158/2007:{' '}
                  <a
                    href="https://www.doe.gov.my/wp-content/uploads/2021/08/Environmental_Quality_Scheduled_Wastes_Regulations_2005_-_P.U.A_294-2005.pdf"
                    className={link}
                  >
                    doe.gov.my (PDF)
                  </a>
                </li>
                <li>
                  DOE, Scheduled Waste Information:{' '}
                  <a href="https://www.doe.gov.my/en/scheduled-waste-information/" className={link}>
                    doe.gov.my/en/scheduled-waste-information
                  </a>
                </li>
                <li>
                  DOE, Guidelines for the Transboundary Movement of Used Electrical and Electronic Equipment
                  (UEEE) in Malaysia:{' '}
                  <a
                    href="https://www.doe.gov.my/wp-content/uploads/2021/07/ECTRICAL_AND_ELECTRONIC_EQUIPMENTIN_MALAYSIA.pdf"
                    className={link}
                  >
                    doe.gov.my (PDF)
                  </a>
                </li>
                <li>
                  MGTC, Driving Malaysia&apos;s shift to a circular economy (6 December 2024), on KPKT&apos;s
                  Circular Economy Blueprint for Solid Waste in Malaysia 2025&ndash;2035:{' '}
                  <a href="https://www.mgtc.gov.my/2024/12/driving-malaysias-shift-to-a-circular-economy/" className={link}>
                    mgtc.gov.my
                  </a>
                </li>
                <li>
                  Bursa Malaysia, Sustainability Reporting Guide, 3rd edition:{' '}
                  <a
                    href="https://www.bursamalaysia.com/sites/5d809dcf39fba22790cad230/assets/6768e301e6414a4c4beb9f49/Sustainability_Reporting_Guide_2022_FINAL__1_.pdf"
                    className={link}
                  >
                    bursamalaysia.com (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-12 p-8 bg-primary-50 rounded-xl border border-primary-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Building Equipment Life Cycles Into Your EMS?
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Our consultants can help you map aspects, set operational controls and organise the records your
                sustainability reporting needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Book a Free Consultation
                </a>
                <a
                  href="/iso-14001-requirements"
                  className="inline-flex items-center justify-center px-6 py-3 border border-primary-600 text-primary-600 font-medium rounded-lg hover:bg-primary-50 transition-colors"
                >
                  View ISO 14001 Requirements
                </a>
              </div>
            </div>
          </div>
        </section>
        <RelatedGuides current="/circular-economy-medical-equipment-iso-14001" />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
