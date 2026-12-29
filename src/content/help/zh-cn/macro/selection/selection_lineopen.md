# LineOpen 方法 (Selection 对象)

在两行之间插入一个空行。

### \[JavaScript\]

```javascript
document.selection.LineOpen( [ bAbove ] );
```

### \[VBScript\]

```vbscript
document.selection.LineOpen [ bAbove ]
```

## 参数

`bAbove`

可选项。如果 true 被指定，在当前行的开始插入一个新行。如果 false 被指定，在当前行的末尾插入一个新行。默认值是 false。

## 示例

### \[JavaScript\]

下面的示例在当前行的上方插入空行。

```javascript
document.selection.LineOpen( true );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
