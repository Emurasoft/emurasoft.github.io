# 빈 줄 제거 명령

## 요약

선택 영역 또는 전체 문서에서 빈 줄을 제거합니다.

## 설명

선택 영역 또는 전체 문서에서 빈 줄을 제거합니다. 공백이나 탭만 있는 줄은 제거되지 않습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **고급** \> **빈 줄 제거**
- [모든 명령](../tools/all_commands): **변환** \> **빈 줄 제거**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_REMOVE_EMPTY_LINES (4029)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4029);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4029
```
