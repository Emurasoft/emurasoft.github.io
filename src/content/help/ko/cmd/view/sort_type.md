# 유형별 정렬 명령

## 요약

탭을 유형별로 정렬합니다.

## 설명

탭을 유형별로 정렬합니다. [**자동 정렬** 명령](auto_sort)이 선택되어 있으면 파일을 열거나 다른 이름으로 저장할 때마다 이 명령이 호출되어 자동으로 정렬됩니다.
[**자동 정렬** 명령](auto_sort)이
선택되어 있지 않으면 이 명령은 한 번만 호출됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **탭 정렬 방식** \> **유형**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SORT_TYPE (4399)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4399);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4399
```
