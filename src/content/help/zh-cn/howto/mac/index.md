# EmEditor for Mac

EmEditor for Mac 是 EmEditor 的 macOS 版本。它与 EmEditor for Windows 共用文档引擎，因此超大文件、快速查看模式、CSV、查找和替换、筛选、排序、比较、宏以及其他大多数功能在两个平台上的工作方式相同。本帮助的其余部分介绍的是 EmEditor for Windows；本节的页面介绍在 Mac 上的不同之处。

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

## 系统要求

- macOS 26 或更高版本
- 配备 Apple 芯片的 Mac

## 安装 EmEditor

1. 从 [EmEditor 下载页面](https://www.emeditor.com/download/)下载磁盘映像 (`emeditor-<version>.dmg`)。
2. 打开磁盘映像，然后将 **EmEditor** 拖到 **应用程序** 文件夹。
3. 从 **应用程序** 文件夹打开 **EmEditor**。

要在终端中使用 `emeditor` 命令，请参阅[在终端中使用 emeditor 命令](mac_commandline)。

## 更新 EmEditor

EmEditor 会自动检查更新。第二次启动 EmEditor 时，它会询问你是否需要这样做。要立即检查，请选择 **EmEditor** 菜单上的 **检查更新**。

**自定义** 对话框的 [**更新** 页面](../../dlg/customize/update/index)上有 **自动检查更新**、**退出时自动安装**、**包括预览版本** 和 **检查频率** 选项。有关下载文件夹和日志文件的选项在 Mac 上不可用。

## 打开设置

选择 **EmEditor** 菜单上的 **设置** (⌘,) 或 **工具** 菜单上的 **自定义**。两者都会打开 **自定义** 对话框。要更改某个配置的设置，请选择 **工具** 菜单上的 **当前配置属性** (⌥⌘,)。

## 语言

EmEditor 使用 macOS 的首选语言中第一个受其支持的语言，否则使用英语。要使用其他语言，请在 **自定义** 对话框的 [**语言/图标** 页面](../../dlg/customize/lang/index)上或在启动窗口中选择该语言，然后重新启动 EmEditor。

## 卸载 EmEditor

1. 如果这台 Mac 已注册，请选择 **帮助** 菜单上的 **注册信息**，然后点击 **取消注册**，以便该授权可以在其他设备上使用。
2. 退出 EmEditor，然后将 **EmEditor** 从 **应用程序** 文件夹移到废纸篓。

设置会保留在文件夹 `~/Library/Containers/com.emurasoft.emeditor` 中。如果不再需要这些设置，请删除此文件夹。
