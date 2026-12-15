# 행 머릿글 3 명령

## 요약

처음 세 열을 행 머리글로 고정합니다.

## 설명

처음 세 열을 행 머리글로 고정하여 가로로 스크롤되지 않게 합니다. 이 명령은 CSV, TSV 또는 DSV 모드에서만 사용할 수 있습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **머릿글 (틀 고정)** \> **행 머릿글 3**
- [모든 명령](../tools/all_commands): **CSV** \> **머릿글 (틀 고정)** \> **행 머릿글 3**
- 도구 모음: ![제목 팝업](../../images/heading.webp) \+ **행 머릿글 3**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ROW_HEADING_3 (4094)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4094);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4094
```
