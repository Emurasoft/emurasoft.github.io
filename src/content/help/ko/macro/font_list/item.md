# Item 속성 (FontList 컬렉션)

지정된 인덱스의 [FontItem 개체](../font_item/index)를 검색합니다.

### \[JavaScript\]

```javascript
item = List.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = List.Item( Index )
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

인덱스는 글꼴 범주의 번호이기도 하므로 다음 상수 중 하나를 지정할 수 있습니다.

|     |     |
| --- | --- |
| eeFontNormal | 1 |
| eeFontArabic | 2 |
| eeFontBaltic | 3 |
| eeFontCentralEuropean | 4 |
| eeFontSimplifiedChinese | 5 |
| eeFontTraditionalChinese | 6 |
| eeFontCyrillic | 7 |
| eeFontGreek | 8 |
| eeFontHebrew | 9 |
| eeFontJapanese | 10 |
| eeFontKorean | 11 |
| eeFontThai | 12 |
| eeFontTurkish | 13 |
| eeFontVietnamese | 14 |
| eeFontWesternEuropean | 15 |
| eeFontOem | 16 |

## 예시

### \[JavaScript\]

다음 예시는 일본어 글꼴의 이름을 표시합니다.

```javascript
alert( document.Config.Font.DisplayList.Item( eeFontJapanese ).Name );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
