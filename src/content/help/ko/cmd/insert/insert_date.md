# 시간 및 날짜 명령

## 요약

시간 및 날짜를 삽입합니다.

## 설명

커서 위치에 현재 시간과 날짜를 삽입합니다. 이 명령은 시간, 공백, 날짜 순으로 삽입합니다. 시간과 날짜에 사용하는 형식은 [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**형식** 페이지](../../dlg/customize/format/index)에서 설정할 수 있습니다. 그 페이지에서 **시스템 형식 사용** 체크 박스가 선택되어 있으면 Windows에서 지정한 형식이 사용됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **시간 및 날짜**
- [모든 명령](../tools/all_commands): **삽입** \> **시간 및 날짜**
- 도구 모음: ![시간 및 날짜](../../images/insert_date.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_INSERT_DATE (4137)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateTimeDate);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateTimeDate
```
