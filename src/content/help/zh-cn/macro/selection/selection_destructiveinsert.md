# DestructiveInsert 方法 (Selection 对象)

插入文本，覆盖已存在的文本。

### \[JavaScript\]

```javascript
document.selection.DestructiveInsert( str );
```

### \[VBScript\]

```vbscript
document.selection.DestructiveInsert str
```

## 参数

`str`

指定要插入的字符串，覆盖已存在的文本。

## 示例

### \[JavaScript\]

下面的示例用 "****" 覆盖文档的前 4 个字符。

```javascript
document.selection.StartOfDocument();
document.selection.DestructiveInsert( "****" );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
