# Remove 方法 (HighlightList 集合)

从列表中删除单词。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 参数

`Index`

指定以 1 为基准的整数为该项目的索引，或将项目的名称指定为字符串（不区分大小写）。

## 示例

### \[JavaScript\]

下面的示例删除一个单词。

```javascript
cfg = document.Config;
cfg.Highlight.List.Remove( "TODO" );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
