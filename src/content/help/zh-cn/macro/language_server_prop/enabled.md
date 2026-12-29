# Enabled 属性 (LanguageServerProp 对象)

指定是否使用语言服务器。与**启用语言服务器协议**复选框相对应，该复选框在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = true;
cfg.Save();
```

## 版本

支持 EmEditor Professional 版 23.0 或之后的版本。
