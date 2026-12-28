# 使用可攜式版 {{win}}

可攜式版不需要安裝就能使用，例如可以從 USB 隨身碟執行。設定會儲存在 EmEditor 的資料夾中，因此會隨著資料夾一起移動。

如果您只在一台電腦上使用 EmEditor，建議您使用[其他版本](../registration/index)，因為這些版本會自動更新。

## 開始使用

1. 從[下載頁面](https://zh-tw.emeditor.com/download/)下載可攜式版。
2. 將 ZIP 檔案解壓縮到您可以儲存檔案的資料夾，例如 USB 隨身碟上的資料夾。請不要使用 **Program Files** 資料夾。
3. 在此資料夾中，按兩下 `EmEditor.exe`。
4. 若要註冊 EmEditor，請在 **說明** 功能表中選擇 [**註冊資訊**](../../cmd/help/registration_info)。

## 與其他版本的差異

| 功能 | 可攜式版 |
| --- | --- |
| 設定 | 儲存在 EmEditor 的資料夾中，而不是登錄中 |
| 更新 | 需要自行安裝。 |
| AI 功能 | 請先安裝 [ChatAI 外掛程式](https://zh-tw.emeditor.com/download-chatai/)。 |
| 系統匣圖示 | 可以使用，但無法在 Windows 啟動時自動顯示 |
| 開始功能表、跳躍清單和檔案總管的功能表 | 無法使用 |
| 以登錄檔匯入和匯出設定 | 無法使用。請改為複製資料夾。 |

## 更新可攜式版

1. 關閉所有 EmEditor 視窗。如果您使用系統匣圖示，也請關閉它。
2. 為 EmEditor 資料夾建立複本。
3. 下載新版本，然後將 ZIP 檔案解壓縮到新的資料夾。
4. 將新資料夾中的所有檔案複製到您的 EmEditor 資料夾，並取代舊的檔案。

您的設定會保持不變。如果您變更過 `eeUseIni.ini`，請先從新資料夾中刪除此檔案，然後再複製檔案。

## 將設定儲存在其他資料夾

1. 關閉 EmEditor。
2. 使用其他編輯器開啟 EmEditor 資料夾中的 `eeUseIni.ini`，然後輸入要儲存設定的資料夾：

```ini
[IniDir]
IniDir=%UserProfile%\EmEditorSettings
```

3. 以帶有簽名 (BOM) 的 UTF-16LE 編碼儲存檔案。

使用此範例中的資料夾時，電腦的每位使用者都會有自己的設定。

## 另請參閱

- [安裝和註冊指南](../registration/index)
- [更新或解除安裝 EmEditor](../update/index)
- [備份、移轉或重設設定](../customize/config_backup)
