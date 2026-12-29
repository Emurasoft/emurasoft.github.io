# EnableTitle 속성 (Csv 개체)

형식의 도구 모음 버튼에 [`Title`](title) 속성의 텍스트를 표시할지 여부를 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **도구 모음 단추 제목** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.EnableTitle;
object.EnableTitle = b;
```

### \[VBScript\]

```vbscript
b = object.EnableTitle
object.EnableTitle = b
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).EnableTitle = true;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
