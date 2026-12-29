# Name 屬性 (Csv 物件)

檢索或設定目前的 Csv 物件的名稱。名稱的長度必須為 1 到 39 個字元。

### \[JavaScript\]

```javascript
s = object.Name;
object.Name = s;
```

### \[VBScript\]

```vbscript
s = object.Name
object.Name = s
```

## 範例

### \[JavaScript\]

以下範例會顯示目前文件的 CSV 格式名稱。

```javascript
if( document.GetColumns() == 0 ) {
	alert( "Not in a CSV mode" );
}
else {
	alert( document.Csv.Name );
}
```

## 版本

支援 EmEditor 15.2 或之後的版本。
