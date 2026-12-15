# 셀 선택 모드 명령

## 요약

CSV 문서에서 셀 선택 모드를 켜거나 끕니다.

## 설명

CSV 문서에서 셀 선택 모드를 켜거나 끕니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **셀 선택 모드**
- [모든 명령](../tools/all_commands): **CSV** \> **셀 선택 모드**
- 도구 모음: ![셀 선택 모드](../../images/cell_selection_mode.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CSV_CELL_MODE (3959)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3959);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3959
```
