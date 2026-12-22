---
layout: page
title: Resources
eyebrow: Community & Parish
subtitle: Other ways to stay in touch with our community and connect with our local partner churches in Pfarrei Heilig Geist.
description: "Facebook page, community group, and partner churches in Pfarrei Heilig Geist: St. Elisabeth, St. Antonius, and St. Bonifatius in Hamburg."
permalink: /resources
---

<section style="margin-bottom: 44px;">
  <div class="section-header" style="margin-bottom: 20px;">
    <h2 class="section-title" style="font-size: 1.5rem;">Our Community</h2>
    <p class="section-lead">Other ways to stay in touch with our community:</p>
  </div>

  <div class="card-grid-2">
    <a class="mod-card" href="{{ site.data.parish.facebook_page_url }}" target="_blank" rel="noopener">
      <div class="mod-card-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
      </div>
      <h3>Facebook Page</h3>
      <p>Like and/or follow our Facebook page, which we will use for smaller and more frequent updates (than will be shared on this website or via email newsletter).</p>
      <span class="card-link">Visit Facebook Page &rarr;</span>
    </a>

    <a class="mod-card" href="{{ site.data.parish.facebook_group_url }}" target="_blank" rel="noopener">
      <div class="mod-card-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      </div>
      <h3>Facebook Group</h3>
      <p>Join our private Facebook Group to connect, ask questions, and discuss issues with our community.</p>
      <span class="card-link">Join Facebook Group &rarr;</span>
    </a>
  </div>
</section>

<section>
  <div class="section-header" style="margin-bottom: 20px;">
    <h2 class="section-title" style="font-size: 1.5rem;">Local Parishes</h2>
    <p class="section-lead">We, the English Speaking Community belong to the Pfarrei (Parish) of Heilig Geist and the following three churches (Community) are also part of our Pfarrei:</p>
  </div>

  <div class="card-grid-3">
    {% for church in site.data.parish.partner_churches %}
    <a class="mod-card mod-card-alt" href="{{ church.url }}" target="_blank" rel="noopener">
      <div class="card-meta-row">
        <span class="meta-pill">{{ church.role }}</span>
        <span class="meta-pill meta-pill-neutral">{{ church.neighborhood }}</span>
      </div>
      <h3>{{ church.name }}</h3>
      <p>{{ church.description }}</p>
      <span class="card-link">Visit website &rarr;</span>
    </a>
    {% endfor %}
  </div>
</section>
