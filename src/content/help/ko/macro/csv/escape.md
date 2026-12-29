# Escape 속성 (Csv 개체)

구분 기호 앞에 백슬래시가 있으면 구분 기호를 일반 문자로 취급할지 여부를 지정합니다. 사용자 지정 대화 상자의 [**CSV** 페이지](../../dlg/customize/csv/index)에 있는 **이스케이프 문자 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.Escape;
object.Escape = b;
```

### \[VBScript\]

```vbscript
b = object.Escape
object.Escape = b
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 이 설정을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Escape = true;
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
