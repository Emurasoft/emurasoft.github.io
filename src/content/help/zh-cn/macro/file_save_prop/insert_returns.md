# InsertReturns 属性 (FileSaveProp 对象)

指定是否在保存文件时，在自动换行的位置插入换行符。与 [**保存详细信息** 对话框](../../dlg/properties/file/save_details/index) 中的 **保存时插入换行符** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.InsertReturns;
object.InsertReturns = b;
```

### \[VBScript\]

```vbscript
b = object.InsertReturns
object.InsertReturns = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.FileSave.InsertReturns = false;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
