/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { products, type Product } from "./products";
import { LogoHeader } from "./LogoHeader";
import { PANEL_EXIT_MS, ProductSizeDock } from "./LivingDock";

type Selection = { product: Product; closing: boolean };
const displayProducts = [...products].reverse();

export default function Home() {
  const [selection, setSelection] = useState<Selection | null>(null);
  const closeTimer = useRef<ReturnType<typeof window.setTimeout> | null>(null);

  const closeSelection = useCallback(() => {
    if (!selection || selection.closing) return;
    setSelection({ ...selection, closing: true });
    closeTimer.current = window.setTimeout(() => {
      setSelection(null);
      closeTimer.current = null;
    }, PANEL_EXIT_MS);
  }, [selection]);

  const toggleProduct = (product: Product) => {
    if (selection?.product.slug === product.slug && !selection.closing) {
      closeSelection();
      return;
    }
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setSelection({ product, closing: false });
  };

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <>
      <LogoHeader homeHref="#top" />

      <main id="top">
        <section className="collection" id="collection" aria-label="AOFMOKA product collection">
          <div className="product-grid" aria-live="polite">
            {displayProducts.map((product) => (
              <button
                type="button"
                className="product-card"
                key={product.slug}
                aria-label={`Choose a size for ${product.name}`}
                aria-controls="aofmoka-size-panel"
                aria-expanded={selection?.product.slug === product.slug && !selection.closing}
                onClick={() => toggleProduct(product)}
              >
                <div className="product-image">
                  <img src={`/products/${product.image}`} alt={`${product.name} AOFMOKA graphic shirt`} />
                </div>
                <div className="product-meta">
                  <h2>{product.name.toLowerCase()}</h2>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <ProductSizeDock
        key={selection?.product.slug ?? "size-dock"}
        product={selection?.product ?? null}
        closing={selection?.closing ?? false}
        onDismiss={closeSelection}
      />
    </>
  );
}
