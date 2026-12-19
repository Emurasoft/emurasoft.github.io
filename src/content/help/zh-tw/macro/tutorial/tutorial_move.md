# 移動游標 (教學)

要移動游標，如下新增第四行到我們所示範的巨集中:

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
document.selection.CharLeft( false, 12 );
```

### \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
document.selection.CharLeft False, 12
```
儲存該巨集並在一個新的 EmEditor 視窗中執行它。注意，游標會被放置在從行尾端向左 12 個字元的地方，也就是 "text editor" 的第一個 't' 字元所在處。
[CharLeft 方法](../selection/selection_charleft) 能把游標往左移指定的字元數。[CharLeft 方法](../selection/selection_charleft) 的第一個參數 (false) 指定是否選擇範圍會變更。換句話說，它指定您是否想要用 SHIFT 鍵當您在鍵盤上按下左箭頭鍵時。
下列方法可以操縱游標移動。
|     |     |
| --- | --- |
|[CharLeft](../selection/selection_charleft) | 把游標向左移動指定的字元數。等同於左箭頭鍵。 |
|[CharRight](../selection/selection_charright) | 把游標向右移動指定的字元數。等同於右箭頭鍵。 |
|[LineDown](../selection/selection_linedown) | 把游標向下移動指定的行數。等同於下移箭頭鍵。 |
|[LineUp](../selection/selection_lineup) | 把游標向上移動指定的行數。等同於上移箭頭鍵。 |
|[WordLeft](../selection/selection_wordleft) | 把游標往左移一個單字。等同於 CTRL + 左箭頭鍵。 |
|[WordRight](../selection/selection_wordright) | 把游標往右移一個單字。等同於 CTRL + 右箭頭鍵。 |
|[PageDown](../selection/selection_pagedown) | 把游標下移一頁。等同於向下翻頁鍵。 |
|[PageUp](../selection/selection_pageup) | 把游標上移一頁。等同於向上翻頁鍵。 |
|[StartOfLine](../selection/selection_startofline) | 把游標移到行的起始位置。等同於 HOME 鍵。 |
|[EndOfLine](../selection/selection_endofline) | 把游標移到行的結尾位置。等同於 END 鍵。 |
|[StartOfDocument](../selection/selection_startofdocument) | 把游標移到文件的開始。等同於 CTRL+ HOME。 |
|[EndOfDocument](../selection/selection_endofdocument) | 把游標移到文件的結尾。等同於 CTRL+ END。 |
|[GoToBrace](../selection/selection_gotobrace) | 把游標移到符合的括號處。 |

下列方法移動游標到指定的行或列。
|     |     |
| --- | --- |
|[SetActivePoint](../selection/selection_setactivepoint) | 設定游標位置。 |
