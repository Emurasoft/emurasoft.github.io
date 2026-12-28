# OutputBar 屬性 (Window 物件)

返回 [OutputBar 物件](../output_bar/index)。

### \[JavaScript\]

```javascript
outbar = OutputBar;
```

### \[VBScript\]

```vbscript
Set outbar = OutputBar
```

## 範例

### \[JavaScript\]

以下範例會顯示輸出列，並在其中寫入一行。

```javascript
OutputBar.Visible = true;
OutputBar.writeln( document.FullName );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
