# 如果外掛程式無法運作 (教學)

以下是撰寫外掛程式時最常見的問題。 {{win}}

## Visual Studio 中的錯誤

| 訊息 | 解決方法 |
| --- | --- |
| `SNDMSG`：找不到識別項 | 在 `etlframe.h` 之前加入 `#include <windowsx.h>`。 |
| `VERIFY`：找不到識別項 | 在 `etlframe.h` 之前定義 `VERIFY`。 |
| `ETL_FRAME_CLASS_NAME`：`etlframe.h` 中發生錯誤 | 在 `etlframe.h` 之前，將 `ETL_FRAME_CLASS_NAME` 定義為您的類別名稱。 |
| 無法解析的外部符號 `__imp_PathIsRelativeW` | 加入 `#pragma comment( lib, "shlwapi.lib" )`。 |
| 無法解析的外部符號 `_ETLCreateFrame` | 在一個 `.cpp` 檔案中寫入 `_ETL_IMPLEMENT`。 |
| `DllMain` 已經定義 | 刪除專案範本的 `dllmain.cpp`。 |
| `etlframe.h` 的符號已經定義 | 多個 `.cpp` 檔案包含了該標頭檔。除了其中一個檔案之外，請在所有檔案的 `#include "etlframe.h"` 之前寫入 `#define EE_EXTERN_ONLY`。 |
| LNK1104：無法開啟檔案 `MyPlugin.dll` | EmEditor 正在使用該檔案。請關閉 EmEditor。 |

## 外掛程式沒有出現在 EmEditor 中

- EmEditor Free 不會載入外掛程式。請確認您使用的是 EmEditor Professional。
- DLL 必須是 64 位元的 DLL。請確認平台是 **x64**。
- 函式必須匯出。請確認在您建置的組態中，**模組定義檔** 設為 `exports.def`。
- 如果您變更了 `OnEvents` 或匯出用的檔案，請確認所有[要匯出的函式](../exports/index)都還在。
- 在其他電腦上，使用 /MD 建置的 DLL 需要 Visual C++ 可轉散發套件。

## 外掛程式沒有任何作用

- 請確認 `OnCommand` 是否被呼叫：設定中斷點，或寫入輸出列。
- 函式失敗時會傳回 0 或負值。請檢查傳回值。如需錯誤代碼的清單，請參閱[錯誤代碼](../const/error)。
- 如果文件是唯讀的，就無法變更文字。
- 許多結構都有 `cbSize` 成員。如果沒有設定，訊息會被忽略。
- 行和欄在外掛程式中從 0 開始，但在巨集中從 1 開始。

## 在發行版本中無法儲存設定

請參閱[儲存設定 (教學)](settings)。

## EmEditor 關閉或停止回應

- 請勿在 `OnEvents` 中呼叫會顯示訊息方塊的函式。
- 請設定結構的所有成員。定義結構時，請寫上 `= { 0 }`。
- 除非函式的頁面允許，否則請勿將空指標 (NULL) 用於字串。使用 [`Editor_EditTemp`](../macro/editor_edittemp) 時，如果沒有圖示，請指定 `L""`。
- `EVENT_CLOSE_FRAME` 傳送時，請停止執行緒和計時器。
- 若要確認原因是否為您的外掛程式，請在 **自訂外掛程式** 中將其關閉。
- 如果 EmEditor 顯示「**外掛程式中發生錯誤。**」，或者 EmEditor 關閉，請參閱[如果外掛程式導致錯誤 (教學)](crash)。

## 另請參閱

- [建置和偵錯 (教學)](build_debug)
- [您的第一個外掛程式 (教學)](first_plugin)
- [可靠的外掛程式 (教學)](reliable)
- [自動測試外掛程式 (教學)](auto_test)
- [外掛程式的常見問題](../faq)
- [如果外掛程式導致錯誤 (教學)](crash)
