# 중복된 줄 삭제 명령

## 요약

선택 영역 혹은 전체 문서에서 중복된 줄을 지웁니다.

## 설명

선택 영역 또는 문서 전체에서 중복된 줄을 삭제합니다. 중복된 줄 중 첫 번째 줄은 유지됩니다. 이 명령은 읽기 전용 문서에서나 필터 등으로 줄이 숨겨져 있는 동안에는 사용할 수 없습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **정렬** \> **중복된 줄 삭제**
- [모든 명령](../tools/all_commands): **정렬** \> **중복된 줄 삭제**
- 도구 모음: ![중복된 줄 삭제](../../images/deleteduplicatelines.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_DELETE_DUPLICATE (4564)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4564);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4564
```
