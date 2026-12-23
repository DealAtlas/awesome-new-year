// Product labels match the first link of each deal in the root README.
export const brands = []
function brand(slug, name, products, summary, how, question, answer, renewal, related) {
  brands.push({slug, name, products: products.split('|'), summary, how, question, answer, renewal, related})
}

brand('namecheap','Namecheap','Namecheap|Namecheap High Assurance SSL|Namecheap Business Email',
  'Build a first-year budget for a new .dev or .app domain, a Launch mailbox and a High Assurance SSL certificate.',
  'Search for an eligible new name. Price the domain, mailbox and certificate separately with the matching codes below. Check whether your host already includes TLS before adding SSL.',
  'How much does a domain plus email cost?',
  '$10.98 + $11.30 = **$22.28** for the first year. Including the optional $31.99 certificate brings the three listed prices to **$54.27**. This assumes each item qualifies separately and does not require stacking codes.',
  'Check the extension, mailbox and certificate separately. The domain price already includes the ICANN fee. Premium names and aftermarket purchases have different pricing.', 'truobox')

brand('synium','Synium Software','VectorAI|Logoist|Vectorize|iFinance',
  'Compare four Apple apps for vector art, conversion and budgeting. The design apps have overlapping use cases.',
  'Follow the sale announcement to the App Store on the device you plan to use. Check compatibility and the local storefront price before confirming.',
  'What would the three graphics apps cost together?',
  'Logoist, VectorAI and Vectorize total **$39.97** at the listed prices, compared with $79.97 at their previous prices. Skip the budgeting app when estimating a design budget.',
  'These are individual App Store prices. Check the purchase screen for device coverage and any separate in-app purchases.', 'paneflow')

brand('degird','Degird','Cliedesk Pro|Replyzoo Pro|Revoye|Flowvdo|Tubeup|Cliezoo Pro',
  'One code covers six tools for support, messaging, model access, video workflows and client portals. Billing depends on the product.',
  'Choose the product first, then its eligible paid tier. Apply NEWYEAR60 in that checkout and confirm the licence or subscription period.',
  'Which price can I check without knowing a subscription rate?',
  'Tubeup Solo drops from $74 to **$29.60** for one device, saving $44.40. For a percentage-only offer, multiply the eligible subtotal by 0.40 before tax.',
  'Tubeup Solo is listed as a one-time purchase. For the other products, check whether the code applies again at renewal and whether usage is billed separately.', 'atlasaidev')

brand('shapekode','Shapekode','RT Mega Menu',
  'RT Mega Menu adds navigation tools to WordPress. Compare the licence for your site count against the advertised maximum discount.',
  'Choose the licence for your domains on the sale page. Match the term and site allowance before comparing the crossed-out price.',
  'Does every plan cost 15% of its regular price?',
  'Only a tier receiving the full 85% discount would cost $15 on a $100 base. A single-site licence with a smaller discount may still be cheaper.',
  'Check the cost of continued plugin updates, support and additional site activations before committing.', 'wpmet')

brand('wpmet','Wpmet','ShopEngine Pro|Wpmet 11-in-1 Bundle',
  'Compare ShopEngine Pro on its own with the 11-in-1 WordPress bundle for a WooCommerce project.',
  'Open the sale page and compare the automatically discounted totals for the same number of sites and the same licence period.',
  'Would I buy ShopEngine twice?',
  'The bundle includes ShopEngine. Subtract the standalone price from the bundle price. That difference is what the other plugins, such as ElementsKit and MetForm, need to be worth to you.',
  'Check both renewal prices and which plugins retain updates under the chosen licence. The two maximum discounts use different base prices.', 'themewinter')

brand('proof','Proof','Proof developer tools',
  'Developer utilities for Claris FileMaker projects. The promotion covers eligible tooling for new customers.',
  'Select the paid tools you need and apply PROOFHOLIDAY26. Keep any Claris FileMaker licence outside the discount calculation.',
  'How do I price a mixed basket?',
  'For $100 of eligible utilities and $50 of excluded licences, the eligible portion falls to $80. The combined example totals **$130** before tax.',
  'Confirm how long each tool licence includes updates. The advertised saving does not establish a renewal price.', 'ottomatic')

brand('ottomatic','Ottomatic','Ottomatic Pro',
  'Hosting for FileMaker teams moving to a new Pro server. Budget the server and new add-ons separately from developer tools.',
  'Request a new Pro server before the deadline. Ask for an itemised quote showing which new add-ons qualify.',
  'How should I budget for two years?',
  'If the eligible annual quote is $1,000 and stays unchanged, a 20% first-year discount gives $800 in year one and $1,000 in year two. That is $1,800 over the example period.',
  'The promotion covers year one. Request the standard second-year amount in writing, including any add-ons.', 'proof')

brand('themewinter','Themewinter','Themewinter',
  'Choose among WordPress event management, appointment booking and restaurant ordering tools.',
  'Select Eventin, Booktics or WPCafe on the promotion page. Check the premium tier and site count before accepting the automatic discount.',
  'How do I compare the discounted licences?',
  'A qualifying licence costs 35% of its reference price. Compare the modules you need for events, bookings or food orders before adding more plugins.',
  'Confirm the update period and support renewal for each plugin. The offer does not specify a permanent renewal discount.', 'wpmet')

brand('fore','Fore Studio','Rowpunk|Vitals|SoundBar|Flit|Levers|Tabcast',
  'Six Mac utilities cover file inspection, resource monitoring, sound, transcription, screen sharing and window search.',
  'Match each app to your macOS version and device count. Check the individual one-time licence at the seller.',
  'What does a small Mac toolkit cost?',
  'Rowpunk, SoundBar, Levers and Tabcast total **$31.96**. Adding Vitals brings that to **$46.95**. All six including Flit total **$95.95**.',
  'One-time pricing does not specify future major upgrades. Rowpunk covers one Mac, while Flit covers up to three of your Macs.', 'synium')

brand('atlasaidev','AtlasAiDev','AtlasMCP Pro|AtlasVoice Pro',
  'Compare the first payment for WordPress MCP integration and text-to-speech software. Each product has its own billing options.',
  'As a new customer, pick an eligible licence and enter XMAS2026. For AtlasVoice, check that you selected the one-site tier.',
  'What does monthly AtlasMCP Pro cost over a year?',
  '$4.19 plus eleven payments of $5.99 comes to **$70.08**. For AtlasVoice, the lifetime option costs $98 more than the introductory year.',
  'The coupon covers the first payment only. Check the second-year AtlasVoice rate before calculating a lifetime break-even date.', 'wpmet')

brand('e-iceblue','E-ICEBLUE','E-ICEBLUE Spire',
  'Spire document SDKs and bundles for applications that work with office documents. Licence scope matters when comparing prices.',
  'Select a qualifying SDK or bundle on the E-ICEBLUE store and enter GIFT10. Check the platform, developer count and deployment rights.',
  'Is the bundle cheaper than separate SDKs?',
  'When both choices qualify for the same 10% discount, their relative cost stays the same. Compare the bundle against the sum of only the components you need.',
  'Check how long technical support and version upgrades are included and what extending them costs.', 'proof')

brand('serverserv','serverserv','serverserv KVM Mini',
  'The KVM Mini introductory invoice is designed for a short VPS trial. Compare the second bill before using it for a long-running service.',
  'Choose KVM Mini as a new customer on monthly billing. Verify that the first invoice is $1 and note the next billing date.',
  'What will the first three months cost?',
  'The first three invoices total **$24.98**. Twelve months cost **$132.89**, or about $11.07 per month averaged across a year.',
  'The second invoice is $11.99 at the published rate. Confirm cancellation timing if you only need the first month.', 'ownwebservers')

brand('qloudhost','QloudHost','QloudHost dedicated servers|QloudHost VPS',
  'Two codes cover different types of infrastructure. The two extra months apply to the two-year VPS option.',
  'Choose bare metal or VPS before applying the matching code. On a two-year VPS order, verify that the extended end date appears.',
  'What is the effective rate on the two-year VPS?',
  'If 24 months normally cost $240, a 10% reduction brings payment to $216. Across 26 months of service that works out to **$8.31 per month** in this example.',
  'Budget the regular price for the chosen billing cycle after the first term. The extra months do not extend the bare-metal deal.', 'altn-hosting')

brand('ownwebservers','OwnWebServers','OwnWebServers',
  'The Linux and Windows VPS promotions use different codes and apply to the introductory month.',
  'Select a qualifying plan above the excluded entry tier. Enter VPS50 for Linux or WIN50 for Windows. Review any operating-system fees separately.',
  'How large is the saving over a full year?',
  'Linux VPS-II costs $4.50 + 11 × $9 = **$103.50**. Compared with twelve $9 payments, that saves $4.50 over the year, about 4.17%.',
  'Linux VPS-II returns to $9 in month two. Check the recurring rate separately for a Windows configuration.', 'serverserv')

brand('adapt-cloud','Adapt Cloud','Adapt Cloud',
  'Compare first-term VPS and VDS prices on a new order. This offer uses a dashboard activation step.',
  'Activate NEWYEAR27 in the dashboard before opening checkout. Cross-check the linked coupon terms and the discounted invoice.',
  'How can I tell whether activation worked?',
  'A qualifying $100 first-term charge should drop to **$73** before taxes and extras. Check the base server line if paid options are bundled into the total.',
  'The reduction is limited to the initial term. Save the recurring server amount shown in the dashboard.', 'qloudhost')

brand('altn-hosting','ALTN Hosting','ALTN Hosting',
  'Linux VPS and dedicated server buyers can compare a first-month saving with a first-year saving.',
  'Use the checkout link from the seller’s deal page. Choose monthly or annual billing and check GST on the final invoice.',
  'How does the payment term affect savings?',
  'If a plan costs $10 monthly or $120 annually, 10% off the first invoice saves $1 on monthly billing or $12 on annual billing. The annual choice requires the larger payment upfront.',
  'The regular rate resumes at renewal. Published prices exclude GST, so compare tax-inclusive totals for your location.', 'qloudhost')

brand('truobox','Truobox','Truobox VPS Pro M',
  'The 8 GB Pro M VPS includes daily backups and a stated renewal rate, making it useful for a two-year server budget.',
  'Select Pro M and annual billing on the seller page. Confirm the backup retention period, restore process and next invoice.',
  'What would two full years cost?',
  'Two annual payments of $83.40 total **$166.80**. That averages $6.95 per month while requiring the full year upfront.',
  'The published terms keep the same annual price at renewal. Check any separately billed storage or backup options.', 'rackvector')

brand('paneflow','PaneFlow','PaneFlow',
  'Compare monthly, annual and lifetime access for Solo presentations and interactive slides.',
  'Choose Solo and compare the automatic price for the same feature set. Check whether the annual or lifetime option includes the updates you need.',
  'When does the lifetime purchase pay off?',
  'Six monthly payments of $4 equal a $24 annual payment. Two annual payments equal the $48 lifetime cost. Over three years the lifetime option saves **$24** against continuous annual billing.',
  'The discounted subscription price is retained while subscribed. Check the terms before cancelling and restarting.', 'typetype')

brand('typetype','TypeType','TT Odellia',
  'Choose individual TT Odellia serif styles or the full 16-style family for a design project.',
  'Set the same usage rights and licence duration for both quotes. Compare the set of styles used in your files with the full family.',
  'At what point is the family cheaper?',
  'At the listed starting prices, five individual styles total $97.50. Six cost $117, or **$17.50 more** than the $99.50 family. This only holds when the rights match.',
  'Licence term and usage rights affect pricing. Check web, desktop and client handoff permissions individually.', 'slanted')

brand('audiothing','AudioThing','AudioThing',
  'Effects and sample libraries sold through Plugin Boutique. The largest saving applies to selected titles.',
  'Open the retailer collection, choose a specific effect or library and check its individual sale line. For sample libraries, confirm any required player.',
  'Does the maximum saving cover a mixed cart?',
  'Check each title separately. An 84% saving leaves 16% of the reference price on a fully discounted item. Another item in the same cart can have a different rate.',
  'Check the supplied licence and update rights for each title. The collection does not list a common renewal price.', 'soundtoys')

brand('acon-digital','Acon Digital','Acon Digital',
  'Compare two audio suites for different tasks. Restoration Suite 3 targets repair work while Mix & Mastering Suite covers production finishing.',
  'Choose the suite in Plugin Boutique and verify its product name and version. Use the linked retailer notes to check the sale window.',
  'Is the 36% option automatically cheaper?',
  'Restoration costs 69% of its own base price and Mix & Mastering costs 64% of its base price. Compare the resulting totals for the tools you actually need.',
  'Check whether your existing licences qualify for separate upgrade offers and whether the selected version supports your workstation.', 'tokyo-dawn-labs')

brand('ik-multimedia','IK Multimedia','IK Multimedia Total VI Max 2',
  'TOTAL VI MAX 2 combines virtual instruments, including SampleTank, MODO Bass and MODO Drum.',
  'Open the exact version 2 bundle at Plugin Boutique. Compare the included instruments with licences already registered to your account.',
  'How should I value a large instrument bundle?',
  'Divide the actual cart total by the number of new instruments you plan to use. A 96% headline discount leaves 4% of the reference price, but duplicate libraries add little value.',
  'Check download access, installation space and future version upgrades before buying a large library.', 'melody-sauce')

brand('melody-sauce','Melody Sauce','Melody Sauce 3',
  'Melody Sauce 3 generates melodies and chords. Compare the edition offered at Plugin Boutique with the software already in your production setup.',
  'Choose the version 3 listing and check whether the displayed price requires a previous licence. Confirm support for your DAW and operating system.',
  'How do I compare a full licence with an upgrade?',
  'Compare what you can actually buy. The full 25% saving would reduce a $100 eligible price to $75, but an upgrade may require a licence you do not own.',
  'Confirm activation limits and whether updates beyond version 3 are included.', 'ik-multimedia')

brand('soundtoys','Soundtoys','Soundtoys',
  'Creative effects at Plugin Boutique, including Decapitator for saturation and SuperPlate for reverb.',
  'Select the individual effects you want. Compare their combined sale total with any eligible bundle using the same account.',
  'What if I already own part of a bundle?',
  'Add up only the missing effects. A bundle is worth the extra cost when the additional plugins you will use justify the difference. The 69% figure is a maximum.',
  'Review compatibility, activation options and upgrade entitlements for your existing Soundtoys account.', 'eventide')

brand('eventide','Eventide','Eventide',
  'Reverb, delay and pitch effects sold through Moog Audio. The offer covers eligible software products.',
  'Follow Moog Audio’s promotion link, choose the plugin or bundle and check the storefront currency before comparing the amount with other sellers.',
  'Can I compare a bundle with individual effects?',
  'If both qualify for 50% off, compare half the bundle price with half the sum of the specific plugins you need. Remove any products you already own from the latter total.',
  'Confirm the software edition, licence delivery method and upgrade rights. This listing covers plugins rather than hardware.', 'soundtoys')

brand('mcdsp','McDSP','McDSP upgrades',
  'A version upgrade for existing McDSP users moving from v6 to v7 through Plugin Boutique.',
  'Identify your registered v6 product and edition before selecting its matching v7 upgrade. Check the activation requirements before paying.',
  'Can I start with the discounted upgrade?',
  'The listed path requires an eligible v6 licence. If you have no qualifying licence, compare full v7 prices instead of treating the upgrade as an entry price.',
  'Verify whether a licence exchange is required and whether older sessions remain usable after upgrading.', 'acon-digital')

brand('tokyo-dawn-labs','Tokyo Dawn Labs','Tokyo Dawn Labs',
  'Mixing and mastering plugins at Plugin Boutique, with different starting prices by storefront.',
  'Open the collection in your billing region and select a specific plugin. Confirm the edition and the currency on the cart page.',
  'Are £8 and $9 the same offer?',
  'They are advertised starting prices for different storefronts. Compare the same title and edition after tax. A currency conversion alone cannot establish which checkout is cheaper.',
  'Check whether you are buying a new licence or an upgrade and which updates it includes.', 'acon-digital')

brand('t0ggles','t0ggles','t0ggles',
  'Plan the first two years of project management software for a team. The annual price is per seat.',
  'Choose a new subscription, set the number of seats and compare annual billing with the first twelve discounted monthly invoices.',
  'What does the fifth team member cost?',
  'Moving from four to five seats raises the first annual bill from $120 to **$150**. Five seats cost $300 at the stated regular rate, so two years total **$450** before tax.',
  'Annual billing returns to $60 per seat at the published regular rate. Ask how midyear additions are prorated.', 'paneflow')

brand('great-learning','Great Learning','Great Learning',
  'Four AI engineering and agent programs are covered by the provider announcement. Tuition varies by selected program.',
  'Find the program in the announcement and follow through to enrollment. Request a written total for your cohort, currency and payment schedule.',
  'What should a tuition quote include?',
  'Compare the discounted tuition with the sum of any deposit and instalments. Check for additional fees and whether the deposit counts toward tuition. The maximum 50% saving is program-specific.',
  'Check the duration of course access and any conditions for extensions, deferrals or refunds.', 'pointblank')

brand('pointblank','pointblank','pointblank Basic Audio Programming',
  'A four-hour introduction to audio programming offered through Plugin Boutique.',
  'Check the Basic Audio Programming course in your storefront. Verify the language, required software and course access period before purchase.',
  'How much is that per hour of material?',
  'The UK sale price of £14.99 divided by four advertised hours is about **£3.75 per hour**. Practice time and any software costs are additional.',
  'The listing does not specify an extension fee. Check whether the course has a completion deadline.', 'great-learning')

brand('slanted','Slanted','Slanted Warehouse Sale',
  'Physical design books and magazines in a warehouse sale. Stock and delivery costs can matter more than the starting price.',
  'Select an available title, check edition and condition, then enter your shipping destination to see the delivered total.',
  'How do I compare two baskets?',
  'Divide the order total including delivery by the number of titles you want. For example, two €5 books and €8 shipping would cost **€9 each** delivered before any import charges.',
  'These are physical items. Check shipping, import fees and returns for your destination instead of assuming the €5 minimum includes delivery.', 'typetype')

brand('copvpn','CopVPN','CopVPN',
  'Compare long-term VPN commitments using the total prepaid amount and any confirmed bonus months.',
  'Use the direct web checkout during the announced window. Select a term, record the upfront amount and compare it with the next renewal.',
  'How should I evaluate a five-year offer?',
  'Divide the total by 60 plus any confirmed bonus months. Then divide it by 12 to see your monthly cost if you stop using the service after one year. The maximum discount requires a long commitment.',
  'Check the renewal date, cancellation window and price after the promotional term. Do not assume the introductory percentage continues.', 'serverserv')

brand('amd','AMD Developer Cloud','AMD Developer Cloud',
  'GPU cloud credit for qualifying AMD AI Developer Program members. Eligibility and credit duration matter for a training run.',
  'Read the program details linked below. Confirm membership eligibility and check that credit appears in your account before launching a workload.',
  'How many GPU hours could $100 cover?',
  'Divide your available credit by the eligible hourly cost. At a hypothetical $2 per GPU hour, $100 covers 50 GPU hours before storage or other charges. This is an example, not an AMD rate.',
  'Check credit expiry and charges after depletion in your account. This standing benefit is separate from the seasonal sale.', 'rackvector')

brand('rackvector','RackVector','RackVector Starter VPS|RackVector Year-End VPS|RackVector Yearly GPU',
  'Compare four Linux VPS plans, bonus months and the first annual invoice on six dedicated GPUs. RackVector is affiliated with DealAtlas.',
  '', '', '', '', 'amd')

brand('lidnight','Lidnight','Lidnight',
  'Compare one-time Lidnight Pro licences for running coding agents with a MacBook lid closed. Requires Apple silicon and macOS 13 or later.',
  'During the promotion, select the licence for your device count and enter `NY50`. Confirm the discount and tax before payment.',
  'How long can I try Pro?',
  'The trial ends after seven days or five closed-lid runs of at least ten minutes each, whichever comes first.',
  'No subscription. The first 1,000 founding customers get lifetime updates. Later purchases include 12 months of updates.', 'synium')
brands.sort((a,b) => a.name.localeCompare(b.name, 'en'))
