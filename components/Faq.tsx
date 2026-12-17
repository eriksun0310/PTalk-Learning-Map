export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex max-w-[760px] flex-col">
      {items.map((f) => (
        <div key={f.q} className="flex flex-col gap-1.5 border-t border-line py-4 md:py-5">
          <h3 className="m-0 text-[17px] font-bold md:text-[19px]">{f.q}</h3>
          <p className="m-0 text-[15px] leading-[1.8] text-sub md:text-base">{f.a}</p>
        </div>
      ))}
    </div>
  );
}
