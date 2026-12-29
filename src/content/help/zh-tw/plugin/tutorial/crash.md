# 如果外掛程式導致錯誤 (教學)

如果外掛程式使用錯誤的位址，或沒有攔截例外狀況，Windows 通常會關閉整個程式。EmEditor 會攔截許多這樣的錯誤。本頁說明使用者會看到什麼，以及如何在程式碼中找到發生錯誤的位置。 {{win}}

## 會發生什麼情況

| 發生錯誤的位置 | EmEditor 的動作 |
| --- | --- |
| `OnCommand`、`OnEvents`、`QueryStatus` | 顯示「**外掛程式中發生錯誤。**」，以及 DLL 的路徑和函式的名稱。 |
| 外掛程式的執行緒，或外掛程式自己的視窗的視窗程序 | 顯示關於錯誤的訊息，然後關閉。 |
| 計時器函式 (沒有視窗的 `SetTimer`) | 沒有任何動作。Windows 會忽略錯誤，而函式的其餘部分不會執行。 |

在第一種情況下，使用者可以從三個按鈕中選擇：

- **停用** 會在 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins) 中關閉外掛程式。使用者可以在該處重新開啟。
- **忽略** 會繼續執行。外掛程式的函式會在發生錯誤的位置結束，因此工作並未完成。
- **關閉 EmEditor** 會關閉 EmEditor，並寫入當機報告。

即使 EmEditor 繼續執行，外掛程式也沒有釋放記憶體或關閉檔案，而且可能已經損壞 EmEditor 的資料。請儲存文件，然後重新啟動 EmEditor。請在您的程式碼中攔截預期會發生的錯誤。請參閱[可靠的外掛程式 (教學)](reliable)。

## 當機報告

當機報告是文字檔案，名稱由 `Crash-` 加上日期和時間組成。它位於 `C:\ProgramData\Emurasoft\EmEditor\Error` 資料夾中。如果 EmEditor 將設定儲存在 INI 檔案中 (例如可攜式版)，則位於 EmEditor 資料夾的 `Error` 資料夾中。訊息中有該資料夾的連結。如果外掛程式的使用者回報錯誤，請向對方索取此檔案。此檔案包含該電腦上的路徑，因此請不要公開。

以下幾行對您很重要：

```text
Exception Code: 0xC0000005 (STATUS_ACCESS_VIOLATION), AV: write at 0x0000000000000000
...
=== Stack ===
00007FF906FF18A2 (MyPlugin): CMyFrame::OnCommand
...
C:\Projects\MyPlugin\MyPlugin.dll:MyPlugin.dll (00007FF906FF0000), size: 151552
...
SuspectModule: C:\Projects\MyPlugin\MyPlugin.dll
```

- `Exception Code` 是錯誤的類型。在此範例中，外掛程式寫入了位址 0，表示使用了空指標。
- `Stack` 之後的幾行會顯示錯誤發生在哪些函式中。第一行是最內層的函式。
- `SuspectModule` 是最可能導致錯誤的檔案。

| 代碼 | 意義 |
| --- | --- |
| 0xC0000005 | 錯誤的位址：空指標、已刪除的物件，或過大的索引 |
| 0xE06D7363 | 未攔截的 C++ 例外狀況 |
| 0xC00000FD | 堆疊不足：函式無止境地呼叫自己，或區域變數過大 |
| 0xC0000094 | 除以零 |

## 函式的名稱

函式的名稱位於 PDB 檔案中，Visual Studio 會將此檔案與 DLL 一起建立。如果 `MyPlugin.pdb` 位於 DLL 的資料夾中，報告就會顯示名稱。如果沒有此檔案，就不會顯示名稱，或會顯示其他函式的名稱，通常是 `PlugInProc`。因此，如果使用者沒有 PDB 檔案，請不要相信其報告中的名稱。

您仍然可以自行找出函式：

1. 將 **連結器 > 偵錯 > 產生對應檔** 設為 **是 (/MAP)**，並保留您共用的每個版本的 `MyPlugin.map` 和 `MyPlugin.pdb` 檔案。
2. 位址是十六進位數字。從堆疊上的位址減去 DLL 的位址。在此範例中，`00007FF906FF18A2` 減去 `00007FF906FF0000` 等於 `18A2`。
3. 加上 DLL 的一般位址 `180000000`。結果是 `1800018A2`。
4. 在對應檔的 **Rva+Base** 欄中，尋找起始位址等於或小於此位址的最後一個函式：

```text
 0001:000008a0       ?OnCommand@CMyFrame@@UEAAXPEAUHWND__@@@Z 00000001800018a0 f   MyPlugin.obj
```

## 使用偵錯工具尋找錯誤

如果您自己可以重現錯誤，使用偵錯工具會更快。請依照[建置和偵錯 (教學)](build_debug)的說明，從 Visual Studio 啟動 EmEditor。偵錯工具會在導致錯誤的那一行停下來。如果因為 EmEditor 攔截了錯誤而沒有停下來，請選擇 **偵錯 > 視窗 > 例外狀況設定**，然後開啟 **Win32 Exceptions** 和 **C++ Exceptions**。

如果錯誤只是偶爾發生：

- 請在用來測試計算部分的測試程式中，開啟 **C/C++ > 一般 > Enable Address Sanitizer**。程式碼在緩衝區之外讀取或寫入時，測試程式會停下來。
- 請檢查文件的文字變更之後，字串的指標是否仍然有效。
- 請檢查執行緒、計時器或視窗在 `EVENT_CLOSE_FRAME` 之後是否仍然存在。

## 另請參閱

- [可靠的外掛程式 (教學)](reliable)
- [建置和偵錯 (教學)](build_debug)
- [如果外掛程式無法運作 (教學)](troubleshoot)
- [在背景執行耗時的工作 (教學)](thread)
