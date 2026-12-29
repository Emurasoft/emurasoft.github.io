# 更新舊的外掛程式 (教學)

舊版 EmEditor 的外掛程式通常只需要少量的變更。 {{win}}

## 建置 x64 版本

從版本 25.2 開始，Windows 版 EmEditor 只提供 64 位元版本，無法載入 32 位元的外掛程式。如果您沒有原始程式碼，請向作者索取 64 位元的版本。

1. 在目前版本的 Visual Studio 中開啟專案，並讓 Visual Studio 更新專案。
2. 從[外掛程式程式庫](https://github.com/Emurasoft/emeditor-plugin-library)將目前的 `plugin.h`、`etlframe.h` 和 `exports.def` 檔案複製到專案。
3. 在 **組態管理員** 中，新增 **x64** 平台。
4. 與[第一頁](first_plugin)中的專案設定進行比較。
5. 建置外掛程式，並更正錯誤。

## 錯誤和更正方法

| 編譯器的訊息 | 更正方法 |
| --- | --- |
| C2664：無法從 `POINT *` 轉換成 `POINT_PTR *` | 請使用 [`POINT_PTR`](../structure/point_ptr) 表示文字中的位置。 |
| C2664：無法從 `SIZE *` 轉換成 `SIZE_PTR *` | 請使用 [`SIZE_PTR`](../structure/size_ptr)。 |
| C2039：`cb` 不是 `_GET_LINE_INFO` 的成員 | 請使用 `cch`。這是以字元為單位的緩衝區大小。 |
| C2065：`EVENT_LANGUAGE`：未宣告的識別項 | 請使用 `EVENT_UI_CHANGED`。 |
| C2065：`LFI_USE_TEMP_FILE`：未宣告的識別項 | 請使用 `LFI_USE_DISK_MODE`。 |
| C2065：`GWL_USERDATA`：未宣告的識別項 | 請使用 `GetWindowLongPtr`、`SetWindowLongPtr` 和 `GWLP_USERDATA`。 |
| C2039：`UserMessage` 不是 `CMyFrame` 的成員 | 請將函式加入您的類別。`UseDroppedFiles`、`DisableAutoComplete` 和 `PreTranslateMessage` 也一樣。如需類別必須具備的所有函式的清單，請參閱[框架函式](../framework/index)。 |
| C2039：`_USE_CUSTOM_BAR` 不是 `CMyFrame` 的成員 | 請將常數加入 `enum`。請參閱[所需的成員變數](../member_variables/index)。 |
| C3861：`Editor_Insert`：找不到識別項 | 請使用結尾為 `W` 的函式，在此例中為 `Editor_InsertW`。 |

## 不可忽略的警告

| 警告 | 意義 |
| --- | --- |
| C4244, C4267 | 將 64 位元的數字放入 32 位元的變數，例如將行數放入 `int`。請使用 `UINT_PTR` 或 `LONG_PTR`。 |
| C4302, C4311, C4312 | 將指標或控制代碼放入 32 位元的變數。外掛程式會當機。請使用 `LONG_PTR`。 |

## 使用新的函式

- 文字是 Unicode。請使用結尾為 `W` 的函式，並使用 `WCHAR` 代替 `TCHAR`。
- `Editor_FindReplace` 可以取代多個較舊的函式，並會傳回符合的字串數目。
- 使用 `EI_GET_BAR_TEXT_COLOR` 和其他命令，可以讓視窗配合主題。請參閱[深色模式和高解析度 (教學)](dark_mode)。
- [各版本的新函式](../versions)列出了每個版本新增的函式。

## 另請參閱

- [您的第一個外掛程式 (教學)](first_plugin)
- [如果外掛程式無法運作 (教學)](troubleshoot)
- [與其他人共用外掛程式 (教學)](share)
