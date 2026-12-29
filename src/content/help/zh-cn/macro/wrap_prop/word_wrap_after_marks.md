# WordWrapAfterMarks 属性 (WrapProp 对象)

指定是否也可以在标点符号之后换行。与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **启用符号后的单词断行** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.WordWrapAfterMarks;
object.WordWrapAfterMarks = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrapAfterMarks
object.WordWrapAfterMarks = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrapAfterMarks = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
