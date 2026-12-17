---
title: 마일스톤 & WBS
---

# 마일스톤 & WBS
{: .no_toc }

개발 기간은 **{{ site.project_period.start }} ~ {{ site.project_period.end }}** 이고, 2주 단위 스프린트 3개로 나눕니다.
칸반과 아래 표는 모두 `_data/wbs.yml` 한 파일에서 만들어집니다.

<details open markdown="block">
<summary>이 페이지의 목차</summary>
{: .text-delta }
- TOC
{:toc}
</details>

## 단계별 개발 일정

{% include wbs/roadmap.html %}

## 상태를 읽는 방법

{% include wbs/legend.html %}

## 스프린트 목표와 칸반

Sprint 2의 데이터 적재와 검색, 같은 성분 API는 예정보다 먼저 시작했습니다. 작업별 기록은 [팀 칸반]({% link docs/deliverables/team-board.md %})에 있습니다.

{% include wbs/kanban.html %}

## WBS — 작업 분해 구조

{% include wbs/table.html %}
