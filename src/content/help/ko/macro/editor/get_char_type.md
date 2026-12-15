# GetCharType 메서드 (Editor 개체)

지정한 문자의 종류를 검색합니다.

### \[JavaScript\]

```javascript
nType = editor.GetCharType( strChar );
```

### \[VBScript\]

```vbscript
nType = editor.GetCharType( strChar )
```

## 매개 변수

`strChar`

문자를 지정합니다. 문자열에 두 개 이상의 문자가 포함되어 있으면 첫 번째 문자만 검사합니다.

## 반환 값

다음 값 중 하나를 반환합니다.

|     |     |
| --- | --- |
| 0 | 문자열이 비어 있습니다. |
| 1 | 반각 공백. |
| 2 | 반각 기호. |
| 3 | 반각 영문자 또는 숫자, 또는 단어 문자로 지정된 문자. |
| 4 | 반각 가타카나. |
| 5 | 반각 가타카나 기호. |
| 6 | 전각 공백. |
| 7 | 전각 기호. |
| 8 | 전각 영문자 또는 숫자. |
| 9 | 히라가나. |
| 10 | 전각 가타카나. |
| 11 | 한자 및 기타 전각 문자. |
| 12 | 전각 가나 기호. |
| 15 | 한글. |

## 예시

### \[JavaScript\]

```javascript
alert( editor.GetCharType( "A" ) );  // 3
```

### \[VBScript\]

```vbscript
alert editor.GetCharType( "A" )  ' 3
```

## 버전

EmEditor Professional 버전 19.1 이상에서 지원됩니다.
