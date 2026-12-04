# 일치 괄호/대괄호 찾기 명령

## 요약

일치하는 괄호/대괄호로 커서를 이동합니다.

## 설명

커서가 괄호나 대괄호에 배치된 경우, 이 명령은 일치하는 괄호/대괄호로 커서를 이동합니다.
커서가 괄호나 대괄호로 둘러싸인 영역의 외부에 위치한 경우에는, 일치하는 괄호/대괄호의 외부에 배치됩니다.
커서가 괄호나 대괄호로 둘러싸인 영역의 내부에 위치한 경우에는, 일치하는 괄호/대괄호의 내부에 배치됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **일치 괄호/대괄호 찾기**
- 도구 모음: ![일치 괄호/대괄호 찾기](../../images/nextparen.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+\]

## 플러그인 명령 ID

```
EEID_NEXT_PAREN (4276)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.GoToBrace(false);
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace false
```
