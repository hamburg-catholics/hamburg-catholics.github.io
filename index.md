---
layout: home
seo_title: "Hamburg English Speaking Catholic Community"
description: "English-speaking Catholic Mass in Hamburg every Sunday at 12:00 noon at St. Elisabeth Church, Oberstraße 67, 20149 Hamburg. Confession, sacraments, and community events."
---

<section class="hero-home">
  <div class="site-container">
    <div class="notice-callout" data-expires="2026-12-26" style="margin-bottom: 28px;">
      <span class="notice-label">Christmas</span>
      <p><strong>Christmas Day Mass:</strong> Friday, 25 December, at 12:00 noon at St. Elisabeth, Oberstraße 67.</p>
    </div>

    <div class="hero-grid">
      <div>
        <p class="hero-eyebrow">{{ site.data.parish.church_name }} · {{ site.data.parish.neighborhood }}, {{ site.data.parish.city }}</p>
        <h1 class="hero-title">A welcoming English-speaking Catholic home in Hamburg</h1>
        <p class="hero-lead">
          We are a vibrant community of English-speaking Catholics from across the globe. Whether you are moving to Hamburg permanently, on a temporary assignment, or just passing through the city as a traveler, you are welcome to celebrate Mass with us in English.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#mass-times">Join Us Sunday at 12:00</a>
          <a class="btn btn-secondary" href="{{ site.data.parish.maps_link_url }}" target="_blank" rel="noopener">Get Directions</a>
          <a class="btn btn-ghost" href="{{ '/newsletter' | relative_url }}">Newsletter &rarr;</a>
        </div>
      </div>

      <div class="hero-media">
        <img src="{{ '/assets/images/header-hero.jpg' | relative_url }}" alt="Sanctuary and bronze triptych altar inside St. Elisabeth Church in Hamburg" width="1600" height="436" fetchpriority="high">
        <span class="hero-media-caption">St. Elisabeth Sanctuary · Harvestehude</span>
      </div>
    </div>
  </div>
</section>

<section class="facts-section" id="mass-times" aria-label="Mass times and location summary">
  <div class="site-container">
    <div class="facts-bar">
      <div class="fact-item">
        <div class="fact-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div>
          <div class="fact-label">Sunday Mass</div>
          <div class="fact-value">{{ site.data.parish.mass_schedule.time }}</div>
          <div class="fact-sub">Held in {{ site.data.parish.mass_schedule.language }} every Sunday</div>
        </div>
      </div>

      <div class="fact-item">
        <div class="fact-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 8h10"/></svg>
        </div>
        <div>
          <div class="fact-label">Confession</div>
          <div class="fact-value">{{ site.data.parish.mass_schedule.confession }}</div>
          <div class="fact-sub">Available every Sunday before Mass</div>
        </div>
      </div>

      <div class="fact-item">
        <div class="fact-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <div>
          <div class="fact-label">Location</div>
          <div class="fact-value">{{ site.data.parish.street }}</div>
          <div class="fact-sub">{{ site.data.parish.postal_code }} {{ site.data.parish.city }}</div>
        </div>
      </div>

      <div class="fact-item">
        <div class="fact-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 22-6-6-6 6"/><path d="M12 2v8"/><path d="M4 22V10l8-5 8 5v12"/></svg>
        </div>
        <div>
          <div class="fact-label">Parish</div>
          <div class="fact-value">Pfarrei {{ site.data.parish.parish }}</div>
          <div class="fact-sub">{{ site.data.parish.church_name }} ({{ site.data.parish.neighborhood }})</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="explore-heading">
  <div class="site-container">
    <div class="section-header">
      <p class="section-eyebrow">Community Life</p>
      <h2 class="section-title" id="explore-heading">Explore our parish</h2>
      <p class="section-lead">To stay up to date on activities and opportunities, explore our ministries, sacraments, calendar, or subscribe to our monthly email newsletter.</p>
    </div>

    <div class="card-grid-2">
      <a class="mod-card mod-card-alt" href="{{ '/sacraments' | relative_url }}">
        <div class="mod-card-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 8h10"/></svg>
        </div>
        <h3>Sacraments</h3>
        <p>All Sacraments are available to parishioners in English — Baptism, Confession, First Holy Communion, Confirmation, Marriage, and Anointing of the Sick.</p>
        <span class="card-link">Learn more &rarr;</span>
      </a>

      <a class="mod-card mod-card-alt" href="{{ '/ministries' | relative_url }}">
        <div class="mod-card-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h3>Ministries</h3>
        <p>Get involved with Liturgical Service, Musical Choirs, Hospitality, Children's Liturgy, Catechism, RCIA, Young Adults, or Leadership.</p>
        <span class="card-link">Get involved &rarr;</span>
      </a>

      <a class="mod-card mod-card-alt" href="{{ '/events' | relative_url }}">
        <div class="mod-card-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
        </div>
        <h3>Upcoming Events</h3>
        <p>Check out our upcoming events and activities, and add our community schedule directly to your Google Calendar.</p>
        <span class="card-link">View calendar &rarr;</span>
      </a>

      <a class="mod-card mod-card-alt" href="{{ '/newsletter' | relative_url }}">
        <div class="mod-card-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        </div>
        <h3>Monthly Newsletter</h3>
        <p>Receive our monthly email newsletter with community updates, activities, and a spiritual reflection. Unsubscribe at any time.</p>
        <span class="card-link">Subscribe &rarr;</span>
      </a>
    </div>
  </div>
</section>

<section class="section section-alt" aria-labelledby="welcome-heading">
  <div class="site-container">
    <div class="welcome-split">
      <div>
        <p class="section-eyebrow">Welcome</p>
        <h2 class="section-title" id="welcome-heading">Our home at St. Elisabeth</h2>
        <p>
          Mass is normally held in English at <strong>12:00 noon every Sunday</strong> at St. Elisabeth Church at Oberstraße 67 in Hamburg.
        </p>
        <p>
          We belong to the Pfarrei (Parish) of Heilig Geist alongside our partner churches St. Antonius (Winterhude) and St. Bonifatius (Eimsbüttel). To stay up to date on activities and opportunities, please subscribe to our <a href="{{ '/newsletter' | relative_url }}">monthly email newsletter</a>.
        </p>
        <div class="hero-actions" style="margin-top: 20px;">
          <a class="btn btn-secondary" href="{{ '/resources' | relative_url }}">Community Links &amp; Partner Churches</a>
        </div>
      </div>

      <figure class="church-photo-frame" style="margin: 0 auto;">
        <img src="{{ '/assets/images/home.jpg' | relative_url }}" alt="St. Elisabeth Church exterior in Hamburg" width="200" height="264" loading="lazy">
        <figcaption>St. Elisabeth Church, Oberstraße 67, Harvestehude</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="pastor-heading">
  <div class="site-container">
    <div class="section-header">
      <p class="section-eyebrow">Pastoral Leadership</p>
      <h2 class="section-title" id="pastor-heading">Our Pastor</h2>
    </div>

    <div class="pastor-card">
      <div class="pastor-photo">
        <img src="{{ site.data.parish.pastor.photo | relative_url }}" alt="{{ site.data.parish.pastor.name }}" width="600" height="799" loading="lazy">
      </div>
      <div>
        <p class="pastor-role">Pastor · English-Speaking Community</p>
        <h3 style="font-size: 1.55rem; margin-bottom: 10px;">{{ site.data.parish.pastor.name }}</h3>
        <p>{{ site.data.parish.pastor.bio }}</p>

        <dl class="pastor-details">
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:{{ site.data.parish.pastor.email }}">{{ site.data.parish.pastor.email }}</a></dd>
          </div>
          <div>
            <dt>Sunday Confession</dt>
            <dd>{{ site.data.parish.pastor.confession_hours }}</dd>
          </div>
          <div>
            <dt>Office Hours</dt>
            <dd>{{ site.data.parish.pastor.office_hours }}</dd>
          </div>
          <div>
            <dt>Office Location</dt>
            <dd>{{ site.data.parish.pastor.office_location | capitalize }}</dd>
          </div>
        </dl>

        <a class="btn btn-primary btn-sm" href="mailto:{{ site.data.parish.pastor.email }}">Email {{ site.data.parish.pastor.name }}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt" aria-labelledby="find-us-heading">
  <div class="site-container">
    <div class="location-card">
      <div class="location-bar">
        <div>
          <h2 id="find-us-heading">Mass Time and Location</h2>
          <p>Kath. Kirchengemeinde St. Elisabeth · {{ site.data.parish.address_full }}</p>
        </div>
        <a class="btn btn-primary btn-sm" href="{{ site.data.parish.maps_link_url }}" target="_blank" rel="noopener">Open in Google Maps &rarr;</a>
      </div>
      <div class="map-responsive">
        <iframe
          title="Map showing St. Elisabeth Church at Oberstraße 67 in Hamburg"
          src="{{ site.data.parish.maps_embed_url }}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen></iframe>
      </div>
    </div>
  </div>
</section>
