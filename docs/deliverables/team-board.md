---
title: 팀 칸반
---

# 팀 칸반

누가 무엇을 맡았고 어디까지 왔는지 봅니다. 이름을 누르면 그 사람의 작업만 남습니다. 일정과 완료 기준은 [마일스톤 & WBS]({% link docs/deliverables/wbs.md %})에 있습니다.

{% assign log = site.data.worklog -%}
<div class="team" markdown="0">
{% include team-filter.html %}
<div class="sprint-board team-board">
{%- assign cols = "todo:할 일,doing:진행 중,done:완료" | split: "," -%}
{%- for col in cols -%}
{%- assign c = col | split: ":" -%}
{%- assign cards = log.items | where: "status", c[0] -%}
<section class="sprint-column sprint-column-{{ c[0] }}" data-col="{{ c[0] }}" aria-labelledby="team-{{ c[0] }}">
<h4 id="team-{{ c[0] }}">{{ c[1] }} <span class="count">{{ cards.size }}</span></h4>
{%- for t in cards -%}
<article class="sprint-card" data-who="{{ t.who }}">
<h5>{{ t.title }}</h5>
<p class="card-meta">{% include wbs/who.html who=t.who %}<span>{{ t.area }}</span>{% if t.pr %}<span>PR #{{ t.pr }}</span>{% endif %}{% if t.date %}<span>{{ t.date | slice: 5, 5 | replace: "-", "." }}</span>{% endif %}</p>
<details><summary>상세<span class="sr-only"> — {{ t.title }}</span></summary><p>{{ t.detail }}</p></details>
</article>
{%- endfor -%}
<p class="sprint-empty" hidden>해당 작업 없음</p>
</section>
{%- endfor -%}
</div>
</div>

날짜별로 무엇을 했는지는 [개발 일지]({% link jekyll.md %})에 있습니다.
