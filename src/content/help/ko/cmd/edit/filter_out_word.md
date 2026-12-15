# 필터 제외 명령
## 요약

선택한 텍스트 또는 커서 위치의 단어를 제외하여 문서를 필터링합니다.

## 설명

선택한 텍스트 또는 커서 위치의 단어를 포함하지 않도록 문서를 필터링합니다.

이 명령을 선택할 때 Shift 키를 누르고 있으면 현재 필터 조건이 유지되고 새 조건이 추가됩니다. Shift 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(조건 추가)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **고급** \> **필터 제외**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILTER_OUT_WORD (3974)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3974);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3974
```
