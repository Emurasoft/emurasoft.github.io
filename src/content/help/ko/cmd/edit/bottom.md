# 아래쪽 명령

## 요약

커서를 문서의 맨 아래로 이동합니다.

## 설명

커서를 문서의 끝으로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **세로로 커서 이동** \> **아래쪽**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+END
- 기본 바로 가기 키 (Mac): ⌘↓, ⌘End

## 플러그인 명령 ID

```
EEID_BOTTOM (4169)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.EndOfDocument(false);
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument false
```
