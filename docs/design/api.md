---
title: API
rail: true
---

# API

웹이 쓰는 API는 세 개입니다. 검색으로 제품을 고르고, 상세로 함량을 확인하고, 같은 성분 제품을 비교합니다. 아래 응답은 식약처 데이터를 적재한 로컬 DB에서 12월 18일에 받은 실제 값이고, 길이만 줄였습니다.

| 기능 | 요청 |
|---|---|
| [제품 검색](#search) | `GET /api/v1/drug-products?q=` |
| [제품 상세](#detail) | `GET /api/v1/drug-products/{id}` |
| [같은 성분 제품](#matches) | `GET /api/v1/drug-matches/{id}` |

<h2 id="search">제품 검색</h2>

제품명이나 성분명의 일부로 찾습니다. 띄어 쓰면 모든 단어가 든 제품만 나옵니다. 한 번에 20개, 최대 100개까지 받고 전체 건수를 함께 줍니다.

```http
GET /api/v1/drug-products?q=타이레놀정500
```
```json
{
  "items": [
    {
      "id": 2937,
      "name": "타이레놀정500밀리그람(아세트아미노펜)",
      "product_type": "일반의약품",
      "manufacturer": "켄뷰코리아판매유한회사"
    }
  ],
  "total": 1
}
```

효능이나 증상으로는 찾을 수 없습니다. 빠뜨린 기능이 아니라 [정해 둔 선]({% link docs/design/architecture.md %}#지키는-선)입니다.

<h2 id="detail">제품 상세</h2>

처방 묶음마다 함량 기준 원문과 성분을 줍니다. 모르는 값은 지어내지 않고 `null`로 보냅니다.

```http
GET /api/v1/drug-products/2937
```
```json
{
  "id": 2937,
  "name": "타이레놀정500밀리그람(아세트아미노펜)",
  "dosage_form": "정제",
  "release_type": "속방",
  "formulas": [
    {
      "label": null,
      "basis": "1정615.04밀리그램",
      "ingredients": [
        { "name": "아세트아미노펜", "amount": "500", "unit": "mg" }
      ]
    }
  ]
}
```

분량은 숫자가 아니라 문자열입니다. 함량은 소수점까지 그대로 비교해야 해서, 화면으로 가는 동안 반올림 오차가 생기지 않게 했습니다.

<h2 id="matches">같은 성분 제품</h2>

성분이 모두 같은 다른 제품을 후보부터 줍니다. 후보가 아닌 제품도 무엇이 다른지 항목별로 알려 줍니다.

```http
GET /api/v1/drug-matches/2937
```
```json
{
  "items": [
    {
      "id": 2084,
      "name": "타세놀정500밀리그램(아세트아미노펜)",
      "is_candidate": true,
      "comparison": {
        "ingredient": "같음",
        "amount": "같음",
        "dosage_form": "같음",
        "release_type": "같음"
      }
    },
    {
      "id": 529,
      "name": "트라몰8시간서방정650밀리그람(아세트아미노펜)",
      "is_candidate": false,
      "comparison": {
        "ingredient": "같음",
        "amount": "다름",
        "dosage_form": "같음",
        "release_type": "다름"
      }
    }
  ]
}
```

복합제는 단일 성분 제품의 목록에 나오지 않습니다. 성분 전체가 같은 제품만 주기 때문입니다.

## 오류

모든 오류는 같은 모양입니다. 화면은 `code`로 어떤 오류인지 구분합니다.

```json
{ "error": { "code": "PRODUCT_NOT_FOUND", "message": "제품을 찾을 수 없습니다." } }
```

| 상태 | 코드 | 뜻 |
|---|---|---|
| 404 | `PRODUCT_NOT_FOUND` | 없는 제품 |
| 422 | `INVALID_REQUEST` | 요청 값이 잘못됨 |
| 404 | `NOT_FOUND` | 없는 경로 |
| 405 | `METHOD_NOT_ALLOWED` | 허용하지 않는 메서드 |

## 웹과 맞추는 방법

백엔드가 만드는 OpenAPI 명세에서 웹의 타입을 생성합니다. 응답 모양을 두 곳에 따로 적지 않으니, API가 바뀌었을 때 타입을 다시 만들면 맞지 않는 곳이 드러납니다. 같은 이유로 가짜 응답을 주는 서버도 두지 않았습니다.
