# CSV (복수 항목) 명령

## 요약

문서를 지정한 구분된 값 모드로 표시합니다 (복수 항목).

## 설명

문서를 지정한 구분된 값 모드로 표시합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **(CSV)**
- [모든 명령](../tools/all_commands): **CSV** \> **(CSV)**
- 도구 모음: ![CSV 버튼](../../images/csv_mode.webp) (CSV)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_SV_MODE through EEID_SV_MODE + 63 (from 22528 through 22528 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22528 + i); //i is an integer from 0 through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22528 + i 'i is an integer from 0 through 63
```
