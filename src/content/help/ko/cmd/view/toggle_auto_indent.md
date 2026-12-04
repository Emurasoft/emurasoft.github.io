# 자동 들여쓰기 명령

## 요약

자동 들여쓰기를 활성화 또는 비활성화 합니다.

## 설명

자동 들여쓰기를 활성화 또는 비활성화 합니다.
자동 들여쓰기가 활성화 되있을 때, 엠에디터는 이전의 들여쓰기 한 줄과 일치하도록 즉시 새 줄을 자동으로 들여쓰기 합니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **탭/들여쓰기** \> **자동 들여쓰기**
- [모든 명령](../tools/all_commands): **보기** \> **탭/들여쓰기** \> **자동 들여쓰기**
- 도구 모음:
![자동 들여쓰기](../../images/auto_indent24x16.webp)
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
