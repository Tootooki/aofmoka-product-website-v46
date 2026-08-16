/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect } from "react";
import { amazonLink, productSizes, type Product } from "./products";

export const PANEL_EXIT_MS = 220;

export function ProductSizeDock({
  product,
  closing,
  onDismiss,
}: {
  product: Product | null;
  closing: boolean;
  onDismiss: () => void;
}) {

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && product && !closing) onDismiss();
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [closing, onDismiss, product]);

  const panelVisible = product !== null;

  return (
    <div className="product-size-dock">
      <div
        id="aofmoka-size-panel"
        className={`product-size-panel product-size-panel-${closing ? "closing" : "open"}`}
        role="dialog"
        aria-label={product ? `${product.name} sizes available on Amazon` : "Amazon sizes"}
        aria-hidden={!panelVisible || closing}
        hidden={!panelVisible}
      >
        {product ? (
          <div className="product-size-surface" key={product.slug}>
            <div className="dock-amazon-badge">
              <span>available at</span>
              <span className="amazon-lockup" role="img" aria-label="Amazon">
                <img className="amazon-word" src="/brand/amazon-word-white.svg" alt="" aria-hidden="true" />
                <img className="amazon-smile" src="/brand/amazon-smile-orange.svg" alt="" aria-hidden="true" />
              </span>
            </div>
            <div className="dock-actions" aria-label={`${product.name} sizes`}>
              {productSizes.map((size) => {
                const asin = product.sizes[size];
                if (!asin) return null;
                return (
                  <a
                    key={size}
                    href={amazonLink(asin)}
                    aria-label={`Buy ${product.name} in size ${size} on Amazon`}
                  >
                    {size.toLowerCase()}
                  </a>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
