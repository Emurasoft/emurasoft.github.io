# 框架函式

[外掛程式程式庫](https://github.com/Emurasoft/emeditor-plugin-library)的標頭檔 `etlframe.h` 包含類別範本 `CETLFrame` 和一些函式。您的類別衍生自 `CETLFrame`。 {{win}}

## 包含標頭檔之前

| 名稱 | 意義 |
| --- | --- |
| `ETL_FRAME_CLASS_NAME` | 您的類別的名稱。必須定義。 |
| `VERIFY(f)` | 即使在發行組建中，也必須執行 `f`。必須定義。 |
| `EE_EXTERN_ONLY` | 如果在多個 `.cpp` 檔案中包含標頭檔，請在除了其中一個檔案之外的所有檔案中定義。 |

請在一個 `.cpp` 檔案中寫入 `_ETL_IMPLEMENT`。它會產生用來建立和刪除您的類別物件的函式。

## 您的類別必須具備的函式

| 函式 | 呼叫的時機 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 使用者執行外掛程式時。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 發生一個或多個[事件](../event/index)時。EVENT\_CREATE 和 EVENT\_CLOSE 不會傳到這裡。請使用 EVENT\_CREATE\_FRAME 和 EVENT\_CLOSE\_FRAME。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | EmEditor 繪製功能表或工具列時。 |
| `BOOL QueryProperties( HWND hDlg )` | [EP\_QUERY\_PROPERTIES](../plugin_message/ep_query_properties)：如果有用於設定的對話方塊，請傳回 TRUE。 |
| `BOOL SetProperties( HWND hDlg )` | [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)：顯示對話方塊。 |
| `BOOL QueryUninstall( HWND hDlg )` | [EP\_QUERY\_UNINSTALL](../plugin_message/ep_query_uninstall) |
| `BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam )` | [EP\_SET\_UNINSTALL](../plugin_message/ep_set_uninstall) |
| `BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg )` | [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)：如果已處理按鍵，請傳回 TRUE。 |
| `BOOL UseDroppedFiles( HWND hwndView )` | [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files) |
| `BOOL DisableAutoComplete( HWND hwndView )` | [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) |
| `LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )` | [EP\_USER\_MSG](../plugin_message/ep_user_msg) |

您的類別也可以具有函式 `LRESULT SyncNow( HWND hwnd, UINT nFlags )`。EmEditor 會透過 [EP\_SYNC\_NOW](../plugin_message/ep_sync_now) 呼叫它。如果類別沒有此函式，框架會傳回 0。

類別也必須具有[所需的成員變數](../member_variables/index)中的常數。

## CETLFrame 的成員

| 成員 | 說明 |
| --- | --- |
| `HWND m_hWnd` | 物件所屬的 EmEditor 視窗 (框架視窗) 的控制代碼。 |
| `int GetProfileInt( LPCWSTR lpszEntry, int nDefault )` | 從外掛程式的設定讀取數字。 |
| `void GetProfileString( LPCWSTR lpszEntry, LPWSTR lpszBuf, DWORD cchBufSize, LPCWSTR lpszDefault )` | 讀取字串。 |
| `DWORD GetProfileBinary( LPCWSTR lpszEntry, LPBYTE lpBuf, DWORD cbBufSize )` | 讀取資料，例如結構。傳回位元組數或 0。 |
| `void WriteProfileInt( LPCWSTR lpszEntry, int nValue )` | 儲存數字。 |
| `void WriteProfileString( LPCWSTR lpszEntry, LPCWSTR lpszValue )` | 儲存字串。 |
| `void WriteProfileBinary( LPCWSTR lpszEntry, const LPBYTE lpBuf, DWORD cbBufSize, bool bVariableSize )` | 儲存資料。如果大小可能變更，`bVariableSize` 為 true。 |
| `void EraseEntry( LPCWSTR lpszEntry )` | 刪除一個值。 |
| `void EraseProfile()` | 刪除外掛程式的所有設定。 |

## 函式

| 函式 | 說明 |
| --- | --- |
| `CETLFrameX* GetFrame( HWND hwnd )` | 傳回檢視、框架視窗、自訂列或對話方塊的物件。如果沒有物件，則傳回 NULL。`GetFrameFromView` 和 `GetFrameFromDlg` 的作用相同。 |
| `CETLFrameX* GetFrameFromFrame( HWND hwndFrame )` | 傳回框架視窗控制代碼的物件。 |
| `HINSTANCE EEGetInstanceHandle()` | 傳回外掛程式的執行個體控制代碼。 |
| `HINSTANCE EEGetLocaleInstanceHandle()` | 傳回包含文字的 DLL 的執行個體控制代碼。取決於 `_USE_LOC_DLL`。 |
| `WORD EEGetCmdID()` | 傳回外掛程式的命令 ID。 |
| `BOOL GetModuleFile( LPWSTR szFileName )` | 傳回外掛程式的檔案名稱，不含資料夾和副檔名。緩衝區必須有 MAX\_PATH 個字元。 |
| `void GetModuleFilePath( LPCWSTR szFile, LPWSTR szPath )` | 傳回外掛程式資料夾中 `szFile` 檔案的完整路徑。緩衝區必須有 MAX\_PATH 個字元。 |

`GetFrame` 會傳回基底類別的指標。請使用 `static_cast<CMyFrame*>( GetFrame( hwnd ) )` 進行轉換。

## 另請參閱

- [您的第一個外掛程式 (教學)](../tutorial/first_plugin)
- [儲存設定 (教學)](../tutorial/settings)
- [外掛程式和多個視窗 (教學)](../tutorial/windows)
- [不使用框架的外掛程式 (教學)](../tutorial/no_framework)
