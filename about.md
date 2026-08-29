---
layout: default
title: "About"
description: "The people behind ISK Mechanical: a local plumbing company based in Selkirk, serving Winnipeg and area."
permalink: /about/
---
{% assign c = site.data.company %}
<div class="wrap">
  <header class="page-head">
    <p class="kicker">About {{ c.name }}</p>
    <h1>The people you're calling.</h1>
    <p class="lede">{{ c.name }} is a plumbing company based in {{ c.town }}, owned and run by {{ c.owner }}. We live here. Our kids go to school here. In a town this size every job follows you to the grocery store — we like it that way.</p>
  </header>

  <div class="area-cols" style="margin:2rem 0">
    {% include photo.html label="Owner portrait — [OWNER NAME], at the shop or on a job" %}
    {% include photo.html label="The team and trucks outside the shop" %}
  </div>

  <div class="prose">
    <h2>Why this company exists</h2>
    <p><!-- TODO: Replace with the real story, in the owner's words. Why did
    [OWNER NAME] start or take over the company? What was broken about how
    plumbing service worked that they wanted to do differently? Keep it plain
    and true — this is the most-read paragraph on the page. -->
    [THE REAL STORY GOES HERE.]</p>

    <h2>What we think good service looks like</h2>
    <ul>
      <li>The phone gets answered by a person.</li>
      <li>You're told what we find — shown, when possible — before work starts.</li>
      <li>If you don't need the expensive option, we say so.</li>
      <li>We show up when we said we would, or we call.</li>
      <li>The workspace is left clean.</li>
    </ul>

    <h2>Credentials</h2>
    <p>Licensed ({{ c.license }}) and insured. {{ c.years_in_business }} years in the trade. Documentation available on request — we'd rather you ask.</p>

    <h2>The team</h2>
    <p><!-- TODO: One short paragraph per real team member, with a real photo.
    Name, role, how long they've been at it, one human detail. Delete this
    section rather than inventing people. -->
    [TEAM MEMBERS GO HERE.]</p>
  </div>
</div>
{% include cta.html heading="Put a face to the name." lede="Call — you'll be talking to one of the people on this page." %}
