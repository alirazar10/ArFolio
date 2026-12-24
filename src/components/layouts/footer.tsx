export default function Footer(): React.ReactElement {
  return (
    <footer className="on-field bg-field-deep text-on-field-muted">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-7 text-base">
        <p>&copy; {new Date().getFullYear()} Ali Reza Rezayee</p>
        <p className="flex gap-6">
          <a
            href="https://github.com/alirazar10/ArFolio"
            className="underline underline-offset-4 hover:text-on-field"
          >
            Source code
          </a>
          <a href="#top" className="underline underline-offset-4 hover:text-on-field">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}
