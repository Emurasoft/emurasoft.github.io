# JScript 和 V8 (功能) {{win}}

EmEditor for Windows 可以使用兩種引擎之一來執行 JavaScript 巨集：預設的 JScript，或 V8。EmEditor for Mac 使用自己的 JavaScript 引擎，無法執行指定了 `#language = "V8"` 的巨集。請參閱[Mac 上的巨集](../../howto/mac/mac_macros)。

## 該使用哪一種引擎

| | JScript | V8 |
| --- | --- | --- |
| 語言 | Internet Explorer 8 的 JavaScript (JScript 5.8) | 現代網頁瀏覽器的 JavaScript |
| `let`、`const`、`=>`、樣板字面值、`class`、`async` | 否 | 是 |
| `map`、`filter`、`trim`、`Promise` | 否 | 是 |
| 用於 Windows 物件的 `ActiveXObject`，例如 `Scripting.FileSystemObject` | 是 | 否 |
| `fetch` | 否 | 是 |
| 可以[非同步執行](../directive/async) | 是 | 否 |
| 大寫和小寫 | EmEditor 的名稱即使大小寫有誤，通常也能使用，例如 `redraw` | 必須準確寫成 `Redraw` |
| 需要的元件 | 無 | Microsoft Edge WebView2 |

- 如果巨集要透過 `ActiveXObject` 使用檔案或其他 Windows 物件，請使用 JScript。
- 其他情況請使用 V8，尤其是從網頁或 AI 複製現代 JavaScript 時。

如果無法使用 WebView2，EmEditor 會以 JScript 執行巨集。

## 選擇引擎

在巨集的第一行寫上引擎：

```javascript
#language = "V8"
```

或

```javascript
#language = "JScript"
```

沒有這一行的巨集，會依照 **自訂巨集** 的 [**選項** 頁面](../../dlg/macro_customize/options/index)上 **使用 V8 作為 JavaScript 引擎** 的設定來選擇引擎。如果要將巨集提供給其他人，請務必寫上這一行，因為對方的設定可能不同。

## 使用 V8 時的注意事項

- **EmEditor 的名稱。** [`Window` 物件](../window/index)的名稱（例如 `status`、`Top`、`Width`、`document` 或 `editor`）也可以用作索引鍵（例如 `{ status: 1 }`），或用作巨集自己的變數名稱和函式名稱。在宣告了這種變數的函式或區塊中，該名稱代表您宣告的變數，而不是 EmEditor 的對應名稱。
- **26.5.3 和更早版本中的名稱。** 在這些版本中，V8 巨集不能將上述名稱用作不加引號的索引鍵或變數名稱，而且反引號之間的一般文字也會被變更：`` `the document` `` 會變成 `` `the __ee.document` ``。如果巨集也需要在這些版本中執行，請寫成 `{ "status": 1 }`，為變數使用其他名稱，並將這類文字放在引號中。
- **語法錯誤。** EmEditor 會顯示訊息，其中包含原因和行。在 26.5.3 和更早的版本中，或 WebView2 的版本非常舊時，巨集會在沒有訊息的情況下結束。
- **集合。** `for...of` 不能用於 EmEditor 的集合，例如 `editor.Documents`。請使用 `Count` 和 `Item`，或 `Enumerator` 物件。
- **非同步程式碼。** 執行完最後一行後，巨集就會結束，不會等待 `await` 或 `setTimeout`。若要等待，請將 [`KeepRunning` 屬性](../shell/keep_running)設定為 `true`。

## 另請參閱

- [\#language 指示詞 (Script 指示詞)](../directive/language)
- [從網路取得資料 (教學)](../tutorial/tutorial_fetch)
- [Windows Script Host (功能)](windows_scripting_host)
- [將 VBScript 巨集改寫為 JavaScript (教學)](../tutorial/tutorial_vbscript)
