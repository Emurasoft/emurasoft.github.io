# FastCursorMove 属性 (ScrollProp 对象)

指定是否在按住箭头键时，让光标每次移动两个字符或两行。与配置属性中 [**滚动** 页面](../../dlg/properties/scroll/index) 上的 **加快移动光标** 复选框相对应。

### \[JavaScript\]

```javascript
b = object.FastCursorMove;
object.FastCursorMove = b;
```

### \[VBScript\]

```vbscript
b = object.FastCursorMove
object.FastCursorMove = b
```

## 示例

### \[JavaScript\]

下面的示例更改当前配置的此设置，并保存该配置。

```javascript
cfg = document.Config;
cfg.Scroll.FastCursorMove = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
