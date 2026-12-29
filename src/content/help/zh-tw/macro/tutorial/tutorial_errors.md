# 尋找和處理錯誤 (教學)

## 如果巨集因錯誤而停止

EmEditor 會顯示訊息，其中包含原因、行和檔案。按一下 **編輯**，即可開啟巨集並移至該行。

| 訊息 | 常見原因 |
| --- | --- |
| 物件不支援此屬性或方法 | 名稱不正確，或巨集使用了 JScript 沒有的新 JavaScript 方法。 |
| 語法錯誤，或必須要有 ';' | 缺少括號或引號，或巨集在沒有 `#language = "V8"` 的情況下使用了 `let` 或 `=>`。 |
| Unexpected token、Unexpected end of input，或 missing ) after argument list (V8) | 缺少括號、大括號或引號，或多了一個。 |
| ... 尚未定義，或 ... is not defined | 巨集讀取了沒有值的變數。大寫和小寫會視為不同。 |

在 26.5.3 和更早的版本中，語法有錯誤的 V8 巨集會在沒有訊息的情況下結束。請參閱[JScript 和 V8 (功能)](../features/engines)。

## 發生錯誤後繼續執行

使用 `try` 和 `catch` 時，巨集不會停止：

```javascript
try {
	str = document.GetCell( 1, 1, eeCellIncludeNone );
	alert( str );
}
catch( e ) {
	alert( "錯誤：" + e.message );
}
```

在此範例中，如果文件不是處於 CSV 模式，就會發生錯誤。

## 避免錯誤

在巨集開始工作之前，先檢查狀況：

```javascript
if( document.ReadOnly ) {
	alert( "此文件為唯讀。" );
	Quit();
}
```

[`Quit` 方法](../window/quit)會結束巨集。

## 查看巨集的執行情況

將值寫入輸出列：

```javascript
OutputBar.Visible = true;
OutputBar.writeln( "行數：" + document.GetLines() );
```

## 如果巨集沒有結束

在 **巨集** 功能表中，選擇 [**停止**](../../cmd/macros/macro_stop)。原因通常是迴圈永遠不會結束。請確認迴圈會變更用來結束迴圈的值。
