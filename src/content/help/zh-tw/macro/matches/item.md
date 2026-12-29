# Item 屬性 (Matches 集合)

為指定索引檢索 [Match 物件](../match/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 參數

`Index`

指定以 0 為基準的整數為項目的索引。Item(0) 返回整個符合的項目 (反向參考 0)，Item(1) 返回反向參考 1。

## 範例

### \[JavaScript\]

以下範例會先顯示整個符合的字串，然後顯示每對括號中的部分。

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
for( i = 0; i < m.Count; i++ ) {
	alert( m.Item( i ).Value );
}
```

## 版本

支援 EmEditor 15.9 或之後的版本。
