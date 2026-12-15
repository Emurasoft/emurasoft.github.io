# CSV로 변환 (복수 항목) 명령

## 요약

현재 구분된 값 문서 또는 고정 너비 열 문서를 지정한 구분된 값 문서로 변환합니다 (복수 항목).

## 설명

현재 구분된 값 문서 또는 고정 너비 열 문서를 지정한 구분된 값 문서로 변환합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: (없음)
- [모든 명령](../tools/all_commands): **CSV** \> **~로 변환하기** \> **(CSV)**
- 도구 모음: (없음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_CONVERT_TO_SV through EEID_CONVERT_TO_SV + 63 (from 22656 through 22656 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22656 + i); //i is an integer from 0 through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22656 + i 'i is an integer from 0 through 63
```
