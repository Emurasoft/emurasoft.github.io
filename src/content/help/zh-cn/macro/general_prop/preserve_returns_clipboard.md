# PreserveReturnsClipboard 属性 (GeneralProp 对象)

指定是否在复制和粘贴文本时保留原来的换行符。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **在剪贴板保留换行符(CR/LF)** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.PreserveReturnsClipboard;
object.PreserveReturnsClipboard = b;
```

### \[VBScript\]

```vbscript
b = object.PreserveReturnsClipboard
object.PreserveReturnsClipboard = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.PreserveReturnsClipboard = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
