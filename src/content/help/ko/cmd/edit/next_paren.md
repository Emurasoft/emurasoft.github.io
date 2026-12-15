# 일치 괄호/대괄호 찾기 명령

## 요약

커서를 해당 괄호/대괄호로 이동합니다.

## 설명

커서가 괄호에 있을 때 이 명령은 커서를 대응하는 괄호로 이동합니다. 커서가 괄호로 둘러싸인 영역의 바깥쪽에 있으면 대응하는 괄호의 바깥쪽에 놓이고, 괄호로 둘러싸인 영역의 안쪽에 있으면 대응하는 괄호의 안쪽에 놓입니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **일치 괄호/대괄호 찾기**
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **일치 괄호/대괄호 찾기**
- 도구 모음: ![일치 괄호/대괄호 찾기](../../images/nextparen.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+\]
- 기본 바로 가기 키 (Mac): ⌃]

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
