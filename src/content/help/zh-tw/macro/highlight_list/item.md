# Item 屬性 (HighlightList 集合)

為指定索引檢索 [HighlightItem 物件](../highlight_item/index)。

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

指定項目的索引為以 1 為基準的整數，或以字串指定項目的名稱 (不區分大小寫)。

## 範例

### \[JavaScript\]

以下範例會顯示「TODO」的顏色編號。

```javascript
alert( document.Config.Highlight.List.Item( "TODO" ).Color );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
