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

- **EmEditor 的名稱。** V8 巨集不能將 [`Window` 物件](../window/index)的名稱（例如 `status`、`Top`、`Width`、`document` 或 `editor`）用作變數名稱，也不能用作不加引號的索引鍵。請寫成 `{ "status": 1 }`，而不是 `{ status: 1 }`。
- **反引號中的文字。** 請不要在反引號之間將這些名稱寫成一般文字。在 `` `the document` `` 中，這個單字會變成 `__ee.document`。這類文字請使用引號。像 `` `${document.Name}` `` 這樣的運算式則沒有問題。
- **語法錯誤。** 如果 V8 巨集沒有任何作用，也沒有出現訊息，請檢查語法是否有錯誤，例如缺少括號，或使用了上述名稱。
- **集合。** `for...of` 不能用於 EmEditor 的集合，例如 `editor.Documents`。請使用 `Count` 和 `Item`，或 `Enumerator` 物件。
- **非同步程式碼。** 執行完最後一行後，巨集就會結束，不會等待 `await` 或 `setTimeout`。若要等待，請將 [`KeepRunning` 屬性](../shell/keep_running)設定為 `true`。

## 另請參閱

- [\#language 指示詞 (Script 指示詞)](../directive/language)
- [從網路取得資料 (教學)](../tutorial/tutorial_fetch)
- [Windows Script Host (功能)](windows_scripting_host)
- [將 VBScript 巨集改寫為 JavaScript (教學)](../tutorial/tutorial_vbscript)
