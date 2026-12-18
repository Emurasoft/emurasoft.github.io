# 왼쪽 문자까지 선택 명령

## 요약

선택 영역을 한 문자씩 왼쪽으로 확장합니다.

## 설명

선택 영역을 왼쪽으로 한 문자 확장합니다. 커서가 줄의 시작에 있으면 이 명령은 커서를 이전 줄의 끝으로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **왼쪽 문자까지 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+LEFT ARROW
- 기본 바로 가기 키 (Mac): ⇧←

## 플러그인 명령 ID

```
EEID_SHIFT_LEFT (4173)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.CharLeft(true,1);
```

### \[VBScript\]

```vbscript
document.selection.CharLeft true,1
```
