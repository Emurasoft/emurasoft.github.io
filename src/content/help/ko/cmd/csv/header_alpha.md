# 열 머리글에 알파벳 문자 사용 명령

## 요약

열 머리글에 알파벳 문자를 사용합니다.

## 설명

열 머리글에 알파벳 문자를 사용합니다. 이 명령은 **사용자 지정** 대화 상자의 [**CSV 옵션** 페이지](../../dlg/customize/csv_options/index)에서 **열 머리글에 알파벳 문자 사용** 체크 박스를 선택한 상태와 같습니다. 이 명령은 열 머리글이 표시되어 있을 때만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **열 머리글 유형** \> **A, B, C, ...**
- [모든 명령](../tools/all_commands): **CSV** \> **열 머리글 유형** \> **A, B, C, ...**
- 도구 모음: ![제목 팝업](../../images/heading.webp) \+ **열 머리글 유형** \> **A, B, C, ...**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_HEADER_ALPHA (3987)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3987);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3987
```
