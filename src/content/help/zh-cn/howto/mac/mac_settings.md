# 在 Mac 上迁移和同步设置

EmEditor for Mac 将设置保存在自己的文件中，而不是注册表中。你可以导出和导入这些设置，导入 EmEditor for Windows 的设置，并通过同步文件夹使多台计算机的设置保持一致。

## 设置的保存位置

设置位于以下文件夹中：

```text
~/Library/Containers/com.emurasoft.emeditor/Data/Library/Application Support/EmEditor
```

该文件夹包含 `Settings.json`、`Configurations` 中每个配置各一个的文件，以及用于备份、工作区和宏的文件夹。EmEditor for Mac 没有 EmEditor for Windows 的便携式（INI 文件）设置。

## 导出和导入 EmEditor for Mac 的设置

1. 选择 **工具** 菜单上的 **导入和导出**。
2. 选择 **将所有设置导出到文件** 或 **从文件导入所有设置**，然后点击 **下一步**。
3. 指定文件。导出文件的默认名称为 `EmEditor Settings.json`。

该文件不包含历史记录、已录制的宏、工作区或授权。导入文件时，EmEditor 会替换设置、关闭其文档并重新启动。

## 导入 EmEditor for Windows 的设置

1. 在 Windows 上，使用 **工具** 菜单上的 **导入和导出** 将设置导出到注册表文件 (.reg)。如果 EmEditor for Windows 使用 INI 文件，则可以改用 `eeCommon.ini` 和 `eeConfig.ini`。
2. 将该文件（一个或多个）复制到 Mac。
3. 在 Mac 上，选择 **工具** 菜单上的 **导入和导出**，选择 **从 Windows 版 EmEditor 导入设置（.reg 文件或 INI 文件）**，然后指定该文件或其所在的文件夹。

EmEditor 会合并两个平台都有的设置：通用选项、配置、CSV 格式、标记、活动字符串、配置的文件关联、URI 方案、批处理列表、AI 提示、代码片段以及 **菜单** 页面的列表。

以下设置不会导入，因为它们依赖于 Windows：字体、路径、外部工具、键盘快捷键、工具栏、宏、语言服务器以及新文件的换行符。

## 同步设置

**自定义** 对话框的 [**同步** 页面](../../dlg/customize/sync/index)的工作方式与在 Windows 上相同。{{pro}}

1. 选中 **同步设置** 复选框。
2. 点击 **网络文件夹** 旁边的 **...**，然后选择一个所有计算机都能访问的文件夹：服务器上的文件夹，或者 iCloud 云盘或 Dropbox 等云盘中的文件夹。在此对话框中选择文件夹即授予 EmEditor 使用它的权限。

如果该文件夹中已有其他计算机的设置，EmEditor 会询问是使用同步文件夹中的设置，还是用这台 Mac 的设置替换同步文件夹。

EmEditor for Mac 在启动时、Mac 唤醒时以及按监控间隔接收设置。它在你切换到其他 App 时、Mac 进入睡眠时以及你退出 EmEditor 时发送设置。

### 在两台 Mac 之间

**导入和导出** 所导出的所有内容都会同步，包括键盘快捷键和工具栏。选择了 **包括支持的插件** 时，插件的设置和代码片段插件的代码片段会同步。收藏夹、宏、**同步** 页面本身的选项、**启用 AI**、打印机设置以及各栏的布局不会同步。

### 在 Mac 与 Windows 计算机之间

EmEditor for Windows 和 EmEditor for Mac 可以使用同一个同步文件夹。两个平台都有的选项和配置会同步，同时同步的还有 CSV 格式、标记、活动字符串、配置的文件关联、批处理列表、AI 提示和代码片段。

以下设置保留在各自的平台上：字体、路径、配置的颜色、键盘快捷键、工具栏、新文件的换行符、语言服务器，以及只有一个平台才有的设置。
