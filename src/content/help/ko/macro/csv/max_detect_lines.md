# MaxDetectLines 속성 (Csv 개체)

파일이 이 형식인지 확인할 때 EmEditor가 검사하는 줄 수를 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **감지할 최대 줄 수** 텍스트 상자에 해당합니다. 값은 1 이상이어야 합니다.

### \[JavaScript\]

```javascript
n = object.MaxDetectLines;
object.MaxDetectLines = n;
```

### \[VBScript\]

```vbscript
n = object.MaxDetectLines
object.MaxDetectLines = n
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MaxDetectLines = 50;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
