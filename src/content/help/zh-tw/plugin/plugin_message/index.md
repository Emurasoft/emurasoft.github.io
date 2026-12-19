# 外掛程式訊息

| 訊息 | 說明 |
| --- | --- |
| [EP\_DISABLE\_AUTO\_COMPLETE](ep_disable_auto_complete) | 查詢是否應該停用括弧/引號自動完成功能。 |
| [EP\_GET\_BITMAP](ep_get_bitmap) | 檢索顯示在工具列上的外掛程式的點陣圖資源 ID，包括各種大小和顏色深度。 |
| [EP\_GET\_INFO](ep_get_info) | 檢索有關外掛程式的資訊。 |
| [EP\_GET\_MASK](ep_get_mask) | 檢索工具列上外掛程式按鈕的遮罩顏色。 |
| [EP\_GET\_MENU\_TEXT](ep_get_menu_text) | 檢索外掛程式功能表項目文字。 |
| [EP\_GET\_NAME](ep_get_name) | 檢索外掛程式名稱。 |
| [EP\_GET\_STATUS\_MESSAGE](ep_get_status_message) | 檢索與工具列提示文字合併的狀態列文字。 |
| [EP\_GET\_VERSION](ep_get_version) | 檢索外掛程式版本。 |
| [EP\_QUERY\_PROPERTIES](ep_query_properties) | 查詢屬性是否可用。 |
| [EP\_QUERY\_UNINSTALL](ep_query_uninstall) | 查詢外掛程式是否可以被解除安裝。 |
| [EP\_SET\_PROPERTIES](ep_set_properties) | 請求外掛程式顯示屬性。 |
| [EP\_SET\_UNINSTALL](ep_set_uninstall) | 解除安裝外掛程式。 |
| [EP\_PRE\_TRANSLATE\_MSG](ep_pre_translate_msg) | 在每個 Windows 訊息被轉換之前呼叫。 |
| [EP\_USE\_DROPPED\_FILES](ep_use_dropped_files) | 查詢外掛程式是否要使用被拖放的檔案。 |
| [EP\_USER\_MSG](ep_user_msg) | 向外掛程式傳送使用者定義的訊息。 |
| [EP\_SYNC\_NOW](ep_sync_now) | 如果支援同步功能，則指示外掛程式立即同步。 |

EmEditor 會將這些訊息傳送給外掛程式匯出的 [PlugInProc 函式](../exports/index)。

這些常數在標頭檔 (plugin.h) 中被定義。

```{toctree}
:maxdepth: 1
:hidden:
ep_disable_auto_complete
ep_get_bitmap
ep_get_info
ep_get_mask
ep_get_menu_text
ep_get_name
ep_get_status_message
ep_get_version
ep_pre_translate_msg
ep_query_properties
ep_query_uninstall
ep_set_properties
ep_set_uninstall
ep_sync_now
ep_use_dropped_files
ep_user_msg
```
