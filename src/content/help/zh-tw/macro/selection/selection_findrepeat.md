# FindRepeat 方法 (Selection 物件)

對同一個字串重複上一次搜尋。

### \[JavaScript\]

```javascript
bFound = document.selection.FindRepeat( nFlags );
```

### \[VBScript\]

```vbscript
bFound = document.selection.FindRepeat( nFlags )
```

## 參數

`nFlags`

指定一個下列值的組合:

|     |     |
| --- | --- |
| eeFindRepeatNext | 從游標處往下搜尋字串。 |
| eeFindRepeatPrevious | 從游標處往上搜尋字串。 |
| eeFindRepeatWord | 搜尋游標處的單字如果選定內容為空的話。 |

## 返回值

如果找到字串，則返回 true，否則返回 false。

## 備註

如果游標位於單字的開頭，eeFindRepeatWord 會先找到游標處的單字。若要移至下一個相同的單字，請在呼叫此方法之前先選取該單字。

到達文件的結尾時，會出現訊息詢問是否從開頭繼續搜尋。若要在搜尋時不顯示此訊息，請使用 [`Find` 方法](selection_find)並指定 eeFindReplaceQuiet。

## 範例

### \[JavaScript\]

以下範例會移至下一個包含游標處單字的位置。

```javascript
document.selection.SelectWord();
document.selection.FindRepeat( eeFindRepeatNext | eeFindRepeatWord );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
