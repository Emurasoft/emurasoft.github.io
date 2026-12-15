# 클립보드 링 순환 명령

## 요약

커서 위치에 클립보드 기록으로부터 내용을 삽입합니다.

## 설명

클립보드 기록(최근에 복사한 항목)의 내용 중 하나를 커서 위치에 삽입합니다. 이 명령을 반복하여 선택하면 클립보드 기록의 항목이 차례로 바뀝니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **붙여넣기** \> **클립보드 링 순환**
- 도구 모음: ![클립보드 링 순환](../../images/cycle_clipboard_ring.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_PASTE_HISTORY (4454)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4454);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4454
```
