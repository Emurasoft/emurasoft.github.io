# 在多個巨集中使用相同的程式碼 (教學)

如果有幾個巨集使用相同的函式，請將函式寫在一個檔案中，然後包括該檔案。

將此檔案儲存為 `library.js`：

```javascript
function putQuotes( str ) {
	return "\"" + str + "\"";
}
```

將此巨集儲存在同一個資料夾中：

```javascript
#include "library.js"
document.selection.Text = putQuotes( document.selection.Text );
```

[`#include` 指示詞](../directive/include)必須位於巨集的最前面。

您也可以包括來自網際網路的 JavaScript 程式庫。許多程式庫需要 V8 引擎：

```javascript
#language = "V8"
#include "library.min.js"
```

使用 `import` 或需要 Node.js 的程式庫無法運作。請只包括您信任的程式庫。

若要將巨集及其檔案傳送給其他人，請參閱[與其他人共用巨集 (教學)](tutorial_share)。
