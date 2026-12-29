# ChangeWidth 메서드 (Selection 개체)

선택한 텍스트의 너비를 변경합니다.

### \[JavaScript\]

```javascript
document.selection.ChangeWidth( nFlags [, szChars ] );
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth nFlags [, szChars ]
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정합니다. eeWidthFullWidth와 eeWidthHalfWidth는 함께 사용할 수 없습니다.

|     |     |
| --- | --- |
| eeWidthFullWidth | 반각 문자를 전각 문자로 변환합니다. |
| eeWidthHalfWidth | 전각 문자를 반각 문자로 변환합니다. |
| eeWidthKatakana | 가타카나에 변환을 적용합니다. |
| eeWidthAlphanumeric | 영문자와 숫자에 변환을 적용합니다. |
| eeWidthMarks | 기호에 변환을 적용합니다. |
| eeWidthSpaces | 공백에 변환을 적용합니다. |
| eeWidthKanaMarks | 가나 기호에 변환을 적용합니다. |
| eeWidthAllTypes | 해당하는 모든 문자에 변환을 적용합니다. |
| eeWidthCustom | szChars 매개 변수가 변환할 개별 문자를 지정합니다. 이 값을 지정하면 szChars 매개 변수도 지정해야 하며, eeWidthKatakana, eeWidthAlphanumeric, eeWidthMarks, eeWidthSpaces, eeWidthKanaMarks 값은 무시됩니다. |
| eeWidthJapaneseYen | U+005C (REVERSE SOLIDUS)를 U+FFE5 (FULLWIDTH YEN SIGN)로 변환하거나 그 반대로 변환합니다. |
| eeWidthKoreanWon | U+005C (REVERSE SOLIDUS)를 U+FFE6 (FULLWIDTH WON SIGN)으로 변환하거나 그 반대로 변환합니다. |
| eeWidthRightSingleQuotation | U+0027 (APOSTROPHE)를 U+2019 (RIGHT SINGLE QUOTATION MARK)로 변환하거나 그 반대로 변환합니다. |
| eeWidthRightDoubleQuotation | U+0022 (QUOTATION MARK)를 U+201D (RIGHT DOUBLE QUOTATION MARK)로 변환하거나 그 반대로 변환합니다. |

`szChars`

eeWidthCustom을 지정한 경우 변환할 개별 전각 문자의 조합을 설정할 수 있습니다. 사용하지 않으면 이 매개 변수는 생략할 수 있습니다.

## 예시

### \[JavaScript\]

다음 예시는 전각 영문자와 숫자를 반각으로 변경합니다.

```javascript
document.selection.SelectAll();
document.selection.ChangeWidth( eeWidthHalfWidth | eeWidthAlphanumeric );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
