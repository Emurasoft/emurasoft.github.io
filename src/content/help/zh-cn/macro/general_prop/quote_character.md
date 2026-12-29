# QuoteCharacter 属性 (GeneralProp 对象)

指定引用行开头的字符。[**复制引用** 命令](../../cmd/edit/edit_copy_prefix)也使用此字符。与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **引用字符** 文本框相对应。

### \[JavaScript\]

```javascript
str = object.QuoteCharacter;
object.QuoteCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.QuoteCharacter
object.QuoteCharacter = str
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.General.QuoteCharacter = ">";
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
