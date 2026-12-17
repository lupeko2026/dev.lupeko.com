---
title: 홈
permalink: /
---
{%- comment -%} 최근 날짜는 jekyll.md 맨 아래 "한눈에 보는 마일스톤" 표에서, 제목과 요약은 _data/devlog.yml에서 온다. {%- endcomment -%}
{%- capture log -%}{% include_relative jekyll.md %}{%- endcapture -%}
{%- assign rows = log | split: "## 한눈에 보는 마일스톤" | last | newline_to_br | strip_newlines | split: "<br />" -%}

<div class="home" markdown="0">
<section class="hero">
<h1>찾고, 맞추고, 비교하고,<br>매대에서 바로.</h1>
<p>창고형 약국에서 일반의약품과 건강기능식품을 찾고, 같은 성분의 제품을 나란히 비교하는 서비스를 만들고 있습니다. 공공데이터와 비교 규칙을 먼저 검증했고, 이제 그 위에 웹 화면을 올립니다.</p>
<p class="hero-links"><a class="btn btn-primary" href="{% link docs/decisions.md %}">기술적 의사결정 보기</a><a class="btn" href="{% link jekyll.md %}">개발 일지</a>{% if site.product_repo.public %}<a class="btn" href="{{ site.product_repo.url }}">코드 보기</a>{% endif %}</p>
<dl class="facts" aria-label="12월 17일 기준 현황">
<div><dt>데이터</dt><dd>식약처 허가 원본 42,686건을 받아 일반의약품 3,968건 적재</dd></div>
<div><dt>백엔드</dt><dd>검색, 상세, 같은 성분 후보 API 3개 동작</dd></div>
<div><dt>다음</dt><dd>실제 API를 쓰는 Find 검색 화면</dd></div>
</dl>
</section>
<section class="shelf" data-mode="find" aria-label="핵심 기능 네 가지">
{% include home/shelf.svg %}
<div class="shelf-modes">
<button type="button" data-mode="find" aria-pressed="true"><strong>Find</strong><span>제품명이나 사진으로 찾을 제품을 정합니다.</span><em class="ready">검색 API 동작</em></button>
<button type="button" data-mode="match" aria-pressed="false"><strong>Match</strong><span>찾는 브랜드가 없으면 성분과 함량이 같은 후보를 보여줍니다.</span><em class="ready">후보 API 동작</em></button>
<button type="button" data-mode="compare" aria-pressed="false"><strong>Compare</strong><span>성분, 함량, 포장단위, 가격을 나란히 놓습니다.</span><em>Sprint 2 예정</em></button>
<button type="button" data-mode="scan" aria-pressed="false"><strong>Scan</strong><span>카메라로 매대를 비추면 제품 위치를 표시합니다.</span><em>Sprint 3 예정</em></button>
</div>
</section>
<section class="home-block">
<div class="home-head"><h2 id="decisions">기술적 의사결정</h2><a href="{% link docs/decisions.md %}">전체 {{ site.data.decisions.cases.size }}건 보기</a></div>
{%- for c in site.data.decisions.cases -%}{%- if c.home -%}
<article class="brief"><h3><a href="{% link docs/decisions.md %}#{{ c.id }}">{{ c.title }}</a></h3><dl><dt>문제</dt><dd>{{ c.home.problem }}</dd><dt>결정</dt><dd>{{ c.home.decision }}</dd><dt>결과</dt><dd>{{ c.home.result }}</dd></dl></article>
{%- endif -%}{%- endfor -%}
</section>
<section class="home-block">
<div class="home-head"><h2 id="stack">기술 스택</h2></div>
{% include stack.html %}
</section>
<section class="home-block">
<div class="home-head"><h2 id="recent">최근 개발 일지</h2><a href="{% link jekyll.md %}">전체 일지 보기</a></div>
<ol class="log-list" reversed>
{%- assign shown = 0 -%}
{%- for i in (1..rows.size) -%}
{%- assign at = rows.size | minus: i -%}
{%- assign cells = rows[at] | split: "|" -%}
{%- assign day = cells[1] | strip -%}
{%- assign head = day | slice: 0, 2 -%}
{%- if head == "20" and shown < 3 -%}
{%- assign shown = shown | plus: 1 -%}
{%- assign info = site.data.devlog | where: "date", day | first -%}
<li><a href="{% link jekyll.md %}#{{ day }}"><time datetime="{{ day }}">{{ day | slice: 5, 5 | replace: "-", "." }}</time><span class="log-text">{% if info %}<strong>{{ info.title }}</strong> {{ info.summary }}{% else %}{{ cells[2] | markdownify | strip_html | strip }}{% endif %}</span></a></li>
{%- endif -%}
{%- endfor -%}
</ol>
</section>
<section class="home-block">
<div class="home-head"><h2 id="plan">일정</h2><a href="{% link docs/deliverables/wbs.md %}">스프린트 칸반 보기</a></div>
<div class="plan" data-start="{{ site.project_period.start }}" data-end="{{ site.project_period.end }}">
<div class="plan-today" hidden><span></span></div>
<ol>
{%- for sprint in site.data.wbs.sprints -%}
<li class="plan-{{ sprint.status }}"><a href="{% link docs/deliverables/wbs.md %}#{{ sprint.id }}"><strong>{{ sprint.name }}</strong><span>{{ sprint.period }}</span><span>{{ sprint.phase }}</span></a></li>
{%- endfor -%}
</ol>
</div>
</section>
<section class="home-block">
<div class="home-head"><h2 id="team">만드는 사람</h2><a href="{% link docs/deliverables/team-board.md %}">누가 무엇을 했는지 보기</a></div>
<ul class="people"><li><strong>김충식</strong><span>PM, 기획</span><p>비교 규칙과 데이터 기준 결정, 검토와 머지, 웹 기반</p></li><li><strong>박민호</strong><span>풀스택 개발</span><p>백엔드 공통 기반, 성분 비교 규칙, API 3개</p></li><li><strong>진수택</strong><span>풀스택 개발</span><p>공공데이터 조사, 수집과 적재, 시드 검증</p></li></ul>
</section>
</div>
