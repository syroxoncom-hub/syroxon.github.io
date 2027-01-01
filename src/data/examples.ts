// Sourced real-world examples, inserted into articles by src/pages/[slug].astro
export const examples: Record<string, string> = {
'local-seo-search-visibility-guide': `
<h2>What Google itself says about local ranking</h2>
<p>Google's <a href="https://support.google.com/business/answer/7091">Business Profile help page</a> names three main factors. <strong>Relevance</strong> is how well your profile matches the search. <strong>Distance</strong> is how far you are from the person searching. <strong>Prominence</strong> is how well known your business is, including links to your website and reviews. Google also says you cannot pay for a better local ranking.</p>
<p>An illustration: a customer searches for a bakery near their office. A shop with a complete profile, the right category and current hours is easier to match than one with only a name and an address. You cannot move your shop closer to every customer, so spend your effort on accurate details, photos and replying to reviews.</p>
`,
'technical-seo-website-optimization-guide': `
<h2>The numbers to aim for: Core Web Vitals</h2>
<p>Google publishes clear <a href="https://web.dev/articles/defining-core-web-vitals-thresholds">thresholds for Core Web Vitals</a>. A good Largest Contentful Paint (when the main content appears) is 2.5 seconds or less. A good Interaction to Next Paint (how quickly the page responds) is 200 milliseconds or less. A good Cumulative Layout Shift (how much the page jumps) is 0.1 or less. These are judged at the 75th percentile, so most visits need to meet them, not just your fast office connection.</p>
<p>An illustration: if your article loads in 1.8 seconds on your laptop but many phone visitors wait 4 seconds, check the phone data first. A large header image is a common place to start.</p>
`,
'protect-online-accounts-from-hackers': `
<h2>A real example: one password, no second step</h2>
<p>In 2021 attackers got into Colonial Pipeline, a major US fuel pipeline operator, through an old VPN account. The company's chief executive <a href="https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account">told a Senate committee</a> that the account had no multi-factor authentication. He also said the password was complex, not an easy guess.</p>
<p>For your own accounts: a strong password is not enough by itself. Turn on two-step verification for email and banking first, use a different password for each service, and close old accounts you no longer use.</p>
`,
'web-hosting-explained': `
<h2>A real example: when the data centre burned</h2>
<p>In March 2021 a fire hit the OVHcloud site in Strasbourg, France. Internet research company <a href="https://www.netcraft.com/blog/ovh-fire">Netcraft reported</a> that about 3.6 million websites across 464,000 domains went offline. Some customers also lost data.</p>
<p>Before you choose a host, ask where backups are stored, how often they run and how you restore one. Keep your own copy somewhere outside your hosting company, and test that it opens.</p>
`,
'cloud-computing-explained': `
<h2>A real example: the AWS outage of October 2025</h2>
<p>On 20 October 2025 a problem in Amazon Web Services' US-East-1 region, linked to DNS for its DynamoDB database service, disrupted many apps. <a href="https://engadget.com/big-tech/amazons-aws-outage-has-knocked-services-like-alexa-snapchat-fortnite-venmo-and-more-offline-142935812.html">Engadget listed</a> Snapchat, Fortnite, Venmo and Alexa among the affected services.</p>
<p>The cloud is reliable for many uses, but it is not failure-proof. If your business depends on one service, write down what you will do when it stops: how you will reach customers, take orders and get to important files.</p>
`,
'content-optimization-seo-ai-search': `
<h2>What Google says about AI-written content</h2>
<p>Google's <a href="https://developers.google.com/search/blog/2023/02/google-search-and-ai-content">guidance</a> says appropriate use of AI is not against its rules, but using automation mainly to manipulate rankings is. Its <a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content">documentation on generative AI</a> warns that producing many pages without adding value may break its spam policy on scaled content abuse, and asks publishers to check AI output for accuracy before publishing.</p>
<p>A practical test before you publish: what does this page give the reader that the top results do not? It could be your own photo, a measured result, a local detail or a clearer explanation. If you cannot name one, keep working on it.</p>
`,
'how-to-choose-the-right-laptop': `
<h2>Check this first: Windows 10 is no longer supported</h2>
<p>Microsoft <a href="https://support.microsoft.com/kb/5056949">ended support for Windows 10</a> on 14 October 2025, including regular security updates and technical help. This matters when you buy used or old stock. A cheap laptop may still switch on and feel fine, yet be unable to meet Windows 11 requirements such as TPM 2.0 and Secure Boot.</p>
<p>Before paying, ask for the exact processor model and check that the machine officially supports the operating system you plan to use. Add the cost of a new battery to a used laptop if it drains quickly.</p>
<h2>A workstation example: HP ZBook Fury 16 G11</h2>
<p>If your work is heavier than browsing and office files, this is the kind of machine to compare. The Amazon listing for this configuration states a 16-inch WUXGA screen, an Intel Core i7-13850HX (20 cores), 32GB of DDR5 memory, a 4TB NVMe drive, Wi-Fi 7 and Windows 11 Pro. We have not tested it.</p>
<p>Check three things before buying: which graphics chip this exact listing includes (the title does not say), who the seller is and whether the memory or storage was upgraded after it left HP, and what the warranty covers. Most people who only browse, write and join calls do not need this much machine.</p>
<p><a href="https://www.amazon.com/dp/B0HTSDPTQV?tag=syroxon-20" rel="sponsored nofollow noopener">See this HP ZBook configuration on Amazon</a></p>
<p class="note">Affiliate link: we may earn a commission at no extra cost to you. As an Amazon Associate, Syroxon earns from qualifying purchases.</p>
<h2>Shopping for a MacBook Pro M5 Max on eBay</h2>
<p>The M5 Max is aimed at heavy work such as video editing, 3D and large code builds. Listings differ a lot in memory, storage, screen size and condition, so compare the full specification, not just the chip name.</p>
<p>Before paying: check the seller's rating and history, read the return policy, and be wary of a price far below similar listings. For a used machine, ask for the battery cycle count and confirm that it has been signed out of the previous owner's Apple account, so Activation Lock will not block you.</p>
<p><a href="https://www.ebay.com/sch/i.html?_nkw=macbook+m5+max&amp;mkevt=1&amp;mkcid=1&amp;mkrid=711-53200-19255-0&amp;campid=5339298637&amp;toolid=10001" rel="sponsored nofollow noopener">Browse MacBook M5 Max listings on eBay</a></p>
<p class="note">Affiliate link: we may earn a commission at no extra cost to you.</p>
`,
'how-to-buy-a-smartphone': `
<h2>How long will the phone get updates?</h2>
<p>In the European Union, rules that <a href="https://single-market-economy.ec.europa.eu/news/new-eu-rules-durable-energy-efficient-and-repairable-smartphones-and-tablets-start-applying-2025-06-20_en">started applying on 20 June 2025</a> require operating system updates for at least five years after the last unit of a model is sold. They cover phones placed on the EU market from that date, with some exceptions.</p>
<p>If you buy elsewhere, or buy an older model, do not assume the same. Look up the maker's stated update period for that exact model. A cheaper phone with one year of updates left can cost more than a dearer one with five.</p>
`,
'how-to-choose-a-monitor': `
<h2>A quick calculation: size and sharpness</h2>
<p>Resolution alone does not tell you how sharp a screen looks. What matters is pixels per inch (PPI): take the diagonal resolution and divide it by the screen size. These figures are our own arithmetic.</p>
<table><thead><tr><th>Screen</th><th>Approximate PPI</th></tr></thead><tbody><tr><td>24 inch, 1920 x 1080</td><td>92</td></tr><tr><td>27 inch, 2560 x 1440</td><td>109</td></tr><tr><td>27 inch, 3840 x 2160</td><td>163</td></tr></tbody></table>
<p>The same 1080p picture stretched to 27 inches drops to about 82 PPI, so small text looks softer. If you read or write all day, compare PPI, not only screen size.</p>
`,
'how-to-choose-a-wi-fi-router': `
<h2>A real example: malware on home routers</h2>
<p>In 2018 the FBI warned that attackers had infected hundreds of thousands of home and office routers with malware called VPNFilter. It <a href="https://www.ic3.gov/PSA/2018/PSA180525">advised owners to reboot them</a> to disrupt the malware. A reboot was a temporary step, not a full cure.</p>
<p>So security support is part of the price of a router. Before buying, check that the maker still releases firmware updates for that model. After setting it up, change the default admin password, install updates and turn off remote management if you do not need it.</p>
<h2>Should you use a used business router at home?</h2>
<p>Renewed business routers such as the Cisco ISR 4331 can look like a bargain. For most homes they are the wrong tool. This model has no built-in Wi-Fi, so you would need a separate access point, and setting it up normally means learning Cisco's command line. It is built for a rack, so think about size and fan noise too.</p>
<p>Check its age as well. Cisco <a href="https://www.cisco.com/c/en/us/products/collateral/routers/4000-series-integrated-services-routers-isr/select-isr4k-series-platform-eol.html">stopped selling this series</a> on 7 November 2023, and the end-of-life notice lists November 2028 as the end of security support.</p>
<p>It can make sense if you are studying networking and want real hardware to practise on. If you just want reliable Wi-Fi, buy a current home router or mesh system.</p>
<p><a href="https://www.amazon.com/s?k=Cisco+ISR4331&tag=syroxon-20" rel="sponsored nofollow noopener">Search for the Cisco ISR 4331 on Amazon</a></p>
<p class="note">Affiliate link: we may earn a commission at no extra cost to you. As an Amazon Associate, Syroxon earns from qualifying purchases.</p>
`,
'improve-online-privacy': `
<h2>A real example: your friends' apps and your data</h2>
<p>In 2019 the US Federal Trade Commission announced that Facebook would pay a <a href="https://www.ftc.gov/news-events/news/press-releases/2019/07/ftc-imposes-5-billion-penalty-sweeping-new-privacy-restrictions-facebook">5 billion dollar penalty</a> to settle privacy charges. Among the allegations: data about users' friends was shared with third-party app developers, even when those friends had chosen stricter settings.</p>
<p>Privacy settings help, but they are not the whole answer. Once a month, remove connected apps you no longer use, and do not post what you would not want copied.</p>
`,
'keyword-research-website-growth': `
<h2>Why tools cannot show every search</h2>
<p>Google has said that about <a href="https://searchengineland.com/google-reaffirms-15-searches-new-never-searched-273786">15 percent of the searches it sees each day are new</a>. A keyword tool that reports no volume for a phrase does not prove that nobody needs the answer.</p>
<p>An illustration: a small repair shop may see little data for a very specific question about one laptop fault. If three customers asked it this month, it is still worth a clear page. Collect real questions from email, chat and phone calls, then compare them with what your tools show.</p>
`,
'wordpress-vs-wix': `
<h2>How widely each one is used</h2>
<p>According to <a href="https://w3techs.com/technologies/details/cm-wordpress">W3Techs</a> figures from late 2026, WordPress runs roughly four in ten of all websites, while Wix is at about 4 percent. The WordPress share has fallen from its early 2025 peak but is still far larger.</p>
<p>Popularity is not the same as fit. A large share usually means more themes, plugins and freelancers to hire. It also means you are responsible for more choices and updates when you host WordPress yourself. A shop owner who only needs five simple pages may be happier with a builder that handles that for them.</p>
`,
'mailchimp-vs-brevo': `
<h2>An example of why the pricing model matters</h2>
<p>The two services count differently. In broad terms, <a href="https://mailchimp.com/resources/mailchimp-vs-brevo/">Mailchimp prices by number of contacts and Brevo by email volume sent</a>, with limits that vary by plan.</p>
<p>Imagine a list of 5,000 people who get one newsletter a month, which is 5,000 emails. Now imagine 500 people who get ten emails a month, also 5,000 emails. Volume is the same but the list is ten times smaller in the second case, so the cheaper service may differ. Enter your own two numbers into both pricing pages, and check which inactive contacts are counted.</p>
`,
'trello-vs-asana': `
<h2>A limit to check before your team moves in</h2>
<p>Trello's free Workspaces are limited to <a href="https://support.atlassian.com/trello/docs/workspace-user-limit">10 collaborators</a>. The limit counts the whole Workspace, not a single board, and a Workspace that goes over it can become view-only.</p>
<p>An illustration: a team of seven that invites four clients as guests may reach eleven. Count employees, freelancers and clients before choosing a plan, and check Asana's current plan limits the same way.</p>
`,
'canva-vs-adobe-express': `
<h2>A trap to avoid with logos</h2>
<p>Canva explains that its logo templates and stock graphics can be used by other people too, so a logo built from them <a href="https://www.canva.com/help/trademarks-logo/">is not suitable for registering as a trademark</a>. You need elements that are exclusive to you, for example your own original drawing.</p>
<p>If the logo is for a real business, decide this before printing signs and packaging. Read the licence terms of whichever tool you use, including Adobe Express, and keep your original design files.</p>
`
};
