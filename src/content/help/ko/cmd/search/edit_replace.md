# 바꾸기 명령

## 요약

문자열을 바꿉니다.

## 설명

지정한 문자열을 다른 지정한 문자열로 바꿉니다. 이 명령은 [**바꾸기** 대화 상자](../../dlg/replace/index)를 표시합니다. 찾을 문자열, 바꿀 문자열 및 기타 옵션을 지정하면 지정한 문자열 바꾸기를 시작합니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **바꾸기**
- [모든 명령](../tools/all_commands): **검색** \> **찾기/바꾸기** \> **바꾸기**
- 도구 모음: ![바꾸기](../../images/edit_replace.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+H
- 기본 바로 가기 키 (Mac): ⌥⌘F

## 플러그인 명령 ID

```
EEID_EDIT_REPLACE (4201)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4201);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4201
```
