# 찾기 명령

## 요약

문자열을 찾습니다.

## 설명

지정된 문자열을 찾습니다. 이 명령은 [찾기 대화 상자](../../dlg/find/index) 를 표시합니다.
문자열과 다른 옵션을 지정하면 지정된 문자열을 찾기 시작합니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **찾기**
- [모든 명령](../tools/all_commands): **검색** \> **찾기**
- 도구 모음: ![찾기 버튼](../../images/editfind.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+F

## 플러그인 명령 ID

```
EEID_EDIT_FIND (4200)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4200);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4200
```
