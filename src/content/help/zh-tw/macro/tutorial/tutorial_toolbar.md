# 為巨集製作工具列按鈕 (教學)

[巨集工具列](../../cmd/view/show_macros_bar)會為 **我的巨集** 中的每個巨集顯示一個按鈕。 只要在巨集的最前面加上幾行，就能決定按鈕的外觀：

```javascript
#title = "刪除空白"
#tooltip = "刪除行尾的空白"
#icon = "trim.ico"
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

- [`#title`](../directive/title) 是按鈕上的文字。如果指定空字串，按鈕就只有圖示。
- [`#tooltip`](../directive/tooltip) 是滑鼠指標停在按鈕上時出現的文字。
- [`#icon`](../directive/icon) 是巨集所在資料夾中包含圖示的檔案。

這些行必須是巨集最前面的幾行。請不要在它們的上方撰寫註解。

## 顯示按鈕

1. 將巨集新增到[**我的巨集**](../../dlg/macro_customize/my_macros/index)。
2. 顯示巨集工具列。請參閱[自訂工具列](../../howto/view/view_toolbar)。

## 顯示巨集處於開啟狀態

如果巨集會開啟和關閉某個命令，按鈕可以顯示該命令的狀態。請在 [`#status`](../directive/status) 之後寫上命令的 ID：

```javascript
#status = 3979
#title = "自動複製"
editor.ExecuteCommandByID( 3979 );
```
