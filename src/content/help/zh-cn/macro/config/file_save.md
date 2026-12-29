# FileSave 属性 (Config 对象)

检索 [FileSaveProp 对象](../file_save_prop/index)。

### \[JavaScript\]

```javascript
obj = object.FileSave;
```

### \[VBScript\]

```vbscript
Set obj = object.FileSave
```

## 示例

### \[JavaScript\]

下面的示例在每次保存文件时删除行末的空格。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
