# Cut 方法 (Selection 对象)

复制所选的文本到剪贴板上并在原先的位置处删除该文本。

### \[JavaScript\]

```javascript
document.selection.Cut();
```

### \[VBScript\]

```vbscript
document.selection.Cut
```

## 示例

### \[JavaScript\]

下面的示例剪切当前行。

```javascript
document.selection.SelectLine();
document.selection.Cut();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
