import { getSession } from "@/actions";
import Link from "next/link";
import { redirect } from "next/navigation";

const PremiumPage = async () => {
  const session = await getSession();

  if (!session.isLoggedIn) {
    // If not logged in, show a friendly message with a link to the login page
    return (
      <div className="notLogged">
        <h1>Premium content</h1>
        <p>You need to be logged in to view premium content.</p>
        <p>
          Please <a href="/login">log in</a> to continue.
        </p>
      </div>
    );
  }

  if (!session.isPro) {
    return (
      <div className="notPremium">
        <h1>Only premium users can see the content!</h1>
        <Link href="/profile">
          Go to the profile page to upgrade to premium
        </Link>
      </div>
    );
  }

  return (
    <div className="premium">
      <h1>Welcome to the Premium Experience</h1>
      <p className="lead">Thanks for being a premium member! Here are your exclusive features and content.</p>

      <div style={{ display: 'flex', gap: 20, marginTop: 24 }}>
        <div style={{ padding: 16, background: '#fff', color: '#111', borderRadius: 8, width: 240 }}>
          <h3>Exclusive Articles</h3>
          <p>Read in-depth guides and tutorials available only to premium users.</p>
        </div>

        <div style={{ padding: 16, background: '#fff', color: '#111', borderRadius: 8, width: 240 }}>
          <h3>Early Access</h3>
          <p>Get early access to new features and beta releases.</p>
        </div>

        <div style={{ padding: 16, background: '#fff', color: '#111', borderRadius: 8, width: 240 }}>
          <h3>Personalized Support</h3>
          <p>Priority support from our team when you need help.</p>
        </div>
      </div>

      <section style={{ marginTop: 30 }}>
        <h2>Sample premium content</h2>
        <ol>
          <li>Advanced guide: Optimizing your workflow</li>
          <li>Template pack: Premium UI components</li>
          <li>Case study: How PRO users saved time</li>
        </ol>
      </section>
    </div>
  );
};

export default PremiumPage;