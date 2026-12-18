# 오른쪽 문자까지 선택 명령

## 요약

선택 영역을 한 문자씩 오른쪽으로 확장합니다.

## 설명

선택 영역을 오른쪽으로 한 문자 확장합니다. 커서가 줄의 끝에 있으면 이 명령은 선택 영역을 다음 줄의 시작까지 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **오른쪽 문자까지 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+RIGHT ARROW
- 기본 바로 가기 키 (Mac): ⇧→

## 플러그인 명령 ID

```
EEID_SHIFT_RIGHT (4172)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.CharRight(true,1);
```

### \[VBScript\]

```vbscript
document.selection.CharRight true,1
```
