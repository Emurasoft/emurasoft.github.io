# 내용 지우기 (셀 선택 모드에서만) 명령

## 요약

CSV 문서에서 선택 영역의 내용을 지웁니다.

## 설명

CSV 문서에서 선택 영역의 내용을 지웁니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **내용 지우기**
- [모든 명령](../tools/all_commands): **CSV** \> **셀 선택 모드에서만** \> **내용 지우기**
- 도구 모음: ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ **내용 지우기**
- 상태 표시줄: 없음
- 기본 바로 가기 키: **DELETE** (Cell Selection mode only)
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_CLEAR_CONTENTS (4033)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4033);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4033
```
