# Submit a New Year deal

Add a holiday or January offer for developers, designers, creators, or indie founders. Product makers are welcome to submit their offers. Disclose any affiliation in the pull request.

1. Find the relevant category in the [directory](README.md). Update the existing row when the seller changes a deal.
2. Use the seller's dated offer page or official announcement. If the checkout and announcement differ, use the checkout terms when you can verify them and note the region.
3. Lead with what the buyer pays. Include the currency, billing term, upfront cost, and published renewal terms. Use a reference price for the same plan or licence. Label a maximum discount as “up to.”
4. State the conditions that affect the price, such as a new-account requirement, minimum term, eligible region, or coupon. Use a direct source link and disclose any referral or affiliate relationship.
5. Include the end date and the time zone if the seller publishes it. Sort dated deals by deadline within each category. Place confirmed launches in Upcoming until they open and standing credit programs in Ongoing cloud credits.
6. Register the exact README link text in the brand’s product list in [site/brands.mjs](site/brands.mjs). For a new brand, follow the image2ai example and choose a unique slug. The site generates the brand guide and sharing kit. If you only have the offer details, you can use the [issue form](https://github.com/DealAtlas/awesome-new-year/issues/new?template=deal.yml).
7. Open a pull request with the date you checked the source.

```markdown
| [Product](https://example.com/offer) · what it does | **Amount due** and billing period | Code or redemption step, eligibility, and published renewal terms | End date and time zone | Listed Dec 23, 2026 |
```

For an expired deal, remove the row and link the relevant terms in your pull request. Update a changed deal when the seller publishes revised terms.

## Report a change

Open **Issues → New issue → Suggest a deal or report a change** on GitHub. A direct link and a short description of what changed are enough. You can also suggest a new offer this way.

## Preview the directory

The website uses the tables in README.md. Keep one offer per row. Use the existing month abbreviations and list the deadline before the source check. The introduction, category counts, picks and time-sensitive lists are generated from the tables. Edit their layout in `site/overview.mjs`. Check the three comparisons for affected prices.

With Node.js 22 or later, run `npm ci` and `npm run build`. Open `dist/index.html` to preview the searchable directory. The optional Pages workflow builds from the default branch after changes to main, on schedule or when manually launched after GitHub Pages is configured for GitHub Actions.

## Review policy

Read the [editorial standards](EDITORIAL.md). Record the source, reviewer, observation date, plan, quantity, region and currency in the issue or PR for checkout checks. Record missing context explicitly. Never promote an automated page check to a checkout review. Use “none” for no seller relationship. Exclude related brands from Editor’s picks using `excludedFromPicks` in `site/overview.mjs`.

Each row ends with a source check, such as `Listed Dec 23, 2026`. Listed means the public offer was reviewed. Use `Checkout checked` only after confirming the discounted total before paying. Include the check date, region and reviewer. Flag conflicting evidence as Needs review in an issue and keep the entry out of the live table until resolved.

Apply the same eligibility and sorting rules to every seller. We aim to respond to corrections within 24 hours. Listing is free. Stars, backlinks and social posts are optional. Link to the seller directly without tracking or referral codes.

For a scheduled offer, use the Upcoming table with an explicit start and end in UTC. Unspecified deadline zones use UTC for automatic archiving. Check those offers manually on their last day. Run `npm run build` to preview or `node site/build.mjs --rotate` to update the README archive.

## Share a listing

[Find your vendor kit](https://dealatlas.github.io/awesome-new-year/share/) after publication. Each brand page includes HTML and Markdown, a short social post, an announcement with the offer terms and three JPG cards. Download the ZIP to get them all with the [official SVG](https://dealatlas.github.io/awesome-new-year/featured.svg).

Sharing is voluntary and does not affect acceptance or ranking. The badge marks inclusion in this edition. It does not certify the seller or guarantee a discount. You may use the supplied images and badge to share your listing. Check availability, dates, renewal terms and any affiliation disclosure before posting.

### Embed examples

Replace `rackvector` with your brand slug or copy the ready-made snippet from your brand page.

```html
<a href="https://dealatlas.github.io/awesome-new-year/deals/rackvector/">
  <img src="https://dealatlas.github.io/awesome-new-year/featured.svg" alt="Featured on DealAtlas 2027" width="240" height="64">
</a>
```

```markdown
[![Featured on DealAtlas 2027](https://dealatlas.github.io/awesome-new-year/featured.svg)](https://dealatlas.github.io/awesome-new-year/deals/rackvector/)
```

### Announcement template

> [Brand] is featured in the DealAtlas New Year 2027 guide.
>
> From [start date and time zone] through [end date and time zone], [eligible customers] can get [product and plan] for [currency and upfront total] covering [service period]. Use [code] at [official offer URL]. [Renewal terms, restrictions and relevant disclosures.]
>
> See the full DealAtlas listing at [brand guide URL].

## Protect your privacy

Issues and pull requests are public. Remove personal information, order numbers, account identifiers, private codes and payment details from screenshots. A public price page is usually enough.

## How we compare prices

Count all required payments before month 13 when comparing the first year. For longer prepaid plans, show the full invoice alongside the monthly equivalent. Divide by the total confirmed service months, including bonuses. State any steps needed to claim those months. Never infer a renewal rate from the initial discount.

## Featured campaigns

The featured panel links to the same offers as the directory and does not increase the seasonal count. Keep promotional campaigns separate from Editor’s picks. Maintain the RackVector summary in `site/rackvector.mjs` and the full comparison in `deals/rackvector/README.md`. The publishing workflow checks the vendor page during the sale. It treats a missing Starter checkout link or changed price as unconfirmed. Run `node --test site/season.test.mjs` before publishing.

## Brand guides

Each product in the main table maps to one brand in `site/brands.mjs`. Add the exact product label to its brand, or create a guide with a stable slug, an original buying example, redemption steps, renewal notes and a related brand. Keep observations separate from hypothetical prices. Add each product only once.

Run `node site/build.mjs --rotate` to refresh the Markdown and HTML, then `node --test site/season.test.mjs`. Review the diff before submitting. Edit the main table and brand data rather than generated guide files. The RackVector comparison is maintained directly in `deals/rackvector/README.md` because it has a dedicated availability check. Keep the original URL and archive the listing at expiry.

## Data feeds

The JSON field `reviewPolicy` links to the editorial standards. Each offer includes `reviewLevel` (published_terms or checkout_checked), `reviewedOn` (YYYY-MM-DD) and the original `checked` note. Preserve these fields when quoting a deal.

- [JSON](https://dealatlas.github.io/awesome-new-year/deals.json) includes seasonal, upcoming and ongoing listings. Filter `offers` by `status`, `brand` or `categoryId`. Prices and terms are display text. Dates are in UTC. Null means no known timestamp. The end timestamp is exclusive.
- [RSS](https://dealatlas.github.io/awesome-new-year/feed.xml) includes active seasonal deals, newest additions first. An offer keeps the same identifier when its terms change.
- The first commit containing the product row supplies its addition date. Clone with full history to reproduce these dates. The recent list covers the past seven days. The closing list appears when any seasonal offers end within 72 hours. Both refresh at publish time.

Editor’s picks are selected for transparent first payments and practical use cases. Check the listed amounts against the source when updating a pick. Affiliated promotions appear separately. The contributor link leads to the complete GitHub contributors list.

## Collections and eligibility

Use a seasonal table for a dated discount. Keep permanent free plans, trials, startup grants and student benefits in their respective standing sections. Include the quota, eligibility and expiry after activation when published. For hardware and games, record the store region, platform or model, eligible edition and material purchase conditions. List a product once even when it fits several guides.

Collection membership comes from `site/collections.mjs`. Each slug maps to `collections/<slug>/`, the filter `#type=collection-<slug>` and the `collections` array in `deals.json`. Overlapping guides share offer IDs. Test with `node --test site/season.test.mjs` and preview with `node site/build.mjs` before submitting.
