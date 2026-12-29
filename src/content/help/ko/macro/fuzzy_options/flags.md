# Flags 속성 (FuzzyOptions 개체)

유사 일치의 옵션을 설정하거나 검색합니다.

값은 0이거나 다음 값의 조합이어야 합니다.

|  |  |
| --- | --- |
| eeFuzzyIgnoreCombining | 분음 부호, 탁점, 반탁점과 같은 결합 문자를 무시합니다. |
| eeFuzzyIgnoreEmoji | 이모지 시퀀스를 무시합니다. |
| eeFuzzyIgnoreKanaSize | 작은 가나 문자와 큰 가나 문자의 차이를 무시합니다. |
| eeFuzzyIgnoreKanaType | 히라가나 문자와 가타카나 문자의 차이를 무시합니다. |
| eeFuzzyIgnoreVS | 이체자 선택자(Variation Selector)를 무시합니다. |
| eeFuzzyMatchSimilar | [Percent](percent) 및 [MaxEditDistance](max_edit_distance) 속성의 한도 내에서 유사한 문자열을 일치시킵니다. 이 플래그는 기본적으로 설정되어 있습니다. |
| eeFuzzyIgnoreWidth | 반자와 전자 문자의 차이를 무시합니다. 전자 형식은 중국어 및 일본어 문자에서 사용되는 서식 구분입니다. |

### \[JavaScript\]

```javascript
n = obj.Flags;
obj.Flags = n;
```

### \[VBScript\]

```vbscript
n = obj.Flags
obj.Flags = n
```

## 예시

### \[JavaScript\]

다음 예시는 유사 일치에서 악센트와 그 밖의 부호를 무시하게 합니다.

```javascript
fz = editor.FuzzyOptions;
fz.Flags = fz.Flags | eeFuzzyIgnoreCombining;
fz.Save();
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
