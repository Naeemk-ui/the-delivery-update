import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import MarketPhoto from "@/components/MarketPhoto";
import { DriverEstimate } from "@/components/EarningsEstimates";
const apply = "https://thedelivery.co.za/deliveryman/apply";
export const metadata = { title: "Drive with The Delivery", alternates: { canonical: "/for-drivers" } };
export default function ForDrivers() {
  return (
    <div className="market-page driver">
      <section className="driver-cover">
        <div className="market-wrap driver-cover-grid">
          <div className="driver-copy">
            <p className="section-name">Delivery partners</p>
            <h1>Your next stop starts here.</h1>
            <p className="market-intro">
              Collect from shops in your area, deliver to the door and follow each trip in the Driver
              app.
            </p>
            <div className="market-actions">
              <a className="market-button light-button" href={apply}>
                Apply to drive <ArrowRight size={18} />
              </a>
              <a className="market-link" href="#requirements">
                What to prepare
              </a>
            </div>
          </div>
          <MarketPhoto
            name="driver-handoff"
            alt="A delivery cyclist collecting a bag for a local delivery"
            preload
          />
        </div>
      </section>
      <div className="market-wrap driver-next market-section" id="requirements">
        <section>
          <p className="section-name">Before you apply</p>
          <h2>Get your details ready.</h2>
          <ul className="check-list">
            {[
              "Your contact details and delivery area",
              "Your identity document and the licence requested for your vehicle",
              "Access to a suitable vehicle and a smartphone with mobile data",
            ].map((t) => (
              <li key={t}>
                <CircleCheck size={19} />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section className="driver-check">
          <h2>Already applied?</h2>
          <p>
            Open the Driver app and check Verification documents. Your profile shows the status and which
            details need attention.
          </p>
          <Link className="market-link" href="/#apps">
            Get the Driver app <ArrowRight size={16} />
          </Link>
        </section>
      </div>
      <div className="estimate-band">
        <DriverEstimate />
      </div>
    </div>
  );
}
