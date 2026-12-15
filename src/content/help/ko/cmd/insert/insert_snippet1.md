# 코드 조각 삽입 명령

## 요약

지정한 코드 조각을 현재 커서 위치에 삽입합니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성되며, 커서 위치에 삽입할 코드 조각을 선택할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **(코드 조각 삽입)**
- [모든 명령](../tools/all_commands): **삽입** \> **코드 조각** \> **(코드 조각 삽입)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_INSERT_SNIPPET1 through EEID_INSERT_SNIPPET1 + 1023 (from 30208 through 30208 + 1023)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(30208 + i); // i is an integer from 0 through 1023
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 30208 + i   ' i is an integer from 0 through 1023
```
