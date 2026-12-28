# 使用便携版 {{win}}

便携版无需安装即可使用，例如可以直接从 U 盘运行。设置保存在 EmEditor 文件夹中，因此会随文件夹一起移动。

如果你只在一台计算机上使用 EmEditor，建议使用[其他版本](../registration/index)，因为它们会自动更新。

## 开始使用

1. 从[下载页面](https://zh-cn.emeditor.com/download/)下载便携版。
2. 将 ZIP 文件解压到可以保存文件的文件夹，例如 U 盘上的文件夹。请勿使用 **Program Files** 文件夹。
3. 在该文件夹中，双击 `EmEditor.exe`。
4. 要注册 EmEditor，请在 **帮助** 菜单上选择 [**注册信息**](../../cmd/help/registration_info)。

## 不同之处

| 功能 | 便携版 |
| --- | --- |
| 设置 | 保存在 EmEditor 文件夹中，而不是注册表中 |
| 更新 | 需要自行安装。 |
| AI 功能 | 请先安装 [ChatAI 插件](https://zh-cn.emeditor.com/download-chatai/)。 |
| 托盘图标 | 可用，但不能在 Windows 启动时自动显示 |
| “开始”菜单、跳转列表和文件资源管理器的菜单 | 不可用 |
| 将设置导出到注册表文件或从中导入 | 不可用。请改为复制文件夹。 |

## 更新便携版

1. 关闭所有 EmEditor 窗口。如果使用托盘图标，也请关闭它。
2. 为 EmEditor 文件夹创建副本。
3. 下载新版本，然后将 ZIP 文件解压到新文件夹。
4. 将新文件夹中的所有文件复制到你的 EmEditor 文件夹，并替换旧文件。

你的设置会保持不变。如果你更改过 `eeUseIni.ini`，请在复制文件之前，从新文件夹中删除此文件。

## 将设置保存在其他文件夹中

1. 关闭 EmEditor。
2. 用其他编辑器打开 EmEditor 文件夹中的 `eeUseIni.ini`，然后输入用于保存设置的文件夹：

```ini
[IniDir]
IniDir=%UserProfile%\EmEditorSettings
```

3. 以带签名 (BOM) 的 UTF-16LE 编码保存文件。

如果使用上例中的文件夹，计算机的每个用户都会有自己的设置。

## 另请参阅

- [安装和注册指南](../registration/index)
- [更新或卸载 EmEditor](../update/index)
- [备份、迁移或重置设置](../customize/config_backup)
