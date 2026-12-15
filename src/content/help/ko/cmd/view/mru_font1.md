# 글꼴 목록 명령

## 요약

최근에 사용한 글꼴을 선택합니다(여러 항목).

## 설명

이 명령은 최근에 사용한 글꼴 목록을 표시하는 여러 메뉴 항목으로 구성됩니다. 이 명령은 지정한 글꼴을 선택합니다.
최근 글꼴로 표시할 글꼴 수는 **도구** 메뉴(**도구** \> **사용자 지정** \> **기록**)에 있는
[**사용자 지정** 대화 상자](../../dlg/customize/index)의
[**기록** 페이지](../../dlg/customize/history/index)에서
**최근 글꼴 수** 텍스트 상자로 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> (**최근 글꼴**)
- [모든 명령](../tools/all_commands): **보기** \> **글꼴** \> **최근 글꼴** \> (**최근 글꼴**)
- 도구 모음: ![글꼴 목록](../../images/fontpopup.webp) (화살표 부분) > (**최근 글꼴**)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_MRU_FONT1 through EEID_MRU_FONT1 + 63 (from 4736 through 4736 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4736 + i); // i is an integer from 0 through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4736 + i   ' i is an integer from 0
through 63
```
