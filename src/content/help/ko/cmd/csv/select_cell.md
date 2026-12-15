# 셀 선택 명령

## 요약

CSV, TSV, 또는 DSV 모드 내 현재 커서 위치의 셀을 선택합니다.

## 설명

CSV, TSV 또는 DSV 모드에서 현재 커서 위치의 셀을 선택합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **CSV** \> **셀 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SELECT_CELL (4489)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4489);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4489
```
