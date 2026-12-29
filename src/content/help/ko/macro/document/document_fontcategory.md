# FontCategory 속성 (Document 개체)

현재 글꼴 범주를 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
nCategory = document.FontCategory;
document.FontCategory = nCategory;
```

### \[VBScript\]

```vbscript
nCategory = document.FontCategory
document.FontCategory = nCategory
```

## 매개 변수

`nCategory`

다음 값에서 선택합니다.

|     |     |
| --- | --- |
| eeFontCategoryDefault | 표준 |
| eeFontCategoryArabic | 아랍어 |
| eeFontCategoryBaltic | 발트어 |
| eeFontCategoryCentralEuropean | 중앙 유럽어 |
| eeFontCategoryChineseSimplified | 중국어 간체 |
| eeFontCategoryChineseTraditional | 중국어 번체 |
| eeFontCategoryCyrillic | 키릴 자모 |
| eeFontCategoryGreek | 그리스어 |
| eeFontCategoryHebrew | 히브리어 |
| eeFontCategoryJapanese | 일본어 |
| eeFontCategoryKorean | 한국어 |
| eeFontCategoryThai | 태국어 |
| eeFontCategoryTurkish | 터키어 |
| eeFontCategoryVietnamese | 베트남어 |
| eeFontCategoryWesternEuropean | 서유럽어 |
| eeFontCategoryOEM | OEM/DOS |

## 예시

### \[JavaScript\]

다음 예시는 현재 문서에 일본어 글꼴을 사용합니다.

```javascript
document.FontCategory = eeFontCategoryJapanese;
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
