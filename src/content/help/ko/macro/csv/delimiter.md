# Delimiter 속성 (Csv 개체)

현재 Csv 개체의 구분 기호를 검색하거나 설정합니다. 구분 기호는 1자에서 39자 사이여야 합니다.

### \[JavaScript\]

```javascript
s = object.Delimiter;
object.Delimiter = s;
```

### \[VBScript\]

```vbscript
s = object.Delimiter
object.Delimiter = s
```

## 예시

### \[JavaScript\]

다음 예시는 모든 CSV 형식의 이름과 구분 기호를 출력 모음에 표시합니다.

```javascript
OutputBar.Visible = true;
csvs = editor.CsvList;
for( i = 1; i <= csvs.Count; i++ ) {
	OutputBar.writeln( csvs.Item( i ).Name + ": " + csvs.Item( i ).Delimiter );
}
```

## 버전

EmEditor Professional 버전 15.2 이상에서 지원됩니다.
