# PromptInconsistentReturns 属性 (FileProp 对象)

指定是否在文件包含不同的换行符时显示消息。与配置属性中 [**文件** 页面](../../dlg/properties/file/index) 上的 **换行符不一致时进行提示** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.PromptInconsistentReturns;
object.PromptInconsistentReturns = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInconsistentReturns
object.PromptInconsistentReturns = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.File.PromptInconsistentReturns = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
