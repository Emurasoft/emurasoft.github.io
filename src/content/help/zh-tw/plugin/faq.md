# 外掛程式的常見問題

本頁簡短回答開發人員的常見問題，並提供詳細說明的連結。 {{win}}

## 開始之前

### 可以使用哪些程式設計語言？

C++ 最合適，因為標頭檔、框架和所有範例都是針對 C++ 撰寫的。其他語言只要能夠建立 64 位元的 DLL，並像以 C 撰寫的 DLL 一樣匯出函式，也可以使用。[不使用框架的外掛程式 (教學)](tutorial/no_framework)中有 Rust 的範例。

一般的 .NET 類別庫 (例如以 C# 撰寫的類別庫) 無法運作，因為它不會匯出這樣的函式。如果您偏好 C#、Python 或其他語言，請撰寫讀取和寫入文字的程式，並將其作為[外部工具](../howto/customize/tools_external)執行，或從巨集或[小型外掛程式](tutorial/external_program)執行。

### 哪些版本的 EmEditor 會載入我的外掛程式？

Windows 版的 EmEditor Professional。EmEditor Free 和 EmEditor for Mac 不會載入您的外掛程式。如果您的擴充功能也必須在這些版本中運作，請撰寫[巨集](plugin_or_macro)。

### 可以免費提供或銷售我的外掛程式嗎？

可以。[外掛程式程式庫](https://github.com/Emurasoft/emeditor-plugin-library)和[範例](samples)採用 MIT 授權。只要保留著作權聲明和授權條款的全文，也可以用於商業用途。請參閱[與其他人共用外掛程式 (教學)](tutorial/share)。

### 每次 EmEditor 推出新版本時，都必須重新建置外掛程式嗎？

不需要。新版本會新增函式，而現有的函式會保留。只有在想要使用新的函式時，才需要重新建置外掛程式。這時，請取得目前的 `plugin.h`。32 位元的外掛程式是例外，必須重新建置為 x64 版本。請參閱[更新舊的外掛程式 (教學)](tutorial/update_plugin)。

## 外掛程式可以做到的事

### 一個外掛程式可以有多個命令嗎？

可以，但 EmEditor 只會顯示一個功能表項目。請參閱[在一個外掛程式中提供多個命令 (教學)](tutorial/several_commands)。

### 外掛程式可以變更部分單字的顏色嗎？

沒有任何函式可以為文字中的特定位置加上顏色。外掛程式可以使用 [`Editor_RunMacro`](macro/editor_runmacro) 執行巨集，以變更組態中醒目提示的單字。請參閱[變更顏色和醒目提示的單字 (教學)](../macro/tutorial/tutorial_highlight)。若要向使用者指出某個位置，也可以使用[書籤](tutorial/mark_text)，或在[自訂列](tutorial/custom_bar)中顯示清單。

### 外掛程式可以處理不是使用中的文件嗎？

可以讀取。使用 [`Editor_GetLineW`](macro/editor_getlinew) 時，請在 [GET\_LINE\_INFO](structure/get_line_info) 中指定文件。[`Editor_DocInfoEx`](macro/editor_docinfoex) 會傳回路徑、編碼和其他資訊。若要變更文字，請先使用 `EI_SET_ACTIVE_DOC` 切換到該文件。請參閱[處理文件和檔案 (教學)](tutorial/documents)。

### 其他程式可以將外掛程式介面的訊息傳送到 EmEditor 嗎？

只能傳送完全由數字組成的訊息。字串或結構是記憶體中的位址，只在建立它的處理程序中有效。使用其他程式的位址可能會導致 EmEditor 當機。請讓其他程式啟動 EmEditor 並執行[巨集](../macro/tutorial/tutorial_commandline)，或撰寫可以與該程式通訊的外掛程式。

### 外掛程式可以在沒有 EmEditor 視窗的情況下執行嗎？

不可以。EmEditor 會在啟動時載入外掛程式，而且每個函式都需要視窗的控制代碼。

## 開發期間

### 為什麼 Visual Studio 無法寫入 DLL？

因為 EmEditor 正在使用該檔案。請在建置之前關閉 EmEditor。請參閱[建置和偵錯 (教學)](tutorial/build_debug)。

### 為什麼函式會傳回 0 或錯誤？

最常見的原因是：沒有設定結構的 `cbSize`、文件是唯讀的，或是函式在快速檢視模式下或非 CSV 模式下無法使用。請參閱[如果外掛程式無法運作 (教學)](tutorial/troubleshoot)和[錯誤代碼](const/error)。

### 為什麼第一行在外掛程式中是 0，在巨集中是 1？

外掛程式介面是針對 C++ 設計的，而 C++ 的陣列從 0 開始。向使用者顯示行號時，請加上 1。請參閱[文字中的位置 (教學)](tutorial/positions)。

### 如何知道我的外掛程式是否會讓 EmEditor 變慢？

請在 `OnEvents` 中使用 `QueryPerformanceCounter` 測量時間，並將結果寫入用於偵錯的檔案或視窗，而不要寫入文件。每次按下按鍵時，此函式所需的時間通常應少於一毫秒。請將其他工作移到 [`EVENT_IDLE`](tutorial/events)、[計時器](tutorial/timer)或[執行緒](tutorial/thread)。

### 哪裡可以找到能夠實際運作的程式碼？

大多數[內嵌函式](macro/index)的頁面都有在 EmEditor 中執行過的範例。[訊息](message/index)和[結構](structure/index)的頁面有對應函式的連結。[教學](tutorial/index)提供完整的外掛程式，[範例](samples)則是完整的專案。

## 另請參閱

- [外掛程式教學](tutorial/index)
- [外掛程式還是巨集？](plugin_or_macro)
- [如果外掛程式無法運作 (教學)](tutorial/troubleshoot)
- [外掛程式參考的用語](terms)
- [如果外掛程式導致錯誤 (教學)](tutorial/crash)
- [使用 AI 撰寫外掛程式 (教學)](tutorial/with_ai)
