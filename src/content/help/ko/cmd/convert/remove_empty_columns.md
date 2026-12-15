# 빈 열 제거 명령

## 요약

CSV 문서에서 빈 열을 제거합니다.

## 설명

CSV 문서에서 빈 열을 제거합니다. 빈 열이란 열의 모든 셀이 비어 있거나, 지정한 CSV 형식에 정의된 따옴표 두 개(보통 "")만 있는 열을 말합니다. 이 명령은 선택 영역이 있어도 모든 열을 검사합니다. 이 명령은 읽기 전용 문서에서나 좁히기가 적용되어 있는 동안에는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **변환** \> **빈 열 제거**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_REMOVE_EMPTY_COLUMNS (4062)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4062);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4062
```
