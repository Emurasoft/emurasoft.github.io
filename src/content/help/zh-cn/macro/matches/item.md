# Item 属性 (Matches 集合)

为指定索引检索 [Match 对象](../match/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 参数

`Index`

把项目的索引指定为以 0 为基准的整数。Item(0) 返回整个匹配项 (向后引用 0)，Item(1) 返回向后引用 1。

## 版本

支持 EmEditor 15.9 或之后的版本。
