# FuzzyOptions 物件

此物件包含模糊搜尋的選項。若要取得此物件，請使用 [`editor.FuzzyOptions`](../editor/fuzzy_options)。變更選項之後，請呼叫 [`Save` 方法](save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CharacterRanges`](character_ranges) | 檢索或設定 [`CharacterRanges` 集合](../character_ranges/index)。 |
| [`Flags`](flags) | 設定或檢索模糊比對的選項。 |
| [`MaxEditDistance`](max_edit_distance) | 設定或檢索符合的字串最多可以有幾個不同的字元，範圍為 1 到 5。 |
| [`Percent`](percent) | 設定或檢索符合的字串必須有多相似，以 50 到 100 的百分比表示。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Load`](load) | 從應用資料資料夾載入模糊選項。 |
| [`Reset`](reset) | 將模糊選項重設為預設值。 |
| [`Save`](save) | 將模糊選項儲存到應用資料資料夾。 |

## 範例

### \[JavaScript\]

以下範例會顯示 EmEditor 所使用的模糊比對選項。

```javascript
fz = editor.FuzzyOptions;
alert( fz.MaxEditDistance + ", " + fz.Percent + "%" );
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
character_ranges
flags
load
max_edit_distance
percent
reset
save
```
