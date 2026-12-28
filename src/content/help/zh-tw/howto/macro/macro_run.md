# 執行巨集檔案

您可以自己撰寫巨集，也可以使用他人撰寫的巨集。巨集檔案的副檔名為 `.jsee` 或 `.vbee`。{{pro}}

請只執行您信任的巨集。巨集可以變更您的檔案。

1. 在 **巨集** 功能表中選擇 [**選取**](../../cmd/macros/macro_select)，然後選擇檔案。
2. 在同一個功能表中選擇 [**執行**](../../cmd/macros/quick_macro_run)，或按 **Ctrl+Shift+P**（Mac 上為 **⌃⇧P**）。

如果巨集已在 EmEditor 中開啟，請選擇 [**選擇目前的檔案**](../../cmd/macros/macro_select_this) 來代替第一個步驟。

若要執行從網頁或 AI 複製的巨集，請在 **巨集** 功能表中選擇 [**從剪貼簿執行**](../../cmd/macros/macro_run_clipboard)。

如果巨集一直沒有結束，請在同一個功能表中選擇 [**停止**](../../cmd/macros/macro_stop)。

## 在功能表中顯示巨集

1. 在 **巨集** 功能表中選擇 [**自訂**](../../cmd/macros/customize_macro)，然後開啟 [**我的巨集** 頁面](../../dlg/macro_customize/my_macros/index)。
2. 按一下 **新增**，然後選擇檔案。
3. 按一下 **確定**。

之後就可以從 **巨集** 功能表執行每個巨集，或為其[指派快速鍵](../customize/usage_keyboard)。

## 自動執行巨集

在 **我的巨集** 頁面上選擇巨集，勾選 **在發生事件時執行**，然後按一下 **事件**。例如，巨集可以在每次開啟檔案時執行。

您也可以使用 `/mf` [命令列選項](../file/file_commandline)執行巨集。

## 另請參閱

- [錄製或執行巨集](macro_record)
- [巨集參考](../../macro/index)
- [Mac 上的巨集](../mac/mac_macros)
- [撰寫巨集](macro_write)
