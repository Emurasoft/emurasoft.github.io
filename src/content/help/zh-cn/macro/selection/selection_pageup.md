# PageUp 方法 (Selection 对象)

在文档中，把光标上移指定的页数。

### \[JavaScript\]

```javascript
document.selection.PageUp( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageUp [ bExtend [, nCount ] ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

`nCount`

可选项。指定上移的页数。默认值是 1。如果指定的是负数，该方法与 [**PageDown** 方法](selection_pagedown) 的行为相同。如果指定值为 0，该方法的行为与指定值为 1 时的行为相同。

## 示例

### \[JavaScript\]

下面的示例选择从光标处到上一页的文本。

```javascript
document.selection.PageUp( true );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
