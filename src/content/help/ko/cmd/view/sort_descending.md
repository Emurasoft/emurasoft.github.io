# 내림차순 명령
## 요약

내림차순으로 정렬합니다.

## 설명

탭을 내림차순으로 정렬합니다. [**자동 정렬** 명령](auto_sort)이 선택되어 있으면 지정한 순서로 탭이 다시 정렬됩니다. [**자동 정렬** 명령](auto_sort)이 선택되어 있지 않으면 다음에 정렬 순서를 지정할 때까지
탭이 다시 정렬되지 않습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **보기** \> **탭 정렬 방식** \> **내림차순**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SORT_DESCENDING (4403)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4403);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4403
```
