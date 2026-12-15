# 줄 위로 명령

## 요약

커서를 한 줄 위로 이동합니다.

## 설명

커서를 한 줄 위로 이동합니다. UP ARROW 키를 한 번 누르는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **세로로 커서 이동** \> **줄 위로**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: UP ARROW
- 기본 바로 가기 키 (Mac): ↑, ⌃P

## 플러그인 명령 ID

```
EEID_UP (4160)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.LineUp(false,1);
```

### \[VBScript\]

```vbscript
document.selection.LineUp false,1
```
