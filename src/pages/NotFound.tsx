import { Link, useLocation } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <SiteLayout title="Page not found">
      <section className="grid-paper border-b border-rule">
        <div className="container py-24 md:py-36">
          <p className="label mb-6">Error 404</p>
          <h1 className="max-w-[18ch] text-[2.6rem] font-bold leading-[1.02] sm:text-[3.5rem]">
            This page is out of tolerance.
          </h1>
          <p className="mt-6 max-w-[50ch] text-steel">
            Nothing lives at <code className="font-mono text-ink">{pathname}</code>. It may have moved, or the
            link may be mistyped.
          </p>
          <Link to="/" className="btn btn-primary mt-10">
            Back to the home page
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
};

export default NotFound;
