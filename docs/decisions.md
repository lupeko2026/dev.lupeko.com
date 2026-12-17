---
title: 기술적 의사결정
rail: true
---

# 기술적 의사결정

개발하면서 만난 문제를 어떻게 발견했고, 무엇을 놓고 결정했고, 지금 어떤 상태인지 적습니다. 아직 풀지 못한 것은 [관리 중인 리스크](#open)에 따로 모았습니다.

{% assign t = site.data.decisions -%}
<table class="case-index">
<thead><tr><th>문제</th><th>시기</th><th>상태</th></tr></thead>
<tbody>
{% for c in t.cases %}<tr><td><a href="#{{ c.id }}">{{ c.title }}</a></td><td>{{ c.period }}</td><td><span class="sprint-status sprint-status-{{ c.status }}">{{ c.label }}</span></td></tr>
{% endfor %}</tbody>
</table>

{% for c in t.cases %}
<h2 id="{{ c.id }}">{{ c.title }}</h2>
<p class="case-meta"><span class="sprint-status sprint-status-{{ c.status }}">{{ c.label }}</span><span>{{ c.period }}</span><span>{{ c.people }}</span></p>
<dl class="case">
<dt>리스크</dt><dd>{{ c.risk | markdownify }}</dd>
<dt>문제</dt><dd>{{ c.problem | markdownify }}</dd>
{% if c.cause %}<dt>원인</dt><dd>{{ c.cause | markdownify }}</dd>
{% endif %}<dt>결정</dt><dd>{% if c.options %}<ul class="case-options">
{% for o in c.options %}<li{% if o.chosen %} class="chosen"{% endif %}><strong>{{ o.what }}{% if o.chosen %} <em>선택</em>{% endif %}</strong><span>{{ o.why | markdownify | remove: "<p>" | remove: "</p>" | strip }}</span></li>
{% endfor %}</ul>{% else %}{{ c.decision | markdownify }}{% endif %}</dd>
<dt>결과</dt><dd>{{ c.result | markdownify }}</dd>
{% if c.left %}<dt>남은 일</dt><dd>{{ c.left | markdownify }}</dd>
{% endif %}</dl>
<p class="case-source">근거: 개발 일지 {% for d in c.days %}<a href="{% link jekyll.md %}#{{ d }}">{{ d | slice: 5, 5 | replace: "-", "." }}</a>{% unless forloop.last %}, {% endunless %}{% endfor %}{% if c.prs %} · PR {{ c.prs }}{% endif %}</p>
{% endfor %}

<h2 id="small">그 밖의 개선</h2>

| 문제 | 해결 | 일지 |
|---|---|---|
{% for s in t.small %}| {{ s.what }} | {{ s.how }} | [{{ s.day | slice: 5, 5 | replace: "-", "." }}]({% link jekyll.md %}#{{ s.day }}) |
{% endfor %}

<h2 id="open">관리 중인 리스크</h2>

| 리스크 | 지금 막아 둔 방법 | 다음에 할 일 |
|---|---|---|
{% for o in t.open %}| {{ o.risk }} | {{ o.now }} | {{ o.next }} |
{% endfor %}
