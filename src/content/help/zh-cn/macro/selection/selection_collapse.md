# Collapse 方法 (Selection 对象)

折叠所选的部分到活动点。

### \[JavaScript\]

```javascript
document.selection.Collapse();
```

### \[VBScript\]

```vbscript
document.selection.Collapse
```

## 示例

### \[JavaScript\]

下面的示例选择单词，读取该单词，然后取消选择。

```javascript
document.selection.SelectWord();
str = document.selection.Text;
document.selection.Collapse();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
