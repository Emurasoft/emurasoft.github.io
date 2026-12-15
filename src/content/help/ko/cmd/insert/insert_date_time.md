# 날짜 및 시간 명령

## 요약

날짜 및 시간을 삽입합니다.

## 설명

커서 위치에 현재 날짜와 시간을 삽입합니다. 이 명령은 날짜, 공백, 시간 순으로 삽입합니다. 시간과 날짜에 사용하는 형식은 [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**형식** 페이지](../../dlg/customize/format/index)에서 설정할 수 있습니다. 그 페이지에서 **시스템 형식 사용** 체크 박스가 선택되어 있으면 Windows에서 지정한 형식이 사용됩니다.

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
