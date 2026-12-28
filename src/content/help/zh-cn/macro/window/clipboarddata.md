# clipboardData 属性 (Window 对象)

返回 [`clipboardData` 对象](../clipboarddata/index)。

### \[JavaScript\]

```javascript
clip = clipboardData;
```

### \[VBScript\]

```vbscript
Set clip = clipboardData
```

## 示例

### \[JavaScript\]

下面的示例将文档的路径复制到剪贴板。

```javascript
clipboardData.setData( "text", document.FullName );
```

## 版本

支持 EmEditor 5.00 或之后的版本。
