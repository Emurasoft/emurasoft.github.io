# 문서 목록 명령

## 요약

지정한 문서로 전환합니다(여러 항목).

## 설명

지정한 EmEditor 문서로 전환합니다. 지정한 문서가 최소화되어 있으면 원래
크기로 복원됩니다. 이 명령은 여러 메뉴 항목으로 구성됩니다.

## 실행하는 방법

- 기본 메뉴: **창** \> (**문서 이름**)
- [모든 명령](../tools/all_commands): **창** \> (**문서 이름**)
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_WINDOW_MENU through EEID_WINDOW_MENU + 255 (from 5376 through 5376 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(5376 + i);  // i is an integer from 0
through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 5376 + i   ' i is an integer from 0
through 255
```
