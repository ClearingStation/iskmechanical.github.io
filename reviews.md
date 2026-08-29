---
layout: default
title: "Reviews"
description: "Real reviews from plumbing customers in Selkirk and Winnipeg. Word for word, no editing."
permalink: /reviews/
---
{% assign c = site.data.company %}
<div class="wrap">
  <header class="page-head">
    <p class="kicker">Real customers, real words</p>
    <h1>What your neighbours are saying</h1>
    <p class="lede">Every review here is a real customer's words. We don't write them, edit them, or invent them — our reputation is the only marketing that matters in a town this size.</p>
  </header>
  {% include reviews.html limit=50 heading=" " %}
</div>
{% include cta.html heading="Ready when you are." lede="Call and judge us the way our reviewers did — by the work." %}
