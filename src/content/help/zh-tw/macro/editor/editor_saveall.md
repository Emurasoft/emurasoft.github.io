# SaveAll 方法 (Editor 物件)

儲存所有目前開啟的檔案。

### \[JavaScript\]

```javascript
editor.SaveAll();
```

### \[VBScript\]

```vbscript
editor.SaveAll
```

## 範例

### \[JavaScript\]

以下範例會在群組的所有文件中取代字串，並儲存所有文件。

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceOpenDoc );
editor.SaveAll();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
