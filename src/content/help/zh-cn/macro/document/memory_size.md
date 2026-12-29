# MemorySize 属性 (Document 对象)

检索或设置文档的每个大块的最大内存大小。该值以位数表示：n 表示 2 的 n 次方字节，范围为 16 到 31。可以在 **自定义** 对话框的 [**高级** 页面](../../dlg/customize/advanced/index) 上的 **内存大小** 文本框中指定默认值。 属性获取（n = document.MemorySize）总会成功，但设置（document.MemorySize = n）可能会抛出例外，如果文档已经使用比指定大小更大的内存大小。

### \[JavaScript\]

```javascript
n = document.MemorySize;
document.MemorySize = n;
```

### \[VBScript\]

```vbscript
n = document.MemorySize
document.MemorySize = n
```

## 示例

### \[JavaScript\]

下面的示例以字节为单位显示一个内存块的大小。

```javascript
alert( Math.pow( 2, document.MemorySize ) );
```

## 版本

支持 EmEditor v17.8 或之后的版本。
