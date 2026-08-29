---
layout: default
title: "Contact / Request Service"
description: "Call (204) 555-0187 or request plumbing service online. Serving Selkirk, Winnipeg and area."
permalink: /contact/
---
{% assign c = site.data.company %}
<div class="wrap">
  <header class="page-head">
    <p class="kicker">Contact</p>
    <h1>Tell us what's going on.</h1>
    <p class="lede">Deciding to call isn't deciding to buy. You'll reach a person, not a menu — describe what's happening in your own words, and before you hang up you'll know what to do next.{% if c.sms_enabled %} Can't talk right now? Text a photo — a picture tells a plumber more than a paragraph.{% endif %}</p>
    <div class="cta-actions">
      <a class="btn btn-call btn-lg" href="tel:{{ c.phone_tel }}" data-track="call-contact">Call {{ c.phone }}</a>
      {% if c.sms_enabled %}<a class="btn btn-text btn-lg" href="sms:{{ c.phone_tel }}" data-track="text-contact">Text Us a Photo</a>{% endif %}
    </div>
    <p><strong>Email:</strong> <a href="mailto:{{ c.email }}">{{ c.email }}</a> · <strong>Hours:</strong> {{ c.hours }}{% if c.emergency_service %} · {{ c.emergency_note }}{% endif %}</p>
  </header>

  <section class="section" style="border-bottom:none">
    <h2>Request service online</h2>
    {% if c.form_endpoint != "" %}
    <form class="form" action="{{ c.form_endpoint }}" method="POST" data-track="form-submit">
      <input type="hidden" name="_subject" value="Service request — website contact form">
      <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
      {% if site.url != "" %}<input type="hidden" name="_next" value="{{ site.url }}{{ '/thanks/' | relative_url }}">{% endif %}
      <div>
        <label for="f-name">Name</label>
        <input id="f-name" name="name" type="text" required autocomplete="name">
      </div>
      <div>
        <label for="f-phone">Phone</label>
        <input id="f-phone" name="phone" type="tel" required autocomplete="tel">
      </div>
      <div>
        <label for="f-area">Where are you?</label>
        <select id="f-area" name="area">
          <option>{{ c.town }}</option>
          <option>{{ c.city }}</option>
          <option>Surrounding area</option>
        </select>
      </div>
      <div>
        <label for="f-urgency">How urgent is it?</label>
        <select id="f-urgency" name="urgency">
          <option>Emergency — water/sewage actively causing damage</option>
          <option>Soon — problem is getting worse</option>
          <option>Scheduled — book me in</option>
          <option>Quote — planning work</option>
        </select>
      </div>
      <div>
        <label for="f-message">What's happening?</label>
        <textarea id="f-message" name="message" rows="5" required placeholder="Describe it in your own words — no plumbing vocabulary needed."></textarea>
      </div>
      <button class="btn btn-call btn-lg" type="submit">Send request</button>
      <p class="form-note">For emergencies, call instead — the phone is always faster.</p>
    </form>
    {% else %}
    <!-- Form appears automatically once form_endpoint is set in _data/company.yml -->
    <p class="review-pending">Online requests are being set up. For now, call <a href="tel:{{ c.phone_tel }}"><strong>{{ c.phone }}</strong></a> or email <a href="mailto:{{ c.email }}">{{ c.email }}</a> — both reach us directly.</p>
    {% endif %}
  </section>

  <section class="section" style="border-bottom:none">
    <h2>Find us</h2>
    <p>{{ c.name }} · {{ c.address }}, {{ c.town }}, {{ c.region }} {{ c.postal_code }}</p>
    <p>Serving {{ c.town }}, {{ c.city }} and surrounding communities.</p>
  </section>
</div>
