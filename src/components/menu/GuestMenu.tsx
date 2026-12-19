"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUp, Utensils } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { MenuItem } from "@/lib/data/menu";

interface GuestCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export function GuestMenu({ categories }: { categories: GuestCategory[] }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (current) setActiveCategory(current.target.id.replace("guest-", ""));
      },
      { rootMargin: "-110px 0px -70% 0px", threshold: 0 },
    );
    categories.forEach(({ id }) => {
      const section = document.getElementById(`guest-${id}`);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [categories]);

  const jumpToCategory = (id: string) => {
    document.getElementById(`guest-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#fffaf6] text-[#24191b]">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#8e1748] via-[#bd1e5b] to-[#d84b78] px-5 pb-8 pt-8 text-white">
        <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-2 -top-12 h-40 w-40 rounded-full border border-white/10" />
        <div className="relative mx-auto max-w-5xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <Utensils className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.18em] text-white/75">CAFE</p>
              <p className="text-2xl font-extrabold leading-none">Malina</p>
            </div>
          </div>
          <div className="mt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Меню кафе</p>
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">Меню</h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">Выберите блюдо по вкусу. Для заказа обратитесь к официанту.</p>
          </div>
        </div>
      </header>

      <nav aria-label="Категории меню" className="sticky top-0 z-30 border-b border-[#eaded8] bg-[#fffaf6]/95 shadow-sm backdrop-blur-md">
        <div className="scrollbar-hide mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => jumpToCategory(category.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${activeCategory === category.id ? "bg-[#b91e59] text-white shadow-sm" : "bg-white text-[#66565a] ring-1 ring-[#eaded8] hover:bg-[#f8eee9]"}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-4 pb-24 pt-7 sm:px-6">
        {categories.map((category) => (
          <section key={category.id} id={`guest-${category.id}`} className="mb-10 scroll-mt-24">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b91e59]">Cafe Malina</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{category.name}</h2>
              </div>
              <span className="rounded-full bg-[#f4e8e2] px-3 py-1 text-xs font-semibold text-[#765d63]">{category.items.length} блюд</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => <GuestDishCard key={item.id} item={item} />)}
            </div>
          </section>
        ))}
        <p className="rounded-2xl bg-[#f6ece7] px-5 py-4 text-center text-sm text-[#705c60]">Для заказа понравившихся блюд обратитесь к официанту.</p>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#b91e59] text-white shadow-lg shadow-[#83143f]/25 transition-transform hover:scale-105"
        aria-label="Наверх"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}

function GuestDishCard({ item }: { item: MenuItem }) {
  const hasVariants = Boolean(item.variants?.length);
  return (
    <article className="overflow-hidden rounded-2xl border border-[#eee2dc] bg-white shadow-[0_5px_20px_rgba(74,38,47,0.06)]">
      <div className="relative aspect-[4/3] bg-[#f3e8e2]">
        <Image src={item.image} alt={item.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
        {(item.weight || item.quantity) && (
          <span className="absolute bottom-3 left-3 rounded-lg bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">{[item.weight, item.quantity].filter(Boolean).join(" · ")}</span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-bold leading-snug">{item.name}</h3>
          {!hasVariants && <span className="shrink-0 text-base font-extrabold text-[#a91850]">{formatPrice(item.price)}</span>}
        </div>
        {item.description && <p className="mt-2 text-sm leading-relaxed text-[#726367]">{item.description}</p>}
        {!!item.ingredients?.length && <p className="mt-2 text-xs leading-relaxed text-[#78696c]"><span className="font-semibold text-[#514347]">Состав: </span>{item.ingredients.join(", ")}</p>}
        {!!item.options?.length && <p className="mt-2 text-xs leading-relaxed text-[#78696c]">{item.options.join(" · ")}</p>}
        {hasVariants && (
          <div className="mt-3 space-y-2 border-t border-[#f0e7e2] pt-3">
            {item.variants!.map((variant, index) => (
              <div key={`${variant.label}-${index}`} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-[#66585c]">{variant.label}</span>
                <span className="font-bold text-[#a91850]">{formatPrice(variant.price)}</span>
              </div>
            ))}
          </div>
        )}
        {!!item.addOns?.length && (
          <div className="mt-3 border-t border-[#f0e7e2] pt-3">
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#514347]">Добавки</p>
            {item.addOns.map((extra) => <div key={extra.id} className="flex justify-between gap-3 py-1 text-xs text-[#726367]"><span>{extra.label}</span><span className="shrink-0 font-semibold">+{formatPrice(extra.price)}</span></div>)}
          </div>
        )}
      </div>
    </article>
  );
}
