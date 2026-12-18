# 위에 빈 줄 삽입 명령

## 요약

현재 커서 위치 위에 빈 줄을 삽입합니다.

## 설명

커서가 현재 있는 줄 위에 새 줄을 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **위에 빈 줄 삽입**
- [모든 명령](../tools/all_commands): **삽입** \> **위에 빈 줄 삽입**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+ENTER
- 기본 바로 가기 키 (Mac): ⇧↩

## 플러그인 명령 ID

```
EEID_LINE_OPEN_ABOVE (4195)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.LineOpen(true);
```

### \[VBScript\]

```vbscript
document.selection.LineOpen true
```
