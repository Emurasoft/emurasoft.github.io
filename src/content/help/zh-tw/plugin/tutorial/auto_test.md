# 自動測試外掛程式 (教學)

每次變更之後，都應該檢查外掛程式是否仍然可以正確處理各種文字。巨集可以在幾秒內為您完成這項工作。 {{win}}

## 巨集

此巨集會檢查[讀取和變更文字 (教學)](text)的第一個範例。該範例會在選取的文字前後加上引號。請將巨集以帶簽名的 UTF-8 儲存為 `test.jsee`。

```js
#language = "V8"
// 使用多種文字執行外掛程式，並將結果寫入檔案。
const FOLDER = ScriptFullName.replace(/[^\\]*$/, "");   // 此巨集所在的資料夾
const PLUGIN = FOLDER + "x64\\Debug\\MyPlugin.dll";
const RESULT = FOLDER + "result.txt";
let strLog = "";
let nFailed = 0;

function test(strName, strText, strExpected) {
  editor.NewFile();
  document.write(strText);
  document.selection.SelectAll();
  editor.ExecutePlugin(PLUGIN, eePluginAbsolutePath);
  const bOK = (document.Text == strExpected);
  if (!bOK) nFailed++;
  strLog += `${bOK ? "OK    " : "FAILED"} ${strName}\r\n`;
  if (!bOK) strLog += `  expected: ${strExpected}\r\n  result:   ${document.Text}\r\n`;
  document.Saved = true;   // 關閉文件時不詢問
  document.close();
}

test("one word", "abc", "\"abc\"");
test("Japanese", "日本語", "\"日本語\"");
test("two lines", "a\r\nb", "\"a\r\nb\"");

editor.NewFile();
document.write(strLog + `failed: ${nFailed}\r\n`);
document.Save(RESULT);
editor.ExecuteCommandByID(4119);   // 關閉所有文件和 EmEditor
```

此巨集假設 DLL 檔案位於巨集所在資料夾下的 `x64\Debug` 資料夾中。如果您的專案在其他資料夾中產生該檔案，請變更 `PLUGIN`。由於 DLL 不在 EmEditor 的 `PlugIns` 資料夾中，因此需要 `eePluginAbsolutePath` 旗標。

`test` 函式會建立包含文字的文件、選取全部文字、執行外掛程式，然後將文件與預期的文字進行比較。之後，`result.txt` 檔案會包含每個測試的結果，每個測試一行：

```text
OK     one word
OK     Japanese
OK     two lines
failed: 0
```

## 執行巨集

1. 建置外掛程式，並使用 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins) 新增一次。`ExecutePlugin` 只能找到此清單中的外掛程式。
2. 執行下列命令：

```text
"C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

3. EmEditor 關閉之後，開啟 `result.txt`。

`/sp` 會將 EmEditor 啟動為獨立的處理程序，因此測試不會變更您已開啟的文件。`/mf` 會執行巨集。如果將此命令加入 Visual Studio 專案設定中的 **建置事件 > 建置後事件**，每次建置之後都會執行測試。

## 應該測試的項目

- 空白的文件和空行
- 多行的選取範圍，以及沒有選取任何文字的情況
- 由兩個 `WCHAR` 組成的字元，例如表情符號
- 使用 LF 換行字元的檔案，以及 CSV 檔案
- 執行外掛程式之後的 **復原**

如果外掛程式會開啟訊息方塊或對話方塊，測試就會停下來。請讓外掛程式只在使用者執行時才顯示這些方塊。巨集可以改用 [`ExecutePlugin`](../../macro/editor/editor_executeplugin) 的 `eePluginUserMessage` 旗標傳送訊息。請參閱[與巨集和外掛程式交換資料 (教學)](messages)。

## 分開測試計算的部分

請將不需要 EmEditor 的部分 (例如字串的轉換) 放在使用 `std::wstring` 參數的函式中。這樣一來，一般的測試專案不需要 EmEditor 就可以檢查這些函式。[CharacterCount](https://github.com/Emurasoft/CharacterCount) 範例使用 GoogleTest 進行這樣的測試。

## 另請參閱

- [建置和偵錯 (教學)](build_debug)
- [如果外掛程式無法運作 (教學)](troubleshoot)
- [從命令列執行巨集 (教學)](../../macro/tutorial/tutorial_commandline)
- [從命令列建置 (教學)](command_line)
