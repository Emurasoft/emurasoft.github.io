# 열 머리글 명령

## 요약

열 머리글을 표시하거나 감춥니다.

## 설명

모든 CSV 문서에서 열 머리글을 표시하거나 숨깁니다. 이 명령은 **사용자 지정** 대화 상자의 [**CSV 옵션** 페이지](../../dlg/customize/csv_options/index)에서 **열 머리글을 표시합니다** 체크 박스를 선택하거나 해제합니다. 이 체크 박스가 선택되어 있으면 CSV 형식 중 하나를 선택할 때 EmEditor가 열 머리글을 표시합니다. 이 명령은 CSV, TSV 또는 DSV 모드에서만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **열 머리글**
- [모든 명령](../tools/all_commands): **CSV** \> **열 머리글**
- 도구 모음: ![제목 팝업](../../images/heading.webp) \+ **열 머리글**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_HEADER_TOGGLE (3985)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3985);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3985
```
