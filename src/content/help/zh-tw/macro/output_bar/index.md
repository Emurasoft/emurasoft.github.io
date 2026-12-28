# OutputBar 物件

此物件是輸出列，巨集可以在其中顯示結果。若要使用此物件，請寫 `OutputBar`。另請參閱[顯示結果 (教學)](../tutorial/tutorial_output)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CurrentDirectory`](current_directory) | 為輸出列設定目前目錄。 |
| [`Text`](text) | 在輸出列中檢索整個文字。 |
| [`Visible`](visible) | 顯示或隱藏輸出列。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Clear`](clear) | 清除輸出列的內容。 |
| [`SetFocus`](set_focus) | 把鍵盤焦點設定到輸出列上。 |
| [`write`](write) | 附加一個字串到輸出列上。 |
| [`writeln`](writeln) | 附加一個字串和一個新行到輸出列上。 |

## 範例

### \[JavaScript\]

```javascript
OutputBar.Clear();
OutputBar.writeln( "Hello!" );
OutputBar.Visible = true;
OutputBar.SetFocus();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
OutputBar.writeln "Hello!"
OutputBar.Visible = True
OutputBar.SetFocus
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
clear
current_directory
set_focus
text
visible
write
writeln
```
