# 撰寫巨集

如果您需要的操作無法[錄製](macro_record)，可以自行撰寫巨集。巨集是以 JavaScript 撰寫的小程式。{{pro}}

1. 建立新文件，然後輸入下列這一行：

   ```javascript
   document.selection.Text = "Hello!";
   ```

2. 以 `.jsee` 副檔名儲存檔案，例如 `Hello.jsee`。
3. 在 **巨集** 功能表中，選擇 [**選擇目前的檔案**](../../cmd/macros/macro_select_this)。
4. 切換到另一個文件，然後在 **巨集** 功能表中選擇 [**執行**](../../cmd/macros/quick_macro_run)。

巨集會在游標處輸入「Hello!」。

## 範例

此巨集會在選取的文字前後加上標籤：

```javascript
document.selection.Text = "<b>" + document.selection.Text + "</b>";
```

此巨集會將所有「cat」取代為「dog」，然後將多個空格變成一個空格：

```javascript
document.selection.Replace( "cat", "dog", eeFindReplaceCase | eeReplaceAll );
document.selection.Replace( " +", " ", eeFindReplaceRegExp | eeReplaceAll );
```

此巨集會在每個非空行的開頭加上連字號：

```javascript
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "- ";
	}
}
```

## 學習如何撰寫巨集

- 錄製巨集，然後在 **巨集** 功能表中選擇 [**編輯**](../../cmd/macros/macro_edit)，即可查看巨集的寫法。
- 本說明中每個[命令](../../cmd/index)的頁面都會說明如何從巨集執行該命令。
- 請參閱[教學](../../macro/tutorial/index)和[巨集參考](../../macro/index)。

## 如果巨集有錯誤

EmEditor 會顯示發生錯誤的行號。請修正該行，儲存巨集，然後再次執行。

## 另請參閱

- [執行巨集檔案](macro_run)
- [Mac 上的巨集](../mac/mac_macros)
