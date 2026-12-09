---
title: 홈
nav_order: 1
permalink: /
---

<div class="home-hero">
<p class="home-eyebrow">LUPEKO · 개발 문서</p>
<h1 class="home-title">찾고, 맞추고, 비교하고, 매대에서 바로.</h1>
<p class="home-lead">창고형 약국의 일반의약품(OTC 상비약)과 건강기능식품을 찾고, 같은 성분 대안을 보여주고, 비교하고, 매대 위치를 표시하는 서비스의 개발 기록입니다.</p>
<p>
<a class="btn btn-primary" href="{% link docs/overview.md %}">프로젝트 개요</a>
<a class="btn" href="{% link docs/deliverables/wbs.md %}">마일스톤 &amp; WBS</a>
</p>
</div>

## 01 / 무엇을 만드나

<div class="home-cards">
<div class="home-card"><span class="home-card-label">FIND</span><strong class="home-card-title">상품 탐색</strong><span class="home-card-desc">제품명·사진으로 찾을 제품을 정합니다.</span></div>
<div class="home-card"><span class="home-card-label">MATCH</span><strong class="home-card-title">같은 성분 대안</strong><span class="home-card-desc">원하는 브랜드가 없을 때 성분·함량이 같은 후보를 보여줍니다.</span></div>
<div class="home-card"><span class="home-card-label">COMPARE</span><strong class="home-card-title">상품 비교</strong><span class="home-card-desc">성분·함량·포장단위·가격을 나란히 놓습니다.</span></div>
<div class="home-card"><span class="home-card-label">SCAN</span><strong class="home-card-title">매대 위치 표시</strong><span class="home-card-desc">카메라로 매대를 비추면 제품 위치를 표시합니다.</span></div>
</div>

## 02 / 설계와 기록

<div class="home-cards home-cards-3">
<a class="home-card" href="{% link docs/deliverables/high-level-design.md %}"><span class="home-card-label">DESIGN</span><strong class="home-card-title">상위 설계서</strong><span class="home-card-desc">아키텍처·데이터 흐름·기술 스택</span></a>
<a class="home-card" href="{% link docs/deliverables/wbs.md %}"><span class="home-card-label">PLAN</span><strong class="home-card-title">마일스톤 &amp; WBS</strong><span class="home-card-desc">스프린트별 목표와 칸반</span></a>
<a class="home-card" href="{{ '/docs/devlog.html' | relative_url }}"><span class="home-card-label">JOURNAL</span><strong class="home-card-title">개발 일지</strong><span class="home-card-desc">날짜별 개발 기록</span></a>
</div>

## 03 / 팀과 일정

<div class="home-cards home-cards-2">
<a class="home-card" href="{% link docs/team.md %}"><span class="home-card-label">TEAM</span><strong class="home-card-title">세 사람이 함께 만드는 lupeko</strong><span class="home-card-desc">김충식 · 박민호 · 진수택</span></a>
<a class="home-card" href="{% link docs/deliverables/wbs.md %}"><span class="home-card-label">SCHEDULE</span><strong class="home-card-title">{{ site.project_period.start }} ~ {{ site.project_period.end }}</strong><span class="home-card-desc">3개 스프린트 · 2주 단위</span></a>
</div>
