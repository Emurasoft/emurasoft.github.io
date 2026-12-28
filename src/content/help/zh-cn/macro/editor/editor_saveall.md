# SaveAll 方法 (Editor 对象)

保存所有当前打开的文件。

### \[JavaScript\]

```javascript
editor.SaveAll();
```

### \[VBScript\]

```vbscript
editor.SaveAll
```

## 示例

### \[JavaScript\]

下面的示例在群组的所有文档中替换字符串，并保存所有文档。

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceOpenDoc );
editor.SaveAll();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
