# 자동 들여쓰기 명령

## 요약

자동 들여쓰기를 활성화하거나 또는 비활성화 합니다.

## 설명

자동 들여쓰기를 사용하거나 사용하지 않도록 설정합니다. 자동 들여쓰기를 사용하면 EmEditor는 개행 문자를 입력할 때 바로 앞 줄의 들여쓰기에 맞춰 자동으로 들여씁니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **탭/들여쓰기** \> **자동 들여쓰기**
- [모든 명령](../tools/all_commands): **보기** \> **탭/들여쓰기** \> **자동 들여쓰기**
- 도구 모음: ![자동 들여쓰기](../../images/auto_indent24x16.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_TOGGLE_AUTO_INDENT (4540)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4540);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4540
```
