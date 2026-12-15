# HTML/XML 문자 참조를 유니코드로 명령

## 요약

HTML/XML 문자 참조에서 선택된 텍스트를 디코딩합니다.

## 설명

선택한 텍스트를 HTML/XML 문자 참조에서 해당하는 유니코드로 디코딩합니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **인코드/디코드** \> **HTML/XML 문자 참조를 유니코드에**
- [모든 명령](../tools/all_commands): **변환** \> **인코드/디코드** \> **HTML/XML 문자 참조를 유니코드에**
- 도구 모음: ![HTML/XML 문자 참조를 유니코드로](../../images/html2uni24x16.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_DECODE_HTML_CHAR_REF (4526)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4526);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4526
```
