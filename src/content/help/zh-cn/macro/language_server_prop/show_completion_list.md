# ShowCompletionList 属性 (LanguageServerProp 对象)

指定是否在输入时显示来自语言服务器的建议列表。与**显示完成列表**复选框相对应，该复选框在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。

### \[JavaScript\]

```javascript
b = object.ShowCompletionList;
object.ShowCompletionList = b;
```

### \[VBScript\]
```vbscript
b = object.ShowCompletionList
object.ShowCompletionList = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowCompletionList = true;
cfg.Save();
```

## 版本

支持 EmEditor Professional 版 23.1 或之后的版本。
