export default function Loading() {
  return (
    <main className="page-container flex flex-1 flex-col gap-11 pt-7 pb-18">
      <p role="status" className="sr-only">
        Loading…
      </p>
      <div className="h-72 animate-pulse rounded-[28px] bg-sand" />
      <ul
        aria-hidden="true"
        className="grid grid-cols-[repeat(auto-fill,minmax(min(15.5rem,100%),1fr))] gap-5"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <li
            key={index}
            className="overflow-hidden rounded-[20px] bg-white shadow-flat"
          >
            <div className="aspect-[16/10] animate-pulse bg-sand" />
            <div className="flex flex-col gap-2 p-4">
              <div className="h-4 w-2/3 rounded bg-sand" />
              <div className="h-3 w-1/2 rounded bg-sand" />
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
