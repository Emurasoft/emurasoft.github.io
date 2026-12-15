# ConvertCsv 메서드 (Document 개체)

CSV 형식을 변환합니다.

### \[JavaScript\]

```javascript
document.ConvertCsv( iDestMode, nFlags, strSepPos );
```

### \[VBScript\]

```vbscript
document.ConvertCsv( iDestMode, nFlags, strSepPos );
```

## 매개 변수

`iDestMode`

현재 문서를 변환할 CSV 형식의 인덱스를 지정합니다. 0은 고정 너비 열 형식(CSV 아님)을 의미합니다. 1은 사용자 지정 대화 상자의 CSV 탭에서 처음 정의된 형식(기본값은 쉼표로 구분)을 의미합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| eeCsvHalfWidth | 속도를 높이기 위해 모든 문자를 반각 문자로 가정합니다. |
| eeCsvDiscardUndo | 속도를 높이기 위해 실행 취소 정보를 버립니다. |
| eeCsvTruncateUnfit | 문자열 길이가 열 너비를 초과하면 문자열을 잘라냅니다. |
| eeCsvPromptInvalid | 잘못된 형식이 감지되면 경고합니다. |

`strSepCount`

현재 문서가 CSV 문서가 아니고 고정 너비 열의 현재 문서를 CSV 문서로 변환하려는 경우, 이 문자열은 구분 기호 사이의 너비를 쉼표로 구분하여 지정합니다. 예를 들어 "10, 8"은 반각 문자 10개와 8개 간격으로 구분된 2개의 구분 기호를 의미합니다. 현재 문서가 CSV 문서이면 이 매개 변수는 무시됩니다.

## 예시

다음 예시는 고정 너비 열을 쉼표로 구분된 CSV 형식으로 변환합니다. 원래의 고정 너비 형식은 다음과 같습니다.

```
Madrid Spain   100
Paris  France  101
```

변환된 CSV 문서는 다음과 같습니다.

```
Madrid,Spain,100
Paris,France,101
```

### \[JavaScript\]

```javascript
document.ConvertCsv( 1, 0, "7,8" );
```

### \[VBScript\]

```vbscript
document.ConvertCsv 1, 0, "7,8"
```

## 버전

EmEditor Professional 버전 19.8 이상에서 지원됩니다.
