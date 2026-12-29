# Text 屬性 (OutputBar 物件)

在輸出列中檢索整個文字。

### \[JavaScript\]

```javascript
str = OutputBar.Text;
```

### \[VBScript\]

```vbscript
str = OutputBar.Text
```

## 備註

如果輸出列尚未建立，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會將輸出列的內容複製到新文件。

```javascript
str = OutputBar.Text;
editor.NewFile();
document.write( str );
```

## 版本

支援 EmEditor Professional v20.5 或之後的版本。
