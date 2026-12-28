# 安裝和註冊指南

EmEditor 有多種安裝和註冊方法。請選擇適合您的環境的方法，然後依照相應部分的步驟操作。本頁面介紹 EmEditor for Windows。如需 Mac 的資訊，請參閱 [EmEditor for Mac](../mac/index) 和[註冊 EmEditor for Mac](../mac/mac_registration)。

| 方法 | 部署類型 | 更新 | 適用對象 |
|---|---|---|---|
| Microsoft Store | 按使用者 | 自動 | 希望快速開始使用的使用者 |
| 按使用者安裝 | 按使用者 | 自動 | 進階使用者 |
| 按電腦安裝 | 按電腦 | 手動 | IT 系統管理員 |
| [可攜式版](../portable/index) | 無 | 手動 | 從 USB 隨身碟使用 |

## Microsoft Store（按使用者）

這是開始使用 EmEditor 最簡單的方法，建議個人使用者使用。

1. 開啟 [Microsoft Store 中的 EmEditor 頁面](https://apps.microsoft.com/detail/9nblggh537df)並進行安裝。
2. 使用免費試用版。試用期結束後，EmEditor 會引導您前往 Microsoft Store 購買訂閱。

- 有新版本時，EmEditor 會自動更新。

## 按使用者安裝

此方法只為目前的 Windows 使用者安裝 EmEditor。它適用於希望直接從 Emurasoft 下載的個人使用者。

1. 從[下載頁面](https://zh-tw.emeditor.com/download/)下載 `emeditor64.appinstaller`。
2. 執行 `emeditor64.appinstaller`，為目前的使用者安裝 EmEditor。
3. [購買 EmEditor 訂閱](https://zh-tw.emeditor.com/buy/)。
4. 在 EmEditor 中，選擇 **說明** \> **註冊資訊**，然後按一下 **登入/輸入註冊金鑰**。
5. 在 **註冊產品** 對話方塊中，執行下列其中一項操作。
   - 選擇 **輸入註冊金鑰**，然後輸入透過電子郵件收到的金鑰。
   - 選擇 **登入**，然後使用 Emurasoft 客戶中心的帳戶登入。

附註

- 有新版本時，EmEditor 會自動更新。
- 若要取消註冊授權，請使用 **說明** \> **註冊資訊**。

## 按電腦安裝

此方法為整台電腦安裝 EmEditor，讓同一 Windows 系統上的所有使用者都可以使用。授權以電腦為單位註冊，因此每台電腦只需要註冊一次。此方法適用於 IT 系統管理員。

1. 從[下載頁面](https://zh-tw.emeditor.com/download/)的 **其他下載選項** 部分下載最新的 `.msix` 安裝程式。也可以從 [Emurasoft 客戶中心](https://support.emeditor.com/zh-hant/account/downloads)取得最新的安裝程式。
2. 在 **具有系統管理員權限的 PowerShell** 中執行下列命令，為所有使用者佈建該套件。

```powershell
Add-AppxProvisionedPackage -PackagePath path\to\emed64_x.x.x.msix -Online -SkipLicense
```

3. [購買 EmEditor 訂閱](https://zh-tw.emeditor.com/buy/)。
4. 執行下列[命令](../file/file_commandline)，為電腦註冊授權。完成上一步後，就可以透過 `PATH` 執行 `emeditor.exe`。出現使用者帳戶控制 (UAC) 提示時，請進行確認，讓 EmEditor 將註冊資料寫入 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。

```powershell
emeditor /register /regname "Your Name" /regemail "example@example.com" /regkey "Registration Key" /reglabel "Device label"
```

5. 如果要部署 VM 映像，可以在此時建立 VM 的快照。從這一步建立的快照開始使用 EmEditor 是安全的。
6. 儲存在登錄中的註冊權杖會在一年後到期。若要更新一年，請執行 `emeditor /registerrenew`。建議每次更新 EmEditor 時都執行此命令。

附註

- 使用者登入 Windows 時，系統會自動為該使用者佈建 EmEditor。使用者設定儲存在該使用者自己的登錄機碼中。
- 使用者啟動 EmEditor 時，它會從整台電腦的登錄機碼中讀取註冊資料，因此不需要按使用者註冊。
- 按電腦安裝的 EmEditor 不會自動更新。若要更新，請使用新的 `.msix` 安裝程式重複步驟 2。
- 若要取消註冊授權，請使用 `emeditor /unregister`。

## 另請參閱

- [使用可攜式版](../portable/index)
- [購買訂閱並登入](../stripe_sign_in/index)
- [更新或解除安裝 EmEditor](../update/index)
- [將授權移到另一台電腦](../license_move/index)
- [使用 EmEditor Free](../free/index)
