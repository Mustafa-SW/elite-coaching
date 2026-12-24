import { lastUpdated } from "./content";

// Policy wording as supplied by Elite Coaching. Each policy opens on tap to keep the page short.
export default function Terms() {
  return (
    <section id="terms" className="band">
      <div className="wrap narrow">
        <h2>Terms and Conditions</h2>

        <details>
          <summary>Privacy Policy</summary>
          <p className="updated">Last Updated: {lastUpdated}</p>
          <p>
            At Elite Coaching, we respect your privacy and are committed to protecting the personal
            information you share with us when you visit our website, register for our demo
            sessions, or enroll in our live courses.
          </p>
          <h3>1. Information We Collect</h3>
          <p>
            When you register for a course, submit a form, or make a payment on our website, we may
            collect the following details:
          </p>
          <p>
            <b>Personal Details:</b> Name, email address, phone number, and educational background
            (such as class/grade or institution, if requested).
          </p>
          <p>
            Elite Coaching does not collect, store, or process your credit/debit card numbers, UPI
            PINs, or bank account credentials on our servers.
          </p>
          <h3>2. How We Use Your Information</h3>
          <p>
            We use the information you provide strictly for legitimate educational and operational
            purposes:
          </p>
          <ul>
            <li>To process your course registration and confirm your seat.</li>
            <li>
              To send class schedules, live session links (e.g., Google Meet), study materials, and
              batch announcements via email or WhatsApp.
            </li>
            <li>To respond to your support queries, technical issues, or refund requests.</li>
            <li>To improve our courses, curriculum, and website experience.</li>
          </ul>
        </details>

        <details>
          <summary>Cancellation &amp; Refund Policy</summary>
          <p className="updated">Last Updated: {lastUpdated}</p>
          <p>
            Thank you for choosing Elite Coaching. Please read this policy carefully before
            completing any registration or payment on our website.
          </p>
          <ol>
            <li>
              <b>Strict no cancellation policy.</b> Once a registration or course enrollment is
              completed and payment is confirmed, it cannot be cancelled by the student under any
              circumstances. Please review the course syllabus, batch schedule, and requirements
              carefully before enrolling.
            </li>
            <li>
              <b>No Refund Policy:</b> All fees paid to Elite Coaching for live batches, courses,
              workshops, or digital learning materials are non-refundable and non-transferable.
            </li>
            <li>
              <b>Failed Transactions:</b> If your transactions fail due to technical issues, please
              contact us within 48 hours with your payment ID/transaction screenshot. Once
              verified, the duplicate amount will be refunded.
            </li>
          </ol>
        </details>
      </div>
    </section>
  );
}
