# AllowDelimiter 속성 (Csv 개체)

따옴표로 묶인 셀에 구분 기호를 허용할지 여부를 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **따옴표 안의 구분 기호 허용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.AllowDelimiter;
object.AllowDelimiter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowDelimiter
object.AllowDelimiter = b
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowDelimiter = true;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
