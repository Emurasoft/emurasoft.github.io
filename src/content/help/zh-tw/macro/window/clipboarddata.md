# clipboardData 屬性 (Window 物件)

返回 [`clipboardData` 物件](../clipboarddata/index)。

### \[JavaScript\]

```javascript
clip = clipboardData;
```

### \[VBScript\]

```vbscript
Set clip = clipboardData
```

## 範例

### \[JavaScript\]

以下範例會將文件的路徑複製到剪貼簿。

```javascript
clipboardData.setData( "text", document.FullName );
```

## 版本

支援 EmEditor 5.00 或之後的版本。
