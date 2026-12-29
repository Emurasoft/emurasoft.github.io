# Title 속성 (Csv 개체)

형식의 도구 모음 버튼에 표시할 텍스트를 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **도구 모음 단추 제목** 텍스트 상자에 해당합니다. 제목은 1자에서 39자 사이여야 합니다.

### \[JavaScript\]

```javascript
s = object.Title;
object.Title = s;
```

### \[VBScript\]

```vbscript
s = object.Title
object.Title = s
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Title = "CSV";
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
