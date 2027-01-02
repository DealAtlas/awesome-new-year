// Product labels match the first link of each deal in the root README.
export const brands = []
function brand(slug, name, products, summary, how, question, answer, renewal, related) {
  brands.push({slug, name, products: products.split('|'), summary, how, question, answer, renewal, related})
}

brand('glowbridge','Glowbridge','Glowbridge Premium',
  'Access your own Macs and PCs remotely.',
  'Choose yearly Premium and enter NEWYEAR2027 under Add promotion code on Stripe before the deadline. Your trial can end later.',
  'What does Premium add?',
  'Local connections are free. Premium lets you connect from outside your network and includes 20 GB of relay traffic per month.',
  'After the first year, Premium renews at US$24.99 per year plus tax until cancelled.',
  'grid-hound')

brand('slashtype','Slashtype','Slashtype',
  'Expand shortcuts into saved text on Mac and Windows.',
  'Choose Personal Lifetime and check that NEWYEAR27 brings the price to US$19.',
  'How many computers can I use?',
  'One personal licence covers up to five Macs or Windows PCs.',
  'Pay once for lifetime access. Team plans have separate annual pricing.',
  'fore')

brand('onbiom','Onbiom','Onbiom Plus',
  'Check websites for issues and export a PDF proposal for a client.',
  'Select Get Plus at [Onbiom pricing](https://onbiom.com/pricing), sign in and enter STUDIO100 at Polar checkout. Confirm the first month shows US$0 before paying.',
  'Who can use the code?',
  'New customers can redeem it once. The offer ends after 20 uses across all channels or at midnight as January 13 begins in Amsterdam, whichever comes first.',
  'A card is required. Plus renews at US$19 per month plus applicable tax. Cancel in your account before renewal to avoid the next charge.',
  'check-engine-seo')

brand('maccleaner-pro','MacCleaner Pro','MacCleaner Pro',
  'Find duplicate files, remove apps and free up space on a Mac.',
  'Select Annually and Plan for 1 Mac. Check the local price before payment.',
  'Which plan is US$29.95?',
  'The price covers one Mac for the first year. Monthly and one-time purchases have different prices.',
  'The subscription renews automatically unless cancelled. Nektony emails before renewal. The sale page does not specify the renewal price.',
  'card-lifeboat')

brand('zipline','Zipline','Zipline Free',
  'Run GitHub Actions jobs on Linux x86-64 runners.',
  'Select a Zipline runner for your workflow. The monthly allowance applies across runner sizes.',
  'How fast do the free minutes run out?',
  'A four-vCPU runner uses four vCPU-minutes per minute. The free allowance covers 3,000 minutes on that size.',
  'No card is needed for free minutes. Jobs wait when the allowance runs out unless you add a card. Extra usage costs US$0.001 per vCPU-minute.',
  'github')

brand('dropify','Dropify','Dropify All Access',
  'Track merchandise releases and restocks with email or Discord alerts.',
  'Sign in and select All Access. New accounts get seven days of access without a card.',
  'How long does paid access last?',
  'You keep access for as long as Dropify offers the plan.',
  'There is no recurring charge.',
  'startup-buffer')

brand('themeatelier','ThemeAtelier','ThemeAtelier',
  'Compare individual WordPress plugins with the seven-plugin bundle.',
  'Select a plugin and licence term. The seller applies the discount at checkout.',
  'Which bundles qualify?',
  'Only the unlimited-site bundle has a holiday price. The five-site and 25-site options keep their usual prices.',
  'The unlimited-site bundle normally costs US$239.40 per year. Lifetime licences need no renewal.',
  'wpmet')

brand('crisp','Crisp Video','Crisp Pro',
  'Restore noisy video and upscale footage locally.',
  null,
  'Can I use it on Windows?',
  'Yes. AI upscaling requires Vulkan support. On a Mac, you need Apple silicon.',
  'One payment covers up to three computers and updates in the 1.x series.',
  'dxo')

brand('outlier','Outlier','Outlier Pro',
  'Run AI models locally and work with code on a Mac.',
  null,
  'What does Pro add on Windows?',
  'Pro adds web search, projects and memory. The larger models and coding agent require an Apple silicon Mac.',
  'The licence covers up to three computers for as long as Outlier exists.',
  'degird')

brand('check-engine-seo','Check Engine SEO','Check Engine SEO',
  'Audit a website for SEO issues from your desktop.',
  null,
  'What does the free scan show?',
  'It lists the issues it finds and explains how to fix the most serious one.',
  'Pay once for up to three computers.',
  'startup-buffer')

brand('card-lifeboat','Card Lifeboat','Card Lifeboat',
  'Scan a memory card for lost photos.',
  null,
  'Can I try recovery first?',
  'The free version lets you scan, preview and save up to ten files.',
  'The one-time licence covers up to three Macs or PCs.',
  'dxo')

brand('grid-hound','Grid Hound','Grid Hound Pro',
  'Plan land navigation routes using Military Grid Reference System coordinates.',
  null,
  'Which computers can run it?',
  'Use a Mac with Apple silicon and macOS 14 or later, or a 64-bit Windows PC.',
  'Pro is a one-time purchase with no renewal.',
  'fore')

brand('startup-buffer','Startup Buffer','Startup Buffer Power|Startup Buffer Vanta',
  'Compare 14-day and 90-day homepage placements for a startup listed in the directory.',
  'Choose Power or Vanta on the promotion page and check the discounted total. Select your existing listing or submit your startup after checkout. Homepage placement starts when the listing goes live.',
  'How much more does the longer placement cost?',
  'Vanta costs $125 more than Power and includes 76 more homepage days. Power also includes one newsletter placement and one social post. Vanta includes two newsletter placements and four social posts.',
  'Both packages are one-time payments. The seller offers optional extensions near the end of a campaign.', 'aso-atlas')

brand('fibalgo','FibAlgo','FibAlgo Ultimate',
  'Check the first-year price and renewal for a set of seven TradingView indicators.',
  'Open the pricing section and select Yearly under Ultimate. The first-year price appears without a code. Check the VAT and total before paying. Alerts need a paid TradingView plan.',
  'When does yearly billing cost less than monthly?',
  'The listed monthly price is €49.99, so four payments cost €199.96 and five cost €249.95. The €199.99 first year costs less if you expect to subscribe for five months or more. VAT is excluded.',
  'The listed renewal is €399.99 per year plus VAT where it applies, about twice the first-year price. Indicators do not guarantee trading results.', 'synium')

brand('image2ai','image2ai','image2ai',
  'Compare the Pro and Max yearly plans for AI image generation and photo editing.',
  'Follow the sale link and select yearly billing. The discount applies automatically. Check the total before paying.',
  'How much more does Max cost?',
  'At the listed prices, Max costs $144 more than Pro for one year before tax. Monthly subscriptions and credit packs are excluded.',
  'The listed Pro renewal is $190.80 per year. Check the renewal amount for Max separately.', 'leonardo-ai')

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

brand('shapekode','Shapekode','RT Mega Menu|ShapeTranslate|ShapeBlock|ShapeOptions|ShapeKode Combo Pack',
  'Compare the ShapeKode plugin bundle with individual licences. The same campaign page lists a separate RT Mega Menu promotion from Themewant.',
  'Choose the licence for your domains on the sale page. Match the term and site allowance before comparing the crossed-out price.',
  'Does every RT Mega Menu plan cost 15% of its regular price?',
  'Only a tier receiving the full 85% discount would cost $15 on a $100 base. A single-site licence with a smaller discount may still be cheaper.',
  'Check the cost of continued plugin updates, support and additional site activations before committing.', 'wpmet')

brand('wpmet','Wpmet','ShopEngine Pro|Wpmet 11-in-1 Bundle|ElementsKit|GutenKit|Dynamic Fields Engine|MetForm|TableKit|Rox Appointment Booking|PopupKit|EmailKit|WP Social',
  'Compare standalone WordPress tools for page building, forms, commerce and booking with the Wpmet bundle.',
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

brand('serverserv','serverserv','serverserv KVM Mini|serverserv n8n|serverserv OpenClaw|serverserv Windows RDP 1|serverserv Web Hosting Starter|serverserv KVM 1',
  'Compare first-month hosting for websites, Windows desktops, AI agents and workflows. The introductory rate is limited to one service per new customer.',
  'Choose one eligible monthly plan as a new customer. Verify that the first invoice is $1 and note the next billing date.',
  'What will the first three months of KVM Mini cost?',
  'The first three invoices total **$24.98**. Twelve months cost **$132.89**, or about $11.07 per month averaged across a year.',
  'The second KVM Mini invoice is $11.99. Other plans have different rates. Confirm cancellation timing if you only need the first month.', 'ownwebservers')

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

brand('typetype','TypeType','TT Odellia|TT Espina|TT Fors|TT Carvist|TT Ricordi Greto|TT Trailers|TT Paplane|TT Regins|TT Livret',
  'Compare single-style and family prices across the winter font sale. Each typeface has its own deadline.',
  'Set the same usage rights and licence duration for both quotes. Compare the set of styles used in your files with the full family.',
  'When is the full TT Odellia family cheaper?',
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

brand('rackvector','RackVector','RackVector Spark VPS|RackVector Blaze VPS|RackVector Starter VPS|RackVector Year-End VPS|RackVector Yearly GPU',
  'Compare nine Linux VPS plans made for the New Year sale, with upfront totals and renewal terms.',
  '', '', '', '', 'amd')

brand('massed-compute','Massed Compute','Massed Compute RTX PRO 6000',
  'Rent a four or eight GPU instance with 384 GB or 768 GB of aggregate GPU memory.',
  'Select 4× or 8× RTX PRO 6000 Blackwell and apply `RTXP6K-YE26` before creating the instance. Existing deployments and smaller configurations are excluded.',
  'What does an eight-hour job cost?',
  'Using the published instance rates, budget **$63.76** for four GPUs or **$127.52** for eight. The advertised per-GPU rate is rounded.',
  'The launch rate stays with that instance. Stopping it leaves billing active. Save your outputs before deleting the instance to end charges.', 'modal')

brand('ibm-cloud','IBM Cloud','IBM Cloud regional VPC|IBM Cloud bare metal|IBM Cloud container runtimes|IBM Cloud Backup and Recovery|IBM Cloud trial',
  'Compare regional compute discounts, temporary service credits and the standard new-account trial.',
  'Pick the service and region first. Use the corresponding code on the IBM redemption page and check the billing dashboard before launching resources.',
  'Which code applies to a GPU container?',
  'The container promotion excludes GPU profiles. The bare metal credit targets a separate product. Confirm machine eligibility with IBM before estimating any savings.',
  'The redemption deadline differs from the usage window. Track both dates and check pay-as-you-go charges. Do not assume the offers combine.', 'aws')

brand('arahoster','Arahoster','Arahoster VPS|Arahoster hosting|Arahoster WHMCS tools',
  'Different holiday rates apply to shared hosting, virtual machines and WHMCS add-ons.',
  'Choose yearly billing. Match the code to the product and verify the first invoice against the same plan at renewal.',
  'Does the maximum hosting discount cover a VPS?',
  'The VPS rate is 20% off. For example, a qualifying $100 annual VPS invoice would cost $80 for year one before tax.',
  'Budget for the regular price from year two. Check licence costs separately for WHMCS.', 'host4biz')

brand('host4biz','Host4Biz','Host4Biz VPS|Host4Biz hosting',
  'Compare the promotional rate with the normal rate for the same prepaid term.',
  'Select a supported location and term. The campaign links add the code to your cart. One code per order.',
  'Why is the headline saving larger than the coupon?',
  'The headline also counts the lower base rate for longer commitments. Compare two quotes for the same number of months to isolate the coupon saving.',
  'No stacking or existing service renewals. The next invoice uses the normal price for the term.', 'arahoster')

brand('domainmarket','DomainMarket','DomainMarket renewal|DomainMarket new hosting',
  'Compare three incentives for new annual hosting and a separate code for existing customers.',
  'Choose one gift on a qualifying new purchase. For an existing service, check for unpaid invoices before entering the renewal code.',
  'Which gift costs less per month?',
  'At a hypothetical €100 annual base, €70 over 12 months averages €5.83. The extra-time option works out to €80 over 15 months, or €5.33 per month before VAT.',
  'Only the 10% option continues on the same active plan. The underlying list price can change.', 'host4biz')

brand('vividvps','VividVPS','VividVPS Linux VPS 1024',
  'A small Linux server for testing services with modest memory requirements.',
  'Open the Linux VPS section, pick the 1024 plan and switch to annual billing. Check the full total before ordering.',
  'Is $7.93 the amount due today?',
  'The displayed monthly equivalent is rounded. The advertised year requires $95.19 upfront.',
  'Confirm the next annual invoice separately. The seasonal plan price is independent of any prize draw.', 'serverserv')

brand('xlc','XLC','XLC dedicated servers',
  'Compare dedicated hardware across three cities and two introductory periods.',
  'Pick an in-stock server. Verify the location, network route and number of discounted invoices at checkout.',
  'How much does the second discounted month save?',
  'At the same base rate it saves another half of one monthly invoice. Two half-price months equal one regular month in total.',
  'Check standard monthly rates and any configuration costs before ordering.', 'host4biz')

brand('zsolnet','Zsolnet','Zsolnet Business Web Hosting|Zsolnet Business WordPress Hosting|Zsolnet Business Email Hosting',
  'First-term discounts on web hosting, WordPress hosting and separate business email.',
  'Use the Christmas plan buttons and verify the automatic discount. The seller lists a separate New Year deadline. These entries use the earlier Christmas cutoff.',
  'Do I need separate mailboxes?',
  'Both hosting plans already include 30 email accounts. The standalone email plan works out to $4 per mailbox for the first year if all 15 are used.',
  'Review the regular renewal in the cart and any domain renewal charges.', 'namecheap')

brand('getgenie','GetGenie AI','GetGenie AI',
  'Compare the WordPress writing and SEO offer against the tools included with a Wpmet bundle.',
  'Follow the GetGenie link in the Wpmet campaign. Check the allowance and billing period on the selected tier.',
  'What should I check if I already own a bundle?',
  'The Wpmet announcement mentions three months of GetGenie with its bundle. Confirm your access dates before buying a separate subscription.',
  'Check the regular renewal and the usage limits for writing and analysis.', 'wpmet')

brand('learners-ink','Learners Ink','Learners Ink',
  'Instructor-led training with scheduled online sessions across multiple time zones.',
  'Choose a live online cohort and apply `HOLIDAYS15` before paying. Confirm your country and currency on the enrolment page.',
  'What should I budget for certification?',
  'Multiply eligible tuition by 0.85 and add any exam voucher or materials billed separately. Check which costs are included with your chosen course.',
  'Check rescheduling terms and how long course materials remain available.', 'great-learning')

brand('native-instruments','Native Instruments','Native Instruments Kontakt 8|Native Instruments Session Series',
  'Compare Kontakt software with individual Session Series instruments sold through Plugin Boutique.',
  'Choose your instrument and read the required player version. If upgrading Kontakt, verify the licence already registered to your account.',
  'Does buying an instrument include the full sampler?',
  'Review the compatibility section for the instrument. Some libraries work with a player, while others require a separate sampler licence.',
  'Treat software upgrades and additional instrument libraries as separate purchases unless included in your chosen edition.', 'ik-multimedia')

brand('plugin-boutique','Plugin Boutique','Plugin Boutique Holiday Sale',
  'A seasonal selection of music software and expansion packs from the retailer.',
  'Choose an individual product from the campaign and check the local storefront total.',
  'Can I use an expansion by itself?',
  'Look for the required host or instrument. Include that purchase in your total if you do not own a compatible licence.',
  'Review activation limits and future update rights for each title.', 'native-instruments')

brand('freqtube','FreqTube','FreqTube FT1-EMU',
  'A software tube emulation for audio production.',
  'Select the FT1-EMU software listing at Plugin Boutique. Check your host and operating system before ordering.',
  'Which version is discounted?',
  'The listing covers the software plugin. A hardware unit is outside this offer.',
  'Confirm the activation method, number of machines and major-version upgrade terms.', 'soundtoys')

brand('aws','AWS','AWS Free Tier|AWS Activate',
  'Compare the new-customer Free Tier with AWS Activate for startup teams.',
  'For Activate, apply with a paid account and select the funding track. Companies must be pre-Series B, founded within ten years and new to the program or requesting a larger grant.',
  'Can I budget for the maximum credit on day one?',
  'The Free Tier starts with $100. Additional credits depend on activities. Activate evaluates applications separately. Never add both maximums to a project budget.',
  'Check award expiry and service eligibility in Billing. Paid accounts can incur costs above the credit balance.', 'google-cloud')

brand('google-cloud','Google Cloud','Google Cloud Free Trial|Google for Startups Cloud Program',
  'Compare the proof-of-concept trial with the two-year startup program.',
  'Check trial eligibility before opening billing. For the startup track, verify funding stage and company age on the application page.',
  'How does the second year work?',
  'The first year covers eligible usage up to $100,000 or $250,000 for qualifying AI startups. In year two, $1,000 in eligible usage would receive $200 in credits if sufficient allowance remains.',
  'The trial restricts GPU access. Upgrading to paid billing can expose usage outside the credit allowance.', 'aws')

brand('azure','Microsoft Azure','Azure free account|Azure for Students',
  'Compare Azure trial options for individual developers and university students.',
  'Use your academic email for the student route. For a standard trial, verify the account and review eligible services.',
  'Which window fits a semester?',
  'The student credit runs for a year. A project spanning three months would exceed the standard 30-day trial even if it used less than $200.',
  'Check remaining credit and eligibility before upgrading. Pay-as-you-go bills for usage outside included allowances.', 'google-cloud')

brand('oracle-cloud','Oracle Cloud','Oracle Cloud Free Tier',
  'Test OCI workloads with a time-limited trial and separate Always Free quotas.',
  'Register for Free Tier and check which resources carry the Always Free label in your region.',
  'Will the trial fund an entire year?',
  'The credit lasts up to 30 days. Use Always Free quotas when estimating what can continue beyond the trial.',
  'Review storage and compute separately. Paid upgrades can introduce charges outside the included quotas.', 'azure')

brand('modal','Modal','Modal Starter',
  'Estimate serverless GPU costs with a monthly Starter compute allowance.',
  'Select the GPU type and estimate active seconds, CPU and memory before running a job.',
  'How far does $30 go on an H100?',
  'At the listed H100 SXM5 rate of $0.001192 per second, the GPU alone costs about **$4.29 per hour**. A $30 balance covers just under seven GPU hours before other resources.',
  'Monitor the workspace budget. Compute beyond included credits is billed by usage.', 'massed-compute')

brand('cloudflare','Cloudflare','Cloudflare for Startups|Cloudflare Pages',
  'Start with Pages for a free frontend or apply for startup credits for eligible paid usage.',
  'For Pages, connect a Git repository or upload a frontend. For startup credits, check funding and partner criteria before applying. Review the approved balance in your dashboard.',
  'What determines the top tier?',
  'The $350,000 tier requires at least $5 million raised and funding from an affiliated partner. The $100,000 tier targets partner-backed teams below that threshold.',
  'Check service caps and the one-year expiry. Domain registration and renewal fees are excluded.', 'neon')

brand('neon','Neon','Neon for Startups|Neon Free',
  'Database credits for early-stage products with separate routes for self-funded and venture-backed teams.',
  'Choose Free to prototype without a card. For startup funding, select the relevant track and provide funding or accelerator information.',
  'Is the largest award all Postgres credit?',
  'The venture track quotes a combined Neon and Databricks benefit. Confirm the portion available for your database before choosing a compute size.',
  'Review the award period and estimate database compute and storage after the credits expire.', 'cloudflare')

brand('railway','Railway','Railway Free',
  'A small recurring hosting allowance for projects that can sleep between requests.',
  'Review the trial limits and the Free plan limits before deploying. Check the workspace usage page after the first day.',
  'Can I save credits for a later launch?',
  'Unused monthly credit resets at the next billing cycle. The initial trial grant is separate.',
  'Confirm resource limits before switching plans. A paid workspace has its own minimum charge.', 'azure')

brand('akamai','Akamai Cloud','Akamai Cloud trial',
  'Try qualifying cloud compute, storage and load balancing services.',
  'Register through the offer and confirm the trial dates in your account before provisioning.',
  'Can I use this for GPU inference?',
  'GPU plans are excluded. Eligible costs can include CPU compute, block storage, object storage and NodeBalancers.',
  'Unused credit expires at the end of the trial. Check billing for usage above the grant and remove resources you no longer need.', 'oracle-cloud')

brand('myfonts','MyFonts','Linotype BioPlasm',
  'A display typeface offered for a single desktop user in the Pantone Color of the Year campaign.',
  'Follow the BioPlasm link, choose a one-user desktop licence and enter `AQUASPLASH`. Verify a zero balance before ordering.',
  'Can I embed the font on a website?',
  'The advertised licence covers desktop use. Check the separate webfont licence before embedding the font files.',
  'Additional users and other media may need separate licences. Keep a copy of the applicable terms.', 'typetype')

brand('dxo','DxO','DxO holiday sale',
  'Compare standalone photography software and upgrade prices with the holiday bundle exclusions.',
  'Choose an eligible licence or upgrade. Check the offer email promptly if you qualify for the Canva benefit.',
  'How long can I wait to claim the bonus?',
  'Claim within three days of buying from DxO, then redeem by May 11, 2027. One code per order. Refunding the purchase cancels its code.',
  'Check what happens after the three Canva months and whether your current DxO version qualifies for upgrade pricing.', 'synium')

brand('github','GitHub','GitHub Free',
  'Start a repository for a personal project and invite collaborators.',
  'Create a personal account, select Free and choose repository visibility.',
  'Can a free repository be private?',
  'Yes. Some collaboration and administration features differ between public and private repositories.',
  'Check usage limits before enabling metered services.', 'github-education')

brand('github-education','GitHub Education','GitHub Pro|JetBrains Student|1Password Student|Frontend Masters Student|MongoDB Student|Termius Student|TECH Student Domain',
  'Selected benefits from the GitHub Student Developer Pack for verified students.',
  'Apply for the Student Developer Pack, verify your enrolment and open the partner offer in the Pack. Each partner handles activation.',
  'Do all offers last until graduation?',
  'Some have a fixed term that starts on redemption. Others require continuing student status. Check each partner before activating.',
  'Set a reminder before trials and domain registrations end. Confirm how to cancel or renew and whether the partner requires a payment method.', 'github')

brand('supabase','Supabase','Supabase Free',
  'Prototype with a hosted database and backend on the Free plan.',
  'Pick Free when creating a project. Check the database and storage limits separately.',
  'Will an unused demo stay online?',
  'Free projects can pause after one week without activity. Check the project before sharing a live demo.',
  'Stay within the free quotas and review paid plan costs before upgrading.', 'neon')

brands.find(b => b.slug === "github").products.push(...["GitHub Copilot Free"])
brands.find(b => b.slug === "cloudflare").products.push(...["Cloudflare Workers AI", "Cloudflare R2 Standard", "Cloudflare D1"])
brands.find(b => b.slug === "github-education").products.push(...["GitHub Copilot Student", "GitHub Codespaces Student"])

// Compact profiles use the current offer table for terms and redemption links.
for (const [slug,name,products,category,tip,related] of [
  ["mcpmate", "MCPMate", ["MCPMate"], "AI and automation", "Check which WordPress operations require approval before connecting a production site.", "degird"],
  ["divi-people", "Divi People", ["Divi People plugins"], "Developer tools", "Check whether a required add-on is only sold in the larger bundle before buying.", "swiper-studio"],
  ["swiper-studio", "Swiper Studio", ["Swiper Studio Individual"], "Developer tools", "Two annual payments of $24 equal the $48 perpetual licence. Compare updates and export rights before choosing.", "ui-initiative"],
  ["ui-initiative", "UI Initiative", ["UI Initiative"], "Developer tools", "Check whether the effect you need is already included in your slider editor.", "divi-people"],
  ["start-page-hq", "Start Page HQ", ["Start Page HQ"], "Business and productivity", "Confirm widget support in the browser you use for work.", "devontechnologies"],
  ["devontechnologies", "DEVONtechnologies", ["DEVONthink", "DEVONagent Pro"], "Business and productivity", "For a research workflow, choose local document management or web search before buying both products.", "start-page-hq"],
  ["aso-atlas", "ASO Atlas", ["ASO Atlas"], "Marketing and sales", "Compare the cost per app and the countries tracked before choosing an annual subscription.", "ahrefs"],
  ["xcloud", "xCloud", ["xCloud VPS 6 GB", "xCloud VPS 16 GB", "xCloud VPS 24 GB", "xCloud VPS 48 GB"], "Hosting and domains", "The 6 GB plan costs $11.25 per service month. The second year of optional add-ons is outside the stated free period.", "github"],
  ["pcloud", "pCloud", ["pCloud Family 2 TB", "pCloud Family 5 TB", "pCloud Family 10 TB", "pCloud Family 3-in-1"], "Security and storage", "Five equal shares of 2 TB average 400 GB each. Compare the shared total with separate subscriptions.", "dropbox"],
  ["logitech", "Logitech", ["Logitech US holiday pairs"], "Hardware", "On two eligible items priced at $100 and $60, the hypothetical saving is $18. Compare the $142 subtotal with individual retailer prices.", "github"],
  ["gog", "GOG", ["GOG Winter Sale"], "Gaming", "Check the edition and operating system. A store-wide sale can end after an individual giveaway closes.", "steam"],
  ["steam", "Steam", ["Steam Winter Sale"], "Gaming", "Look up the edition in your local store and compare bundle prices after accounting for titles already owned.", "playstation"],
  ["playstation", "PlayStation", ["EA Sports FC 27 Standard"], "Gaming", "Compare the full game with a time-limited EA Play trial before buying a subscription.", "epic-games"],
  ["openai", "OpenAI", ["Codex Free", "ChatGPT Free"], "AI coding assistants", "Test one real workflow in the free app before budgeting for a subscription. API usage has separate billing.", "kiro"],
  ["kiro", "Kiro", ["Kiro Free"], "AI coding assistants", "Run one representative task and check the credit meter before estimating how many tasks fit in a month.", "bolt"],
  ["bolt", "Bolt", ["Bolt Free"], "AI coding assistants", "Three days at the daily cap consume 900K tokens, leaving 100K in that monthly allowance.", "lovable"],
  ["lovable", "Lovable", ["Lovable Free"], "AI coding assistants", "Using five credits on six different days exhausts the 30-credit monthly allowance.", "vercel"],
  ["vercel", "Vercel", ["v0 Free", "Vercel Hobby"], "AI coding assistants", "Prototype a page in v0 and check the hosting terms separately before publishing a commercial site.", "zed"],
  ["zed", "Zed", ["Zed Personal"], "AI coding assistants", "A local editor licence does not cover provider token charges. Check the provider account before enabling an agent.", "github"],
  ["anthropic", "Anthropic", ["Claude Free"], "AI chat and inference", "For batch work, estimate API token costs separately from conversations in the chat app.", "google"],
  ["google", "Google", ["Gemini API Free Tier", "Google Drive personal", "Google Colab Free"], "AI chat and inference", "Compare model eligibility and quota reset periods. A free chat subscription does not automatically supply API credits.", "cloudflare"],
  ["groq", "Groq", ["GroqCloud Free"], "AI chat and inference", "A burst of large prompts may hit a token cap before exhausting the request count.", "openai"],
  ["elevenlabs", "ElevenLabs", ["ElevenLabs Free"], "Creative AI and video", "Compare a short sample on the intended voice model before committing to a long recording.", "leonardo-ai"],
  ["leonardo-ai", "Leonardo AI", ["Leonardo Free"], "Creative AI and video", "Keep unreleased branding out of public generation workflows. Check visibility before uploading references.", "adobe"],
  ["adobe", "Adobe", ["Adobe Firefly Free"], "Creative AI and video", "Check the generation type before starting a project. Video and image quotas can differ.", "blackmagic-design"],
  ["blackmagic-design", "Blackmagic Design", ["DaVinci Resolve Free"], "Creative AI and video", "Test footage from the target camera on your editing computer before buying Studio for an export feature.", "spline"],
  ["spline", "Spline", ["Spline Free"], "Creative AI and video", "Check whether a watermark is acceptable before embedding a scene on a client site.", "canva"],
  ["canva", "Canva", ["Canva Free"], "Creative AI and video", "Choose a template using only free elements and test an export before designing an entire campaign.", "loom"],
  ["loom", "Loom", ["Loom Starter"], "Creative AI and video", "Split onboarding into short clips and check the workspace video limit before recording a series.", "figma"],
  ["figma", "Figma", ["Figma Starter"], "Creative AI and video", "Draft privately first and check the team file limits before inviting collaborators.", "elevenlabs"],
  ["proton", "Proton", ["Proton VPN Free", "Proton Mail Free"], "VPN and security", "If you need a fixed exit country, check server selection first. A free mail account has separate storage limits.", "tunnelbear"],
  ["tunnelbear", "TunnelBear", ["TunnelBear Free"], "VPN and security", "For a large software download, compare its size with the data remaining before starting.", "hide-me"],
  ["hide-me", "hide.me", ["hide.me Free"], "VPN and security", "Check which devices can connect simultaneously before configuring a household.", "bitwarden"],
  ["bitwarden", "Bitwarden", ["Bitwarden Free"], "VPN and security", "Separate personal credential storage from team administration when comparing plans.", "tailscale"],
  ["tailscale", "Tailscale", ["Tailscale Personal"], "VPN and security", "For a home lab, count the people needing access separately from devices.", "tuta"],
  ["tuta", "Tuta", ["Tuta Free"], "VPN and security", "Estimate attachment volume before migrating old mail into a 1 GB mailbox.", "proton"],
  ["dropbox", "Dropbox", ["Dropbox Basic"], "Cloud storage", "Two 1 GB archives can fill an empty Basic account. Leave room for changes and shared files.", "box"],
  ["box", "Box", ["Box Individual"], "Cloud storage", "A 500 MB export exceeds the per-file limit even when several GB remain.", "cloudflare"],
  ["hugging-face", "Hugging Face", ["Hugging Face ZeroGPU"], "GPU notebooks", "Run a short demonstration before scheduling a long job. Shared GPU access is subject to queues.", "google"],
  ["runpod", "Runpod", ["Runpod Startup Program"], "Startup programs", "Choose Starter if self-funded and eligible. The separate Growth track requires a spending commitment.", "vast-ai"],
  ["vast-ai", "Vast.ai", ["Vast.ai Startup Match"], "Startup programs", "A qualifying $500 spend could earn $500 of future credit if approved for that much. Budget the original invoice in full.", "microsoft"],
  ["microsoft", "Microsoft", ["Microsoft for Startups", "Microsoft Student"], "Startup programs", "Use the award actually visible in the account for budgeting. The maximum is conditional.", "notion"],
  ["notion", "Notion", ["Notion for Startups", "Notion Free", "Notion Student"], "Startup programs", "For a growing team, check the number of paid seats that will remain when startup access ends.", "runpod"],
  ["nebius", "Nebius", ["Nebius AI Builder"], "Ongoing cloud credits", "For an hourly GPU quote, divide the available balance by the instance rate and reserve some credit for storage.", "fly-io"],
  ["fly-io", "Fly.io", ["Fly.io starter credit"], "Ongoing cloud credits", "Test boot and deployment with the trial. A continuously running service will need a different setup.", "deepgram"],
  ["deepgram", "Deepgram", ["Deepgram welcome credit"], "Ongoing cloud credits", "Divide credit by the selected model’s per-minute rate. Additional features can raise the effective rate.", "assemblyai"],
  ["assemblyai", "AssemblyAI", ["AssemblyAI initial credit"], "Ongoing cloud credits", "Compare streaming and recorded audio rates for your workload.", "nebius"],
  ["docker", "Docker", ["Docker Desktop Personal"], "Free developer tools", "Check both company thresholds before rolling Desktop out across an engineering team.", "postman"],
  ["postman", "Postman", ["Postman Free"], "Free developer tools", "Start with a local collection and review workspace visibility before sharing credentials or environments.", "gitlab"],
  ["gitlab", "GitLab", ["GitLab Free"], "Free developer tools", "For a private group, count maintainers and testers before inviting additional reviewers.", "vercel"],
  ["render", "Render", ["Render Free Web Service"], "Free developer tools", "Two always-active services would use the same pool twice as quickly. Account for wake-up time.", "netlify"],
  ["netlify", "Netlify", ["Netlify Free"], "Free developer tools", "Estimate both deployment frequency and visitor traffic before choosing a plan.", "lightning-ai"],
  ["lightning-ai", "Lightning AI", ["Lightning CPU Studio"], "Free developer tools", "Use the free CPU workspace for data preparation before renting GPU time.", "cloudflare"],
  ["turso", "Turso", ["Turso Free"], "Free developer tools", "Budget for total data across all databases before adding a database per tenant.", "upstash"],
  ["upstash", "Upstash", ["Upstash Redis Free"], "Free developer tools", "At ten commands per request, 500K commands cover at most 50K requests before other limits.", "redis"],
  ["redis", "Redis", ["Redis Cloud Free"], "Free developer tools", "Check key and metadata overhead when sizing a prototype cache.", "convex"],
  ["convex", "Convex", ["Convex Free"], "Free developer tools", "Estimate file storage and database activity separately when modelling a new app.", "auth0"],
  ["auth0", "Auth0", ["Auth0 Free"], "Free developer tools", "Monthly active users can differ from the total number of registered accounts.", "honeycomb"],
  ["honeycomb", "Honeycomb", ["Honeycomb Free"], "Free developer tools", "At 20 events per trace, one million traces consume 20M events.", "grafana-labs"],
  ["grafana-labs", "Grafana Labs", ["Grafana Cloud Free"], "Free developer tools", "Estimate how much history an incident review needs before choosing a logging plan.", "uptimerobot"],
  ["uptimerobot", "UptimeRobot", ["UptimeRobot Free"], "Free developer tools", "A five-minute check interval can miss brief outages. Match it to your alerting requirements.", "posthog"],
  ["posthog", "PostHog", ["PostHog Free"], "Free developer tools", "Estimate event and replay volumes separately before enabling automatic capture.", "atlassian"],
  ["atlassian", "Atlassian", ["Bitbucket Free", "Trello Free", "Jira Free", "Confluence Free"], "Free developer tools", "A six-person team can exceed the Bitbucket user cap while remaining within Jira and Confluence limits.", "docker"],
  ["epic-games", "Epic Games", ["Clair Obscur: Expedition 33", "Grand Theft Auto V Enhanced", "Red Dead Redemption 2", "Cyberpunk 2077", "Alan Wake 2", "Battlefield 6", "The Last of Us Part I", "God of War", "Marvel’s Spider-Man 2", "Kernel Hearts", "007 First Light", "Resident Evil Requiem", "STAR WARS: Galactic Racer", "Onimusha: Way of the Sword", "Assassin's Creed Black Flag Resynced", "CONTROL Resonant", "DEATH STRANDING 2: ON THE BEACH", "LEGO Batman: Legacy of the Dark Knight", "Ghost of Tsushima DIRECTOR'S CUT", "Borderlands4"], "Gaming", "Compare base games with bundles before paying. DLC and regional pricing can change the total.", "gog"],
  ["linear", "Linear", ["Linear Free"], "Desktop and productivity", "", "notion"],
  ["slack", "Slack", ["Slack Free"], "Desktop and productivity", "", "clickup"],
  ["clickup", "ClickUp", ["ClickUp Free"], "Desktop and productivity", "", "atlassian"],
  ["todoist", "Todoist", ["Todoist Beginner"], "Desktop and productivity", "", "asana"],
  ["asana", "Asana", ["Asana Personal"], "Desktop and productivity", "", "miro"],
  ["miro", "Miro", ["Miro Free"], "Desktop and productivity", "", "obsidian"],
  ["obsidian", "Obsidian", ["Obsidian notes"], "Desktop and productivity", "", "raycast"],
  ["raycast", "Raycast", ["Raycast Free"], "Desktop and productivity", "", "excalidraw"],
  ["excalidraw", "Excalidraw", ["Excalidraw editor"], "Desktop and productivity", "", "cal-com"],
  ["cal-com", "Cal.com", ["Cal.com Personal"], "Desktop and productivity", "", "linear"],
  ["ahrefs", "Ahrefs", ["Ahrefs Free"], "Marketing and SEO", "", "buffer"],
  ["buffer", "Buffer", ["Buffer Free"], "Marketing and SEO", "", "loops"],
  ["loops", "Loops", ["Loops Free"], "Marketing and SEO", "", "kit"],
  ["kit", "Kit", ["Kit Newsletter"], "Marketing and SEO", "", "beehiiv"],
  ["beehiiv", "beehiiv", ["beehiiv Launch"], "Marketing and SEO", "", "mailchimp"],
  ["mailchimp", "Mailchimp", ["Mailchimp Free"], "Marketing and SEO", "", "webflow"],
  ["webflow", "Webflow", ["Webflow Starter"], "Marketing and SEO", "", "framer"],
  ["framer", "Framer", ["Framer Free"], "Marketing and SEO", "", "resend"],
  ["resend", "Resend", ["Resend Free"], "Marketing and SEO", "", "ahrefs"],
  ["harvard-cs50", "Harvard CS50", ["CS50 Introduction to Computer Science", "CS50 Python", "CS50 SQL", "CS50 Artificial Intelligence with Python", "CS50 Web Programming", "CS50 Cybersecurity", "CS50 R Programming", "CS50 Computer Science for Business Professionals", "CS50 Scratch", "CS50 Computer Science for Lawyers", "CS50 Understanding Technology"], "Free learning", "", "github"],
  ["name-com", "Name.com", ["Name.com Student"], "GitHub Student Deals", "", "microsoft"],
  ["heroku", "Heroku", ["Heroku Student"], "GitHub Student Deals", "", "github-education"],
  ["datacamp", "DataCamp", ["DataCamp Student"], "GitHub Student Deals", "", "boot-dev"],
  ["boot-dev", "Boot.dev", ["Boot.dev Student"], "GitHub Student Deals", "", "datadog"],
  ["datadog", "Datadog", ["Datadog Student"], "GitHub Student Deals", "", "testmail"],
  ["testmail", "Testmail", ["Testmail Student"], "GitHub Student Deals", "", "educative"],
  ["educative", "Educative", ["Educative Student"], "GitHub Student Deals", "", "cod-dex"],
  ["cod-dex", "Codédex", ["Codédex Student"], "GitHub Student Deals", "", "stripe"],
  ["stripe", "Stripe", ["Stripe Student"], "GitHub Student Deals", "", "clerk"],
  ["clerk", "Clerk", ["Clerk Student"], "GitHub Student Deals", "", "camber"],
  ["camber", "Camber", ["Camber Student"], "GitHub Student Deals", "", "sentry"],
  ["sentry", "Sentry", ["Sentry Student"], "GitHub Student Deals", "", "browserstack"],
  ["browserstack", "BrowserStack", ["BrowserStack Student"], "GitHub Student Deals", "", "new-relic"],
  ["new-relic", "New Relic", ["New Relic Student"], "GitHub Student Deals", "", "appwrite"],
  ["appwrite", "Appwrite", ["Appwrite Student"], "GitHub Student Deals", "", "zyte"],
  ["zyte", "Zyte", ["Zyte Student"], "GitHub Student Deals", "", "bootstrap-studio"],
  ["bootstrap-studio", "Bootstrap Studio", ["Bootstrap Studio Student"], "GitHub Student Deals", "", "localstack"],
  ["localstack", "LocalStack", ["LocalStack Student"], "GitHub Student Deals", "", "iconscout"],
  ["iconscout", "IconScout", ["IconScout Student"], "GitHub Student Deals", "", "arduino"],
  ["arduino", "Arduino", ["Arduino Student"], "GitHub Student Deals", "", "deepnote"],
  ["deepnote", "Deepnote", ["Deepnote Student"], "GitHub Student Deals", "", "polypane"],
  ["polypane", "Polypane", ["Polypane Student"], "GitHub Student Deals", "", "icons8"],
  ["icons8", "Icons8", ["Icons8 Student"], "GitHub Student Deals", "", "lambdatest"],
  ["lambdatest", "LambdaTest", ["LambdaTest Student"], "GitHub Student Deals", "", "scrimba"],
  ["scrimba", "Scrimba", ["Scrimba Student"], "GitHub Student Deals", "", "travis-ci"],
  ["travis-ci", "Travis CI", ["Travis CI Student"], "GitHub Student Deals", "", "doppler"],
  ["doppler", "Doppler", ["Doppler Student"], "GitHub Student Deals", "", "visme"],
  ["visme", "Visme", ["Visme Student"], "GitHub Student Deals", "", "codescene"],
  ["codescene", "CodeScene", ["CodeScene Student"], "GitHub Student Deals", "", "pomodone"],
  ["pomodone", "PomoDone", ["PomoDone Student"], "GitHub Student Deals", "", "adafruit"],
  ["adafruit", "Adafruit", ["Adafruit Student"], "GitHub Student Deals", "", "blackfire"],
  ["blackfire", "Blackfire", ["Blackfire Student"], "GitHub Student Deals", "", "pageclip"],
  ["pageclip", "Pageclip", ["Pageclip Student"], "GitHub Student Deals", "", "hazeover"],
  ["hazeover", "HazeOver", ["HazeOver Student"], "GitHub Student Deals", "", "todiagram"],
  ["todiagram", "ToDiagram", ["ToDiagram Student"], "GitHub Student Deals", "", "astra-security"],
  ["astra-security", "Astra Security", ["Astra Security Student"], "GitHub Student Deals", "", "requestly"],
  ["requestly", "Requestly", ["Requestly Student"], "GitHub Student Deals", "", "gitkraken"],
  ["gitkraken", "GitKraken", ["GitKraken Student"], "GitHub Student Deals", "", "simple-analytics"],
  ["simple-analytics", "Simple Analytics", ["Simple Analytics Student"], "GitHub Student Deals", "", "interview-cake"],
  ["interview-cake", "Interview Cake", ["Interview Cake Student"], "GitHub Student Deals", "", "codecov"],
  ["codecov", "Codecov", ["Codecov Student"], "GitHub Student Deals", "", "xojo"],
  ["xojo", "Xojo", ["Xojo Student"], "GitHub Student Deals", "", "working-copy"],
  ["working-copy", "Working Copy", ["Working Copy Student"], "GitHub Student Deals", "", "algoexpert"],
  ["algoexpert", "AlgoExpert", ["AlgoExpert Student"], "GitHub Student Deals", "", "honeybadger"],
  ["honeybadger", "Honeybadger", ["Honeybadger Student"], "GitHub Student Deals", "", "imgbot"],
  ["imgbot", "Imgbot", ["Imgbot Student"], "GitHub Student Deals", "", "gorails"],
  ["gorails", "GoRails", ["GoRails Student"], "GitHub Student Deals", "", "carto"],
  ["carto", "CARTO", ["CARTO Student"], "GitHub Student Deals", "", "devcycle"],
  ["devcycle", "DevCycle", ["DevCycle Student"], "GitHub Student Deals", "", "popsql"],
  ["popsql", "PopSQL", ["PopSQL Student"], "GitHub Student Deals", "", "deepscan"],
  ["deepscan", "DeepScan", ["DeepScan Student"], "GitHub Student Deals", "", "poeditor"],
  ["poeditor", "POEditor", ["POEditor Student"], "GitHub Student Deals", "", "blockchair"],
  ["blockchair", "Blockchair", ["Blockchair Student"], "GitHub Student Deals", "", "sqlgate"],
  ["sqlgate", "SQLGate", ["SQLGate Student"], "GitHub Student Deals", "", "configcat"],
  ["configcat", "ConfigCat", ["ConfigCat Student"], "GitHub Student Deals", "", "appfigures"],
  ["appfigures", "Appfigures", ["Appfigures Student"], "GitHub Student Deals", "", "vaadin"],
  ["vaadin", "Vaadin", ["Vaadin Student"], "GitHub Student Deals", "", "themeisle"],
  ["themeisle", "ThemeIsle", ["ThemeIsle Student"], "GitHub Student Deals", "", "dashlane"],
  ["dashlane", "Dashlane", ["Dashlane Student"], "GitHub Student Deals", "", "tower"],
  ["tower", "Tower", ["Tower Student"], "GitHub Student Deals", "", "symfonycasts"],
  ["symfonycasts", "SymfonyCasts", ["SymfonyCasts Student"], "GitHub Student Deals", "", "name-com"],
]) {
  brands.push({slug,name,products,category,tip,related,compact:true})
}

brand('builditomi','BuildItOmi','BuildItOmi',
      'One plan for Omi CLI, Omi Work, Omi Done and Omi TeamUp.',
      'Open the sale page, choose a plan and pay once. No code is needed.',
      'What comes with a year of Plus?',
      'All four products and $400 of Arka API usage, once per account, valid for 90 days.',
      'Nothing renews. Each payment is made once.', 'image2ai')
  
brands.sort((a,b) => a.name.localeCompare(b.name, 'en'))
