# 문자 검사 페이지

**문자 검사** 페이지에서는 문자 검사 관련 속성을 설정할 수 있습니다.

## 저장하기 전에 확인 체크 박스

이 항목을 선택하면 EmEditor는 문서를 저장하기 직전에 문서에 지정한 경고 문자가 있는지 확인합니다.

## 보이지 않는 문자 경고 체크 박스

보이지 않는 문자를 경고하려면 이 체크 박스를 클릭합니다. 보이지 않는 문자는 다음 중 하나입니다.

`
SOFT HYPHEN (0x00ad), ARABIC LETTER MARK (0x061c), MONGOLIAN VOWEL SEPARATOR (0x180e), ZERO WIDTH SPACE (0x200b), ZERO WIDTH NON-JOINER (0x200c), ZERO WIDTH JOINER (0x200d), LEFT-TO-RIGHT MARK (0x200e), RIGHT-TO-LEFT MARK (0x200f), LEFT-TO-RIGHT EMBEDDING (0x202a), RIGHT-TO-LEFT EMBEDDING (0x202b), POP DIRECTIONAL FORMATTING (0x202c), LEFT-TO-RIGHT OVERRIDE (0x202d), RIGHT-TO-LEFT OVERRIDE (0x202e), WORD JOINER (0x2060), FUNCTION APPLICATION (0x2061), INVISIBLE TIMES (0x2062), INVISIBLE SEPARATOR (0x2063), INVISIBLE PLUS (0x2064), LEFT-TO-RIGHT ISOLATE (0x2066), RIGHT-TO-LEFT ISOLATE (0x2067), FIRST STRONG ISOLATE (0x2068), POP DIRECTIONAL ISOLATE (0x2069), INHIBIT SYMMETRIC SWAPPING (0x206a), ACTIVATE SYMMETRIC SWAPPING (0x206b), INHIBIT ARABIC FORM SHAPING (0x206c), ACTIVATE ARABIC FORM SHAPING (0x206d), NATIONAL DIGIT SHAPES (0x206e), NOMINAL DIGIT SHAPES (0x206f), ZERO WIDTH NO-BREAK SPACE (0xfeff), INTERLINEAR ANNOTATION ANCHOR (0xfff9), INTERLINEAR ANNOTATION SEPARATOR (0xfffa), INTERLINEAR ANNOTATION TERMINATOR (0xfffb), OBJECT REPLACEMENT CHARACTER (0xfffc)
`

## 제어 문자 경고 체크 박스

제어 문자를 경고하려면 이 체크 박스를 클릭합니다. 제어 문자는 코드 포인트가 (1) `0x1f` 이하이면서 캐리지 리턴, 라인 피드, 탭이 아니거나, (2) `[0x7f, 0x9f]` 범위에 있는 문자입니다.

## 서로게이트 문자 경고 체크 박스

서로게이트 문자를 경고하려면 이 체크 박스를 클릭합니다.

## 지정 범위의 문자 경고 체크 박스

지정한 범위에 있는 문자를 경고하려면 이 체크 박스를 클릭합니다.

## 지정된 범위를 벗어나는 문자 경고 체크 박스

지정한 범위를 벗어나는 문자를 경고하려면 이 체크 박스를 클릭합니다.

## 추가 버튼

[**문자 범위** 대화 상자](char_range/index)가 표시되어 지정한 범위를 목록에 추가할 수 있습니다.

## 삭제 버튼

선택한 범위를 목록에서 제거합니다.

## 문자 범위 목록 상자

사용자가 정의한 문자 범위를 나열합니다. 목록의 항목을 두 번 클릭하면 선택한 범위를 편집할 수 있습니다.

## 초기화 버튼

기본 설정으로 초기화합니다. [**초기화** 대화 상자](../reset/index)가 표시되어 다른 구성에서 복사할 수 있습니다.

이 페이지에서 다음 대화 상자로 이동할 수도 있습니다.

[**문자 범위**](char_range/index) 대화 상자 (**추가** 버튼 선택)

```{toctree}
:maxdepth: 1
:hidden:
char_range/index
```
