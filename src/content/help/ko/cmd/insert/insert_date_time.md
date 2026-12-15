# 날짜 및 시간 명령

## 요약

날짜 및 시간을 삽입합니다.

## 설명

커서 위치에 현재 날짜와 시간을 삽입합니다. 이 명령은 날짜, 공백, 시간 순으로 삽입합니다. 시간과 날짜에 사용하는 형식은 Windows의 **제어판**에서 **국가 및 언어 옵션**을 선택한 다음 **날짜 및 시간**을 선택하여 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **날짜 및 시간**
- [모든 명령](../tools/all_commands): **삽입** \> **날짜 및 시간**
- 도구 모음: ![날짜 및 시간](../../images/insert_date.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+F5
- 기본 바로 가기 키 (Mac): ⇧F5

## 플러그인 명령 ID

```
EEID_INSERT_DATE_TIME (4138)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateDateTime);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateDateTime
```
