# SingleQuotes 属性 (SpellProp 对象)

指定是否对单引号内的字符串进行拼写检查。与配置属性中 [**拼写检查** 页面](../../dlg/properties/spell/index) 上的 **单引号内的字符串** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.SingleQuotes;
object.SingleQuotes = b;
```

### \[VBScript\]

```vbscript
b = object.SingleQuotes
object.SingleQuotes = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Spell.SingleQuotes = true;
cfg.Save();
```

## 版本

支持 EmEditor 10.00 或之后的版本。
