# Clear 方法 (OutputBar 物件)

清除輸出列的內容。

### \[JavaScript\]

```javascript
OutputBar.Clear();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
```

## 範例

### \[JavaScript\]

以下範例會刪除舊的內容，並顯示新的結果。

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.writeln( document.GetLines() + " lines" );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
