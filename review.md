---
layout: page
title: "Leave us a review"
permalink: /review/
description: "Had ISK Mechanical out recently? A Google review takes a minute and helps your neighbours find us."
sitemap: false
---
{% assign c = site.data.company %}

Thanks for having us out. A one-minute Google review is the single most
helpful thing a happy customer can do for a small local company — it's how
the next neighbour with a cold shower finds us.

{% if c.google_business_url != "" %}
<p><a class="btn btn-call btn-lg" href="{{ c.google_business_url }}" data-track="review-google" rel="noopener">Leave a Google Review →</a></p>
<script>window.location.replace({{ c.google_business_url | jsonify }});</script>
{% else %}
<!-- Set google_business_url in _data/company.yml and this page becomes an
     instant redirect — the short link to text customers is /review/ -->
<p>Search "{{ c.name }}" on Google Maps and tap "Write a review".</p>
{% endif %}

Something not right instead? Call {{ c.phone }} first — we'd rather fix it
than read about it.
