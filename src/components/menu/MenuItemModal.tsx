"use client";

import { useEffect, useMemo, useState } from "react";
import { X, Plus, Minus } from "lucide-react";
import { MenuItem } from "@/lib/data/menu";
import { makeCartItem, useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/utils";

interface MenuItemModalProps {
  item: MenuItem | null;
  initialVariantIndex?: number;
  onClose: () => void;
}

export function MenuItemModal(props: MenuItemModalProps) {
  if (!props.item) return null;
  return (
    <MenuItemModalContent
      key={`${props.item.id}-${props.initialVariantIndex ?? 0}`}
      item={props.item}
      initialVariantIndex={props.initialVariantIndex ?? 0}
      onClose={props.onClose}
    />
  );
}

function MenuItemModalContent({ item, initialVariantIndex = 0, onClose }: MenuItemModalProps & { item: MenuItem }) {
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const [selectedVariant, setSelectedVariant] = useState(initialVariantIndex);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [lightbox, setLightbox] = useState(false);

  const variant = item?.variants && item.variants.length > 1 ? item.variants[selectedVariant] : undefined;
  const selectedAddOns = useMemo(
    () => item?.addOns?.filter((extra) => selectedAddOnIds.includes(extra.id)) ?? [],
    [item, selectedAddOnIds]
  );
  const cartItem = item ? makeCartItem(item, variant, selectedAddOns) : null;
  const cartId = cartItem?.id ?? "";
  const quantity = useCartStore((s) => s.items.find((i) => i.id === cartId)?.quantity || 0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [item, initialVariantIndex]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) setLightbox(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [item, lightbox, onClose]);

  if (!cartItem) return null;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((current) => current.includes(id)
      ? current.filter((selected) => selected !== id)
      : [...current, id]);
  };

  const handleAdd = () => {
    addItem(cartItem);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
        <div
          className="relative bg-card w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl max-h-[90dvh] flex flex-col pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center text-white" aria-label="Закрыть">
            <X className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => setLightbox(true)} className="relative aspect-[4/3] w-full overflow-hidden bg-warm-200 shrink-0 cursor-zoom-in">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </button>

          <div className="p-5 overflow-y-auto">
            <h2 className="text-xl font-extrabold font-[family-name:var(--font-heading)] mb-2 break-words">{item.name}</h2>
            {item.description && <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.description}</p>}
            {(item.weight || item.quantity) && (
              <p className="text-sm text-muted-foreground mb-3">
                <span className="font-medium text-foreground">{item.weight ? "Вес / объём:" : "Количество:"}</span> {item.weight || item.quantity}
                {item.weight && item.quantity ? ` · ${item.quantity}` : ""}
              </p>
            )}
            {item.ingredients && item.ingredients.length > 0 && (
              <p className="text-sm text-muted-foreground mb-3"><span className="font-medium text-foreground">Состав:</span> {item.ingredients.join(", ")}</p>
            )}
            {item.options && item.options.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-semibold mb-1">Дополнительная информация</p>
                <ul className="text-sm text-muted-foreground list-disc pl-5">{item.options.map((option) => <li key={option}>{option}</li>)}</ul>
              </div>
            )}

            {!!item.variants && item.variants.length > 1 && (
              <div className="mb-4">
                <p className="text-sm font-semibold mb-2">Размер / вариант</p>
                <div className="flex gap-2 flex-wrap">
                  {item.variants.map((v, i) => (
                    <button key={`${v.label}-${i}`} type="button" onClick={() => setSelectedVariant(i)}
                      className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${selectedVariant === i ? "bg-malina-500 text-white" : "bg-secondary text-muted-foreground hover:bg-warm-200"}`}>
                      {v.label} · {formatPrice(v.price)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!!item.addOns?.length && (
              <fieldset className="mb-4">
                <legend className="text-sm font-semibold mb-2">Добавки</legend>
                <div className="space-y-2">
                  {item.addOns.map((extra) => (
                    <label key={extra.id} className="flex items-center justify-between gap-3 rounded-xl border border-border p-3 text-sm cursor-pointer">
                      <span className="flex items-center gap-2 min-w-0">
                        <input type="checkbox" checked={selectedAddOnIds.includes(extra.id)} onChange={() => toggleAddOn(extra.id)} className="accent-malina-500 w-4 h-4 shrink-0" />
                        <span className="break-words">{extra.label}</span>
                      </span>
                      <span className="font-semibold whitespace-nowrap">+{formatPrice(extra.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="flex items-center justify-between gap-3 mt-3">
              <span className="text-2xl font-extrabold tracking-tight whitespace-nowrap">{formatPrice(cartItem.price)}</span>
              {quantity === 0 ? (
                <button type="button" onClick={handleAdd} className="flex items-center gap-2 bg-malina-500 text-white font-bold px-5 py-3 rounded-xl hover:bg-malina-600 active:scale-95 transition-all shadow-sm">
                  <Plus className="w-4 h-4" /> В корзину
                </button>
              ) : (
                <div className="flex items-center gap-0.5 bg-secondary rounded-xl p-1">
                  <button type="button" onClick={() => updateQuantity(cartId, quantity - 1)} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-card" aria-label="Уменьшить количество"><Minus className="w-4 h-4" /></button>
                  <span className="w-9 text-center font-bold">{quantity}</span>
                  <button type="button" onClick={() => updateQuantity(cartId, quantity + 1)} className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-card" aria-label="Увеличить количество"><Plus className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {lightbox && (
        <>
          <div className="fixed inset-0 z-[60] bg-black/95" onClick={() => setLightbox(false)} />
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={() => setLightbox(false)}>
            <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" onClick={(e) => e.stopPropagation()} />
            <button onClick={() => setLightbox(false)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white" aria-label="Закрыть"><X className="w-5 h-5" /></button>
          </div>
        </>
      )}
    </>
  );
}
