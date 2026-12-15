# 왼쪽 문자로 명령

## 요약

커서를 한 문자씩 왼쪽으로 이동합니다.

## 설명

커서를 왼쪽으로 한 문자 이동합니다. 커서가 줄의 시작에 있으면 이 명령은 커서를 이전 줄의 끝으로 이동합니다. LEFT ARROW 키를 한 번 누르는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **왼쪽 문자로**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: LEFT ARROW
- 기본 바로 가기 키 (Mac): ←, ⌃B

## 플러그인 명령 ID

```
EEID_LEFT (4157)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.CharLeft(false,1);
```

### \[VBScript\]

```vbscript
document.selection.CharLeft false,1
```
