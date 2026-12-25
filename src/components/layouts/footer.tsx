export default function Footer(): React.ReactElement {
  return (
    <footer className="bg-night text-[#d9c3b8]">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-10 pt-8 text-base">
        <p>&copy; {new Date().getFullYear()} Ali Reza Rezayee</p>
        <p className="flex gap-6">
          <a
            href="https://github.com/alirazar10/ArFolio"
            className="underline underline-offset-4 hover:text-white"
          >
            Source code
          </a>
          <a href="#top" className="underline underline-offset-4 hover:text-white">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}
