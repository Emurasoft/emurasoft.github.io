# EmEditor 隨附的巨集 (教學) {{win}}

EmEditor for Windows 隨附了一些巨集。這些巨集位於 EmEditor 安裝資料夾中的 `Macros` 資料夾。您可以直接使用，也可以閱讀其內容，了解實際的巨集是如何撰寫的。

| 巨集 | 功能 |
| --- | --- |
| `Sum.jsee` | 顯示選取範圍中數字的總和。按一下 **確定** 即可複製總和。 |
| `ValidateXml.jsee` | 檢查文件是否為正確的 XML，並在輸出列中顯示錯誤。 |
| `AutoCopy.jsee` | 開啟或關閉 [**自動複製**](../../cmd/edit/auto_copy)。 |
| `IPTip.jsee` | 顯示 IP 位址所屬的國家或地區。此巨集需要資料庫，請自行下載。巨集的前幾行寫有下載網址和資料夾。 |
| `WrapTags.jsee` | 使用 [**程式碼片段** 外掛程式](../../howto/plugin/plugin_snippets)，將選取的文字放在 HTML 或 XML 標籤中。 |
| `SymbolList.jsee`、`GoToDefinition.jsee`、`ParameterInfo.jsee`、`PopBrowseContext.jsee` | 使用 [**專案** 外掛程式](../../howto/plugin/plugin_projects)，處理專案中的函式。 |
| `AI.jsee` | 向 OpenAI 詢問有關選取文字的問題。此巨集需要 API 金鑰。EmEditor 的 [**AI** 命令](../../cmd/ai/index)更容易使用。 |

## 將巨集新增到「我的巨集」

1. 在 **巨集** 功能表中選擇 [**自訂**](../../cmd/macros/customize_macro)，然後開啟 [**我的巨集** 頁面](../../dlg/macro_customize/my_macros/index)。
2. 按一下 **新增**，然後選擇巨集。

## 變更巨集

請不要變更此資料夾中的檔案，因為更新 EmEditor 時會取代這些檔案。請將巨集複製到您自己的資料夾，例如文件資料夾中的 `My Macros`，然後變更複本。

## 另請參閱

- [實用的簡短巨集 (教學)](tutorial_recipes)
- [巨集](../../howto/macro/index)
