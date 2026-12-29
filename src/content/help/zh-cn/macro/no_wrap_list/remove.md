# Remove 方法 (NoWrapList 集合)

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

指定项目的索引为以 1 为基准的整数，或将项目的名称指定为字符串（不区分大小写）。

## 示例

### \[JavaScript\]

下面的示例添加一个单词，然后将其删除。

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Remove( "New York" );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
