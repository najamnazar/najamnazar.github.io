---
layout: archive
title: "Publications"
description: "Publications by Najam Nazar on design pattern detection and summarisation, code and bug report summarisation, and AI for software engineering."
permalink: /publications/
author_profile: true
---

<link rel="stylesheet" href="{{ base_path }}/assets/css/publications.css">

<div class="publications-page">
  <section class="publication-hero">
    <div class="publication-intro">
      <p>Below, you'll find my publication list including preprints. My ORCID is 0000-0003-2317-2297.</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <span class="stat-label">Citations</span>
        <span class="stat-value">388</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">h-index</span>
        <span class="stat-value">8</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">i10-index</span>
        <span class="stat-value">7</span>
      </div>
    </div>

    <p class="publication-intro"><em>Source: Google Scholar, as of December 2026.</em></p>

    {% if site.author.googlescholar %}
    <div class="scholar-cta">
      <span>Complete metrics on</span>
      <a href="{{site.author.googlescholar}}" target="_blank">Google Scholar</a>
    </div>
    {% endif %}
  </section>

  <div class="filter-toolbar">
    <div class="filter-group is-open" data-filter-group="year">
      <button class="filter-trigger" aria-expanded="true">
        <span>Year</span>
        <span class="filter-icon" aria-hidden="true"></span>
      </button>
      <div class="filter-options" id="year-filters">
        <button class="filter-chip active" data-filter="all" data-type="year">All</button>
        <button class="filter-chip" data-filter="2026" data-type="year">2026</button>
        <button class="filter-chip" data-filter="2025" data-type="year">2025</button>
        <button class="filter-chip" data-filter="2023" data-type="year">2023</button>
        <button class="filter-chip" data-filter="2022" data-type="year">2022</button>
        <button class="filter-chip" data-filter="2017" data-type="year">2017</button>
        <button class="filter-chip" data-filter="2016" data-type="year">2016</button>
      </div>
    </div>

    <div class="filter-group is-open" data-filter-group="status">
      <button class="filter-trigger" aria-expanded="true">
        <span>Paper status</span>
        <span class="filter-icon" aria-hidden="true"></span>
      </button>
      <div class="filter-options" id="status-filters">
        <button class="filter-chip active" data-filter="all" data-type="status">All</button>
        <button class="filter-chip" data-filter="published" data-type="status">Published</button>
        <button class="filter-chip" data-filter="accepted" data-type="status">Accepted</button>
        <button class="filter-chip" data-filter="in-review" data-type="status">In Review</button>
      </div>
    </div>

    <div class="filter-group is-open" data-filter-group="type">
      <button class="filter-trigger" aria-expanded="true">
        <span>Paper type</span>
        <span class="filter-icon" aria-hidden="true"></span>
      </button>
      <div class="filter-options" id="type-filters">
        <button class="filter-chip active" data-filter="all" data-type="type">All</button>
        <button class="filter-chip" data-filter="journal" data-type="type">Journal</button>
        <button class="filter-chip" data-filter="conference" data-type="type">Conference</button>
      </div>
    </div>
  </div>

  <div class="publication-list">
    <section class="publication-year-section" data-year="2026">
      <div class="year-header">
        <h2>2026</h2>
      </div>
      <article class="publication-item" data-year="2026" data-status="accepted" data-type="conference">
        <div class="publication-title-line">
          <span class="publication-pill is-accepted">Accepted and presented</span>
          <span class="publication-title">Software Product Line Engineering: Adoption, Tooling and AI Era Challenges</span>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong> | 2026</p>
        <p class="publication-citation"><em>20th IEEE International Conference on Application of Information and Communication Technologies (AICT 2026), Baku, Azerbaijan.</em></p>
        <div class="publication-links">
          <a href="https://www.aict.info/?csc=2026" target="_blank">Conference</a>
          <a href="https://arxiv.org/abs/2605.21353" target="_blank">Preprint (arXiv)</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@inproceedings{nazar2026splead,
  author    = {Nazar, N.},
  title     = {Software Product Line Engineering: Adoption, Tooling and AI Era Challenges},
  booktitle = {Proceedings of the 20th IEEE International Conference on Application of Information and Communication Technologies (AICT 2026)},
  year      = {2026},
  address   = {Baku, Azerbaijan}
}</pre>
          </details>
        </div>
      </article>
      <article class="publication-item" data-year="2026" data-status="in-review" data-type="conference">
        <div class="publication-title-line">
          <span class="publication-pill is-inreview">In Review</span>
          <span class="publication-title">Deterministic vs. Probabilistic Summarisation: An Empirical Trade-off Study in Design Pattern Centric Java Code</span>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong> and C. Treude | 2026</p>
        <p class="publication-citation"><em>Submitted to a top-tier empirical software engineering venue.</em></p>
        <div class="publication-links">
          <a href="https://arxiv.org/abs/2605.21943" target="_blank">Preprint (arXiv)</a>
          <span>Manuscript under review</span>
        </div>
      </article>
        <article class="publication-item" data-year="2026" data-status="in-review" data-type="journal">
          <div class="publication-title-line">
            <span class="publication-pill is-inreview">In Review</span>
            <span class="publication-title">Comparative Analysis of Iterative Prompt Refinement and Quality of LLM-Generated Code: Human Evaluation Still Essential</span>
          </div>
          <p class="publication-authors">S. Phisetpakasit, O.P. Omondiagbe, S.A. Licorish, T. Savarimuthu & <strong>N. Nazar</strong> | 2026</p>
          <p class="publication-citation"><em>Journal of Systems and Software.</em></p>
          <div class="publication-links">
            <span>Manuscript under review</span>
          </div>
        </article>
    </section>

    <section class="publication-year-section" data-year="2025">
      <div class="year-header">
        <h2>2025</h2>
      </div>
      <article class="publication-item" data-year="2025" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://doi.org/10.1007/s10664-025-10788-x" target="_blank" class="publication-title">DPS: Design pattern summarisation using code features</a>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong>, S. Sikka, C. Treude | Published online 29 December 2025; issue 2026</p>
        <p class="publication-citation"><em>Empirical Software Engineering</em>, 31(3), article 53. SCI/E Indexed | Scopus Q1</p>
        <div class="publication-links">
          <a href="https://doi.org/10.1007/s10664-025-10788-x" target="_blank">View publication</a>
          <a href="https://arxiv.org/abs/2504.11081" target="_blank">Preprint (arXiv)</a>
          <a href="https://github.com/najamnazar/designpatternsummariser" target="_blank">Code</a>
          <a href="https://github.com/najamnazar/designpatternsummarisation-nlg-swum-llm" target="_blank">Code (NLG/LLM)</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>{% raw %}@article{nazar2026dps,
  author  = {Nazar, Najam and Sikka, Sameer and Treude, Christoph},
  title   = {{DPS}: Design pattern summarisation using code features},
  journal = {Empirical Software Engineering},
  volume  = {31},
  number  = {3},
  pages   = {53},
  year    = {2026},
  doi     = {10.1007/s10664-025-10788-x}
}{% endraw %}</pre>
          </details>
        </div>
      </article>
    </section>

    <section class="publication-year-section" data-year="2023">
      <div class="year-header">
        <h2>2023</h2>
      </div>
      <article class="publication-item" data-year="2023" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://www.worldscientific.com/doi/10.1142/S0218194023500213" target="_blank" class="publication-title">CodeLabeller: A web-based code annotation tool for Java Design Patterns and Summaries</a>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong>, N. Chen, C. Y. Chong | 2023</p>
        <p class="publication-citation"><em>International Journal of Software Engineering and Knowledge Engineering.</em> SCI/E Indexed | Scopus Q3</p>
        <div class="publication-links">
          <a href="https://www.worldscientific.com/doi/10.1142/S0218194023500213" target="_blank">View publication</a>
          <a href="https://arxiv.org/abs/2106.07513" target="_blank">Preprint (arXiv)</a>
          <a href="https://github.com/najamnazar/codelabeller" target="_blank">Code</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{nazar2023codelabeller,
  author  = {Nazar, N. and Chen, N. and Chong, C. Y.},
  title   = {CodeLabeller: A web-based code annotation tool for Java Design Patterns and Summaries},
  journal = {International Journal of Software Engineering and Knowledge Engineering},
  year    = {2023},
  doi     = {10.1142/S0218194023500213}
}</pre>
          </details>
        </div>
      </article>
    </section>

    <section class="publication-year-section" data-year="2022">
      <div class="year-header">
        <h2>2022</h2>
      </div>
      <article class="publication-item" data-year="2022" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://www.sciencedirect.com/science/article/pii/S0164121221002624" target="_blank" class="publication-title">Feature-based Software Design Pattern Detection</a>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong>, A. Aleti, Y. Zheng | 2022</p>
        <p class="publication-citation"><em>Journal of Systems and Software.</em> SCI/E Indexed | Scopus Q1</p>
        <div class="publication-links">
          <a href="https://www.sciencedirect.com/science/article/pii/S0164121221002624" target="_blank">View publication</a>
          <a href="https://arxiv.org/abs/2012.01708" target="_blank">Preprint (arXiv)</a>
          <a href="https://github.com/najamnazar/designpatterndetection" target="_blank">Code (Python 2)</a>
          <a href="https://github.com/najamnazar/designpatterndetection-v2-python3" target="_blank">Code (Python 3)</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{nazar2022feature,
  author  = {Nazar, N. and Aleti, A. and Zheng, Y.},
  title   = {Feature-based Software Design Pattern Detection},
  journal = {Journal of Systems and Software},
  year    = {2022},
  url     = {https://www.sciencedirect.com/science/article/pii/S0164121221002624}
}</pre>
          </details>
        </div>
      </article>
    </section>

    <section class="publication-year-section" data-year="2017">
      <div class="year-header">
        <h2>2017</h2>
      </div>
      <article class="publication-item" data-year="2017" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://www.worldscientific.com/doi/10.1142/S0218194017500322" target="_blank" class="publication-title">PRST: A pagerank-based summarization technique for summarizing bug reports with duplicates</a>
        </div>
        <p class="publication-authors">H. Jiang, <strong>N. Nazar</strong>, J. Zhang, T. Zhang, Z. Ren | 2017</p>
        <p class="publication-citation"><em>International Journal of Software Engineering and Knowledge Engineering.</em> SCI/E Indexed | Scopus Q3</p>
        <div class="publication-links">
          <a href="https://www.worldscientific.com/doi/10.1142/S0218194017500322" target="_blank">View publication</a>
          <a href="https://csjxzhang.github.io/papers/IJSEKE_17.pdf" target="_blank">PDF</a>
          <a href="http://oscar-lab.org/paper/prst/file/bugreports.rar" target="_blank">Bug corpus</a>
          <a href="http://oscar-lab.org/paper/prst/file/annotation.rar" target="_blank">Annotated corpus</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{jiang2017prst,
  author  = {Jiang, H. and Nazar, N. and Zhang, J. and Zhang, T. and Ren, Z.},
  title   = {PRST: A pagerank-based summarization technique for summarizing bug reports with duplicates},
  journal = {International Journal of Software Engineering and Knowledge Engineering},
  year    = {2017},
  doi     = {10.1142/S0218194017500322}
}</pre>
          </details>
        </div>
      </article>

      <article class="publication-item" data-year="2017" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://link.springer.com/article/10.1007/s11432-014-0372-y" target="_blank" class="publication-title">Mining authorship characteristics in bug repositories</a>
        </div>
        <p class="publication-authors">H. Jiang, J. Zhang, H. Ma, <strong>N. Nazar</strong>, Z. Ren | 2017</p>
        <p class="publication-citation"><em>Science China Information Sciences.</em> SCI/E Indexed | Scopus Q1</p>
        <div class="publication-links">
          <a href="https://link.springer.com/article/10.1007/s11432-014-0372-y" target="_blank">View publication</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{jiang2017mining,
  author  = {Jiang, H. and Zhang, J. and Ma, H. and Nazar, N. and Ren, Z.},
  title   = {Mining authorship characteristics in bug repositories},
  journal = {Science China Information Sciences},
  year    = {2017},
  doi     = {10.1007/s11432-014-0372-y}
}</pre>
          </details>
        </div>
      </article>
    </section>

    <section class="publication-year-section" data-year="2016">
      <div class="year-header">
        <h2>2016</h2>
      </div>
      <article class="publication-item" data-year="2016" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://link.springer.com/article/10.1007/s11390-016-1671-1" target="_blank" class="publication-title">Summarizing software artifacts: A literature review</a>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong>, Y. Hu, H. Jiang | 2016</p>
        <p class="publication-citation"><em>Journal of Computer Science and Technology.</em> SCI/E Indexed | Scopus Q2</p>
        <div class="publication-links">
          <a href="https://link.springer.com/article/10.1007/s11390-016-1671-1" target="_blank">View publication</a>
          <a href="https://jcst.ict.ac.cn/en/article/pdf/preview/10.1007/s11390-016-1671-1.pdf" target="_blank">PDF (open access)</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{nazar2016summarizing,
  author  = {Nazar, N. and Hu, Y. and Jiang, H.},
  title   = {Summarizing software artifacts: A literature review},
  journal = {Journal of Computer Science and Technology},
  year    = {2016},
  doi     = {10.1007/s11390-016-1671-1}
}</pre>
          </details>
        </div>
      </article>

      <article class="publication-item" data-year="2016" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="https://link.springer.com/article/10.1007/s11704-015-4409-2" target="_blank" class="publication-title">Source code fragment summarization with small-scale crowdsourcing based features</a>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong>, H. Jiang, G. Gao, T. Zhang, X. Li, Z. Ren | 2016</p>
        <p class="publication-citation"><em>Frontiers of Computer Science.</em> SCI/E Indexed | Scopus Q1</p>
        <div class="publication-links">
          <a href="https://link.springer.com/article/10.1007/s11704-015-4409-2" target="_blank">View publication</a>
          <a href="http://www.oscar-lab.org/paper/FCS_15.pdf" target="_blank">PDF</a>
          <a href="http://oscar-lab.org/CFS/codeFragments.txt" target="_blank">Corpus</a>
          <a href="http://oscar-lab.org/CFS/features.txt" target="_blank">Features</a>
          <a href="http://oscar-lab.org/CFS/dataset.zip" target="_blank">Classifiers</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{nazar2016source,
  author  = {Nazar, N. and Jiang, H. and Gao, G. and Zhang, T. and Li, X. and Ren, Z.},
  title   = {Source code fragment summarization with small-scale crowdsourcing based features},
  journal = {Frontiers of Computer Science},
  year    = {2016},
  doi     = {10.1007/s11704-015-4409-2}
}</pre>
          </details>
        </div>
      </article>

      <article class="publication-item" data-year="2016" data-status="published" data-type="journal">
        <div class="publication-title-line">
          <span class="publication-pill is-published">Published</span>
          <a href="http://www.ijcte.org/index.php?m=content&c=index&a=show&catid=79&id=1276" target="_blank" class="publication-title">Analysis of a Small Company for Software Product Line Adoption--An Industrial Case Study</a>
        </div>
        <p class="publication-authors"><strong>N. Nazar</strong>, T. M. J. Rakotomahefa | 2016</p>
        <p class="publication-citation"><em>International Journal of Computer Theory and Engineering.</em> EI Indexed | Scopus Q4</p>
        <div class="publication-links">
          <a href="http://www.ijcte.org/index.php?m=content&c=index&a=show&catid=79&id=1276" target="_blank">View publication</a>
          <a href="https://www.ijcte.org/vol8/1064-G1500.pdf" target="_blank">PDF</a>
          <details class="publication-bibtex">
            <summary>BibTeX</summary>
            <pre>@article{nazar2016analysis,
  author  = {Nazar, N. and Rakotomahefa, T. M. J.},
  title   = {Analysis of a Small Company for Software Product Line Adoption--An Industrial Case Study},
  journal = {International Journal of Computer Theory and Engineering},
  year    = {2016}
}</pre>
          </details>
        </div>
      </article>
    </section>
  </div>
</div>

<script src="{{ base_path }}/assets/js/publications-filter.js"></script>

