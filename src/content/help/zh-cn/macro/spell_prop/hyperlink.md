# Hyperlink 属性 (SpellProp 对象)

指定是否对链接进行拼写检查。与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **超链接** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.Hyperlink;
object.Hyperlink = b;
```

### \[VBScript\]

```vbscript
b = object.Hyperlink
object.Hyperlink = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Spell.Hyperlink = false;
cfg.Save();
```

## 版本

支持 EmEditor 10.00 或之后的版本。
