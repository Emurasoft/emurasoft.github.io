# Matches 集合

Matches 集合提供表示規則運算式搜尋結果的 [Match 物件](../match/index) 的集合。該集合的第一項是整個符合的項目 (反向參考 0)，其後是子符合項目 (反向參考 1, 2, 3, ...)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索項目的數目，包括整個符合的字串，以及每對括號中的部分。 |
| [`Item`](item) | 按指定索引檢索 Match 物件。Item(0) 返回完全符合的項目 (反向參考 0), Item(1) 返回反向參考 1。 |

## 範例

### \[JavaScript\]

以下範例會將日期分割為各個部分。

```javascript
re = editor.regex;
re.Pattern = "(\\d+)-(\\d+)-(\\d+)";
m = re.Find( "2026-01-31" );
alert( "Year: " + m.Item( 1 ).Value + "\r\nMonth: " + m.Item( 2 ).Value + "\r\nDay: " + m.Item( 3 ).Value );
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
