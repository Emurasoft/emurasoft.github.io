# 일치 괄호/대괄호 선택 명령

## 요약

선택 영역을 해당 괄호/대괄호까지 확장합니다.

## 설명

커서가 여는 괄호 또는 닫는 괄호에 있을 때 이 명령은 선택 영역을 대응하는 닫는 괄호 또는 여는 괄호까지 확장합니다.

커서가 괄호 또는 대괄호에 있지 않으면 이 명령은 커서를 둘러싸는 괄호 또는 대괄호까지 선택 영역을 확장합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **일치 괄호/대괄호 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+\]
- 기본 바로 가기 키 (Mac): ⌃⇧]

## 플러그인 명령 ID

```
EEID_SHIFT_NEXT_PAREN (4277)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.GoToBrace(true);
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace true
```
