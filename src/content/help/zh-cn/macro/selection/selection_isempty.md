# IsEmpty 属性 (Selection 对象)

表示活动点是否与锚点相同。

### \[JavaScript\]

```javascript
bEmpty = document.selection.IsEmpty;
```

### \[VBScript\]

```vbscript
bEmpty = document.selection.IsEmpty
```

## 示例

### \[JavaScript\]

下面的示例在未选择任何内容时选择光标处的单词。

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
