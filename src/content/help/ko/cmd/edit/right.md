# 오른쪽 문자로 명령

## 요약

커서를 한 문자씩 오른쪽으로 이동합니다.

## 설명

커서를 오른쪽으로 한 문자 이동합니다. 커서가 줄의 끝에 있으면 이 명령은 커서를 다음 줄의 시작으로 이동합니다. RIGHT ARROW 키를 한 번 누르는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **오른쪽 문자로**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: RIGHT ARROW
- 기본 바로 가기 키 (Mac): →, ⌃F

## 플러그인 명령 ID

```
EEID_RIGHT (4156)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.CharRight(false,1);
```

### \[VBScript\]

```vbscript
document.selection.CharRight false,1
```
