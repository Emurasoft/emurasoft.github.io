# EmEditor for Mac

EmEditor for Mac 是 EmEditor 的 macOS 版本。它與 EmEditor for Windows 共用文件引擎，因此巨型檔案、快速檢視模式、CSV、尋找和取代、篩選、排序、比較、巨集以及大多數其他功能在兩個平台上的運作方式相同。本說明的其餘部分描述的是 EmEditor for Windows；本節的頁面則說明在 Mac 上的不同之處。

```{toctree}
:maxdepth: 1
mac_differences
mac_shortcuts
mac_commandline
mac_files_permissions
mac_settings
mac_macros
mac_registration
```

## 系統需求

- macOS 26 或更新版本
- 配備 Apple 晶片的 Mac

## 安裝 EmEditor

1. 從 [EmEditor 下載頁面](https://www.emeditor.com/download/)下載磁碟映像檔 (`emeditor-<version>.dmg`)。
2. 開啟磁碟映像檔，然後將 **EmEditor** 拖曳到 **應用程式** 資料夾。
3. 從 **應用程式** 資料夾開啟 **EmEditor**。

若要在終端機中使用 `emeditor` 命令，請參見[在終端機中使用 emeditor 命令](mac_commandline)。

## 更新 EmEditor

EmEditor 會自動檢查更新。第二次啟動 EmEditor 時，它會詢問您是否要這樣做。若要立即檢查，請選取 **EmEditor** 功能表上的 **檢查更新**。

**自訂** 對話方塊的 [**更新** 頁面](../../dlg/customize/update/index)上有 **自動檢查更新**、**結束時自動安裝**、**包括預覽版本** 和 **檢查頻率** 選項。有關下載資料夾和記錄檔的選項在 Mac 上無法使用。

## 開啟設定

選取 **EmEditor** 功能表上的 **設定** (⌘,) 或 **工具** 功能表上的 **自訂**。兩者都會開啟 **自訂** 對話方塊。若要變更某個組態的設定，請選取 **工具** 功能表上的 **目前的組態屬性** (⌥⌘,)。

## 語言

EmEditor 會使用您在 macOS 中的偏好語言裡第一個受其支援的語言，否則使用英文。若要使用其他語言，請在 **自訂** 對話方塊的 [**語言/圖示** 頁面](../../dlg/customize/lang/index)上或在啟動視窗中選取該語言，然後重新啟動 EmEditor。

## 解除安裝 EmEditor

1. 如果這部 Mac 已註冊，請選取 **說明** 功能表上的 **註冊資訊**，然後按一下 **取消註冊**，這樣該授權就可以在其他裝置上使用。
2. 結束 EmEditor，然後將 **EmEditor** 從 **應用程式** 資料夾移到垃圾桶。

設定會保留在 `~/Library/Containers/com.emurasoft.emeditor` 資料夾中。如果不再需要這些設定，請刪除此資料夾。
