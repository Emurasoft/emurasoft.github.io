# MinDetectDelimiter 속성 (Csv 개체)

EmEditor가 이 형식을 감지하는 데 필요한 각 줄의 최소 구분 기호 수를 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **감지할 최소 구분 기호 수** 텍스트 상자에 해당합니다. 값은 1에서 255 사이여야 합니다.

### \[JavaScript\]

```javascript
n = object.MinDetectDelimiter;
object.MinDetectDelimiter = n;
```

### \[VBScript\]

```vbscript
n = object.MinDetectDelimiter
object.MinDetectDelimiter = n
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MinDetectDelimiter = 2;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
