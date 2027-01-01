// First-hand buying guidance, inserted into articles by src/pages/[slug].astro
const amz = (q: string, label: string) => `<a href="https://www.amazon.com/s?k=${q}&tag=syroxon-20" rel="sponsored nofollow noopener">${label}</a>`;

export const guides: Record<string, string> = {
'how-to-choose-the-right-laptop': `
<h2>How a refurbished laptop is checked before sale</h2>
<p>This section comes from the author, Mohamed Alfeky, who works at a refurbished-laptop company. It describes the process he knows. Other sellers may do more or less, so ask them.</p>
<p>When a used laptop arrives, it gets a full inspection: screen, processor, memory, keyboard, touchpad, charger and charging, speakers and microphone, plus a cosmetic check of the outside.</p>
<ul>
<li><strong>Screen:</strong> problems with the polarizer layer are common in incoming machines, and it is replaced. A screen with shading or lines is replaced too.</li>
<li><strong>Battery:</strong> if battery health is below 85%, the battery is replaced.</li>
<li><strong>Touchpad and charging:</strong> faulty parts are replaced or repaired before the laptop goes to a customer.</li>
<li><strong>Full test:</strong> Aiken diagnostic software produces a report on the laptop's components. It is cleared for sale only when all of them pass.</li>
</ul>
<p><strong>Questions to ask any seller:</strong> What is the battery health? Was the screen or battery replaced? Can I see the diagnostic report? What do the warranty and return policy cover?</p>
<h2>Refurbished laptops by budget level</h2>
<p>These are well-known models to compare, not test results. Prices change often, so check the current listing, and confirm the exact processor, memory, storage, condition and warranty.</p>
<h3>Budget: study, browsing and office work</h3>
<p>Aim for at least an 8th generation Intel Core i5, 8GB of memory and an SSD. Examples: ${amz('ThinkPad+T480+renewed', 'Lenovo ThinkPad T480')} and ${amz('Dell+Latitude+5400+renewed', 'Dell Latitude 5400')}.</p>
<h3>Mid-range: daily professional work</h3>
<p>Aim for an 11th generation Core i5 or newer, 16GB of memory and a 512GB SSD. Examples: ${amz('ThinkPad+T14+Gen+2+renewed', 'Lenovo ThinkPad T14 Gen 2')} and ${amz('HP+EliteBook+840+G8+renewed', 'HP EliteBook 840 G8')}.</p>
<h3>High end: editing, design and heavy projects</h3>
<p>Look for a strong processor, suitable graphics and 16GB to 32GB of memory or more. Examples: ${amz('MacBook+Pro+14+M1+Pro+renewed', 'MacBook Pro 14 (M1 Pro)')} and ${amz('HP+ZBook+Fury+16+renewed', 'HP ZBook Fury 16')}.</p>
<p class="note">Affiliate links: we may earn a commission at no extra cost to you. As an Amazon Associate, Syroxon earns from qualifying purchases.</p>
`
};
