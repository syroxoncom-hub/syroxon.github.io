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
`
};
