
const Footer = () => {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-primary">
            Qevora<span className="text-accent">.</span>
          </h2>

          <p className="mt-2 text-sm text-text-muted">
            A simple and organized customer support platform.
          </p>
        </div>

        <div className="text-sm text-text-muted sm:text-right">
          <p>
            &copy; {new Date().getFullYear()} Qevora Helpdesk.
            All rights reserved.
          </p>
          <p className="mt-1">
            Built with care by{" "}
            <span className="font-semibold text-primary">
              SURAJ KHAN
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
