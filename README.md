# AOFMOKA Product Website V46

V46 preserves the complete V45 storefront and removes the remaining visible outer contour from the size selector. The pure-white fade underlay now reaches full opacity before the solid white shell ends, then dissipates smoothly to zero.

- 51 product cards represent every distinct stocked Amazon listing family.
- 149 exact child-ASIN links are included.
- A product remains visible even when only one size is fulfillable by FBA.
- Each size selector shows only the sizes with `AFN fulfillable quantity > 0` in the read-only Manage FBA Inventory report.
- Every card uses the corresponding official Amazon MAIN image from the local SKUWAY asset library.
- Amazon links keep the existing campaign attribution and open in the same browser tab.

V45 and every earlier version remain untouched. No Amazon listing, inventory, price, campaign, or account setting was changed.

## Regenerating the catalog

```bash
npm run catalog:fba -- /path/to/manage-fba-inventory.txt /path/to/SKUWAY_MAPPING.csv /path/to/SKUWAY
```

## Validation

```bash
npm run build
npm run lint
npm test
```
