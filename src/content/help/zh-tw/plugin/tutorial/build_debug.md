# 建置和偵錯 (教學)

EmEditor 使用外掛程式時，會讓外掛程式的 DLL 檔案保持開啟。本頁說明在這種情況下如何開發，以及如何在偵錯工具中讓外掛程式停下來。 {{win}}

## 建置之前關閉 EmEditor

如果 EmEditor 正在使用 DLL，Visual Studio 就無法寫入該檔案，並會顯示錯誤 LNK1104 (「無法開啟檔案」)。請關閉 EmEditor 的所有視窗。如果工作列的通知區域中有 EmEditor 圖示，請以滑鼠右鍵按一下該圖示，並從該處結束 EmEditor。

## 從 Visual Studio 啟動 EmEditor

1. 在 **專案** 功能表中，選擇 **屬性**，然後選擇 **偵錯** 頁面。
2. 在 **命令** 中，輸入 EmEditor 的路徑，例如 `C:\Program Files\EmEditor\EmEditor.exe`。
3. 在 **命令引數** 中，輸入 `/sp`。如果需要開啟檔案，請加上該檔案：`/sp "C:\Projects\test.txt"`。
4. 使用 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins) 新增偵錯版本的 DLL。這個步驟只需要執行一次。
5. 按下 F5。EmEditor 會啟動，並且 Visual Studio 會在您的中斷點停下來。

`/sp` 參數會將 EmEditor 啟動為獨立的處理程序。如果沒有這個參數，檔案會由已在執行的 EmEditor 開啟，新的處理程序會結束，偵錯工具也會隨之結束。使用 `/sp` 時，無法使用某些需要多個視窗和索引標籤的功能。

若要對已在執行的 EmEditor 進行偵錯，請使用 **偵錯** 功能表中的 **附加至處理序**，然後選擇 `EmEditor.exe`。

## 測試時顯示值

`OutputDebugStringW()` 會寫入 Visual Studio 的 **輸出** 視窗。您也可以寫入 EmEditor 的輸出列：

```cpp
WCHAR sz[80];
swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
```

請勿在 [`OnEvents`](events) 中留下訊息方塊。訊息方塊本身會變更焦點，因此在訊息方塊開啟期間，EmEditor 會傳送更多事件。

## 發行版本

請只將發行版本提供給其他人。偵錯版本需要只有 Visual Studio 才會安裝的檔案。在發行版本中，**C/C++ > 程式碼產生 > 執行階段程式庫** 設定會決定其他電腦需要什麼：

- **多執行緒 (/MT)**：DLL 不需要其他檔案即可運作。
- **多執行緒 DLL (/MD)**：電腦需要 Visual C++ 可轉散發套件。

## 另請參閱

- [如果外掛程式無法運作 (教學)](troubleshoot)
- [與其他人共用外掛程式 (教學)](share)
- [自動測試外掛程式 (教學)](auto_test)
- [從命令列建置 (教學)](command_line)
- [如果外掛程式導致錯誤 (教學)](crash)
