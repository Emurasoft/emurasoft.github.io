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

## 示例

### \[JavaScript\]

下面的示例显示整个匹配项，然后显示括号中的每个部分。

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
for( i = 0; i < m.Count; i++ ) {
	alert( m.Item( i ).Value );
}
```

## 版本

支持 EmEditor 15.9 或之后的版本。
