---
permalink: /
title: "About Me"
description: "Najam Nazar is a software engineering researcher and educator in Melbourne, working on AI for software engineering (AI4SE) and mining software repositories (MSR) to recover design knowledge from large software systems."
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<link rel="stylesheet" href="{{ base_path }}/assets/css/about.css">

{% include base_path %}

<div class="about-page">
  <section class="about-hero">
    <p>Large software systems carry design knowledge that is almost never written down. My research recovers it automatically, using <strong>mining software repositories (MSR)</strong>, <strong>natural language processing (NLP)</strong> and <strong>AI for software engineering (AI4SE)</strong>. This work has led to three open-source tools (<a href="https://github.com/najamnazar/designpatterndetection-v2-python3" target="_blank">DPD</a>, <a href="https://github.com/najamnazar/codelabeller" target="_blank">CodeLabeller</a> and <a href="https://github.com/najamnazar/designpatternsummariser" target="_blank">DPS</a>) and papers in Q1 journals, including the <strong>Journal of Systems and Software</strong> and <strong>Empirical Software Engineering</strong>. I serve on the program committees of ICSE 2027 (SEIS track), FSE 2027 (Industry Papers track), ICSE 2026 (Artifact Evaluation track), ICSME 2026 (Industry track) and APSEC 2026 (SE in Practice track).</p>
    <p>I have been teaching since <strong>2017</strong> at universities and institutes in Australia and Azerbaijan, covering units in software engineering, programming, AI and cybersecurity, and consistently earning strong student evaluations (<strong>above 4 out of 5</strong>). Most recently, at the University of Adelaide, I led the review and refresh of <strong>30 units</strong> in Software Engineering, Data Science and Cybersecurity, aligned to ACS accreditation and TEQSA standards. Earlier, I held teaching specialist positions at the University of Melbourne.</p>
    <p>I hold an adjunct affiliation with the <a href="https://www.monash.edu/it/ssc" target="_blank">Department of Software Systems and Cyber Security</a>, Faculty of Information Technology, Monash University, where I teach postgraduate units and supervise Master's and PhD students. I completed my PhD at Dalian University of Technology in 2016 under <a href="http://faculty.dlut.edu.cn/jianghe/en/index.htm" target="_blank">Prof. He Jiang</a>, and hold an MSc in Software Engineering from Chalmers University of Technology.</p>
    <p><strong>I am seeking a continuing Lecturer / Senior Lecturer position in Computer Science or Software Engineering.</strong> For my CV, please <a href="mailto:{{ site.author.email }}">email me</a>.</p>

    <div class="hero-stats">
      <div class="hero-stat">
        <span class="label">Certifications</span>
        <span class="value">Professional Scrum Master I (PSM I)<br>Certificate IV in Training &amp; Assessment</span>
      </div>
    </div>
  </section>

  <hr class="section-divider" />

  <section>
    <div class="section-header">
      <h2>Current</h2>
    </div>
    <div class="experience-grid">
      <article class="experience-card">
        <h4>Adjunct Senior Lecturer</h4>
        <p class="timeline-meta">Department of Software Systems &amp; Cyber Security, Faculty of IT, Monash University · Jun 2025 – present</p>
        <ul>
          <li>Teaching FIT5238 (IT Systems Capstone Project, 2025 T3, 2026 T3) and FIT5136 (Software Engineering, 2026 S1).</li>
          <li>Supervising Master's and PhD students; leading research in AI4SE and MSR.</li>
        </ul>
      </article>
    </div>
  </section>

  <hr class="section-divider" />

  <section>
    <div class="section-header">
      <h2>News &amp; updates</h2>
    </div>
    <ul class="news-list" id="news-list" data-page-size="5">
      {% for item in site.data.news %}
      <li><span class="news-date">{{ item.date }}</span> — {{ item.text }}</li>
      {% endfor %}
    </ul>
    <nav class="news-pagination" id="news-pagination" aria-label="News pages" hidden></nav>
  </section>

<script src="{{ base_path }}/assets/js/news-pagination.js"></script>

  <hr class="section-divider" />

  <section>
    <div class="section-header">
      <h2>Education</h2>
    </div>
    <div class="timeline">
      <article class="timeline-card">
        <h3>PhD in Software Engineering</h3>
        <p class="timeline-meta">2011–2016 · Dalian University of Technology, China</p>
        <div class="timeline-body">
          Supervisor: <a href="http://faculty.dlut.edu.cn/jianghe/en/index.htm" target="_blank">Prof. He Jiang</a>
        </div>
      </article>
      <article class="timeline-card">
        <h3>MSc in Software Engineering</h3>
        <p class="timeline-meta">2007–2010 · Chalmers University of Technology, Sweden</p>
      </article>
      <article class="timeline-card">
        <h3>BSc (Hons) in Computer Science</h3>
        <p class="timeline-meta">2001–2005 · University of the Punjab, Pakistan</p>
      </article>
    </div>
  </section>

  <hr class="section-divider" />

  <section>
    <div class="section-header">
      <h2>Academic Appointments</h2>
      <p>Most recent first.</p>
    </div>

    <h3>Fixed-Term Positions</h3>
    <div class="experience-grid">
      <article class="experience-card">
        <h4>Lecturer (Education Specialist - Level B)</h4>
        <p class="timeline-meta">Oct 2024 – Dec 2025 · University of Adelaide (Remote)</p>
        <ul>
          <li>Subject matter expert across Software Engineering, Data Science and Cybersecurity.</li>
          <li>Curriculum alignment, quality assurance and assessment design.</li>
          <li>Developing AI-enhanced learning experiences and leading AI4SE research.</li>
        </ul>
      </article>
      <article class="experience-card">
        <h4>Assistant Professor</h4>
        <p class="timeline-meta">Aug 2024 – Jul 2025 · ADA University, Azerbaijan</p>
        <ul>
          <li>Delivered software engineering coursework across undergraduate cohorts.</li>
          <li>Supervised research projects and mentored early-career academics.</li>
        </ul>
      </article>
      <article class="experience-card">
        <h4>Lecturer (Teaching Specialist - Level B)</h4>
        <p class="timeline-meta">Jun 2023 – Jul 2024 · University of Melbourne, Australia</p>
        <ul>
          <li>Led subject coordination, lecture delivery and assessment design.</li>
          <li>Advanced research in software engineering education and quality.</li>
          <li>Student mentorship.</li>
        </ul>
      </article>
    </div>

    <h3>Casual &amp; Part-Time Teaching Positions</h3>
    <div class="experience-grid experience-grid--casual">
      <article class="experience-card experience-card--casual">
        <h4>Swinburne University of Technology</h4>
        <p class="timeline-meta">Tutor · Feb 2019 – Nov 2026</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>Victoria University</h4>
        <p class="timeline-meta">TAFE Lecturer · Feb 2023 – Dec 2023</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>RMIT University</h4>
        <p class="timeline-meta">Cloud, System and Security · Feb 2020 – Nov 2023</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>Victorian Institute of Technology</h4>
        <p class="timeline-meta">Lecturer (full time) · Feb 2023 – Jun 2023<br>Instructor (Edith Cowan University cohorts) · Jul 2018 – Dec 2018</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>Monash University</h4>
        <p class="timeline-meta">Lecturer &amp; Teaching Associate · Feb 2017 – Feb 2023</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>University of Melbourne</h4>
        <p class="timeline-meta">Admin Teaching Associate · Jun 2019 – Dec 2022</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>Deakin University</h4>
        <p class="timeline-meta">Tutor · Feb 2022 – Jun 2022</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>Southern Cross University</h4>
        <p class="timeline-meta">Lecturer &amp; Unit Assessor · Jul 2018 – Jul 2019</p>
      </article>
      <article class="experience-card experience-card--casual">
        <h4>Melbourne Institute of Technology</h4>
        <p class="timeline-meta">Casual Lecturer · Feb 2017 – Dec 2017</p>
      </article>
    </div>
  </section>
</div>
