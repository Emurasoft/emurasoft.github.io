# WordWrap 属性 (WrapProp 对象)

指定是否在单词之间换行，以避免断开单词。与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **启用单词断行** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.WordWrap;
object.WordWrap = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrap
object.WordWrap = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
