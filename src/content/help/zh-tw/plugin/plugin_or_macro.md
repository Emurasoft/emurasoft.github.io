# 外掛程式還是巨集？

您可以使用巨集和外掛程式來擴充 EmEditor。大多數工作使用巨集就已足夠。 {{win}}

| | 巨集 | 外掛程式 |
| --- | --- | --- |
| 語言 | JavaScript、VBScript 等 | C++ |
| 需要的工具 | 只需要 EmEditor | Visual Studio |
| EmEditor Free | 可以錄製和執行巨集 | 不會載入外掛程式 |
| 變更和測試 | 編輯巨集，然後執行 | 建置 DLL，然後重新啟動 EmEditor |
| 速度 | 足以應付大多數工作 | 必須處理每個字元或每一行時速度較快 |
| 自己的視窗 | 僅限訊息、[輸入方塊](../macro/tutorial/tutorial_input)和[功能表](../macro/tutorial/tutorial_menu) | 任何 Windows 控制項、自訂列和工具列 |
| 事件 | 巨集可以在開啟檔案等[事件](../macro/tutorial/tutorial_events)發生時執行 | 所有[事件](event/index)，包括輸入文字和移動游標 |
| 共用 | 任何人都可以閱讀和變更的文字檔案 | DLL 檔案 |
| EmEditor for Mac | 大多數巨集都可以運作 | 您自己的外掛程式無法運作 |

## 適合使用巨集的情況

- 工作是一系列命令、搜尋或文字變更
- 您想要經常修改
- 您也使用 EmEditor for Mac

## 適合使用外掛程式的情況

- 必須立即回應輸入
- 需要包含 Windows 控制項的視窗
- 使用 C++ 程式庫或 Windows 函式
- 逐字元處理非常大的檔案

您也可以結合使用兩者。巨集可以使用 [`ExecutePlugin`](../macro/editor/editor_executeplugin) 執行外掛程式，外掛程式也可以使用 [`Editor_RunMacro`](macro/editor_runmacro) 執行巨集。

## 另請參閱

- [您的第一個外掛程式 (教學)](tutorial/first_plugin)
- [巨集參考](../macro/index)
- [從巨集到外掛程式 (教學)](tutorial/from_macro)
- [範例外掛程式](samples)
- [外掛程式的常見問題](faq)
- [使用 AI 撰寫外掛程式 (教學)](tutorial/with_ai)
