import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Breadcrumb from '@/components/Breadcrumb'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import RelatedGuides from '@/components/RelatedGuides'

const PAGE_URL = 'https://esgiso.com/waste-batteries-mobility-equipment-iso-14001'
const PAGE_TITLE = 'Waste Batteries From Mobility and Care Equipment in ISO 14001'
const PAGE_DESCRIPTION =
  'Spent batteries from powered wheelchairs, hoists and portable oxygen concentrators: scheduled waste codes SW102, SW103 and SW110, generator duties, DOE household e-waste collection, IATA lithium limits and the aspects register entry.'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'waste battery scheduled waste Malaysia',
    'SW102 lead acid battery',
    'SW103 lithium battery waste',
    'SW110 e-waste Malaysia',
    'ISO 14001 environmental aspects register',
    'wheelchair battery disposal Malaysia',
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
  headline:
    'Waste Batteries From Wheelchairs, Hoists and Oxygen Concentrators: Scheduled Waste Codes and the ISO 14001 Aspects Register',
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  mainEntityOfPage: PAGE_URL,
  datePublished: '2026-12-10',
  dateModified: '2026-12-10',
  inLanguage: 'en-MY',
  author: { '@id': 'https://esgiso.com/#founder' },
  publisher: { '@id': 'https://esgiso.com/#organization' },
}

const link = 'text-primary-600 underline hover:text-primary-700'

export default function WasteBatteriesMobilityEquipment() {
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
              name: 'Waste Batteries From Mobility and Care Equipment',
              href: '/waste-batteries-mobility-equipment-iso-14001',
            },
          ]}
        />

        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Waste Batteries From Wheelchairs, Hoists and Oxygen Concentrators: Scheduled Waste Codes and the ISO
              14001 Aspects Register
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              A powered wheelchair, a patient hoist or a portable oxygen concentrator may need a new battery
              before the equipment itself is retired. For a care home, a home-nursing provider or an equipment
              rental business, each battery taken out of service is a waste with its own code under Malaysian law,
              and it belongs in the environmental aspects register of an ISO 14001 environmental management system
              (EMS). This guide covers the codes, the duties that follow, the collection route for households,
              the limits on carrying lithium batteries by air, and what the register entry looks like.
            </p>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Which equipment carries batteries, and which kind
              </h2>
              <p className="text-gray-600 mb-4">
                The chemistry of the battery decides the waste code, so the first step is an inventory. The
                International Air Transport Association (IATA), in its 2026 guidance on battery-powered
                wheelchairs and mobility aids, sorts their batteries into four families: lithium-ion; non-spillable
                wet batteries such as absorbed glass mat (AGM), gel and sealed lead-acid; nickel-metal hydride and
                dry batteries; and spillable wet batteries, whose electrolyte is a corrosive liquid such as dilute
                sulphuric acid. In a care or rental fleet, look at:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Powered wheelchairs.</strong> Heavy-duty chairs and{' '}
                  <a href="https://travelwheelchair.my/" className={link}>
                    folding electric wheelchairs for travel
                  </a>{' '}
                  may use different chemistries. Read the label on each battery and record the type and the
                  watt-hour (Wh) rating.
                </li>
                <li>
                  <strong>Oxygen equipment.</strong> A{' '}
                  <a href="https://sewamesinoksigen.my/products/portable-oxygen-concentrator/" className={link}>
                    portable oxygen concentrator
                  </a>{' '}
                  runs on battery when it is away from a socket. IATA lists oxygen concentrators among portable
                  medical electronic devices powered by lithium batteries.
                </li>
                <li>
                  <strong>Lifting and transfer equipment.</strong> Among{' '}
                  <a href="https://transferchair.my/" className={link}>
                    patient transfer chairs and hoists
                  </a>
                  , manual and hydraulic models have no electrical parts to track, while an electric hoist adds a
                  motor and its power supply to the list.
                </li>
                <li>
                  <strong>Chargers, handsets and control boxes.</strong> These are electrical assemblies rather
                  than batteries, and they fall under a different code when discarded.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                The scheduled waste codes: SW102, SW103 and SW110
              </h2>
              <p className="text-gray-600 mb-4">
                The First Schedule of the Environmental Quality (Scheduled Wastes) Regulations 2005, as published
                by the Department of Environment (DOE), lists three codes that matter here:
              </p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-gray-600">
                  <thead>
                    <tr className="border-b border-gray-200 text-left">
                      <th className="py-3 pr-4 font-semibold text-gray-900">Code</th>
                      <th className="py-3 font-semibold text-gray-900">Wording in the First Schedule</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 align-top">
                      <td className="py-3 pr-4 font-medium text-gray-900 whitespace-nowrap">SW 102</td>
                      <td className="py-3">Waste of lead acid batteries in whole or crushed form</td>
                    </tr>
                    <tr className="border-b border-gray-100 align-top">
                      <td className="py-3 pr-4 font-medium text-gray-900 whitespace-nowrap">SW 103</td>
                      <td className="py-3">
                        Waste of batteries containing cadmium and nickel or mercury or lithium
                      </td>
                    </tr>
                    <tr className="align-top">
                      <td className="py-3 pr-4 font-medium text-gray-900 whitespace-nowrap">SW 110</td>
                      <td className="py-3">
                        Waste from electrical and electronic assemblies containing components such as
                        accumulators, mercury-switches, glass from cathode-ray tubes and other activated glass or
                        polychlorinated biphenyl-capacitors, or contaminated with cadmium, mercury, lead, nickel,
                        chromium, copper, lithium, silver, manganese or polychlorinated biphenyl
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-600 mb-4">
                On that wording, a spent sealed lead-acid wheelchair battery points to SW102, a spent lithium
                pack to SW103, and a discarded charger or control box to SW110. A battery left inside a scrapped
                device, or a chemistry the Schedule does not name, is less clear-cut. Confirm the code with DOE or
                your licensed contractor and write the answer down, because the code goes on the label and into
                the inventory.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                What the Regulations ask of the business that generates the waste
              </h2>
              <p className="text-gray-600 mb-4">
                The Regulations define a waste generator as &ldquo;any person who generates scheduled
                wastes&rdquo;. A workshop that swaps batteries in its own fleet fits that definition. Our guide
                to the{' '}
                <a href="/circular-economy-medical-equipment-iso-14001" className={link}>
                  circular economy for medical equipment
                </a>{' '}
                lists the general duties: notification within 30 days, the 180-day and 20-tonne storage limits,
                the inventory and the consignment record. For batteries, four more points deserve attention:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Containers (regulation 9).</strong> Scheduled wastes are stored in containers that are
                  compatible with the waste, durable and able to prevent spillage or leakage, and kept closed
                  except when waste is added or removed. Incompatible scheduled wastes go in separate containers
                  in separate secondary containment areas.
                </li>
                <li>
                  <strong>Labels (regulation 10).</strong> Each container shows the date the waste was first
                  generated, the generator&apos;s name, address and telephone number, and the scheduled waste
                  code.
                </li>
                <li>
                  <strong>Movement (regulations 8 and 13).</strong> Waste that is moved is packaged, labelled
                  and transported in accordance with the Director General&apos;s guidelines, and the generator
                  hands the contractor the Seventh Schedule information for each category of waste.
                </li>
                <li>
                  <strong>Training (regulation 15).</strong> Employees involved in the identification, handling,
                  labelling, transportation, storage and spill response of scheduled wastes attend training
                  programmes.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                When the equipment belongs to a family: DOE&apos;s household e-waste route
              </h2>
              <p className="text-gray-600 mb-4">
                Care providers are often asked by families what to do with an old device at home. DOE runs a
                separate household e-waste portal. Its stated flow is consumer, then registered collection
                centre, then licensed e-waste recovery facility, and it says generators of household e-waste,
                which it lists as individuals, households, commercial premises and institutions, are required to
                use the formal collection channels. Registered centres can be found on the portal or through
                DOE&apos;s MyEwaste mobile application, and some offer pick-up.
              </p>
              <p className="text-gray-600 mb-4">
                Two limits are worth passing on. First, the portal says only six items are currently controlled
                under the household system: washing machines and dryers, televisions, computers and laptops,
                mobile phones, air-conditioners and refrigerators. It adds that the list is not exhaustive and
                that people may ask collectors whether they take other types, so a family should call the
                centre before bringing a wheelchair battery or a concentrator. Second, DOE states that household
                e-waste &ldquo;will be regulated under the e-waste management system that is currently being
                developed&rdquo;, so check the portal for changes when you review your procedures.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Carrying lithium batteries by air
              </h2>
              <p className="text-gray-600 mb-4">
                Equipment that goes on a flight with a client or a member of staff comes under airline
                dangerous goods rules. IATA&apos;s two 2026 guidance documents, both based on the 67th edition of
                its Dangerous Goods Regulations, set out what airlines apply:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  The airline&apos;s approval is required to carry a battery-powered wheelchair or mobility aid,
                  and IATA strongly recommends asking in advance.
                </li>
                <li>
                  Lithium batteries powering a mobility aid must be of a type that passes the tests in the UN
                  Manual of Tests and Criteria, Part III, subsection 38.3.
                </li>
                <li>
                  Where the lithium battery is removed and carried in the cabin, the removed battery or
                  batteries must not exceed a total of 300 Wh. A passenger may also carry spare batteries up to
                  a cumulative total of 300 Wh per mobility aid.
                </li>
                <li>
                  Removed and spare lithium batteries are protected from damage, for example in a protective
                  pouch, and travel only in the passenger cabin.
                </li>
                <li>
                  For other devices, including portable medical electronic devices, IATA advises checking with
                  the airline for batteries over 100 Wh because approval may be required, and spare batteries go
                  in carry-on baggage only with their terminals protected against short circuit.
                </li>
              </ul>
              <p className="text-gray-600 mb-4">
                IATA tells passengers to confirm the airline&apos;s own policies every time, as requirements
                may differ. In an EMS these limits sit with the other operating criteria for
                equipment that leaves your premises.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Recording it in the ISO 14001 aspects register
              </h2>
              <p className="text-gray-600 mb-4">
                iso.org lists ISO 14001:2026 as the published edition (edition 4, April 2026). DNV, a
                certification body, says certificates issued against the 2015 edition must move to the new
                edition before May 2029 to remain valid, and that clause 6.1.2 on environmental aspects now
                carries a note included &ldquo;to explain and strengthen the concept of lifecycle
                perspective&rdquo;. A battery that is bought, charged for some years, replaced and sent for
                recovery is a short life cycle of its own. One way to lay out the entries:
              </p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-gray-600">
                  <thead>
                    <tr className="border-b border-gray-200 text-left">
                      <th className="py-3 pr-4 font-semibold text-gray-900">Activity</th>
                      <th className="py-3 pr-4 font-semibold text-gray-900">Aspect</th>
                      <th className="py-3 pr-4 font-semibold text-gray-900">Obligation</th>
                      <th className="py-3 font-semibold text-gray-900">Control and record</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 align-top">
                      <td className="py-3 pr-4">Replacing wheelchair and hoist batteries</td>
                      <td className="py-3 pr-4">Generation of waste batteries</td>
                      <td className="py-3 pr-4">Scheduled Wastes Regulations 2005 (SW102 or SW103)</td>
                      <td className="py-3">
                        Labelled, closed container; inventory; consignment record from the licensed contractor
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100 align-top">
                      <td className="py-3 pr-4">Scrapping chargers, handsets and control boxes</td>
                      <td className="py-3 pr-4">Generation of e-waste</td>
                      <td className="py-3 pr-4">Scheduled Wastes Regulations 2005 (SW110)</td>
                      <td className="py-3">Reuse check before disposal; inventory; consignment record</td>
                    </tr>
                    <tr className="border-b border-gray-100 align-top">
                      <td className="py-3 pr-4">Storing spent and damaged batteries</td>
                      <td className="py-3 pr-4">Potential leakage or spillage</td>
                      <td className="py-3 pr-4">Regulations 9 and 15</td>
                      <td className="py-3">Storage area inspection; staff training records</td>
                    </tr>
                    <tr className="align-top">
                      <td className="py-3 pr-4">Sending equipment by air with clients or staff</td>
                      <td className="py-3 pr-4">Carriage of lithium batteries</td>
                      <td className="py-3 pr-4">Airline conditions based on the IATA Dangerous Goods Regulations</td>
                      <td className="py-3">Wh rating on file for each battery; airline approval kept</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-gray-600 mb-4">
                DOE&apos;s portal names the impact behind these entries: e-waste contains hazardous substances
                such as lead, cadmium and mercury, and when it is dumped in a landfill, burned or discarded in a
                river, toxic chemicals may be released to air, soil and water. Whether an aspect is significant
                depends on the criteria you set; our page on{' '}
                <a href="/iso-14001-requirements" className={link}>
                  ISO 14001 requirements
                </a>{' '}
                explains how aspects feed the rest of the planning clauses.
              </p>
              <p className="text-gray-600 mb-4">Three controls belong next to these entries:</p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
                <li>
                  <strong>Make each battery last.</strong> DOE&apos;s advice for appliances is that they be
                  &ldquo;used longer and repaired if possible before discard&rdquo;. Charging and storage habits
                  are part of that, so a guide to{' '}
                  <a href="https://www.electric-wheelchair.my/blog/jaga-bateri-electric-wheelchair" className={link}>
                    caring for an electric wheelchair battery
                  </a>{' '}
                  (in Malay) is useful material for staff and client instructions.
                </li>
                <li>
                  <strong>Put end of life in the agreement.</strong> DNV notes that clause 8.1 of the 2026
                  edition covers &ldquo;externally provided processes, products and services&rdquo;. Whether you
                  buy equipment or{' '}
                  <a href="https://renthospitalbed.my/en/" className={link}>
                    rent a hospital bed
                  </a>
                  , a wheelchair or a concentrator, the agreement should say who replaces failed batteries and
                  electrical parts and who takes the old ones away.
                </li>
                <li>
                  <strong>Count what leaves.</strong> Regulation 11 already requires an up-to-date inventory of the
                  categories and quantities of scheduled waste generated. Kept by code, it gives you a measured
                  figure for any waste reporting you do.
                </li>
              </ul>
              <p className="text-gray-600 mb-4">
                The{' '}
                <a href="/iso-14001-certification-process" className={link}>
                  ISO 14001 certification process
                </a>{' '}
                shows where the aspects register and these records are reviewed, from gap analysis to the
                certification body audit.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-8">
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
                  DOE, E-Waste Management portal (household e-waste):{' '}
                  <a href="https://ewaste.doe.gov.my/" className={link}>
                    ewaste.doe.gov.my
                  </a>
                </li>
                <li>
                  DOE, household e-waste frequently asked questions:{' '}
                  <a href="https://ewaste.doe.gov.my/faq/" className={link}>
                    ewaste.doe.gov.my/faq
                  </a>
                </li>
                <li>
                  DOE, Responsibilities of Stakeholders (household e-waste):{' '}
                  <a href="https://ewaste.doe.gov.my/about/responsibility-of-stakeholders/" className={link}>
                    ewaste.doe.gov.my/about/responsibility-of-stakeholders
                  </a>
                </li>
                <li>
                  IATA, Battery-Powered Wheelchairs and Mobility Aids Guidance Document, revised for the 2026
                  Regulations:{' '}
                  <a
                    href="https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/mobility-aid-guidance-document.pdf"
                    className={link}
                  >
                    iata.org (PDF)
                  </a>
                </li>
                <li>
                  IATA, Passengers Travelling with Lithium Batteries Guidance Document, revised for the 2026
                  Regulations:{' '}
                  <a
                    href="https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf"
                    className={link}
                  >
                    iata.org (PDF)
                  </a>
                </li>
                <li>
                  ISO, ISO 14001:2026 Environmental management systems:{' '}
                  <a href="https://www.iso.org/standard/14001" className={link}>
                    iso.org/standard/14001
                  </a>
                </li>
                <li>
                  DNV, ISO 14001 revision (transition period, changes to clauses 6.1.2 and 8.1):{' '}
                  <a href="https://www.dnv.com/assurance/Management-Systems/new-iso/transition/iso-14001-revision/" className={link}>
                    dnv.com ISO 14001 revision
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-12 p-8 bg-primary-50 rounded-xl border border-primary-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                Setting Up Your Aspects Register and Scheduled Waste Records?
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Our consultants can help you identify aspects, list your compliance obligations and organise the
                records an ISO 14001 audit looks for.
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
        <RelatedGuides current="/waste-batteries-mobility-equipment-iso-14001" />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
