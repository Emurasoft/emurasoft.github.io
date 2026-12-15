# 도구 모음 토글 명령

## 요약

지정한 도구 모음을 표시하거나 숨깁니다(여러 항목).

## 설명

지정한 도구 모음을 표시하거나 숨깁니다(여러 항목).

## 실행하는 방법

- 기본 메뉴: **보기** \> **도구 모음**
- [모든 명령](../tools/all_commands): **보기** \> **도구 모음**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_TOOLBAR1 through EEID_TOOLBAR1 + 255 (from 22976 through 22976 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22976 + i);  // i is an integer from 0 through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22976 + i  ' i is an integer from 0 through 255
```
