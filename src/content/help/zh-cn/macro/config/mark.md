# Mark 属性 (Config 对象)

检索 [MarkProp 对象](../mark_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Mark;
```

### \[VBScript\]

```vbscript
Set obj = object.Mark
```

## 示例

### \[JavaScript\]

下面的示例显示空格和制表符。

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
