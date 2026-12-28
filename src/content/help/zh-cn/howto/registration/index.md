# 安装和注册指南

EmEditor 有多种安装和注册方法。请选择适合你的环境的方法，然后按照相应部分的步骤操作。本页面介绍 EmEditor for Windows。有关 Mac 的信息，请参阅 [EmEditor for Mac](../mac/index) 和[注册 EmEditor for Mac](../mac/mac_registration)。

| 方法 | 部署类型 | 更新 | 适用对象 |
|---|---|---|---|
| Microsoft Store | 按用户 | 自动 | 希望快速开始使用的用户 |
| 按用户安装 | 按用户 | 自动 | 高级用户 |
| 按计算机安装 | 按计算机 | 手动 | IT 管理员 |
| [便携版](../portable/index) | 无 | 手动 | 从 U 盘使用 |

## Microsoft Store（按用户）

这是开始使用 EmEditor 最简单的方法，建议个人用户使用。

1. 打开 [Microsoft Store 中的 EmEditor 页面](https://apps.microsoft.com/detail/9nblggh537df)并进行安装。
2. 使用免费试用版。试用期结束后，EmEditor 会引导你前往 Microsoft Store 购买订阅。

- 有新版本时，EmEditor 会自动更新。

## 按用户安装

此方法只为当前的 Windows 用户安装 EmEditor。它适用于希望直接从 Emurasoft 下载的个人用户。

1. 从[下载页面](https://zh-cn.emeditor.com/download/)下载 `emeditor64.appinstaller`。
2. 运行 `emeditor64.appinstaller`，为当前用户安装 EmEditor。
3. [购买 EmEditor 订阅](https://zh-cn.emeditor.com/buy/)。
4. 在 EmEditor 中，选择 **帮助** \> **注册信息**，然后点击 **登录/输入密钥**。
5. 在 **注册产品** 对话框中，执行以下操作之一。
   - 选择 **输入注册密钥**，然后输入通过电子邮件收到的密钥。
   - 选择 **登录**，然后使用 Emurasoft 客户中心的账户登录。

说明

- 有新版本时，EmEditor 会自动更新。
- 要取消注册授权，请使用 **帮助** \> **注册信息**。

## 按计算机安装

此方法为整台计算机安装 EmEditor，使同一 Windows 系统上的所有用户都可以使用。授权按计算机注册，因此每台计算机只需注册一次。此方法适用于 IT 管理员。

1. 从[下载页面](https://zh-cn.emeditor.com/download/)的 **其他下载选项** 部分下载最新的 `.msix` 安装程序。也可以从 [Emurasoft 客户中心](https://support.emeditor.com/zh-hans/account/downloads)获取最新的安装程序。
2. 在 **具有管理员权限的 PowerShell** 中运行以下命令，为所有用户预配该程序包。

```powershell
Add-AppxProvisionedPackage -PackagePath path\to\emed64_x.x.x.msix -Online -SkipLicense
```

3. [购买 EmEditor 订阅](https://zh-cn.emeditor.com/buy/)。
4. 运行以下[命令](../file/file_commandline)，为计算机注册授权。完成上一步后，就可以通过 `PATH` 运行 `emeditor.exe`。出现用户账户控制 (UAC) 提示时，请进行确认，以便 EmEditor 将注册数据写入 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`。

```powershell
emeditor /register /regname "Your Name" /regemail "example@example.com" /regkey "Registration Key" /reglabel "Device label"
```

5. 如果要部署 VM 映像，可以在此时创建 VM 的快照。从这一步创建的快照开始使用 EmEditor 是安全的。
6. 保存在注册表中的注册令牌会在一年后过期。要续订一年，请运行 `emeditor /registerrenew`。建议每次更新 EmEditor 时都运行此命令。

说明

- 用户登录 Windows 时，系统会自动为该用户预配 EmEditor。用户设置保存在该用户自己的注册表项中。
- 用户启动 EmEditor 时，它会从整台计算机的注册表项中读取注册数据，因此无需按用户注册。
- 按计算机安装的 EmEditor 不会自动更新。要更新，请使用新的 `.msix` 安装程序重复步骤 2。
- 要取消注册授权，请使用 `emeditor /unregister`。

## 另请参阅

- [使用便携版](../portable/index)
- [购买订阅并登录](../stripe_sign_in/index)
- [更新或卸载 EmEditor](../update/index)
- [将授权转移到另一台计算机](../license_move/index)
- [使用 EmEditor Free](../free/index)
