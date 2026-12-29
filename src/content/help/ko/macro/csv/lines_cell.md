# LinesCell 속성 (Csv 개체)

셀 하나에 허용되는 개행 문자의 최대 개수를 지정합니다. [`AllowNL`](allow_nl) 속성이 true일 때만 사용됩니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **셀 내의 최대 개행 수** 텍스트 상자에 해당합니다. 값은 1에서 10,000,000 사이여야 합니다.

### \[JavaScript\]

```javascript
n = object.LinesCell;
object.LinesCell = n;
```

### \[VBScript\]

```vbscript
n = object.LinesCell
object.LinesCell = n
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).LinesCell = 100;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
