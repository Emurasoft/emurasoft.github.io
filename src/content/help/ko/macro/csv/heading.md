# Heading 속성 (Csv 개체)

맨 위의 몇 줄이 열 머리글인지 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **열 머리글** 텍스트 상자에 해당합니다. 값은 0에서 8 사이여야 합니다.

### \[JavaScript\]

```javascript
n = object.Heading;
object.Heading = n;
```

### \[VBScript\]

```vbscript
n = object.Heading
object.Heading = n
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Heading = 1;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
